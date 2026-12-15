# Decisions

<!--
Datiert, append-only, neueste oben. Alte Einträge nie ändern oder löschen;
eine Revision ist ein neuer Eintrag mit "Ersetzt:".
Vor Analyse und Grilling lesen; widerspricht etwas einem Eintrag: nachfragen, ob er noch gilt.

## YYYY-MM-DD – Kurztitel
Entscheidung: …
Grund: …
Quelle: <Spec-/Plan-Pfad oder "Chat YYYY-MM-DD">
Ersetzt: YYYY-MM-DD – <Titel>   (nur bei Revision)
-->

## 2026-12-15 – Eigene Mac-App mit Schalter für die Abdunklung
Entscheidung: Unser Build ersetzt die offizielle App; automatische Updates sind aus, neue Versionen werden auf Zuruf gebaut. Der neue Schalter hebt die Abdunklung nur während einer Bereichsaufnahme auf, beim Auswählen bleibt sie.
Grund: Cap bietet dafür keine Einstellung, und der Updater würde die Änderung überschreiben. Beim Auswählen hält die Abdunklung Hinweise und Bedienelemente lesbar.
Quelle: Chat 2026-12-15

## 2026-12-15 – Eigener Fork statt offizieller Images
Entscheidung: Öffentlicher Fork; Branch `selfhost` auf Basis des Release-Tags `cap-v0.7.1`, amd64-Images per GitHub Actions nach GHCR.
Grund: Das offizielle `cap-web:latest` stand auf dem Build vom 2026-11-16, ohne die Server-Endpunkte für Cap Notes. Öffentlich wegen AGPL (Quellcode für Nutzer über das Netz).
Quelle: Chat 2026-12-15

## 2026-12-15 – Meeting-Transkripte direkt über AssemblyAI
Entscheidung: Cloud-Transkription für Cap Notes ist an, sobald `ASSEMBLY_API_KEY` gesetzt ist. Sprecher ordnet die Desktop-App lokal zu; AssemblyAIs Labels werden nicht angefordert.
Grund: Upstream erlaubt nur Caps eigenen Sprachdienst. AssemblyAI vergibt Buchstaben pro Clip neu, und jedes Label schaltet die lokale Analyse über das ganze Meeting ab (`Voices::finish`).
Quelle: Chat 2026-12-15

## 2026-12-15 – Absendername per RESEND_FROM_NAME
Entscheidung: Optionale Variable statt eines `sed`-Patches auf den gebauten Server-Dateien.
Grund: Der Patch hing am genauen Wortlaut des gebauten Codes und fiel bei Upstream-Änderungen nur als Log-Warnung auf.
Quelle: Chat 2026-12-15
