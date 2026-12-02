// ===============================================================
//  DALTON-RAUMANZEIGE – EINSTELLUNGEN
//  Nur diese Datei muss angepasst werden.
// ===============================================================
window.DALTON_CONFIG = {

  // 1) Firebase-Zugangsdaten (siehe ANLEITUNG.md, Schritt 1).
  //    Solange hier null steht, läuft das Tool im DEMO-MODUS:
  //    Es funktioniert dann nur auf EINEM Gerät (z. B. zwei Tabs im selben Browser).
  firebase: firebaseConfig = {
  apiKey: "AIzaSyAlZ19w-YnlItTiuzrZOjVDBL2xZHIgqS4",
  authDomain: "dalton-raeume.firebaseapp.com",
  databaseURL: "https://dalton-raeume-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "dalton-raeume",
  storageBucket: "dalton-raeume.firebasestorage.app",
  messagingSenderId: "71955457444",
  appId: "1:71955457444:web:3ed92c467ad8f5de604d31"
};


  // 2) Lehrer-PIN für die Eingabeseite. UNBEDINGT ändern!
  pin: "1234",

  // 3) Räume: Gebäude 1–4, Stockwerk 1–4, Raum 1–4  ->  111 bis 444
  gebaeude: [1, 2, 3, 4],
  stockwerke: [1, 2, 3, 4],
  raeumeProStockwerk: 4,
  gebaeudeNamen: { 1: "Gebäude 1", 2: "Gebäude 2", 3: "Gebäude 3", 4: "Gebäude 4" },

  // Weitere Räume (Fachräume, Bibliothek ...) später hier ergänzen:
  // { nr: "Bib", name: "Bibliothek" }
  extraRaeume: [],

  // 4) Dalton-Stunden: Ein Status, der während einer Dalton-Stunde gesetzt wird,
  //    springt am Ende dieser Stunde automatisch auf Grün.
  //    !!! Startzeiten sind PLATZHALTER – bitte an euren Stundenplan anpassen !!!
  daltonStunden: [
    { name: "1. Stunde", start: "07:45", minuten: 56 },
    { name: "3. Stunde", start: "09:45", minuten: 56 }
  ],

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
