---
title: "Wie das Framework seine Anforderungen prüft"
description: "Welche Prüfungen jedes Framework-Release durchläuft und welche Zusagen sich daraus für ein Projekt ergeben."
---

# Wie das Framework seine Anforderungen prüft

Jedes veröffentlichte Framework-Release wird auf mehreren Ebenen geprüft. Jede Ebene deckt andere Fehler auf. Zusammen zeigen die Prüfungen, worauf Sie sich beim Einsatz der Version verlassen können.

| Prüfebene | Geprüfter Sachverhalt | Wie wird es gestartet? |
| :--- | :--- | :--- |
| Vertragsbezogene Tests | Mechanismen: Schemata, CSS-Regeln, Manifeste, Standards, Protokoll | `npm run test:unit` (tritt in `npm test`) |
| Abgleich von Smart-Verträgen | Manifeste und Registry | `npm run contract:verify` |
| Browser-Proben | Ergebnis aus den gesammelten Bytes: Geometrie, Fokus, Ereignisse, Lebenszyklus | `node scripts/run-browser-probes.mjs <Ablauf der Baugruppenherstellung>` |
| Wiederholbarkeit der Build-Verifikation | Die Ausgabe wird zweimal identisch erstellt. | Prüfung der Wiederholbarkeit im Framework-Collector |
| Dokumentationsprüfung | Der öffentliche Vertrag stimmt mit der Dokumentation überein. | `npm run test:public-docs` (eintritt in `npm test`) und Prüfung der Website-Dokumentation |
| Prüfung des veröffentlichten | Der Browser auf der Website erhält die erwartete Version | Prüfungen des Projekts ([Wie das Projekt die Nutzung des Frameworks überprüft](/de/guide/standards/project-checks/)) |

## Prüfungen im verantwortlichen Repository

**Eigentümer-Gate** – alle Schichten der Prüfungen aus der obigen Tabelle, durch die eine Änderung des Frameworks geht. Keine Befehl deckt es vollständig ab.

Das Gate-Kernkomponente – `npm test` in den Quellcode des Frameworks. Es startet:

- alle vertraglichen Tests (`npm run test:unit`, Dateien `tests/*.test.mjs`);
- Die öffentliche Dokumentation (`npm run test:public-docs`) wird gegenüber den Quellen der Dokumentationswebsite auf einer genau festgelegten Revision überprüft, nicht gegenüber der benachbarten Arbeitsmappe oder dem Branch.

Dieser Teil des Gate wird in GitHub Actions bei jeder Änderung ausgelöst. Die Prüfung der Manifeste (`npm run contract:verify`), Browser-Tests und die Überprüfung der Wiederholbarkeit in `npm test` gehören nicht dazu und werden separat ausgeführt.

**Vertragstest** liest den Quellcode oder den Vertrag und überprüft die Regel: die Manifestschema, die Standarderbtiefe, die Protokollierungseinträge, die deklarierten Token, den Kontrast aus Primitiven, die Portschlüssel. Vertragstests sind schnell und deterministisch, prüfen jedoch den Mechanismus und nicht das Bild.

## Prüfungen im Browser

**Browser-Test** öffnet die echte Seite im Browser und misst, was dargestellt wird: Abstände, Höhen, Achsen, Kontrast, Fokus, Anzahl der Ereignisse pro Aktion, das Verhalten beim Hinzufügen, Entfernen und Wiederhinzufügen eines Elements.

Regeln für den Start von Proben:

- Proben werden gegen den **gelernten Kandidaten** durchgeführt, nicht gegen den Quellcode und nicht gegen den bereits veröffentlichten Ausgabe. Andernfalls würde die Prüfung den veröffentlichten Inhalt bestätigen und den zu veröffentlichten Inhalt übergehen.
- Prüfungen, die die Lieferung lesen, schauen standardmäßig auf den veröffentlichten Ausgabe; vor der Ausgabe werden ihnen explizit die Wurzeln des Kandidaten übermittelt.
- Proben startet ein allgemeiner Ausführer `scripts/run-browser-probes.mjs`. Er bestimmt selbst, welche Argumente jeder Probe benötigt, und **vermutet nicht und lässt nichts untätig**: eine Probe, deren Argumente er nicht erkennt, führt zum Abbruch, genauso wie eine abgestürzte Probe; Proben, die einen separaten Stand benötigen, werden nach Namen mit der Begründung aufgelistet.

Getrennt existieren Proben an Steckdosen – Seiten-Beispielen, auf denen gleichzeitig alle Arten, Größen und Formate des Bauteils sowie seiner Nachbarn angezeigt werden: Feld neben der Liste, Schaltfläche neben dem Feld, Kontrollkästchen neben dem Feld.

## Reproduzierbare Releases

