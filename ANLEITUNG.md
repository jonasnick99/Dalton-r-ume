# Dalton-Raumanzeige – Schritt für Schritt

## Was du brauchst
- Diese ZIP (entpackt)
- Ein Google-Konto für Firebase (am besten ein Schul- oder Funktionskonto, nicht privat)
- Dein GitHub-Konto
- Einen Laptop mit Chrome oder Edge
- Pro Monitor einen Rechner/Mini-PC mit Browser im Schulnetz
- Die Startzeiten der 1. und 3. Stunde
- Okay von Schulleitung und Datenschutzbeauftragter/m, Freigabe durch die Schul-IT für
  `www.gstatic.com` und `*.firebasedatabase.app`

## Schritt 1 – Demo testen (5 Min.)
`index.html` und `lehrer.html` per Doppelklick in Chrome öffnen (zwei Tabs). PIN `1234`.
Raum schalten → die Anzeige im anderen Tab färbt sich um. Funktioniert nur auf diesem einen Gerät.

## Schritt 2 – Firebase einrichten (15 Min.)
1. console.firebase.google.com → anmelden → neues Projekt, Name `dalton-raeume`.
   Google Analytics ausschalten. Kostenloser Spark-Tarif, keine Kreditkarte nötig.
2. Links: **Databases & Storage → Realtime Database → Datenbank erstellen**.
   Standort **Belgien (europe-west1)** → **Gesperrter Modus (Locked mode)** → Fertig.
3. Reiter **Regeln**: alles löschen, Inhalt von `database.rules.json` einfügen
   (Datei mit dem Editor öffnen) → **Veröffentlichen**.
4. Zahnrad → **Projekteinstellungen** → unten „Meine Apps“ → Web-Symbol `</>` →
   Name „Raumanzeige“, Firebase Hosting **nicht** anhaken → registrieren.
   Den Block `firebaseConfig = { … }` kopieren (nur den Teil mit den geschweiften Klammern).
   Darin muss `databaseURL` stehen. Fehlt sie: Sie steht oben auf der Realtime-Database-Seite
   (`https://dalton-raeume-default-rtdb.europe-west1.firebasedatabase.app`) und wird von Hand ergänzt.

## Schritt 3 – Auf GitHub hochladen (10 Min.)
1. github.com → `+` → **New repository** → Name `dalton-raeume` → **Public** → Create.
2. „uploading an existing file“ → die **6 Dateien** hineinziehen (nicht die ZIP, nicht den Ordner)
   → **Commit changes**.
3. **Settings → Pages** → Source „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save.
   1–2 Minuten warten.

## Schritt 4 – config.js anpassen (direkt auf GitHub)
`config.js` anklicken → Stift-Symbol (Edit):
1. `firebase: null,` ersetzen durch den kopierten Block, **mit Komma am Ende**:
   ```js
   firebase: {
     apiKey: "AIza…",
     authDomain: "dalton-raeume.firebaseapp.com",
     databaseURL: "https://dalton-raeume-default-rtdb.europe-west1.firebasedatabase.app",
     projectId: "dalton-raeume",
     storageBucket: "…",
     messagingSenderId: "…",
     appId: "…"
   },
   ```
2. `pin: "1234"` → eigene PIN.
3. Bei `daltonStunden` die echten Startzeiten der 1. und 3. Stunde eintragen.
4. **Commit changes** → 1–2 Minuten warten.

## Schritt 5 – Mit zwei Geräten testen (im Schulnetz!)
- Laptop: `https://jonasnick99.github.io/dalton-raeume/` → die orange Demo-Leiste ist weg.
- Handy: `https://jonasnick99.github.io/dalton-raeume/lehrer.html` → PIN → Raum auf Rot.
  Der Laptop färbt sich innerhalb von 1–2 Sekunden um.
- Klappt es nicht: Strg+F5 (Cache leeren). Sonst F12 → Konsole → Fehlermeldung.
  Häufige Ursachen: Regeln nicht veröffentlicht, `databaseURL` fehlt, Komma vergessen.

## Schritt 6 – Monitore einrichten
- Verknüpfung auf dem Desktop anlegen, Ziel:
  `"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk https://jonasnick99.github.io/dalton-raeume/`
- Verknüpfung in den Autostart legen: Win+R → `shell:startup` → hineinkopieren.
- Energieoptionen: Bildschirm **nie** ausschalten, kein Ruhezustand.
- Hochkant aufgehängter Monitor: Windows-Anzeigeeinstellungen → Ausrichtung **Hochformat**.
  Die Seite stellt dann selbst auf 2 × 2 Gebäude um.
- Kiosk-Modus beenden: Alt+F4.

## Schritt 7 – Kollegium
- Link zu `lehrer.html` und PIN im **Lehrer**-Team in Teams teilen, nicht im Schüler-Team.
- iPad: Seite in Safari öffnen → Teilen → „Zum Home-Bildschirm“ → wirkt dann wie eine App.
- Kurz erklären: Raum antippen → Angaben eintragen → Farbe antippen = speichern.
  „Raum verlassen“ löscht sofort. Sonst verschwindet alles am Ende der Dalton-Stunde.

## Grenzen
- Kostenloser Firebase-Tarif: 100 gleichzeitige Verbindungen (jeder Monitor und jede offene
  Lehrerseite zählt als eine). Für eine Schule reicht das normalerweise.
- Die PIN steht in `config.js` und ist im öffentlichen Repository lesbar. Sie hält vom zufälligen
  Schalten ab, ist aber kein echter Schutz. Später besser: Anmeldung über das Microsoft-Schulkonto.
- Gespeichert werden Raumnummer, Farbe, Uhrzeit und die Angaben der Lehrkraft (Name/Kürzel, Fach,
  Hinweis) auf Google-Servern in der EU. Mit Schulleitung/Datenschutz abstimmen.
- Weitere Räume später in `config.js` unter `extraRaeume` ergänzen.
