# Dalton-Raumanzeige – Einrichtung

**Dateien**
- `index.html` – Anzeige für die Monitore (alle 64 Räume 111–444, Grün/Gelb/Rot)
- `lehrer.html` – Eingabeseite für Lehrkräfte (iPad), mit PIN
- `config.js` – **die einzige Datei, die ihr anpassen müsst** (PIN, Dalton-Zeiten, Firebase)
- `gemeinsam.js` – Logik, nicht ändern
- `database.rules.json` – Regeln für die Firebase-Datenbank

## 0. Erst mal testen (ohne Firebase, 2 Minuten)
`index.html` und `lehrer.html` im selben Browser auf dem Laptop in zwei Tabs öffnen.
PIN ist `1234`. Raum schalten → die Anzeige im anderen Tab färbt sich um.
Das funktioniert nur auf einem Gerät (Demo-Modus).

## 1. Firebase einrichten (damit alle Geräte dieselben Daten sehen)
1. console.firebase.google.com → Projekt hinzufügen (z. B. „dalton-raeume“), Google Analytics **aus**.
2. Links „Build → Realtime Database“ → Datenbank erstellen → Standort **Belgien (europe-west1)**, damit die Daten in der EU liegen → „Im gesperrten Modus starten“.
3. Reiter „Regeln“ → Inhalt von `database.rules.json` hineinkopieren → Veröffentlichen.
4. Zahnrad → Projekteinstellungen → „Meine Apps“ → Web-App (`</>`) hinzufügen → den angezeigten `firebaseConfig`-Block kopieren.
5. In `config.js` bei `firebase:` statt `null` diesen Block einfügen (Beispiel steht darunter). Wichtig: `databaseURL` muss dabei sein.

## 2. Auf GitHub veröffentlichen
1. Neues Repository, z. B. `dalton-raeume` (wie bei „rutherford“).
2. Alle Dateien hochladen („Add file → Upload files“).
3. Settings → Pages → Branch `main` → Save.
4. Adressen:
   - Monitore: `https://jonasnick99.github.io/dalton-raeume/`
   - Lehrkräfte: `https://jonasnick99.github.io/dalton-raeume/lehrer.html`

## 3. Monitore
Browser im Vollbild/Kiosk-Modus (F11) mit der Anzeige-Adresse öffnen. Die Seite aktualisiert sich selbst
und lädt alle 6 Stunden neu.

**Quer- oder Hochformat** erkennt die Seite automatisch: quer = 4 Gebäude nebeneinander, hoch = 2 × 2.
Wichtig: Wird ein Monitor physisch hochkant aufgehängt, muss er auch im Betriebssystem auf
„Hochformat“ gestellt werden (Windows: Anzeigeeinstellungen → Bildschirmausrichtung). Sonst steht das Bild
auf der Seite, und keine Webseite kann das erkennen.

## 3b. Angaben der Lehrkraft
Auf der Lehrerseite kann zu jedem Raum eingetragen werden: **Lehrkraft** (Name oder Kürzel), **Fach** und ein
kurzer **Hinweis „Was geht hier, was nicht?“** (max. 60 Zeichen, Schnellbausteine zum Antippen).
- Gespeichert wird alles zusammen mit einem Tipp auf eine Farbe.
- Lehrkraft und Fach merkt sich das iPad für den nächsten Raum.
- Alles verschwindet mit dem Ende der Dalton-Stunde automatisch, oder sofort über „Raum verlassen“.
- Fächerliste und Schnellbausteine lassen sich in `config.js` ändern.

## 4. Vor dem Start anpassen (`config.js`)
- **PIN ändern.**
- **Startzeiten der Dalton-Stunden** eintragen (1. und 3. Stunde stehen als Platzhalter drin).
- Weitere Räume später unter `extraRaeume` ergänzen.

## Grenzen (ehrlich)
- Die PIN steht in `config.js` und ist für technisch Interessierte im Quelltext lesbar. Sie hält
  Schüler vom zufälligen Schalten ab, ist aber kein echter Schutz. Später besser: Anmeldung über
  Microsoft-Schulkonto (Firebase unterstützt das).
- Es werden nur Raumnummer, Farbe und Uhrzeit gespeichert, keine Personendaten. Trotzdem die
  Nutzung von Firebase (Google) kurz mit Schulleitung/Datenschutzbeauftragtem abstimmen.
- Untis-Anbindung ist vorbereitet (Räume über Nummern), braucht aber eine freigeschaltete
  WebUntis-Schnittstelle.
