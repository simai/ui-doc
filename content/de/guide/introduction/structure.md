---
title: "Aufbau des Frameworks"
description: "Das Framework wird zentral entwickelt und den Projekten als fertige Distribution bereitgestellt."
---

# Aufbau des Frameworks

Quellcode, Distributionen, Releases, Produktpakete, Loader und Dokumentation bilden zusammen das Framework. Dieser Abschnitt erklärt, woraus die einzelnen Teile bestehen und wie sie zusammenhängen.

## Quellcode und Distributionen

Das Framework wird zentral entwickelt und den Projekten als fertige Distribution bereitgestellt.

|Repository|Aufgabe|Manuell bearbeitet?|
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) |Quellcode für Core, Loader, Hilfsklassen, Komponenten, Smart-Komponenten und Host-Ports einschließlich Verträgen und Tests|Ja. Nur hier wird die Implementierung geändert.|
| [`simai/ui-builder`](https://github.com/simai/ui-builder) |Reproduzierbarer Build von Distributionen und Paketen aus dem Quellcode mit `sf-build` (siehe [Ein Paket bauen: `sf-build`](#ein-paket-bauen-sf-build))|Ja|
| [`simai/ui`](https://github.com/simai/ui) |Framework-Distribution mit Kern, Loader, Hilfsklassen, Komponenten, Smart-Komponenten und Laderegeln im Verzeichnis `distr/`|Nein. Wird generiert.|
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) |Derselbe Release als npm-Paket für die Einbindung vom CDN. Enthält den vollständigen Kern und die Module in minifizierter Form. Siehe [npm-Paket](/de/guide/connection/delivery/#npm-paket).|Nein. Wird aus `ui` veröffentlicht.|
| [`simai/ui-doc`](https://github.com/simai/ui-doc) |Öffentliche Dokumentation|Ja|

Die Distribution `ui` enthält alles, was die Seite benötigt. **Core** (`distr/core`) umfasst die Kernstile, Tokens, Farbschemata, den Loader und die gemeinsame Basis für Smart-Komponenten (`core/js/smart-base.js`). Alle Smart-Komponenten einer Seite verwenden dieselbe Basis. Daneben liegen Hilfsklassen (`distr/utility`), Komponenten (`distr/component`), Laderegeln (`distr/rule`) und Smart-Komponenten (`distr/smart`). Smart-Komponenten setzen Core voraus.

Die Distribution `ui` wird ausschließlich aus dem Quellcode gebaut. Der nächste Build würde manuelle Änderungen an den erzeugten Dateien überschreiben.

Jeder Release von `ui` wird auch als npm-Paket `@simai-studio/ui` veröffentlicht. Die Paketversion leitet sich aus dem Zeitstempel des Release-Commits ab. Der Release legt den Commit fest. Siehe [npm-Paket](/de/guide/connection/delivery/#npm-paket).

Smart-Komponenten, die nur ein Produkt benötigt, verwaltet und verteilt dieses Produkt selbst. Sie gehören zu den [Komponentenpaketen für Produkte](#komponentenpakete-für-produkte).

## Release

Die Distribution `ui` wird in **Releases** veröffentlicht. Jeder Release ist ein gemeinsam geprüfter Build von Kern, Hilfsklassen, Komponenten und Smart-Komponenten. Er hat einen Bezeichner der Form `ui-<Revision>`, dessen Revision aus den ersten zwölf Zeichen des Build-Commits in `ui` besteht, sowie einen Release-Eintrag `contracts/releases/ui-<Revision>.lock.json`. Der Bezeichner ist kein Git-Tag. Für URLs und das Festschreiben im Projekt verwenden Sie den vollständigen Commit aus dem [Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag).

Das Projekt schreibt den gesamten Release fest. Der Branch `main` und die Angabe `latest` können sich jederzeit ändern. Siehe [Was ist eine Distribution?](/de/guide/connection/delivery/), [Release festschreiben](/de/guide/connection/versions/) und [Projekt aktualisieren](/de/guide/connection/updating/#ein-projekt-aktualisieren).

## Komponentenpakete für Produkte

**Jede Komponente wird bei ihrem Anbieter gepflegt.** Das Framework enthält projektübergreifend einsetzbare Komponenten. Erweiterte Smart-Komponenten für Verwaltung und Gespräche, die mehrere SIMAI-Produkte gemeinsam nutzen, liegen im öffentlichen Repository `simai/ui-pro` (SIMAI Pro). Die Produkte erhalten sie als Build. Ein solches Set heißt **Produktpaket**. Das aktuelle Paket `pro` enthält die Verwaltungselemente `sf-table`, `sf-data-view`, `sf-property-view` und `sf-admin-menu`, die Gesprächselemente `sf-chat-window`, `sf-thread-list`, `sf-message-log`, `sf-chat-message`, `sf-chat-composer` und `sf-chat-interlocutor` sowie die E-Mail-Editor-Bausteine `sf-mail-*` und `sf-content-editor`. Sie sind in der Referenz der Smart-Komponenten beschrieben. Die Änderungsbestätigung `sf-confirm-change` ist Bestandteil des Frameworks selbst. Der Paketquellcode liegt im Ordner `components` des öffentlichen Repositorys `simai/ui-pro`. Für das Paket gilt wahlweise die PolyForm Small Business 1.0.0 oder die PolyForm Noncommercial 1.0.0. Eine kommerzielle SIMAI-Lizenz ist auf Anfrage erhältlich. Als Teil von Larena wird das Paket unter der Larena-Lizenz verwendet. Das Paket entspricht dem Standard `simai.component-package` (siehe [Komponentenpaket (`simai.component-package`)](/de/guide/standards/map/#komponentenpaket-simai-component-package)) und nutzt nur die vorgesehenen Erweiterungspunkte (siehe [Grundsätze](/de/guide/introduction/principles/), Punkt 8). Die aktuelle Fassung 1.1.1 schreibt das Manifestschema 2.5.0 fest. Die frühere Fassung 1.0.0 verwendete bei gleichen Anforderungen das Schema 2.2.0.

Das Paket hieß früher `larena`. Bis zum 1. Januar 2027 akzeptiert der Loader `SF_BOOT_CONFIG.packages.larena` als Deklaration für `pro` mit derselben Basis und denselben Regeln. Jede Verwendung wird in `SF.deprecations` erfasst. Dieselben Builds finden sich unter dem früheren Namen in den Releases `larena-<12>` des Repositorys `simai/larena-ui`.

Aufbau eines Produktpakets:

- **Quellverzeichnis.** Das Paket liegt im UI-Repository des Produkts, entweder an der Wurzel oder in einem Unterordner. Die Struktur entspricht dem Framework-Quellcode. Unter `src/smart/<Ordner>/` liegt für jede Komponente ein Ordner mit Einstiegspunkt `index.js`, Laderegel `rule.js`, Manifest `smart.manifest.json`, Vorlagen und Stilen. Siehe [Ein Ordner pro Komponente](/de/guide/smart-components/folder/#aufbau-des-komponentenordners). Die Pakettests liegen unter `tests/`. Der Build übernimmt nur `src/`, `tests/` und `docs/` aus dem Paketordner. Ein vollständiges Paket mit einer Komponente sieht so aus:

  ```text
  acme-ui/
    framework.lock.json              Revision Framework, an die das Paket gebunden ist
    sf-build.config.json             Build-Einstellungen
    src/smart/acme-counter/
      index.js                       Komponentenklasse
      rule.js                        Laderegel
      smart.manifest.json            Manifest
      js/templates/default.js        integrierte Vorlage
      js/templates/default.css       Stile der Vorlage
    tests/acme-counter.test.mjs      Pakettests
  ```

  Die einzelnen Dateien werden im weiteren Verlauf dieser Seite sowie unter [Komponentenordner und Manifest](/de/guide/smart-components/folder/) und [Komponentenordner und Manifest](/de/guide/smart-components/folder/) erläutert.
- **Imports und Stile.** Wie die Framework-Komponenten importiert die Paketkomponente Framework-Code über relative Pfade. Die Basisklasse ist der Standardexport von `smart-base`, die übrigen Importe sind benannte Exporte:

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  Die Schreibweise `import {SfBaseElement} from '../../core/js/smart-base'` funktioniert nicht. Der Build läuft durch, aber die Klasse ist im Modul nicht definiert und das Element wird nicht registriert. Beim Build liegt das Paket über den Framework-Quellen, sodass die relativen Pfade aufgelöst werden. Die Module der gemeinsamen Basis – `lit` samt Direktiven sowie `smart-base`, `page-language`, `position` und `control-spacing` – werden nicht in die Komponentendatei aufgenommen. Auf der Seite bezieht die Komponente sie aus der [gemeinsamen Smart-Komponenten-Basis](/de/guide/connection/loader/#gemeinsame-basis-der-smart-komponenten). Andere Importe sind in der gebauten Komponentendatei enthalten.

  Die Stile der Komponente liegen neben ihrer Vorlage (`js/templates/default.css`). Die Vorlage importiert sie (`import './default.css'`), und die Laderegel deklariert `css: true`. Der Build erzeugt daraus `<Ordner>/css/<Ordner>.css`. Verwenden Sie wie die Smart-Komponenten des Frameworks die Kaskadenebene `@layer sf.components` für die Gestaltung und `@layer sf.states` für Zustände. Siehe [Kaskadenebenen](/de/guide/colour/cascade-layers/).
- **Gebundene Framework-Revision.** Die Datei `framework.lock.json` im Paketstamm legt die exakte Revision des Framework-Quellcodes fest. Das Paket verwendet Basisklasse, Hilfsmodule und Feldrenderer aus genau dieser Revision. Es darf Framework-Dateien ergänzen, aber keine ersetzen.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "39688984276b8cce34ef32fbf382f658c6909503"
    }
  }
  ```

  `schema` muss exakt diesen Wortlaut haben. `source.repository` ist immer `simai/ui-source`. `source.revision` ist der vollständige Quellcommit, aus dem der gewählte Framework-Release gebaut wurde (Feld `build_inputs.source.commit` im [Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag); im Beispiel ist dies die Revision von `ui-87018fb0417e`). `package` ist optional und muss, falls vorhanden, mit dem Paketnamen im Build übereinstimmen. Andere Felder liest der Build nicht.
- **Komponentenregel.** Die Datei `src/smart/<Ordner>/rule.js` deklariert genau eine Regel `cl-<Ordner>` als einfache Daten, ohne reguläre Ausdrücke, Funktionen oder das Feld `package`:

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  In `relation` stehen alle Framework-Elemente, die die Komponente rendert: Smart-Komponenten (`cl-icons` für das Tag `<sf-icon>`) und klassenbasierte Komponenten aus ihrer Vorlage (`buttons` für `sf-button`, `icons` für die Klassen `sf-icon`). Der Regelname steht im Feld `name` von `distr/rule/rule.json` des Releases. Ohne die Abhängigkeit laden die Stile nur dann, wenn die klassenbasierte Komponente bereits anderweitig auf der Seite vorkommt. Auf einer leeren Seite bleiben die Schaltflächen des Pakets dann ungestaltet.

  `sf-build package` und `sf-build verify package` warnen beim Build vor jedem verwendeten Framework-Element ohne Abhängigkeit zu seiner Regel und nennen die fehlende Abhängigkeit. Dazu zählen Tags in Vorlagen, Elemente aus `createElement` oder `SF.create` und Beschreibungen aus `component: {type: …}`. Wenn die Komponente ein Element selbst über `SF.Loader.ensureSmartElementLoaded` lädt, folgt keine Warnung. Eine solche Warnung bricht den Build nicht ab.

  Aus diesen Dateien erzeugt der Build die gemeinsame Regeldatei des Pakets. Siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete).
- **Elementnamen.** Neue Paketelemente tragen das Präfix ihres Anbieters anstelle von `sf-`, etwa `shop-catalog` statt `sf-catalog`. Der Loader lädt jedes in einer Paketregel deklarierte Tag. Ein Tag ohne das Präfix `sf-` kann nur über eine Paketregel registriert werden. So bleiben die Framework-Namen reserviert. Wird eine vorhandene Komponente aus dem Framework in ein Paket verschoben, behält sie ihren Namen mit `sf-`. Siehe [Komponentenpaket (`simai.component-package`)](/de/guide/standards/map/#komponentenpaket-simai-component-package). Deshalb heißen die Elemente des Pakets `pro` weiterhin `sf-table`, `sf-data-view`, `sf-property-view` und `sf-admin-menu`. Benennen Sie den Ordner einer neuen Komponente wie ihr Tag, einschließlich Anbieterpräfix (`acme-counter`). Die nach dem Ordner benannte Paketregel (`cl-acme-counter`) kollidiert dann nicht mit Framework-Regeln.
- **Tests.** `sf-build` führt die Pakettests nicht aus. Prüfen Sie das Paket vor dem Einsatz mit den eigenen Tests und Browsertests sowohl auf der festgeschriebenen Revision als auch auf dem Build. Der Baum `wave-1/overlay` im Build-Arbeitsverzeichnis bleibt mit `--workspace` und `--keep-workspace` erhalten (siehe [Ein Paket bauen: `sf-build`](#ein-paket-bauen-sf-build)). Dort liegen die Framework-Quellen mit `src/`, `tests/` und `docs/` des Pakets. Tests verwenden dieselben Pfade wie die Framework-Tests. Schreiben Sie die Tests als `tests/*.test.mjs` für den integrierten Node.js-Test-Runner. Führen Sie sie in `wave-1/overlay` aus und wählen Sie die Dateien unter `tests/` explizit anhand ihres gemeinsamen Präfixes, etwa mit `node --test tests/acme-*.test.mjs`. `node scripts/sf-contract.mjs build` prüft dort die Paketmanifeste. Exitcode 0 bedeutet, dass alle Manifeste dem Schema entsprechen. Der Build installiert die Abhängigkeiten bereits in `wave-1/overlay`. Tests und `sf-contract` können dort ohne weitere Installation laufen. Der kürzeste Pakettest prüft das Manifest:

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter declares its tag', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```
- **Build.** Das Framework-Werkzeug `sf-build` (Repository `ui-builder`; siehe [Ein Paket bauen: `sf-build`](#ein-paket-bauen-sf-build)) legt den Paketordner über die festgeschriebene Quellrevision und baut das Paket zweimal. Beide Ergebnisse müssen Byte für Byte übereinstimmen. Das Verzeichnis `smart/` enthält einen Ordner je Komponente mit `<Ordner>/js/<Ordner>.js` und, falls die Komponente Stile hat, `<Ordner>/css/<Ordner>.css`. Daneben liegen die minifizierten Dateien `.min.js` und `.min.css`, die der Loader standardmäßig verwendet. Die Regeln des Pakets stehen in `rule.js`. Bearbeiten Sie die generierten Dateien nicht manuell.
- **Auslieferung.** Das Produkt übernimmt das gebaute Verzeichnis `smart/` und liefert es mit genau dem Framework-Release aus, gegen den das Paket gebaut wurde. Die gebauten Dateien werden weder in Git noch in einem separaten Build-Repository gespeichert. Der Build von `pro` kommt mit der Larena-Distribution oder einem Release des Quellrepositorys `simai/ui-pro`. Der Build-Nachweis nennt den erforderlichen Framework-Release (siehe [Vorgefertigter Release des Pakets `pro`](#vorgefertigter-release-des-pakets-pro)). Die Seite deklariert das Paket unter dem Produktnamen für den Loader: `SF_BOOT_CONFIG.packages.<Name> = {base: '<Pfad>/smart'}`. Der Loader lädt die Regeldatei `<base>/rule.js` selbst (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)). Den Pfad `base` liefert das Deployment: Das Skript legt `smart/` unter einem Pfad mit der Paketrevision aus dem Nachweis (`package_source.revision`) ab und trägt ihn in die Seiteneinstellung oder die Vorlage ein, die `SF_BOOT_CONFIG` ausgibt. So ändern sich Pfad und Nachweis gemeinsam.
- **Build-Nachweis.** Jeder Paketbuild enthält einen Nachweis, anhand dessen das Projekt die konkrete Version festschreibt. Die Felder werden im Folgenden beschrieben.
- **Lizenz.** Paketkomponenten werden unter der Lizenz ihres Produkts verteilt. Für das Framework (`ui`) gilt die Apache-2.0-Lizenz. Siehe [Grundsätze](/de/guide/introduction/principles/).

Der **Build-Nachweis des Pakets** ist die Datei `package-receipt.json`. Die Formatkennung `simai.framework.product-package-receipt` steht im Feld `schema_id` (nicht `schema`), die Hauptversion in `schema_version`. Der Nachweis dokumentiert, was mit welcher Grundlage und welchen Werkzeugen gebaut wurde und mit welchem Ergebnis:

|Feld|Inhalt|
|:---|:---|
| `package` |Paketname|
| `loader` |Deklaration des Pakets auf der Seite: `SF_BOOT_CONFIG.packages.<Name>.base`, Verzeichnis `smart` und Regeldatei `smart/rule.js`|
| `package_source` |Repository, Revision und Pfad des Paketordners sowie dessen Git-Tree|
| `licence` |Paketlizenz `{ref}`: Feld `license` aus `package.json` im Paketordner der gebauten Revision. Zulässig sind ein SPDX-Bezeichner, `LicenseRef-…` oder ein SPDX-Ausdruck. Das Paket `pro` verwendet `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`. Fehlt `package.json` oder `license` oder ist `UNLICENSED` gesetzt, wird kein Nachweis ausgestellt.|
| `framework` |Framework-Quellrevision und daraus gebauter Release `ui-<Revision>` (`null`, falls kein entsprechender Release existiert)|
| `builder` |Revision des Build-Werkzeugs und Angabe, ob der Arbeitsbaum sauber war|
| `node` |Beim Build verwendete Node.js-Version|
| `output` |Anzahl der Dateien, Prüfsumme der vollständigen Dateiliste (`manifest_sha256`), Name und Prüfsumme des Archivs `package-<Name>.tar` (`archive_sha256`)|
| `required_files` |Erforderliche Dateien: Regeldatei, Skript pro Komponente und die in den Regeln deklarierten Stile, jeweils mit SHA-256 und Dateigröße|
| `inventory` |Anzahl der Komponenten und Regeln. Für jedes Tag: Regel, Ordner, vorhandene JS- und CSS-Dateien sowie Abhängigkeiten|
| `package_reference` |Abgleich mit den Paketangaben im Framework-Release: Das Objekt `{path, release, status}` enthält in `status` einen der Werte `agrees`, `absent`, `no-release` oder `not-checked`. `absent` ist bei neuen Paketen üblich, die der Framework-Release noch nicht beschreibt. Der Build gibt dann nur eine Warnung aus.|
| `files` |SHA-256 und Größe jeder Paketdatei|
| `claims` |`production_ready: false`: Der Build-Nachweis bescheinigt keine Freigabe für den Produktivbetrieb|

Der Befehl `sf-build package` baut das Paket zweimal, stellt den Nachweis aus und legt das gebaute Verzeichnis `smart/`, die Datei `package-receipt.json` und das deterministische Archiv `package-<Name>.tar` im Ausgabeverzeichnis ab. Siehe [Ein Paket bauen: `sf-build`](#ein-paket-bauen-sf-build).

Beachten Sie dabei:

- Nur wenn der Build die Prüfung besteht und beide Durchläufe Byte für Byte übereinstimmen, wird ein Nachweis ausgestellt.
- Mit `--ui` wird das Paket zusätzlich gegen den Framework-Release geprüft. Jede Abhängigkeit einer Paketregel muss zu einer Paket- oder Release-Regel führen, kein Paket-Tag darf mit einem Framework-Tag kollidieren, und die Paketbeschreibung im Release (`distr/core/contracts/packages/<Name>.package.json`) muss, falls vorhanden, mit den Paketregeln übereinstimmen. Eine fehlende Beschreibung führt zu einer Warnung.
- Das Projekt schreibt Framework-Release und Paket gemeinsam fest (siehe [Release festschreiben](/de/guide/connection/versions/)). Es übernimmt `package`, `package_source.revision`, `framework.release`, `output.manifest_sha256` (oder `output.archive_sha256`) und die Prüfsummen `required_files` aus dem Nachweis. Die Projektprüfung vergleicht die vom Server ausgelieferten Dateien mit diesen Angaben.
- Um ein Paket auf einen neuen Framework-Release umzustellen, veröffentlichen Sie zuerst den Framework-Release. Richten Sie danach `framework.lock.json` des Pakets auf die entsprechende Quellrevision aus, führen Sie die Pakettests aus und bauen Sie das Paket erneut. Dabei entsteht ein neuer Build-Nachweis.

Host-Ports und ihre Testpakete, Feldrenderer sowie Teile des Kompositionseditors verbleiben im Framework. Produktkomponenten greifen über den öffentlichen [Port](/de/guide/smart-components/data/#port) auf Daten zu. Das Projekt implementiert und prüft seinen Host anhand des offenen Vertrags. Siehe [Ports und Testsammlungen](/de/guide/standards/ports/).

### Ein Paket bauen: `sf-build`

**`sf-build`** baut das Framework und seine Komponentenpakete. Das Werkzeug liegt im Repository `ui-builder` und bietet eine Kommandozeile (`bin/sf-build.js`) und eine Node.js-API (`libs/api.js`). Die Kommandozeile liest die Parameter ein und ruft dieselben API-Funktionen auf. Beide Wege liefern dasselbe Ergebnis.

**Zugriff.** Die Repositorys `ui-builder` und `ui-source` sind ebenso wie die Distribution `ui` öffentlich und stehen unter Apache 2.0. Für einen Paketbuild benötigen Sie beide Arbeitskopien (siehe „Voraussetzungen“ weiter unten). Ab Release `ui-82fc0ba882ba` können Sie Pakete aus den öffentlichen Quellen bauen, da die benötigten Revisionen in `simai/ui-source` vorliegen. Frühere Quellrevisionen liegen in einem geschlossenen historischen Archiv. Für diese Releases benötigen Sie vom Framework-Team Zugang zum Archiv.

`sf-build` prüft Paketstruktur, Regeln, Reproduzierbarkeit und Build-Nachweis. Die Pakettests prüfen die Manifeste der Komponenten gegen das vom Paketstandard vorgegebene Schema 2.5.0 (Anforderung `manifest-conforms`; siehe [Komponentenpaket (`simai.component-package`)](/de/guide/standards/map/#komponentenpaket-simai-component-package)).

**Befehle**

|Befehl|Funktion|Ausgabe in `--out`|
|:---|:---|:---|
| `sf-build package` |Baut das Paket zweimal auf Basis der in `framework.lock.json` festgeschriebenen Framework-Revision, vergleicht die Builds und stellt den Build-Nachweis aus| `smart/…`, `package-receipt.json`, `package-<Name>.tar` |
| `sf-build framework` |Baut Core, Komponenten, Hilfsklassen und Smart-Komponenten zweimal aus der Arbeitskopie von `ui-source` und vergleicht die Builds|`core/`, `component/`, `utility/`, `smart/` und der Bericht `build-report.json`|
| `sf-build verify package`, `sf-build verify framework` |Nur doppelter Build und Vergleich|Keine Ausgabe. Mit `--workspace` bleiben beide Builds erhalten.|
| `sf-build receipt --report <report.json>` |Erstellt anhand des Prüfberichts den Nachweis für einen bereits geprüften Paketbuild|Mit `--out` dieselbe Ausgabe wie bei `sf-build package`|

`sf-build --help` listet alle Optionen auf. Zu den wichtigsten gehören `--config`, `--name`, `--package-root`, `--package-revision`, `--package-repository`, `--ui-source`, `--ui`, `--out`, `--replace-out`, `--workspace`, `--keep-workspace` und `--json`.

**Konfigurationsdatei `sf-build.config.json`**

Das Produkt legt die Datei `sf-build.config.json` neben dem Paketordner oder im Repository-Stamm ab (Format `simai.sf-build.config`, Schemadatei `schemas/sf-build.config.v1.schema.json` in `ui-builder`). Das folgende Beispiel baut das Paket `acme` aus dem Ordner `resources/ui`:

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

|Feld|Pflichtfeld|Festlegung|
|:---|:---|:---|
| `schema` |Ja|Formatname `simai.sf-build.config` einschließlich Versionskennung wie im Beispiel (siehe [Namen und Versionen](/de/guide/standards/map/#namen-und-versionen))|
| `package.name` |Ja|Paketname: Schlüssel in `SF_BOOT_CONFIG.packages` und Name, den die Regeldatei registriert. Er beginnt mit einem Kleinbuchstaben und enthält nur lateinische Kleinbuchstaben, Ziffern und Bindestriche.|
| `package.kind` |Ja|Paketart: `components` steht für ein Komponentenpaket|
| `package.path` |Nein|Paketordner mit `framework.lock.json` und `src/smart/<Ordner>/`. Standardmäßig das Verzeichnis der Konfigurationsdatei|
| `package.revision` |Nein|Zu bauender Commit des Paketrepositorys. Standard: `HEAD`. Der Build liest ausschließlich Dateien aus dem Commit.|
| `package.repository` |Nein|Repository-Kennung für den Nachweis, zum Beispiel `simai/acme`. Standardmäßig aus dem GitHub-Remote `origin` abgeleitet|
| `framework.source` |Nein|Arbeitskopie von `ui-source`, die die im Paket unter `framework.lock.json` festgeschriebene Revision enthält|
| `framework.ui` |Nein|Arbeitskopie von `ui`. Der Nachweis nennt den Release zur festgeschriebenen Revision und gleicht das Paket damit ab. Die Suche berücksichtigt die Release-Einträge im Arbeitsbaum. Verwenden Sie deshalb einen Commit, der den Eintrag enthält, beispielsweise den aktuellen Stand des Branches `main`. Siehe [Release und Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag).|
| `out` |Nein|Ausgabeverzeichnis|
| `workspace` |Nein|Neues Arbeitsverzeichnis für beide Builds, außerhalb von `ui-builder`, dem gesamten Paketrepository und `ui-source`. Standardmäßig ein temporäres Verzeichnis|

Für die Konfigurationsdatei gelten folgende Regeln:

- Das Schema lehnt zusätzliche Felder ab.
- Relative Pfade beziehen sich auf das Verzeichnis der Konfigurationsdatei.
- Kommandozeilen- und API-Parameter haben Vorrang vor den Umgebungsvariablen (`SF_BUILD_UI_SOURCE`, `SF_BUILD_UI`), diese wiederum vor der Konfigurationsdatei. So kann ein Build-Server seine Arbeitskopien ohne Änderung an der Datei angeben.
- Ohne `--config` verwenden `package` und `verify package` eine vorhandene `sf-build.config.json` im aktuellen Verzeichnis.

**Ausgabeverzeichnis `--out`**

`--out` oder das Feld `out` gibt das Ausgabeverzeichnis an. Für ein Paket enthält es:

- `smart/` mit den gebauten Komponenten (`smart/<Ordner>/js/<Ordner>.js`, `smart/<Ordner>/css/<Ordner>.css`) und der Regeldatei `smart/rule.js`. Die Seite deklariert dieses Verzeichnis als `SF_BOOT_CONFIG.packages.<Name>.base`. Siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete).
- `package-receipt.json`, den [Build-Nachweis des Pakets](#komponentenpakete-für-produkte).
- `package-<Name>.tar`, das deterministische Archiv desselben Builds.

Regeln für das Ausgabeverzeichnis:

- Das Werkzeug baut das Ergebnis zunächst in einem benachbarten temporären Verzeichnis auf, prüft es gegen die im Nachweis festgehaltenen Prüfsummen und ersetzt erst dann `--out`.
- Ein nicht leeres `--out` wird nur mit `--replace-out` ersetzt und nur, wenn es eine von `sf-build` erzeugte Datei enthält (`package-receipt.json` oder `build-report.json`). Verzeichnisse, die `sf-build` nicht angelegt hat, werden nicht gelöscht.
- `--out` darf weder das Build-Werkzeug noch den Paketordner oder die Arbeitskopie von `ui-source` enthalten. Es darf auch nicht im Arbeitsverzeichnis des Builds liegen.
- Das Arbeitsverzeichnis `--workspace` darf noch nicht existieren und muss außerhalb von `ui-builder`, dem gesamten Paketrepository und `ui-source` liegen. Ein Verzeichnis im Paketrepository, zum Beispiel `build/` neben den Quellen, wird mit Code `2` (`USAGE`) und der Meldung `workspace root must be outside the builder, the package repository and ui-source` abgelehnt.
- `sf-build package` setzt `--out` oder `--workspace` voraus. Ohne `--out` verbleiben Build und Nachweis im Arbeitsverzeichnis.
- Nach einem erfolgreichen Lauf mit Ausgabe nach `--out` wird das temporäre Arbeitsverzeichnis entfernt. Nach einem Fehler bleibt es für die Diagnose erhalten.

**Ergebnis von `--json`**

Mit `--json` schreibt der Befehl genau ein JSON-Dokument im Format `simai.sf-build.result` auf die Standardausgabe. Die Node.js-API gibt dasselbe Objekt zurück. Ohne `--json` schreibt der Befehl Fortschrittsmeldungen auf die Standardfehlerausgabe und zum Abschluss eine kurze Zusammenfassung.

|Feld|Bedeutung für den aufrufenden Build|
|:---|:---|
| `status` |`PASS` oder `FAIL`: maßgebliche Angabe für den Erfolg|
| `exit_code` |Exitcode (siehe folgende Tabelle)|
| `error` |`null` bei Erfolg, andernfalls die Ursache der Ablehnung in `{code, message}`|
| `out.runtime` |Pfad zu `<out>/smart`. Das Produkt liefert dieses Verzeichnis als `SF_BOOT_CONFIG.packages.<Name>.base` aus.|
| `out.receipt` |Pfad zu `<out>/package-receipt.json`. Diesen Nachweis schreibt das Produkt fest.|
| `out.archive` |Pfad zum Archiv `package-<Name>.tar`|
| `output.manifest_sha256`, `output.archive_sha256` |Prüfsummen für Dateiliste und Archiv, identisch mit den Werten im Build-Nachweis|
| `framework.release` |Framework-Release zur festgeschriebenen Revision, andernfalls `null`|
| `package_reference` |Ergebnis des Abgleichs mit den Paketangaben im Release (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete))|
| `warnings` |Warnungen, die den Build nicht abgebrochen haben|

**Exitcodes**

|Code|Bedeutung| `error.code` |
|:---|:---|:---|
| `0` |Beide Builds stimmen überein. Nachweis und Ergebnis wurden ausgegeben.| — |
| `1` |Build fehlgeschlagen oder Builds unterscheiden sich.| `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` |Fehler in Parametern, Konfigurationsdatei oder Ausgabeverzeichnis.| `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` |Nachweis abgelehnt: Das Paket stimmt nicht mit dem Framework-Release überein.| `RECEIPT_REFUSED` |
| `4` |Ungeeignete Umgebung.| `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**Node API**

Das Modul `<ui-builder>/libs/api.js` exportiert die Funktionen `buildPackage`, `verifyPackage`, `buildFramework`, `verifyFramework`, `writeReceipt`, `loadConfig` und `validateConfig` sowie `EXIT_CODES`, `RESULT_SCHEMA` und `SfBuildError`. Die Namen der Optionen entsprechen den Kommandozeilenparametern in camelCase: `packageRoot`, `packageRevision`, `packageRepository`, `uiSource`, `ui`, `out`, `replaceOut`, `workspace` und `keepWorkspace`. Hinzu kommen `config`, `cwd` (Basis für relative Pfade), `env` und `onProgress(message)`. Das Beispiel baut das Paket in einem Node.js-Build-Skript des Produkts (ES-Modul, Datei `build-ui.mjs`):

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

Bei erwarteten Fehlern wie einem fehlgeschlagenen Build, einem abgelehnten Nachweis oder einer ungültigen Option löst die Funktion keine Ausnahme aus. Sie liefert ein Objekt mit `status: "FAIL"`. Prüfen Sie im aufrufenden Build daher `status`.

**`sf-build` aus dem Produktbuild aufrufen**

Der Produktbuild kann `sf-build` auf zwei Arten aufrufen:

- Im Build-Skript mit `node <ui-builder>/bin/sf-build.js package --replace-out --json` aus dem Verzeichnis mit `sf-build.config.json`. Das Ergebnis steht als JSON auf der Standardausgabe.
- Aus Node.js-Code über `buildPackage`, wie im Beispiel oben.

Nach erfolgreichem Build liefert das Produkt `out.runtime` als `SF_BOOT_CONFIG.packages.<Name>.base` zusammen mit dem im Nachweis genannten Framework-Release aus und schreibt `out.receipt` gemeinsam mit dem Release fest. Siehe [Release festschreiben](/de/guide/connection/versions/).

**Voraussetzungen**

- Starten Sie `sf-build` aus einer lokalen Arbeitskopie des Repositorys `ui-builder`, etwa nach `git clone`. Installieren Sie die Abhängigkeiten mit `yarn install --frozen-lockfile`. Das Werkzeug vermerkt den eigenen Commit in jedem Bericht. Eine Kopie ohne `.git` wird mit Code `BUILDER_NOT_A_CHECKOUT` abgelehnt.
- Schreiben Sie auch die Version des Build-Werkzeugs fest. Der Commit von `ui-builder`, mit dem der Framework-Release gebaut wurde, steht in `build_inputs.builder.commit` des [Release-Eintrags](/de/guide/connection/delivery/#release-und-release-eintrag). Bauen Sie das Paket mit demselben oder einem neueren Commit. Der Nachweis vermerkt ihn in `builder`.
- Voraussetzung sind Node.js ab Version 20.19.0 und `git`.
- `python3` stellt den Nachweis aus und wird von `package` und `receipt` benötigt.
- Der Paketbuild benötigt eine Arbeitskopie von `ui-source` mit der in `framework.lock.json` des Pakets festgeschriebenen Revision (`--ui-source`, `SF_BUILD_UI_SOURCE` oder `framework.source`).
- Beide Builds installieren die festgeschriebenen Abhängigkeiten des Build-Werkzeugs neu. Deshalb wird ein Yarn-Cache oder Netzwerkzugriff benötigt.

#### Theme-Pakete

Neben Komponentenpaketen erstellt `sf-build` auch Theme-Pakete. Damit lassen sich die Farben einer Website oder eines Produkts auf dieselbe Weise berechnen wie die Farben des Frameworks. Ein Theme-Paket ist ein Ordner mit zwei Dateien:

- `framework.lock.json` legt wie bei einem Komponentenpaket die Revision von `ui-source` fest, deren Regeln für das Farbschema gelten.
- `theme.json` enthält `{"schema": "simai.framework.theme-source", "schema_version": 1}` und entweder `color` (`#rgb` oder `#rrggbb`) oder `hue` und `chroma`. Optional sind `selector` (Standard: `:root`) und `palettes` mit eigenen `{hue, chroma}` für einzelne Paletten (`primary`, `secondary`, `tertiary`, `neutral`, `error`, `warning`, `success`, `info`).

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

Der Build verwendet das Modul `src/core/js/theme-palette.js` aus der festgeschriebenen Revision und dieselbe Berechnung wie das [Feld für die Markenfarbe](/de/smart/forms/color/#farbschema-per-code). Er führt die Berechnung zweimal aus und vergleicht die Ergebnisse Byte für Byte. Das Ergebnis liegt unter `--out`:

|Datei|Inhalt|
|:---|:---|
| `theme/theme.css` |Eine Regel mit den Variablen des Farbschemas unter `selector`|
| `theme/theme.json` |Vollständiges Farbschema mit allen Paletten und ihren Farbabstufungen|
| `theme-receipt.json` |Build-Nachweis `simai.framework.theme-receipt` mit den Eingaben des Builds und den Datei-Hashes|

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <Commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

Die Paketart legen Sie mit `--kind theme` oder mit `package.kind: "theme"` in `sf-build.config.json` fest. Im Projekt binden Sie `theme/theme.css` nach `core.css` ein.

#### Vorgefertigter Release des Pakets `pro`

Jeder Build des Pakets `pro` erscheint als Release im öffentlichen Repository [`simai/ui-pro`](https://github.com/simai/ui-pro/releases). Der Release-Name besteht aus `pro-` und den ersten zwölf Zeichen des Paket-Commits. Der Release enthält drei Dateien: das Archiv `package-pro.tar`, dessen SHA-256-Prüfsumme in `package-pro.tar.sha256` und den Nachweis `package-receipt.json`. Der Nachweis nennt den Framework-Release, mit dem das Paket zusammenarbeitet. Wählen Sie einen Repository-Release, dessen Nachweis unter `framework.release` den Framework-Release Ihres Projekts nennt. Laden Sie das Paket daraus herunter:

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

Ohne `gh` können Sie dieselben Dateien unter `https://github.com/simai/ui-pro/releases/download/<Release>/<Datei>` herunterladen. Beim Entpacken entsteht der Ordner `smart/`. Geben Sie dessen Adresse auf der Seite als `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<Paket-Commit>/smart'}` an. Entpacken Sie das Archiv nur, wenn die SHA-256-Prüfsumme übereinstimmt.

Unter denselben Voraussetzungen erzeugt `sf-build package` aus den Quellen ein bytegleiches Archiv mit derselben veröffentlichten SHA-256-Prüfsumme. Dazu werden drei öffentliche Repositorys in festgeschriebenen Revisionen benötigt: `simai/ui-builder` mit dem Build-Werkzeug (Installation und Aufruf stehen in der [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product)), `simai/ui-source` mit dem Framework-Quellcode in der durch `components/framework.lock.json` festgelegten Revision (für diesen Release: `39688984276b8cce34ef32fbf382f658c6909503`) und `simai/ui-pro` mit dem Paketquellcode. Das Beispiel reproduziert den Release `ui-87018fb0417e`. `<ui-builder>`, `<ui-source>` und `<ui>` sind Pfade zu den Arbeitskopien. `<ui>` steht auf dem aktuellen Branch `main`.

1. **Build.** Der Paketordner ist `components` im Repository `simai/ui-pro`. Verwenden Sie als Revision den Paket-Commit für den gewünschten Release. Das ist der letzte Commit, der `components` geändert hat; er steht im Paketnachweis unter `package_source.revision`. Siehe [Release und Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag).

   Verwenden Sie für das Build-Werkzeug den Commit aus dem entsprechenden Feld des Paketnachweises. Er kann neuer sein als der zum Bau des Framework-Releases verwendete Commit. Für dieses Paket ist es `git -C <ui-builder> checkout 3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc`.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **Nachweis prüfen.** Der Befehl endet mit Code `0` und `status: "PASS"`. In `build/pro/package-receipt.json` muss `framework.release` den Wert `ui-87018fb0417e` haben, `package_source.revision` dem Commit aus Schritt 1 entsprechen und `package_reference.status` den Wert `agrees` haben.
3. **Einbindung.** Legen Sie `build/pro/smart` im öffentlichen Ordner des Projekts unter einem Pfad mit dem Paket-Commit ab, beispielsweise `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`. Deklarieren Sie das Paket vor `core.js`:

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   Übernehmen Sie `output.manifest_sha256` aus dem Build-Nachweis in die Lockdatei des Projekts. Siehe [Versionen](/de/guide/connection/versions/).

## Loader

Der **Loader** ist ein Core-Modul und wird mit `core.js` eingebunden. Eine separate Loader-Datei ist nicht erforderlich. Nach dem Start ist er unter `SF.Loader` verfügbar und übernimmt drei Aufgaben:

- Er erkennt die Hilfs- und Komponentenklassen sowie die Tags von Smart-Komponenten auf der Seite anhand der Laderegeln aus der Distribution.
- Er lädt nur die erforderlichen Module, standardmäßig in minifizierter Form. Die Klasse `sf-button` lädt die Schaltflächenkomponente, das Tag `<sf-button>` die Smart-Schaltfläche einschließlich ihrer Abhängigkeiten und der gemeinsamen Smart-Komponenten-Basis.
- Er beobachtet die Seite und lädt später hinzugekommene Komponenten nach, etwa wenn eine Serverantwort die Oberfläche ergänzt.

Der Loader liest den Pfad aus der globalen Variablen `window.sfPath`, wenn diese vor `core.js` gesetzt wurde. Sie verweist auf `distr/` in der Distribution. Ohne diese Angabe leitet der Loader den Pfad von der Adresse des Kernskripts ab. Smart-Komponenten lädt er aus `<sfPath>/smart/`. Das Objekt `window.SF_BOOT_CONFIG` konfiguriert den Ladevorgang und deklariert Komponentenpakete, zum Beispiel ein [Produktpaket](#komponentenpakete-für-produkte). Siehe [Globale Einstellungen](/de/guide/connection/project-setup/#globale-einstellungen), [Funktionsweise des Loaders](/de/guide/connection/loader/) und [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete).

## Dokumentation

Die **Dokumentation** (`ui-doc`) umfasst diesen Leitfaden und drei Referenzen: Hilfsklassen, Komponenten und Smart-Komponenten. Der Leitfaden erklärt die Zusammenhänge, die Referenzen nennen die genauen Klassen, Einstellungen und Ereignisse. Die Dokumentation ist an einen konkreten Release gebunden und prüft, ob ihre Seiten noch mit dem Code übereinstimmen. Für KI-Werkzeuge stehen ein maschinenlesbarer Index `ai.json` und Markdown-Versionen der Seiten bereit.
