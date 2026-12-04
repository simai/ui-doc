---
title: "Mit KI arbeiten"
description: "Maschinenlesbare Quellen, ihre Rangfolge und Regeln für die Arbeit mit KI im Projekt und im Framework."
---

# Mit KI arbeiten

Dieses Kapitel beschreibt die maschinenlesbaren Quellen des Frameworks und ihre Verwendung bei der Arbeit mit KI im Projekt und im Framework selbst.

## Mit KI arbeiten

Um das Framework einzusetzen, müssen Sie seinen Quellcode nicht lesen. Für jede Regel gibt es eine maschinenlesbare Quelle. Ein KI-Assistent kann sich daher an die Standards, Manifeste und das Änderungsprotokoll der festgelegten Version halten. Hier erfahren Sie, wo er diese Quellen findet und wie er mit ihnen arbeitet.

### Maschinenlesbare Quellen

| Quelle | Weiterführende Kapitel | Funktion |
| :--- | :--- | :--- |
| Index der Dokumentation | `/ai.json` im Root-Verzeichnis der Dokumentation | Index im Format AI First 1.0: alle veröffentlichten Seiten und normativen Dateien mit Adressen, Sprache und sha256 (Gerät – unten) |
| Seiten der Dokumentation | in jedem Ordner jeder Seite: `ai.md` und `ai.json` | Text der Seite und der Demo-Code, einschließlich JavaScript |
| Ausgabe der Dokumentation | `/ai/framework-lock.json` | Die Ausgabe, die die Website der Dokumentation beschreibt: der Ausgabeprojekt-Identifikator im Feld `runtime.pair_id`, Revisionen und Hash-Werte der Bereitstellung. Dies ist ein Lock-Datei der Website, nicht des Projekts. Die Pfade in `runtime.boot` (`core.css`, `core.js`, `smart-base.js`) werden lesbare Dateien genannt; nebeneinander in der Bereitstellung liegen komprimierte `.min` vor, die von der Arbeitsseite geladen werden (vgl. [Komprimierte Dateien](/de/guide/connection/loader/#minifizierte-dateien)). `package_projections.<Name>.receipt` enthält eine verkürzte Projektion der Paketbestätigung (Felder `schema`, `framework_source`), nicht den Paketbestätigungsformat `package-receipt.json` (vgl. [Produktkomponentenpakete](/de/guide/introduction/structure/#komponentenpakete-für-produkte)). |
| Standards | `/ai/standards/<id>/<Version>/` | Konvertierungen von Standards, Schema des Standardvertrags, Manifestschema, Portschema, Fragmentbeschreibungsschema, Effektmanifestschema, Komponentensatz Composition Recipe. Jeder Datei liegt der veröffentlichten Version zugrunde, beispielsweise `/ai/standards/simai.interface-fragment/1.1.1/standard.json`, `/ai/standards/simai.effect/1.5.0/standard.json`, `/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json`, `/ai/standards/effect-schema/1.3.0/effect.schema.json` |
| Ports | `distr/core/contracts/ports/<Port>/<Version>/` in `ui`; auf der Website der Dokumentation — `/ai/ports/<Port>/<Version>/` | Portdeklaration und dessen Satz von Prüfungen; vollständige Serie der veröffentlichten Versionen – im Lieferumfang enthalten |
| Komponenten-Manifeste | `smart.manifest.json` im Ordner des Komponenten: `distr/smart/<Ordner>/` in `ui`, `src/smart/<Ordner>/` im Quellcode des Produktpakets. Die Dokumentation der Komponentenmanifeste wird nicht veröffentlicht; der Link zum Ausgabe-Veröffentlichungsportal ist `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/smart/<Ordner>/smart.manifest.json`, für das Paket `pro` ist der Link `components/src/smart/<Ordner>/smart.manifest.json` in `simai/ui-pro` auf dem Commit des Pakets aus der Bestätigung. | Komponentenvertrag und Abschnitt `ai_guidance` |
| Info zum Paket | `distr/core/contracts/packages/<Name>.package.json` in `ui` | Welche Elemente bietet der Paket und was benötigt jedes davon vom Framework? |
| Änderungsprotokoll | `contracts/changes/journal.json` im öffentlichen Repository `simai/ui-source` (siehe [Änderungsprotokoll](/de/guide/connection/change-lifecycle/#änderungsjournal)) | Was wurde umgenannt, auf was, wann gelöscht, wie ersetzen? |
| Ladevorschriften | `distr/core/js/core-rules.js` und `distr/rule/` in `ui` | Welcher Tag in welcher Ordner: Regel `cl-<Ordner>` listet die Tags im Feld `tags`, beispielsweise `cl-buttons` → `sf-button`, Ordner `distr/smart/buttons/` |
| Aktualisierungsbericht | `node scripts/sf-upgrade.mjs <Projekt> --json` im Checkout `simai/ui-source` auf dem Quellcode-Commit (siehe [Tool `sf-upgrade`](/de/guide/connection/updating/#das-werkzeug-sf-upgrade)) | Wo im Projekt die alten Namen sind und was mit ihnen zu tun ist |

`/ai/framework-lock.json` und die Projektblockierungsdatei (vgl. [Versionen: wie die Ausgabe festzulegen](/de/guide/connection/versions/)) sind verschiedene Dateien. Die Projektversion wird aus der Projektblockierungsdatei abgerufen. AI vergleicht sie mit dem Feld `runtime.pair_id` in der Datei `/ai/framework-lock.json` (z. B. `ui-da57c86bfa12`): Wenn die Versionen nicht übereinstimmen, beschreibt die Website-Dokumentation eine andere Version, und AI informiert darüber, ohne sie schweigend anzuwenden.

Der Abschnitt `ai_guidance` des Manifests enthält:

- `use_when` — bei welchen Anwendungsfällen der Komponente verwendet wird;
- `do_not` — Was man nicht tun sollte;
- `required_reads` — was vor der Anwendung gelesen werden sollte;
- `minimal_example` — die minimale Arbeitsmarkierung;
- `owner_commands` — Befehle, mit denen der Inhaber eine Änderung bestätigt.

Im Detail — siehe [für KI](/de/guide/smart-components/ai/).

Die Website und die AI-Generierung werden aus den gleichen Quellen durch eine einzige Abteilung `composer docs:build` erstellt. Die Prüfung `composer docs:ai:check` berechnet erneut Texte und Hash-Werte und wird bei einem geänderten oder fehlenden Datei abgebrochen. Der Export vergleicht jede Datei des Rezeptpaketes mit dem festgelegten Normpaket und dessen allgemeinem Hash. Der Export bestätigt nicht die Richtigkeit jeder Satz: Änderungen im Verhalten erfordern einen inhaltlichen Neubewertung der betreffenden Seiten.

### Dokumentation finden

Der öffentliche, ständige Adresse der Dokumentation ist [https://ui.simai.io/](https://ui.simai.io/). Der Index für die KI befindet sich im Wurzelverzeichnis: [https://ui.simai.io/ai.json](https://ui.simai.io/ai.json), die Ausgabedatei – `https://ui.simai.io/ai/framework-lock.json`, und der Text einer Seite liegt in `ai.md` in ihrem Ordner, beispielsweise `https://ui.simai.io/ru/guide/standards/ai/ai.md`.

Die Seite beschreibt einen einzigen Ausgabe – den, der in `/ai/framework-lock.json` genannt ist. Der Assistent findet diese Adresse nicht selbst: übergeben Sie sie im Auftrag oder in der Projektanleitung (siehe unten). Eine lokale Kopie der Seite ist nur in Ihrem Umfeld verfügbar und wird von externen Systemen nicht gelesen.

### Aufbau des Index

Index `/ai.json` – Dokument im Format AI First 1.0 (`"format": "ai-first"`, `"formatVersion": "1.0"`, `"document": "manifest"`). Er beschreibt den Dokumentationsressource und verweist auf die Kataloge `/ai/catalogs/01.json`, `/ai/catalogs/02.json` und folgende, jeweils mit 100 Einträgen, sowie auf die Ausgabedatei (`frameworkLock`); jeder Verweis verfügt über einen sha256. Ein Katalogeintrag beschreibt ein einziges Wissen:

| Feld | Was enthält |
| :--- | :--- |
| `id` | starker Identifikator, beispielsweise `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` — Seite oder Normdatei, `contract` — Port |
| `title`, `description`, `language` | Name, Beschreibung und Sprache |
| `revision` | SHA256-Inhalt |
| `source`, `representations` | Pfad der Datei; im Darstellungselement – `href`, `mediaType` und `sha256` |
| `htmlPage` | die Seite der Website, der das Wissen zugeordnet ist |

Jeder Seite gehören separate Dateien an: der Text in Markdown (`ai.md`) und die Beschreibung in JSON (`ai.json`) in dem Ordner der Seite. Die Markdown-Vorlagen enthalten auch Code für Demo-Beispiele, einschließlich JavaScript, weshalb der KI das Inhalt der Registerkarten aus dem HTML nicht erkennt. Um Seiten nach Composition Recipe zu aggregieren, findet die KI im Index das Wissen `urn:simai:framework:composition-recipe:specification`: Es führt zu einer vollständigen Beschreibung des Algorithmus, wobei nebenläufige Schemata, Einschränkungen und ein Kontrollbeispiel vorhanden sind ([Wo die Spezifikation zu finden ist](/de/guide/layouts/reference/specification/)).

### Maßgebliche Quellen und ihre Rangfolge

Wenn Quellen widersprechen, gilt folgende Reihenfolge:

1. **Lieferung des im Projekt festgelegten Ausgabes:** Dateien `distr/` und `contracts/` des Repositorys `simai/ui` auf dem Release-Commit; für das Produktpaket – dessen Build aus der Bestellbestätigung. Bei jeder Abweichung gelten diese Bytes. Quellcode des Frameworks (`ui-source`) – Quelle des Framework-Owners; die Bereitstellung wurde aus ihnen wiedergewonnen (siehe [Wiedergewinnbarkeit des Ausgabes](/de/guide/standards/framework-checks/#reproduzierbare-releases)).
2. **Maschinenkontrakte dieser Ausgabe:** Komponentenmanifest, Standards-Portfolios, Ports, Änderungsprotokoll.
3. **Handbuch** – Seite des Komponenten, Utility und Token.
4. **Handbuch** – dieser Text und die Seiten der Standards.
5. **Beispiele und Playground** – als Illustration, nicht als Vertrag.

Ein Quelltext, der nicht mit einem Projektveröffentlichung verbunden ist (letzte Branch, ein anderer Projekt, Erinnerung an eine andere Version), gilt nicht als korrekt. Für jedes gefundenen Ungleichheit wird in [Issues des Repositorys `simai/ui-source`](https://github.com/simai/ui-source/issues): die Veröffentlichung des Projekts, was im Quelltext steht und was die Bereitstellung tut.

### Das Framework mit KI in einem Projekt einsetzen

Regeln für den KI, der Code für ein Projekt auf dem SIMAI Framework schreibt:

- Erstellen Sie eine Übersicht darüber, welcher Ausgabe in dem Projekt (und der entsprechenden Paketproduktbestätigungen, falls aktiviert) zugeordnet ist, und arbeiten Sie ausschließlich an den Dokumentationen und Manifesten dieser Ausgaben.
- Komponent des Pakets anwenden, nur dann, wenn das Projekt dieses Paket deklariert hat (vgl. [Komponentenpakete](/de/guide/connection/loader/)).
- Bevor Sie die Markierung erstellen, lesen Sie die entsprechenden Seiten des Handbuchs; für einen Smart-Component lesen Sie `ai_guidance.required_reads` und beginnen mit `minimal_example`.
- Nur bestehende Klassen, Tokens, Attribute, Werte und Ereignisse verwenden. Keine entsprechenden Elemente nach Ähnlichkeit mit anderen Bibliotheken erfinden. Für jede Lösung die Quelle nennen können.
- Kanonische Namen (`appearance`, `status`, `kind`, `size`, `scheme`; logische Seiten: `inline-start`/`inline-end` in Werten und Tools, z. B. `placement="inline-start"` und `m-inline-start-2`, `start`/`end` in Attributnamen, z. B. `icon-start`); alte Namen in der neuen Struktur nicht verwenden.
- Farben werden über Tokens und Rollen definiert, Seiten logisch, Größen werden in Stufen einer Treppe angegeben.
- Die Daten, Rechte und Entscheidungen des Projekts dürfen nicht in das Framework übernommen werden; der generierte Code `ui` sowie die erstellten Pakete dürfen nicht in das Projekt kopiert werden.
- Projekt mit dem neuen Ausgabe nur auf der Protokollaufzeichnung aktualisieren: zuerst die mechanischen Ersatzteile `node scripts/sf-upgrade.mjs <Projekt> --apply`, dann jedes manuelle Element gemäß der Anleitung und dem Beispiel aus seiner Aufzeichnung, ohne eigene Annahmen über die Übereinstimmungen.
- Prüfen Sie das Ergebnis im Browser mit fester Ausgabe: Laden, Konsole, Tastatur, Fokus, beide Themen, Mobilbreite, leeres Zustands und Fehler.

Beispiel für eine Aufgabe an den Assistenten. Er zeigt, wie die Arbeit des KI-Systems an die Projektabgabe gekoppelt wird und Quellen verlangt:

```text
Bilde die Aktionspalette für das Projekt zusammen SIMAI Framework (Ablauf aus lock-Datei des Projekts).
Verwenden Sie ausschließlich die Klassen und Komponenten der Referenzseite und der Manifeste dieser Ausgabe.
Für jede Lösung nenne die Quelle an.. Erstelle keine Parameter und Ereignisse.
Prüfe die Mobilbreite, die Tastatur, beide Themen und Fehler in der Konsole.
```

Achten Sie darauf: die Aufgabe bezieht sich auf die Ausgabe, beschränkt Quellen und listet Prüfungen auf – ohne diese Elemente könnte der Assistent auf eine andere Version oder erfinden Parameter zurückgreifen.

**Anleitungsdokument für den Assistenten.** Um die Regeln in jeder Aufgabe nicht wiederholen zu müssen, legen Sie eine Datei im Projektroot ab, die von Ihrem Assistenten gelesen wird (`AGENTS.md`, `CLAUDE.md` oder Ähnliches):

```markdown
# SIMAI Framework in diesem Projekt

- Ausgabe Framework: siehe. Datei zur Projektausführung (`simai-framework.lock.json`).
- Dokumentation: https://ui.simai.io/ (Index für KI — /ai.json).
  Wenn `runtime.pair_id` in /ai/framework-lock.json stimmt nicht mit der Ausgabe überein
  des Projekts informieren und die Dokumentation stumm anwenden nicht.
- Regeln: https://ui.simai.io/ru/guide/standards/ai/ai.md und
  https://ui.simai.io/ru/guide/smart-components/ai/ai.md.
- Nur bestehende Klassen, Tokens, Attribute und Ereignisse; für jede Lösung
  Nenne die Seite oder den Manifest.
- Aktualisierung der Ausgabe – ausschließlich über `node scripts/sf-upgrade.mjs` und der Protokoll
  Änderungen.
- Bereitschaft – nach Prüfung im Browser: Konsole, Tastatur, beide Themen,
  Mobile-Breite.
```

Ersetzen Sie den Dateinamen der Blockierung und die Pfade durch Ihre eigenen.

### Das Framework selbst mit KI weiterentwickeln

Regeln zur Änderung des Frameworks sind strenger, da der Fehler sofort in alle Projekte eintritt.

- **Zuerst der Vertrag, dann der Code.** Manifest, Schema, Token, Standard oder Protokollaufzeichnung ändern sich zuerst; die Umsetzung folgt danach.
- **Jedes neue Regel ist mit der Prüfung verbunden.** Der Vertrags-Test hält den Mechanismus, die Browserprobe den Ergebnis.
- **Änderungen erfolgen nur in den Quellcode.** `ui` sowie die generierten Pakete werden manuell erstellt und nicht bearbeitet.
- **Altes Name wird nicht sofort gelöscht.** Es wird in die Kompatibilität mit der Aufzeichnung im Protokoll und dem Datum gemäß der Politik übernommen.
- **Geometrie wird** auf der Tisch- und Mobilbreite gemessen, entsprechend dem gezeichneten Ergebnis.
- **Die Dokumentation wird in derselben Version aktualisiert** ([Gate Dokumentation](/de/guide/standards/framework-checks/#dokumentation-als-freigabekriterium)).
- **Die Prüfungen werden vom Kandidaten ausgeführt.** Vor der Ausgabe der Ausgabe wird der Gate und der Starttest gegenüber dem gesammelten Kandidaten durchgeführt.
- **Die Prüfung wird nicht stumm übersprungen.** Eine übersprungene Prüfung wird mit einer Ursache angegeben; „Start nicht erfolgreich“ bedeutet nicht „abgeschlossen“.
- **Der Standard wird mit jeder Ausgabe geändert.** Ein veröffentlichter Konvert ist nicht mehr anpassbar; eine Änderung erfolgt als neue Version mit Angabe der Gründe, die alte Version wird in die Geschichte aufgenommen.
- Öffentliches Namen – SIMAI Framework, technischer Prüffix – `sf`.

Regeln für Smart-Componente – siehe [für AI](/de/guide/smart-components/ai/#regeln-für-die-bearbeitung).

### Grenzen des KI-Einsatzes

- Die generierten Lieferungen werden nicht verwaltet.
- Nicht als Beweis für die allgemeine Kompatibilität gilt der grüne Test eines Projekts.
- Nicht bereit, ohne Prüfung im Browser, zu bestätigen.
- Nennt `main` oder die letzte Branch nicht als Release.
- Gibt keine Anforderungen für die Zukunft und fügt dem Standard keine Details zur Umsetzung hinzu.
- Führt keine Ausgabe einer übergangenen oder falsch ausgeführten Prüfung für eine abgeschlossene Prüfung.

### Ergebnisse der Arbeit mit KI

Der I-Ilbericht ist Beweise, keine Beschreibung der durchgeführten Arbeit. Der Bericht enthält:

- Was wurde geändert, in welchen Dateien und auf welchen Revisionen;
- Welche Prüfungen wurden durchgeführt, mit welchem Ergebnis, gegenüber welchem Kandidaten oder welchem Ausgabeversion?
- was im Browser gemessen wurde (Geometrie, Fokus, Kontrast) und auf welcher Breite
- Welche Einträge wurden dem Änderungsprotokoll und der Dokumentation hinzugefügt?
- Was ist vergessen worden und warum;
- Was noch offen ist und wer dies lösen muss.

Die Nachweise werden separat vom Bericht ([Was gewährleistet den veröffentlichten Ausgabe](/de/guide/standards/framework-checks/#was-ein-veröffentlichtes-release-garantiert)) überprüft.

### Siehe auch

- [Für KI](/de/guide/smart-components/ai/) – Abschnitt `ai_guidance` des Manifests.
- [Für KI](/de/guide/smart-components/ai/#regeln-für-die-bearbeitung) – Regeln für KI bei Smart-Components.
- [Wie wird der Projekt](/de/guide/connection/updating/#ein-projekt-aktualisieren) aktualisiert – Aktualisierung des Projekts über den Protokoll.
- [Wie das Framework sich selbst überprüft](/de/guide/standards/framework-checks/), [Wie das Projekt die Nutzung des Frameworks überprüft](/de/guide/standards/project-checks/) — Prüfungen des Frameworks und des Projekts.

## Weitere Kapitel

- Wie Sie ein Release festlegen und aktualisieren und wo Sie die Änderungen nachlesen, erfahren Sie unter [Eine Releaseversion festlegen](/de/guide/connection/versions/) und [Das Projekt aktualisieren](/de/guide/connection/updating/#ein-projekt-aktualisieren).
- Tokens, Farbrollen, Kontrast – [Design-Tokens](/de/guide/colour/design-tokens/), [Farbrollen](/de/guide/colour/colour-roles/) und [Kontrast](/de/guide/colour/contrast/).
- Hintergründe – [Hintergründe](/de/guide/colour/surfaces/): Hintergründe werden je nach Ort (Seite, Bereich, Karte, Popup, umgekehrt) ausgewählt; über dem Ort – ausschließlich halbdurchsichtige Schichten, ausgewählt – `--sf-primary-container`; Schatten der Orte – [Oberfläche und Schatten](/de/guide/colour/elevation/).
- Skalenträger, Fokus, Richtung, Sprache – [Skalenträger](/de/guide/size-and-type/size-ladder/), [Fokus](/de/guide/size-and-type/focus/)–[Schnittstelle](/de/guide/size-and-type/language/); Standardgeometrie – [Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung).
- Zusammensetzung Rezept und Komposition – [Vorlagen und Komposition](/de/guide/layouts/)
- Manifest, Prüfungen und AI-Regeln für Smart-Components – [Komponentenordner und Manifest](/de/guide/smart-components/folder/), [Prüfungen](/de/guide/smart-components/quality/) und [für AI](/de/guide/smart-components/ai/#regeln-für-die-bearbeitung).
