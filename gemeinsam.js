// Gemeinsame Logik für Anzeige und Eingabeseite – normalerweise nicht ändern.
(function () {
  // Fehler direkt anzeigen (die Fehlerbox ist in index.html/lehrer.html definiert) und abbrechen
  function stopp(text) { if (window.daltonFehler) window.daltonFehler(text); throw new Error(text); }
  const C = window.DALTON_CONFIG;
  if (!C) stopp("config.js enthält einen Tippfehler oder fehlt. Meist fehlt ein Komma oder eine Klammer, oder „const firebaseConfig =“ bzw. „;“ wurde mitkopiert.");
  const DEMO = !C.firebase || !C.firebase.databaseURL;
  const KEY = "dalton-raeume";
  let db = null;
  if (!DEMO) {
    if (typeof firebase === "undefined")
      stopp("Die Firebase-Bibliothek konnte nicht geladen werden. Internet prüfen bzw. Schul-IT bitten, www.gstatic.com freizugeben.");
    if (!/^https:\/\/[\w-]+\.(firebaseio\.com|[\w-]+\.firebasedatabase\.app)\/?$/.test(C.firebase.databaseURL))
      stopp("databaseURL in config.js ist unvollständig oder falsch: \"" + C.firebase.databaseURL + "\". Sie muss auf .firebasedatabase.app enden.");
    firebase.initializeApp(C.firebase);
    db = firebase.database();
  }
  const kanal = DEMO && "BroadcastChannel" in window ? new BroadcastChannel("dalton") : null;

  function lokalLesen() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
  }
  function lokalSchreiben(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    if (kanal) kanal.postMessage("neu");
  }

  // Alle Räume als Liste: {nr, gebaeude, stockwerk}
  function alleRaeume() {
    const liste = [];
    C.gebaeude.forEach(g => C.stockwerke.forEach(s => {
      for (let r = 1; r <= C.raeumeProStockwerk; r++) liste.push({ nr: "" + g + s + r, gebaeude: g, stockwerk: s });
    }));
    (C.extraRaeume || []).forEach(x => liste.push({ nr: x.nr, name: x.name, extra: true }));
    return liste;
  }

  function uhrzeitHeute(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    const d = new Date(); d.setHours(h, m, 0, 0); return d.getTime();
  }

  // Wann springt ein jetzt gesetzter Status zurück auf Grün?
  //   (während einer Dalton-Zeit oder kurz davor -> bis zu deren Ende, sonst Standarddauer)
  function ablaufZeit(jetzt) {
    const vorlauf = (typeof C.vorlaufMinuten === "number" ? C.vorlaufMinuten : 15) * 60000;
    for (const st of C.daltonStunden || []) {
      const beginn = uhrzeitHeute(st.start), ende = beginn + st.minuten * 60000;
      if (jetzt >= beginn - vorlauf && jetzt < ende) return ende;
    }
    // Sonst Standarddauer – endet die mitten in einer Dalton-Zeit, gilt der Eintrag bis zu deren Ende
    const standard = jetzt + C.standardDauerMinuten * 60000;
    for (const st of C.daltonStunden || []) {
      const beginn = uhrzeitHeute(st.start), ende = beginn + st.minuten * 60000;
      if (standard > beginn && standard < ende) return ende;
    }
    return standard;
  }

  // Ist ein Eintrag noch gültig? (abgelaufene Einträge zählen wie „kein Eintrag“)
  function aktiv(eintrag) {
    return !!eintrag && typeof eintrag.bis === "number" && Date.now() < eintrag.bis;
  }

  // Tatsächlicher Status (abgelaufen oder leer = grün)
  function status(eintrag) {
    return aktiv(eintrag) && eintrag.status ? eintrag.status : "gruen";
  }

  // Angaben der Lehrkraft, nur solange der Eintrag gültig ist
  function angaben(eintrag) {
    if (!aktiv(eintrag)) return { lehrer: "", fach: "", hinweis: "" };
    return { lehrer: eintrag.lehrer || "", fach: eintrag.fach || "", hinweis: eintrag.hinweis || "" };
  }

  const kuerzen = (t, n) => String(t || "").replace(/\s+/g, " ").trim().slice(0, n);

  let eigenerBeobachter = null;
  function beobachten(cb) {
    if (DEMO) {
      eigenerBeobachter = cb;
      cb(lokalLesen());
      if (kanal) kanal.onmessage = () => cb(lokalLesen());
      window.addEventListener("storage", e => { if (e.key === KEY) cb(lokalLesen()); });
    } else {
      db.ref("raeume").on("value", s => cb(s.val() || {}), err => {
        console.error(err);
        if (window.daltonFehler) window.daltonFehler("Firebase verweigert den Zugriff (" + (err.code || err.message) +
          "). Sind die Regeln aus database.rules.json in Firebase eingefügt und veröffentlicht?");
      });
    }
  }

  // werte = { status, lehrer, fach, hinweis }  –  oder null = Eintrag komplett löschen
  function setzen(nr, werte) {
    const jetzt = Date.now();
    let eintrag = null;
    if (werte) {
      eintrag = { status: werte.status || "gruen", zeit: jetzt, bis: ablaufZeit(jetzt) };
      const l = kuerzen(werte.lehrer, C.maxLehrkraft), f = kuerzen(werte.fach, C.maxFach), h = kuerzen(werte.hinweis, C.maxHinweis);
      if (l) eintrag.lehrer = l;
      if (f) eintrag.fach = f;
      if (h) eintrag.hinweis = h;
      // Grün ohne Angaben = nichts zu speichern
      if (eintrag.status === "gruen" && !l && !f && !h) eintrag = null;
    }
    if (DEMO) {
      const d = lokalLesen();
      if (eintrag) d[nr] = eintrag; else delete d[nr];
      lokalSchreiben(d);
      if (eigenerBeobachter) eigenerBeobachter(d); // eigene Seite sofort aktualisieren
      return Promise.resolve();
    }
    return db.ref("raeume/" + nr).set(eintrag);
  }

  function verbindung(cb) {
    if (DEMO) { cb(true); return; }
    db.ref(".info/connected").on("value", s => cb(!!s.val()));
  }

  const TEXT = { gruen: "FREI", gelb: "FAST VOLL", rot: "VOLL" };
  const uhr = t => new Date(t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });

  // Namen (mit Rückfallwerten, falls eine ältere config.js die Einträge noch nicht hat)
  const gebaeudeName = g => (C.gebaeudeNamen && C.gebaeudeNamen[g]) || "Bau " + g;
  const stockName = s => (C.stockwerkNamen && C.stockwerkNamen[s]) || "Etage " + s;

  // Dalton-Zeiten von heute als {name, beginn, ende} (Millisekunden)
  function daltonPhasen() {
    return (C.daltonStunden || []).map(st => {
      const beginn = uhrzeitHeute(st.start);
      return { name: st.name, beginn, ende: beginn + st.minuten * 60000 };
    }).sort((a, b) => a.beginn - b.beginn);
  }

  // Für Lehrer- und Verwaltungsseite: Datenbank, Anmeldung (nur wenn firebase-auth geladen ist) und Server-Zeitstempel
  const auth = !DEMO && firebase.auth ? firebase.auth() : null;
  const ZEITSTEMPEL = DEMO ? null : firebase.database.ServerValue.TIMESTAMP;

  window.Dalton = { C, DEMO, db, auth, ZEITSTEMPEL, alleRaeume, aktiv, status, angaben, beobachten, setzen, verbindung, ablaufZeit, TEXT, uhr,
    uhrzeitHeute, gebaeudeName, stockName, daltonPhasen };
})();
