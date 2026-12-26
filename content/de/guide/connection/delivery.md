---
title: "Distribution und Release"
description: "Das Framework wird in einem gemeinsamen Quellrepository entwickelt: `ui-source`."
---

# Distribution und Release

Ein Projekt bindet die fertigen Dateien eines Releases ein. Dieser Abschnitt erklärt, wie aus dem Quellcode die Distribution entsteht, was Release und Release-Eintrag bezeichnen, wie der Release als npm-Paket erscheint und warum sich der Branch `main` dafür nicht eignet.

## Quellcode und fertige Dateien

Das Framework wird im Quellrepository `ui-source` entwickelt. Das Build-Werkzeug `ui-builder` erzeugt die Distribution aus einer festgelegten Quellrevision. Produktpakete entstehen mit demselben Werkzeug aus dem Komponentenordner des Produkts auf Basis einer festgeschriebenen Framework-Revision (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)).

| Repository | Inhalt | Stammordner der Dateien |
| :--- | :--- | :--- |
| `ui` (Framework) | Kern, Tokens, Hilfsklassen, reguläre Komponenten, Smart-Komponenten, Loader und Laderegeln | `distr/` |

`ui` ist ein **generiertes** Repository. Korrigieren Sie Fehler im Quellcode und bauen Sie die Distribution neu. Auch manuelle Anpassungen in `distr/` im eigenen Projekt gehen beim nächsten Update ohne Hinweis verloren.

