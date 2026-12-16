---
title: "Einbindung ins Projekt"
description: "So legen Sie die Framework-Distribution im Projekt ab, binden sie in die Seite ein und prüfen die Einbindung."
---

# Einbindung ins Projekt

Die Einbindung benötigt einige Tags in der Seitenvorlage und globale Einstellungen vor dem Laden von Core. Hier finden Sie die Reihenfolge, die Einstellungen und die Abgrenzung zwischen Framework- und Projektkomponenten.

## Einbindung ins Projekt

### Inhalt der Distribution

`distr/` enthält fünf Hauptordner:

```text
distr/
├── core/       Kern: core.css, core.js und seine Bestandteile, gemeinsame Basis der
│               Smart-Komponenten smart-base.js, Schriften, Verträge
├── utility/    Module für Hilfsklassen, je ein Ordner pro Modul und Haltepunkt
├── component/  reguläre Komponenten, je ein Ordner pro Komponente
├── rule/       Register der Laderegeln (rule.json)
└── smart/      Smart-Komponenten, je ein Ordner pro Komponente: Skript js/<Name>.js
                und Manifest smart.manifest.json
```

Zu jedem Stylesheet und Skript gehört eine minifizierte Datei: `core/css/core.min.css` neben `core/css/core.css`, `core/js/core.min.js` neben `core/js/core.js`, ebenso bei den Modulen (siehe [Minifizierte Dateien](/de/guide/connection/loader/#minifizierte-dateien)). Im Folgenden bezeichnen `core.css` und `core.js` jeweils beide Formen.

Entnehmen Sie die Distribution anhand des vollständigen Release-Commits aus dem Repository `simai/ui` und vergleichen Sie die Prüfsumme mit dem Release-Eintrag (siehe [Release und Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag)). Für die CDN-Einbindung erscheint derselbe Release als npm-Paket `@simai-studio/ui`. Es enthält den vollständigen Kern und minifizierte Module für Hilfsklassen, reguläre Komponenten und Smart-Komponenten (siehe [npm-Paket](/de/guide/connection/delivery/#npm-paket)).

Ein gebautes Produktpaket ist wie `distr/smart/` aufgebaut, mit je einem Ordner pro Komponente und einer Regeldatei `rule.js` (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)).

Kopieren Sie den vollständigen Ordner. Der Loader berechnet die Dateiadressen aus dieser Struktur. Eine manuelle Auswahl einzelner Dateien funktioniert nicht.

### Reihenfolge der Einbindung

Die Seite benötigt diese drei Bestandteile in genau dieser Reihenfolge:

1. das Stylesheet des Kerns `core.min.css`,
2. die globalen Einstellungen vor dem Kern,
3. das Skript des Kerns `core.min.js`.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Der Kern liest die Einstellungen beim Start. Sie müssen daher vor `core.js` stehen. Setzen Sie `sfPath` erst später, hat der Kern bereits eine andere Adresse gewählt.

Binden Sie `core.css` separat ein. `core.js` lädt es nicht. Ohne das Stylesheet fehlen die Tokens und Basisstile, auch wenn die Module der Hilfsklassen und Komponenten geladen werden.

`core.css` gestaltet `body` bereits mit Hintergrund `--sf-surface-page`, Textfarbe `--sf-on-surface` und den Standardwerten für Schriftfamilie, Schriftgröße und Zeilenhöhe (Ebene `sf.base`, siehe [Kaskadenebenen](/de/guide/colour/cascade-layers/)). Eigene Hintergrund- oder Textfarben für `body` definieren Sie in der CSS-Ebene Ihres Projekts.

Die übrigen CSS- und JavaScript-Dateien des Frameworks lädt der Loader automatisch.

SIMAI Framework unterstützt nur Seiten in der Kodierung UTF-8 (`<meta charset="utf-8">`); andere Kodierungen, etwa windows-1251, werden nicht unterstützt.

### Globale Einstellungen

| Einstellung | Bedeutung | Standardwert |
| :--- | :--- | :--- |
| `window.sfPath` | Adresse des Ordners `distr/` der Distribution | Der Ordner `distr/`, aus dem das Kernskript (`core/js/core.js` oder `core.min.js`) geladen wurde. Kann der Kern seine Adresse nicht ermitteln, verwendet er den nicht festgeschriebenen Branch `main` des Repositorys `simai/ui` auf dem CDN und warnt in der Konsole. |
| `window.sfSmartPath` | Adresse des Ordners mit `smart/`, wenn die Smart-Komponenten außerhalb von `distr/smart/` bereitgestellt werden | Entspricht `sfPath`: Die Smart-Komponenten kommen aus `<sfPath>/smart/`. |
| `window.SF_BOOT_CONFIG` | Starteinstellungen: `preloader`, `theme` (akzeptiert nur `false` zum Ausschalten der automatischen Theme-Auswahl, siehe [Themes](/de/guide/colour/themes/#auswahl-des-farbschemas-für-eine-seite)), `icons`, `smart`, `packages` (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)), `minified` (siehe [Minifizierte Dateien](/de/guide/connection/loader/#minifizierte-dateien)), `spinner` (frühere Darstellung des Ladeindikators, inzwischen gibt es nur eine Variante, siehe [Ladeindikator](/de/components/feedback/spinner/#html-struktur)), `cacheVersion`, `pluginListVersion` | Leeres Objekt |
| `window.SF_PRELOADED` | Plan der vorab eingebundenen Module (siehe [Vorgefertigter Ladeplan für den Produktivbuild](/de/guide/connection/loader/#vorgefertigter-ladeplan-für-den-produktivbuild)) | Keiner |
| `window.SF_SMART_TEMPLATE_PATH` | Ordner der externen Templates für Smart-Komponenten des Projekts (siehe [Eigene Projektkomponenten](#eigene-projektkomponenten)) | `/local/smart/templates` |

Beachten Sie bei der Konfiguration folgende Punkte.

**`sfSmartPath` wird selten benötigt.** Der Loader sucht Smart-Komponenten unter `<sfPath>/smart/`. In der Distribution `ui` liegen sie bereits dort. Setzen Sie die Variable nur für einen abweichenden Speicherort. Ein leerer Wert gilt als nicht gesetzt. Der Speicherort von Paketkomponenten ergibt sich unabhängig davon aus der Paketdeklaration (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)).

**Bestandteile des Kerns kommen aus demselben Verzeichnis wie `core.js`.** Das kleine Startskript `core.js` lädt Regeln, Loader und gemeinsame Smart-Basis aus seinem eigenen Ordner: `core.min.js` lädt minifizierte, `core.js` lesbare Dateien. Module für Hilfsklassen und Komponenten bezieht der Loader aus `sfPath`. Zeigen `core.js` und `sfPath` auf verschiedene Distributionen, mischt die Seite zwei Framework-Versionen. Beide Adressen müssen daher zum selben Ordner `distr/` gehören.

**Bei einer eigenen Kopie dient die Release-Kennung als Cache-Kennung.** `cacheVersion` und `pluginListVersion` akzeptieren beliebige nicht leere Zeichenfolgen. Der Loader vergleicht sie mit den unverändert in `localStorage` gespeicherten Werten (siehe [Cache und Versionen in URLs](/de/guide/connection/loader/#cache-und-versionen-in-urls)). Setzen Sie beide Werte auf die Release-Kennung, etwa `ui-87018fb0417e`. Beim Release-Wechsel ändern sich die Kennungen. Der Loader leert die gespeicherten Modullisten und verwendet in den Modul-URLs einen neuen Parameter `sf_v`.

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` ist optional.** Ist die Variable nicht gesetzt, leitet der Kern den Ordner `distr/` aus seiner Skriptadresse ab: `…/distr/core/js/core.js` ergibt `…/distr/`. Lädt die Seite `core.js` aus einem npm-Paket, stammen die Module aus derselben Paketversion, bei einer eigenen Kopie aus derselben Distribution. Die Beispiele setzen `sfPath` ausdrücklich, damit die Modulquelle beim Prüfen des Releases direkt sichtbar ist. Die Angabe ist auch erforderlich, wenn das Kernskript außerhalb von `distr/core/js/` liegt, etwa weil es umbenannt oder mit anderen Projektskripten gebündelt wurde.

Fehlt `sfPath` und lässt sich die Adresse des Kernskripts nicht ermitteln, verwendet der Kern den Branch `main` des Repositorys `simai/ui` auf dem CDN. Die Konsolenwarnung zum nicht festgeschriebenen Branch beginnt wie folgt:

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

`main` bezeichnet keinen Release. Das Repository `simai/ui` ist für die Auslieferung über die GitHub-Anbindung von jsDelivr zu groß, sodass einige Dateien unter diesen Adressen fehlen. Setzen Sie bei dieser Warnung `sfPath` auf die eigene Kopie von `distr/` oder auf das npm-Paket mit der passenden Release-Version (siehe [CDN oder eigene Kopie](#cdn-oder-eigene-kopie)). Das gilt auch für eingebettete Beispiele: Jedes Dokument hat sein eigenes `sfPath`.

Relative Werte für `sfPath` werden anhand der Basisadresse des Dokuments einschließlich eines etwaigen `<base>`-Tags aufgelöst. Die Skriptadresse ist dafür unerheblich.

### CDN oder eigene Kopie

| Methode | Geeignet für |
| :--- | :--- |
| CDN: npm-Paket `@simai-studio/ui` mit der Version des Releases | Einstieg, Prototypen, Dokumentation |
| Eigene Kopie der Distribution im Projekt | Produktivprojekte mit eigenem Cache und ohne Abhängigkeit von einem externen CDN |

Für eine eigene Kopie legen Sie das gesamte Verzeichnis `distr/` eines Releases im öffentlichen Projektordner ab, etwa unter `public/assets/simai-framework/ui/distr/`. Lassen Sie die Dateien unverändert und mischen Sie keine Releases.

Beziehen Sie die Kopie anhand des vollständigen Release-Commits aus dem Repository `simai/ui`. Vergleichen Sie die Prüfsumme des Archivs mit `runtime_sources.core.archive_sha256` im Release-Eintrag (siehe [Release und Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag)), bevor Sie es in den öffentlichen Projektordner entpacken. Der Eintrag liegt im Branch `main` des Repositorys. Den gleichen Wert finden Sie im Feld `runtime.ui.sha256` der Datei [`/ai/framework-lock.json`](/ai/framework-lock.json) dieser Website:

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# entspricht runtime_sources.core.archive_sha256 im Eintrag simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# und dem Feld runtime.ui.sha256 in /ai/framework-lock.json dieser Website
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

Das Verzeichnis liegt anschließend unter `public/assets/simai-framework/ui/distr/`.

Bei der CDN-Einbindung lädt die Seite die Dateien aus dem npm-Paket `@simai-studio/ui`. Alle drei Adressen enthalten dieselbe Paketversion:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

`5.20261213.2224` ist die Paketversion für Release `ui-87018fb0417e`. Wie Sie die Version anderer Releases ermitteln und wie sie sich aus dem Release-Commit ergibt, erklärt [npm-Paket](/de/guide/connection/delivery/#npm-paket). Auch unpkg liefert das Paket aus. Adressen der Form `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` funktionieren ebenso. Eine vollständige Seite finden Sie im Schnellstart (siehe [Seite mit Core](/de/guide/introduction/quick-start/#eine-seite-mit-dem-framework-kern-erstellen)).

Im npm-Paket sind Module für Hilfsklassen, reguläre Komponenten und Smart-Komponenten nur minifiziert enthalten. `.gz`-Kopien fehlen. Den Kern können Sie über das CDN in beiden Formen einbinden. Der Debugmodus (`?sf-debug`, `data-sf-debug`, `minified: false`) funktioniert ebenfalls: Fehlt die lesbare Moduldatei, verwendet der Loader die minifizierte. Für lesbare Module benötigen Sie eine eigene Kopie der Distribution (siehe [Minifizierte Dateien](/de/guide/connection/loader/#minifizierte-dateien)). Produktpakete kommen mit der Produktdistribution und werden separat deklariert (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)).

Auf statischen Websites stehen die Tags direkt im HTML, bei Webanwendungen im gemeinsamen Seitenlayout. Ein serverseitiger Wrapper ist nicht erforderlich.

Der Server darf Dateien einer eigenen Distribution lange zwischenspeichern, weil der Loader die URLs der Module mit einer Versionskennung versieht (siehe [Cache und Versionen in URLs](/de/guide/connection/loader/#cache-und-versionen-in-urls)). Das HTML-Dokument, das die Distribution auswählt, braucht eine kürzere Cache-Dauer.

### Einbindung prüfen

1. Im Netzwerk-Tab erscheinen keine Antworten mit `404`. Alle Framework-Dateien stammen von der festgeschriebenen Adresse.
2. Die Konsole zeigt weder Ladefehler noch die Warnung zum nicht festgeschriebenen Branch `main`. Bei CDN-Einbindung steht dieselbe Version des Pakets `@simai-studio/ui` in allen Framework-URLs.
3. `window.SF?.Loader` gibt den Loader zurück.
4. Prüfen Sie die wichtigsten Seiten mit Mobil- und Desktopbreite im hellen und dunklen Theme.
5. Halten Sie die Release-Kennung und den Nachweis jedes eingebundenen Pakets bei den übrigen Projektabhängigkeiten fest.

## Eigene Projektkomponenten

Projekte können eigene Komponenten auf dem Framework aufbauen. **Das Framework stellt die Basis. Die Dateien der eigenen Komponenten verwaltet das Projekt.**

Der Loader kennt nur die Regeln des Frameworks und der deklarierten Komponentenpakete. Er sucht Dateien in der Distribution und in den Ordnern dieser Pakete (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)). Lose Projektkomponenten lädt er nicht. Projektdateien gehören nicht in `distr/` (siehe [Quellcode und fertige Dateien](/de/guide/connection/delivery/#quellcode-und-fertige-dateien)).

Dafür haben Sie folgende Möglichkeiten:

- **Eigene Smart-Komponente.** Ihr Projektskript wartet auf `await SF.ready`, ruft `SF.loadSmartBase()` auf, leitet eine Klasse von `SF.smart.SfBaseElement` ab und registriert sie unter einem eigenen Tag wie `ProjectGreeting.define('project-greeting')`. Das Projekt bindet das Skript selbst ein. Verwenden Sie ein eigenes Tag-Präfix anstelle von `sf-`. Das Framework nutzt `sf-` und könnte sonst später denselben Namen vergeben. `SF.whenDefined()` und `SF.create()` ergänzen bei Namen ohne Paketregel das Präfix `sf-` (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete)). Warten Sie daher mit `customElements.whenDefined('project-greeting')` auf Ihr eigenes Tag. Soll der Loader die Komponente per Tag laden, stellen Sie sie als Komponentenpaket bereit (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)).
- **Externes Template für eine Smart-Komponente des Frameworks.** Für eine andere Darstellung bei gleichem Verhalten legen Sie ein Template im Projektordner ab und geben diesen in `window.SF_SMART_TEMPLATE_PATH` an. `<sf-button template="compact">` lädt dann `<Ordner>/button/compact/index.js`. Ein solches Template ist vertrauenswürdiger Projektcode.
- **Reguläre Komponente mit Framework-Klassen.** Kombinieren Sie Hilfsklassen und Komponentenklassen im Markup. Der Loader bindet die benötigten Module ein.

Mehr zur Erstellung eigener Smart-Komponenten und Templates erfahren Sie unter [Ein gemeinsamer Ordner](/de/guide/smart-components/folder/#aufbau-des-komponentenordners), [Wo Komponenten entwickelt werden](/de/guide/smart-components/folder/#wo-komponenten-entwickelt-werden) und [Markup und Templates](/de/guide/smart-components/markup/).