Die Bereitstellung `ui` kann nicht manuell bearbeitet werden: Sie wird vom Framework-Builder aus Quellcode generiert.

- Vor der Veröffentlichung wird die Ausgabe **zweimal** aus einer reinen Kopie der Quellen gesammelt.
- Die Ausgabe ist erlaubt, vorausgesetzt, dass beide Builds byte für byte identische Ergebnisse für alle Lieferanten: Core, Komponenten, Tools, Smart-Componenten ergeben.
- Der Produkt-Paket wird genauso zweimal erstellt, über der Version der Framework-Quellen, aus der die Ausgabe erstellt wurde, die in der Bestellbestätigung genannt ist.

So wird die Bereitstellung zu einer Funktion des Quellcodes: Jeder kann die Compilation wiederholen und die gleichen Bytes erhalten.

Ein Release erhält eine Kennung nach dem Muster `ui-<Revision>`. Für den Build eines Produktpakets gibt es einen zugehörigen Paketnachweis. Das Projekt legt das Release als Ganzes und das Paket anhand seines Nachweises fest. Siehe [Release und Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag) und [Eine Releaseversion festlegen](/de/guide/connection/versions/).

## Dokumentation als Freigabekriterium

**Dokumentationsgateway** – Regel, nach der jede Änderung eines öffentlichen Tokens, des Verhaltens eines Komponenten, eines Vertrags, des alten Namens oder des unterstützten Zustands die Dokumentation **in derselben Version** aktualisiert.

Aktualisierungsverfahren:

1. Der Maschinenvertrag wird in den Quellcode des Frameworks geändert.
2. Aus ihm wird eine Projektion für die Dokumentation mit einem Hash des Inhalts generiert.
3. Die Projektierung wird in die Quellcode des Websites der Dokumentation kopiert ohne Änderungen; nebenbei werden die Erklärungen, Beispiele und Hinweise zur Kompatibilität aktualisiert.
4. Die Prüfung der Aktualität der Quellcode-Dateien des Frameworks vergleicht die Projektion mit der genauen Revision der Website der Dokumentation.
5. Die Dokumentationsseite untergoet Prüfungen.

Regeln:

- Die Dokumentation enthält keine zweite, manuell erstellte Tabelle mit Werten;
- Der Wert, der in einer anderen Zeile der Tabelle oder im Text angegeben ist, wird nicht berücksichtigt;
- Fehlen der Dokumentation ist ein Hinderungsgrund für den Release, nicht eine Aufgabe „für später“.

Die Dokumentationsseite überprüft sich selbst: das Vorhandensein jedes genannten Hilfeklass, Smart-Component-Attribute, Beispiele und Token, die Verknüpfung der Seiten und Konsistenz der AI-Ausgabe ([Maschinenlesbare Quellen](/de/guide/standards/ai/#maschinenlesbare-quellen)).

## Was ein veröffentlichtes Release garantiert

Ein ausgestellter Ausgabe ist eine Ausgabe, die alle Prüfungsstufen abgeschlossen hat und eine Identifikationsnummer sowie eine Ausgabedatenbankaufnahme erhalten hat. Grüne Prüfungen sind notwendig, aber nicht ausreichend für die Ausstellung.

Die veröffentlichte Ausgabe gewährleistet:

- durchgeführter Gate des Eigentümers, einschließlich der Überprüfung der Manifeste und des Registers;
- Browser-Proben an den gesammelten Bytes dieses Ausgabes;
- zwei byte-freie, identische Builds;
- die in derselben Version aktualisierte Dokumentation.

Die Regeln, die daraus folgen:

- Die Prüfergebnisse werden auf der Grundlage der tatsächlichen Ergebnisse, nicht auf der Arbeitsbericht, akzeptiert.
- Ein grüner Test eines Projekts ist keine Bestätigung der allgemeinen Kompatibilität;
- Die Bereitschaft zur industriellen Betriebserfassung wird erst nach gemeinsamer Akzeptanz des Auslieferungsvorgangs durch alle verpflichteten Empfänger festgestellt.
- `main` und `latest` werden niemals als Release betrachtet. Ein Release ist eine veröffentlichte Ausgabe mit Identifikator.

## Siehe auch

- [Prinzipien der Qualität für das gesamte Framework](/de/guide/standards/quality-principles/) – Prinzipien, die diese Prüfungen stabilisieren.
- [Wie der Projekt die Nutzung des Framework](/de/guide/standards/project-checks/) überprüft – was das Projekt selbst überprüft.
- [Was ist eine Lieferung](/de/guide/connection/delivery/), [Versionen: wie wird ein Ausgabe](/de/guide/connection/versions/) – Ausgabe und ihre Bindung an ein Projekt festgelegt.
- [Prüfungen ](/de/guide/smart-components/quality/) – Prüfungen von Smart-Componenten.
