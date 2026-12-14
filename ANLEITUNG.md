# Dalton-Raumanzeige – Anleitung

## Dateien
- `index.html` – Monitoranzeige (3D-Gebäude, Zeitleiste)
- `lehrer.html` – Lehrerseite (QR-Code im Raum → Wochen-PIN → Farbe tippen)
- `verwaltung.html` – nur für dich: Admin-Anmeldung, neuen Wochen-PIN erzeugen
- `config.js` – Einstellungen (Firebase, Dalton-Zeiten, Fächer …)
- `gemeinsam.js` – Logik, nicht ändern
- `database.rules.json` – Sicherheitsregeln für Firebase
- `QR-Codes-Raeume.pdf` – 64 QR-Karten zum Ausdrucken (nicht auf GitHub hochladen nötig)

## Umstellung auf den Wochen-PIN (einmalig, ca. 15 Min.)

### 1. Firebase: Anmeldung einschalten
console.firebase.google.com → Projekt **dalton-raeume** → links **Authentication** → „Jetzt starten“ →
Reiter **Anmeldemethode (Sign-in method)**:
- **Anonym** → aktivieren → Speichern
- **E-Mail/Passwort** → aktivieren (nur den oberen Schalter, „E-Mail-Link“ bleibt aus) → Speichern

Zur Sicherheit unter **Authentication → Einstellungen → Autorisierte Domains** `jonasnick99.github.io` hinzufügen.

### 2. Firebase: neue Regeln
**Realtime Database → Regeln** → alles löschen → Inhalt der neuen `database.rules.json` einfügen → **Veröffentlichen**.
Ab jetzt kann niemand mehr schalten, bis ein Wochen-PIN gesetzt ist (Schritt 4).

### 3. GitHub: Dateien hochladen
Im Repository „Add file → Upload files“ → `index.html`, `lehrer.html`, `verwaltung.html`, `config.js`,
`gemeinsam.js`, `database.rules.json`, `ANLEITUNG.md` hineinziehen → **Commit changes** → 1–2 Min. warten.

### 4. Admin-Konto anlegen und ersten PIN erzeugen
1. `https://jonasnick99.github.io/Dalton-r-ume/verwaltung.html` öffnen.
2. „Ersteinrichtung: Admin-Konto zum ersten Mal anlegen“ → deine E-Mail + **eigenes starkes Passwort**
   (mind. 10 Zeichen, nicht der Wochen-PIN) → „Admin-Konto anlegen“.
   Das geht nur ein einziges Mal: Danach kann niemand sonst über diesen Weg Admin werden.
3. „Ersten PIN erzeugen“ → den Text für das Lehrer-Team kopieren und im **Lehrer**-Team posten.

### 5. Testen (im Schulnetz)
- Handy: einen QR-Code aus dem PDF scannen → PIN eingeben → Farbe tippen → Monitor färbt sich um.
- Zweites Gerät ohne PIN (z. B. privates Tablet): QR scannen → es darf **nur** die PIN-Abfrage erscheinen.
- Optional in Firebase: **Realtime Database → Regeln → Regel-Playground (Rules Playground)**.
  Diese vier Fälle müssen so ausgehen:

  | Simulationstyp | Ort | Authentifiziert | Daten | Erwartet |
  |---|---|---|---|---|
  | Lesen | `/raeume` | nein | – | **zulässig** |
  | Festlegen (set) | `/raeume/443` | ja, Anbieter „Anonym“ | `{"status":"rot","zeit":1,"bis":1}` | **abgelehnt** |
  | Lesen | `/geheim` | ja, Anbieter „Anonym“ | – | **abgelehnt** |
  | Festlegen (set) | `/admins/abc` | ja, Anbieter „Anonym“, UID `abc` | `{"email":"x"}` | **abgelehnt** |

### 6. QR-Karten
`QR-Codes-Raeume.pdf` auf A4 drucken (Skalierung 100 %), an den gestrichelten Linien ausschneiden,
laminieren. Die Karten dürfen offen hängen – sie enthalten kein Geheimnis, nur die Adresse des Raums.
**Achtung:** Wird das Repository umbenannt, stimmen die QR-Codes nicht mehr.

## Jede Woche (1 Minute)
`verwaltung.html` → „Neuen PIN erzeugen“ → Text kopieren → im Lehrer-Team posten.
Der alte PIN ist sofort ungültig. Jede Lehrkraft gibt den neuen beim nächsten Scannen einmal ein.
Ist der PIN älter als 7 Tage, erinnert dich die Verwaltungsseite.

## Wie die Sicherheit funktioniert (kurz)
- Jedes Gerät meldet sich anonym bei Firebase an. Schalten darf es nur, wenn es den **aktuellen** PIN
  abgegeben hat – das prüft Firebase selbst, nicht die Webseite.
- Den PIN kann niemand auslesen außer dem Admin. Er steht nirgends im Code.
- Firebase erlaubt nur **eine PIN-Eingabe alle 3 Sekunden** (für alle zusammen). Durchprobieren aller
  100 Millionen PINs würde Jahre dauern – und nach einer Woche gibt es ohnehin einen neuen.
- Schwachstelle bleibt der Mensch: Wer einer Lehrkraft beim Eintippen zuschaut oder den Teams-Post sieht,
  kennt den PIN bis zum nächsten Wechsel.

## Monitore einrichten
- Verknüpfung, Ziel:
  `"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk https://jonasnick99.github.io/Dalton-r-ume/`
- In den Autostart legen: Win+R → `shell:startup` → hineinkopieren.
- Energieoptionen: Bildschirm **nie** ausschalten. Hochkant-Monitor: Windows-Ausrichtung **Hochformat**.
- Kiosk-Modus beenden: Alt+F4.

## Grenzen
- Kostenloser Firebase-Tarif: 100 gleichzeitige Verbindungen (jeder Monitor und jede offene Seite zählt).
- Gespeichert werden Raumnummer, Farbe, Uhrzeiten, Angaben der Lehrkraft (Kürzel, Fach, Hinweis) und die
  E-Mail des Admins – auf Google-Servern in der EU. Mit Schulleitung/Datenschutz abstimmen.
- Weitere Räume in `config.js` unter `extraRaeume` ergänzen (dann neue QR-Karten erzeugen lassen).