Im Projekt benötigen Sie das Build-Werkzeug nicht. Jeder statische Webserver und jedes CDN kann die fertigen CSS-, JavaScript-, Schrift- und JSON-Dateien ausliefern. Stylesheets und Skripte der Module gibt es minifiziert (`<Name>.min.css`, `<Name>.min.js`), wie der Loader sie standardmäßig lädt, und in lesbarer Form zur Fehlersuche (siehe [Minifizierte Dateien](/de/guide/connection/loader/#minifizierte-dateien)). Im Repository `ui` liegt neben jeder Datei eine gzip-Kopie `.gz` für Server, die vorkomprimierte Dateien ausliefern können. Das kleinere npm-Paket enthält weder `.gz`-Kopien noch lesbare Moduldateien (siehe [npm-Paket](#npm-paket)).

## Release und Release-Eintrag

Smart-Komponenten verwenden für die Darstellung die Klassen der regulären Komponenten und leiten sich von einer Basisklasse aus Core ab (siehe [Komponentenordner und Manifest](/de/guide/smart-components/folder/)). Deshalb wird die gesamte Distribution als **Release** gemeinsam geprüft und veröffentlicht. Ein Projekt schreibt einen einzigen Release für Core und Smart-Komponenten fest.

Ein Release entspricht einem Build-Commit in `ui`. Seine Kennung enthält die ersten zwölf Zeichen des Commit-Hashes:

| Merkmal | Wert für Release `ui-87018fb0417e` |
| :--- | :--- |
| Release-Kennung | `ui-87018fb0417e` |
| Vollständiger Commit von `ui` (eigene Kopie der Distribution und Festschreibung im Projekt) | `87018fb0417e44798c45131c1a679827e6b441eb` |
| Version des npm-Pakets `@simai-studio/ui` (CDN-Adresse) | `5.20261213.2224` |
| Quellcommit von `ui-source` (`framework.lock.json` des Pakets) | `39688984276b8cce34ef32fbf382f658c6909503` |
| Commit des Build-Werkzeugs `ui-builder` | `3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` |
| Release-Eintrag | `contracts/releases/ui-87018fb0417e.lock.json` im Repository `ui`, hinzugefügt mit Commit `27bb15097d45e54650b6782e134a3e1c380eafb2` |
| Für diesen Release gebautes Produktpaket `pro` | Quelle: `simai/ui-pro`, Commit `cfaab360bb397013e3eadec139b60b9d9b9f14e4` (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)) |

**Die Release-Kennung ist kein Git-Tag.** Releases haben keinen Tag (im Release-Eintrag ist `tag` gleich `null`). Eine Adresse der Form `simai/ui@ui-87018fb0417e` existiert daher nicht. Für die eigene Kopie verwenden Sie den vollständigen Commit, für CDN-Adressen die npm-Paketversion des Releases (siehe [npm-Paket](#npm-paket)).

Für jeden Release enthält `ui/contracts/releases/` einen **Release-Eintrag** unter `ui-<Revision>.lock.json` (Schema `contracts/schema/framework-release-lock.v2.schema.json`). Er nennt die Release-Revision, den letzten schreibenden Commit für jeden Teil der Distribution (`distr` und `distr/smart`), die Revisionen des Quellcodes und des Build-Werkzeugs sowie die Prüfsummen der Archive. Damit lässt sich belegen, dass die Dateien auf dem Server genau dem geprüften Release entsprechen.

**Der Release-Eintrag folgt auf den Release-Commit.** Ein eigener Commit in `ui` legt ihn an. Im Release-Commit existiert `contracts/releases/ui-<Revision>.lock.json` noch nicht. Lesen Sie den Eintrag deshalb im aktuellen Branch `main` des Repositorys `ui`. Dort finden Sie auch frühere Einträge.

**Reihenfolge der Releases.** Der Eintrag enthält kein Datum, und die Kennungen sind Hashes ohne erkennbare Zeitfolge. Sortieren Sie nach den Commits, mit denen die Einträge hinzugefügt wurden, neueste zuerst:

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

Die wichtigsten Felder im Release-Eintrag:

| Feld im Eintrag | Inhalt |
| :--- | :--- |
| `compatibility_id` | Release-Kennung `ui-<Revision>` |
| `runtime_sources.core.commit` | Vollständiger Commit von `ui`. Er bestimmt den Stand der eigenen Kopie und sein Zeitstempel bestimmt die npm-Paketversion. |
| `runtime_sources.core.tag` | `null`: Der Release hat keinen Git-Tag. |
| `runtime_sources.core.runtime_tree` | Git-Tree-ID des Verzeichnisses `distr/` in diesem Commit |
| `runtime_sources.core.archive_sha256` | SHA-256-Prüfsumme des Archivs `git archive --format=tar <Commit> distr` |
| `runtime_sources.smart` | Entsprechende Angabe für `distr/smart/` |
| `build_inputs.source.commit` | Vollständiger Commit von `ui-source`, aus dem der Release gebaut wurde. Das Paket schreibt ihn über `framework.lock.json` fest (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)). |
| `build_inputs.builder.commit` | Commit von `ui-builder`, mit dem der Release gebaut wurde |

**Release-Dateien abrufen.** Entnehmen Sie dem Repository `simai/ui` das Verzeichnis `distr/` beim vollständigen Release-Commit und gleichen Sie es mit dem Release-Eintrag ab:

```bash
git archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# entspricht runtime_sources.core.archive_sha256
git rev-parse 87018fb0417e44798c45131c1a679827e6b441eb:distr
# entspricht runtime_sources.core.runtime_tree
```

Die Nummer in `VERSION` erleichtert die Orientierung in der Änderungsliste. Maßgeblich für die Kompatibilität ist die Release-Kennung.

Jeder **Build eines Produktpakets** erhält einen Paketnachweis mit den Prüfsummen der Paketdateien und dem Framework-Release, auf dem das Paket gebaut und geprüft wurde. Grundlage ist dieselbe Framework-Quellrevision, aus der dieser Release entstanden ist (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)).

## npm-Paket

Jeder Release erscheint als npm-Paket [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui). Für die CDN-Einbindung liefern jsDelivr und unpkg die Dateien dieses Pakets unter Adressen mit der jeweiligen Paketversion aus.

| CDN | Adresse des Verzeichnisses `distr/` im Release `ui-87018fb0417e` |
| :--- | :--- |
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` |

Die Verzeichnisadresse wird als `window.sfPath` gesetzt. Darin liegen das Stylesheet und das Skript des Kerns unter `core/css/core.css` und `core/js/core.js` (siehe [Reihenfolge der Einbindung](/de/guide/connection/project-setup/#reihenfolge-der-einbindung)).

**Paketversion.** Sie ergibt sich nach der Regel `5.<Jahr><Monat><Tag>.<Stunden><Minuten>` aus Datum und Uhrzeit des Release-Commits in UTC. Der letzte Teil hat keine führenden Nullen: Aus 09:05 UTC wird `905`, aus 15:59 UTC wird `1559`. Der Commit bestimmt den Release, die Version dient als seine Adresse in npm. Welcher Release einer Version entspricht, steht im Feld `simai` der Paketdatei `package.json`:

```bash
npm view @simai-studio/ui@5.20261213.2224 simai
# { release: 'ui-87018fb0417e', commit: '87018fb0417e44798c45131c1a679827e6b441eb' }
```

**Paketinhalt.** Das Paket enthält das Release-Verzeichnis `distr/` mit zwei Unterschieden zum Repository `ui`. Der Kern (`distr/core/`) liegt vollständig in lesbarer und minifizierter Form vor. Module für Hilfsklassen, reguläre Komponenten und Smart-Komponenten gibt es nur minifiziert (`<Name>.min.css`, `<Name>.min.js`). Kopien mit der Endung `.gz` fehlen. Der Loader lädt Module standardmäßig minifiziert. Auch die Fehlersuche funktioniert: Fehlt eine lesbare Moduldatei, verwendet er die minifizierte. Lesbare Module erhalten Sie in der vollständigen Distribution im Repository `ui` (siehe [Minifizierte Dateien](/de/guide/connection/loader/#minifizierte-dateien)). Neben `distr/` liegt `package-manifest.json` mit Release, Commit, Version und SHA-256-Prüfsumme jeder Paketdatei im Format `sha256-…` für das Attribut `integrity`.

**Fordern Sie eine Version erst beim CDN an, wenn npm sie auflistet.** jsDelivr speichert die Antwort `404` im Cache. Die Adresse liefert dann auch nach Veröffentlichung des Pakets keine Dateien aus. Prüfen Sie zuerst die Veröffentlichung mit `npm view @simai-studio/ui versions`.

Die eigene Kopie beziehen Sie anhand des vollständigen Release-Commits aus dem Repository `simai/ui`. Es enthält das komplette Verzeichnis `distr/` mit lesbaren Moduldateien und `.gz`-Kopien (siehe [CDN oder eigene Kopie](/de/guide/connection/project-setup/#cdn-oder-eigene-kopie)).

## Welche Pakete zu einem Release passen

SIMAI Pro wird für einen bestimmten Framework-Release gebaut. Die Zuordnung steht in [releases.json](https://github.com/simai/ui-pro/releases/download/package-index/releases.json). Unter `by_framework` sind die Pakete für jeden Release aufgeführt, die neuesten zuerst. Unter `packages` hat jedes Paket eine lesbare Version der Form `1.20261030.1242`, an der sich der neuere Stand erkennen lässt. Festgeschrieben wird das Paket über den Code `pro-<12>`.

## Warum `main` und `latest` keinen Release festschreiben

Der Branch `main` und die Adresse `latest` verweisen auf den aktuellen Stand des Repositorys. Schon morgen können dort andere Dateien liegen. Ein Projekt mit Verweis auf `main` kann so unbemerkt einen Build laden, der für dieses Projekt weder veröffentlicht noch mit seinen Seiten geprüft wurde.

Für den Produktivbetrieb schreiben Sie die Framework-Adresse immer auf einen Release fest: mit dem vollständigen Commit für eine eigene Kopie oder der genauen npm-Paketversion für das CDN. Auch das npm-Tag `latest` schreibt keinen Projekt-Release fest. Der Nachweis eines eingebundenen Produktpakets muss denselben Framework-Release nennen.
