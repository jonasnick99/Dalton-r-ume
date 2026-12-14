// ===============================================================
//  DALTON-RAUMANZEIGE – EINSTELLUNGEN
//  Nur diese Datei muss angepasst werden.
// ===============================================================
window.DALTON_CONFIG = {

  // 1) Firebase-Zugangsdaten (Projekt „dalton-raeume“, Datenbank in Belgien/europe-west1).
  //    Steht hier null, läuft das Tool im DEMO-MODUS (nur auf einem Gerät).
  firebase: {
    apiKey: "AIzaSyAlZ19w-YnlItTiuzrZOjVDBL2xZHIgqS4",
    authDomain: "dalton-raeume.firebaseapp.com",
    databaseURL: "https://dalton-raeume-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "dalton-raeume",
    storageBucket: "dalton-raeume.firebasestorage.app",
    messagingSenderId: "71955457444",
    appId: "1:71955457444:web:3ed92c467ad8f5de604d31"
  },

  // 2) Lehrer-PIN: wird NICHT mehr hier eingetragen, sondern wöchentlich auf verwaltung.html erzeugt
  //    und von Firebase geprüft. Nur im Demo-Modus (ohne Firebase) gilt dieser Test-PIN:
  demoPin: "12345678",

  // 3) Räume: Gebäude 1–4, Stockwerk 1–4, Raum 1–4  ->  111 bis 444
  gebaeude: [1, 2, 3, 4],
  stockwerke: [1, 2, 3, 4],
  raeumeProStockwerk: 4,
  gebaeudeNamen: { 1: "Bau 1", 2: "Bau 2", 3: "Bau 3", 4: "Bau 4" },

  // Optional: Namen der Stockwerke (sonst nur die Ziffer), z. B. { 1: "EG", 2: "1. OG", 3: "2. OG", 4: "3. OG" }
  stockwerkNamen: null,

  // Weitere Räume (Fachräume, Bibliothek ...) später hier ergänzen:
  // { nr: "Bib", name: "Bibliothek" }
  extraRaeume: [],

  // 4) Dalton-Stunden: Ein Status, der während einer Dalton-Stunde gesetzt wird,
  //    springt am Ende dieser Stunde automatisch auf Grün. Die Zeiten erscheinen auch auf der Zeitleiste.
  daltonStunden: [
    { name: "1. Stunde", start: "07:45", minuten: 56 },
    { name: "3. Stunde", start: "09:40", minuten: 56 }
  ],

  // Zeitleiste auf dem Monitor (quer: oben, hochkant: links) und Farbe der Dalton-Zeit
  zeitleiste: { von: "07:00", bis: "17:00" },
  daltonFarbe: "#8b5cf6",   // Lila
  //    Ende des Unterrichtstags: bis dahin steht nach der letzten Dalton-Zeit „Fachunterricht“ auf der Zeitleiste
  unterrichtsende: "17:00",
  //    Wer so viele Minuten VOR einer Dalton-Zeit schaltet, dessen Eintrag gilt bis zum Ende dieser Dalton-Zeit
  vorlaufMinuten: 15,

  // Wird außerhalb einer Dalton-Stunde geschaltet, gilt der Status so viele Minuten:
  standardDauerMinuten: 56,

  // 5) Angaben der Lehrkraft (erscheinen auf den Monitoren und laufen mit dem Status ab)
  //    Vorschläge für das Fach-Feld (Lehrkräfte können auch frei tippen):
  faecher: ["Alle Fächer", "Deutsch", "Mathematik", "Englisch", "Französisch", "BNT", "Biologie",
            "Chemie", "Physik", "Technik", "Informatik", "AES", "Geographie", "Geschichte",
            "Gemeinschaftskunde", "WBS", "Religion", "Ethik", "Musik", "Bildende Kunst"],
  //    Schnellbausteine für den Hinweis „Was geht hier, was nicht?“ (antippen = einfügen):
  hinweisVorschlaege: ["Stillarbeit", "Partnerarbeit ok", "Gruppenarbeit ok", "Fragen möglich",
                       "Nur dieses Fach", "Tests schreiben", "Keine Tablets"],
  //    Maximale Zeichenzahl (muss zu database.rules.json passen):
  maxLehrkraft: 25,
  maxFach: 25,
  maxHinweis: 60
};
