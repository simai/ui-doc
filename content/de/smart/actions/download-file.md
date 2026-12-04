---
title: "Datei herunterladen"
description: "Zeigt Name, Typ und Größe eines Downloads und meldet der Anwendung, wenn eine Datei angefordert wird."
---

# Datei herunterladen

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

Die Komponente zeigt ein Downloadsymbol sowie Name, Typ und Größe der Datei. Mit URL ist sie ein direkter Dateilink. Ohne URL ist sie eine Schaltfläche, die die Anwendung zum Erzeugen der Datei auffordert.

Für statisches Markup finden Sie die [klassenbasierte Downloadkomponente](/de/components/actions/download-file/) im Komponentenkatalog.

## Beispiel

Aktivieren Sie „Kostenplan.csv“ oder „Titelbild.svg“, um die Datei direkt herunterzuladen. „Kontenabgleich.csv“ erzeugt die Anwendung auf Anfrage und übergibt die fertige Datei dem Browser. Das Protokoll zeigt die Ereignisse.

:::example {id="smart-components/download-file/overview" label="Anhänge" preview=sandbox log_console=true log_open=false}
:::

Für eine vorhandene Datei übergeben Sie URL, Dateiname und Größe:

```html
<sf-file-download href="/files/smeta.csv"
  file-name="Kostenplan.csv" file-type="CSV" file-size="112 B"></sf-file-download>
```

## Geeignete Einsatzfälle

- **Datei mit vorhandener URL.** Setzen Sie `href`, damit der Browser sie direkt herunterladen kann.
- **Die Anwendung muss die Datei erstellen.** Lassen Sie `href` weg. Beim Aktivieren fordert ein Ereignis die Datei an. Siehe [Datei in der Anwendung erzeugen](#datei-in-der-anwendung-erzeugen).

## Alternativen

- **Aktion ohne Datei.** Verwenden Sie eine gewöhnliche [Schaltfläche](/de/smart/actions/buttons/).
- **Vorschau oder Dateiverwaltung.** Für eine Miniaturansicht, das Entfernen oder Ersetzen eignet sich die [Dateivorschau](/de/smart/content/file-preview/).
- **Datei auswählen und hochladen.** Verwenden Sie den [Dateiupload](/de/smart/forms/file-upload/).

## Häufige Aufgaben

### Dateilink

`href`, `target` • [Attributreferenz](#attribute)

Der Link lädt die Datei im selben Tab unter dem Namen aus `file-name` herunter. Setzen Sie `target="_blank"`, um sie zur Ansicht in einem neuen Tab zu öffnen. In diesem Fall zeigt der Link das Symbol für einen neuen Tab und Screenreader kündigen den Tabwechsel an.

:::example {id="smart-components/download-file/link" label="Dateilinks" preview=sandbox}
:::

Geben Sie den sichtbaren Dateinamen immer in `file-name` an. `file-type` enthält den Typ, etwa PDF oder XLSX. Er steht vor der Größe („PDF · 2,4 MB“). `file-size` enthält nur die lesbare Größe, etwa „2,4 MB“. Fehlt die Größe bei einer gleichursprünglichen URL, kann die Komponente sie einmal abrufen. Wenn Sie die Größe kennen, geben Sie sie direkt an.

### Datei in der Anwendung erzeugen

`sf-file-download-request`, `state` • [Ereignisreferenz](#ereignisse)

Ohne `href` fordert eine Aktivierung die Anwendung per Ereignis auf, etwa einen Bericht, Export oder ein Archiv zu erstellen. Setzen Sie dabei `state="preparing"`. Das Downloadsymbol wird durch einen Ladeindikator ersetzt, eine Meldung zeigt die Vorbereitung und wiederholte Aktivierungen sind gesperrt. Ist die Datei fertig, setzen Sie `file-size` und `href` und anschließend `state="ready"`. Die angeforderte Datei wird einmal heruntergeladen.

:::example {id="smart-components/download-file/prepare" label="Export" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| Feld in `detail` | Inhalt |
|:---|:---|
| `href` | URL der Datei, bei einer Schaltfläche ohne URL eine leere Zeichenfolge. |
| `fileName` | Dateiname. |

#### Längere Vorbereitung

`value`, `cancelable`, `sf-file-download-cancel` • [Attributreferenz](#attribute)

Bei längeren Vorgängen übergeben Sie mit `value` den Fortschritt von 0 bis 100. Ein Fortschrittsring ersetzt das Downloadsymbol und der Text nennt den Prozentwert. Ohne `value` erscheinen ein Ladeindikator und ein Hinweis auf die Vorbereitung.

Mit `cancelable` zeigt die Zeile während der Vorbereitung „Abbrechen“. Eine Aktivierung löst `sf-file-download-cancel` aus. Die Anwendung stoppt den Vorgang und die Zeile kehrt sofort zur Bereitschaft zurück. Bricht die Anwendung das Ereignis ab, muss sie `state="ready"` selbst setzen.

:::example {id="smart-components/download-file/progress" label="Längere Vorbereitung" preview=sandbox log_console=true log_open=false}
:::

## Darstellung

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Wählen Sie die Größenstufe passend zu benachbarten Texten und Schaltflächen. Auf breiten Bildschirmen entsprechen die Höhen mit 28, 32, 40, 48 und 56 px den jeweiligen Schaltflächen. Das Beispiel zeigt neben jeder Datei eine gleich große Symbolschaltfläche.

:::example {id="smart-components/download-file/sizes" label="Größen" preview=inline}
:::

### Gesamte Breite

`full-width` • [Attributreferenz](#attribute)

Standardmäßig passt sich die Zeile bis zur Containerbreite ihrem Inhalt an. Mit `full-width` füllt sie den Container. So bilden mehrere Anhänge eine gleich breite Spalte.

:::example {id="smart-components/download-file/full-width" label="Gesamte Breite" preview=sandbox}
:::

### Dateityp

`file-type` • [Attributreferenz](#attribute)

Der Typ vor der Größenangabe zeigt, um welche Art Datei es sich handelt. Das Downloadsymbol bleibt an seiner Position.

:::example {id="smart-components/download-file/icons" label="Dateitypen" preview=inline}
:::

## Zustände

### Vorbereitung und Fehler

`state`, `error-text` • Standardwert `state="ready"` • [Attributreferenz](#attribute)

Zeigen Sie während der Erzeugung den Vorbereitungszustand. Bei einem Fehler erscheint eine Fehlermeldung mit „Erneut versuchen“. Die Schaltfläche löst `sf-file-download-retry` aus, sodass die Anwendung die Datei erneut erzeugen kann. Erklären Sie mit `error-text`, was passiert ist und wie es weitergeht.

:::example {id="smart-components/download-file/states" label="Zustände" preview=sandbox log_console=true log_open=false}
:::

### Gesperrt

`disabled` • [Attributreferenz](#attribute)

Eine gesperrte Datei wird als deaktivierte Schaltfläche ohne URL gerendert, selbst wenn `href` gesetzt ist. Sie löst keine Ereignisse aus.

:::example {id="smart-components/download-file/state-disabled" label="Gesperrte Schaltfläche"}
:::

## Barrierefreiheit

Der zugängliche Name des Links oder der Schaltfläche enthält Dateiname und Größe. Ein eigenes `aria-label` ersetzt den gesamten Namen. Nennen Sie deshalb die Datei, etwa „Quartalsbericht herunterladen, PDF, 2,4 MB“.

Der Link oder die Schaltfläche hat einen Tabstopp. Eingabe aktiviert einen Link, Eingabe oder Leertaste eine Schaltfläche. Screenreader überspringen die dekorativen Symbole.

Bei `target="_blank"` kündigt der Link den neuen Tab an. Während der Vorbereitung setzt die Komponente `aria-busy`. Fehler stehen unter der Datei. Ein einfacher Klick löst noch keine Ansage aus.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe der Downloadzeile. Höhere Werte vergrößern Zeile, Symbol und Text. |
| `full-width` | boolesch | nein | — | Füllt die verfügbare Breite. |
| `file-name` | Zeichenfolge | leer | — | Sichtbarer Name der Datei, zugleich der gewünschte Name für den Download. |
| `file-size` | Zeichenfolge | leer | — | Lesbare Größe, etwa „2,4 MB“. Screenreader geben die Einheit ausgeschrieben aus. Bei einer gleichursprünglichen Server-URL ohne Größenangabe versucht die Komponente einmal eine HEAD-Anfrage. Bei anderen Ursprüngen, `data:` und `blob:` müssen Sie die Größe angeben. |
| `file-type` | Zeichenfolge | leer | — | Dateityp als Text vor der Größe, etwa „PDF · 2,4 MB“. Wiederholen Sie den Typ nicht in `file-size`. |
| `href` | Zeichenfolge | leer | — | Adresse der Datei. |
| `download` | boolesch | nein | — | Für die Kompatibilität beibehalten. Ein Dateilink lädt die Datei im selben Tab herunter, unabhängig vom Attribut. Nur `target="_blank"` öffnet einen neuen Tab. |
| `disabled` | boolesch | nein | — | Sperrt die Schaltfläche und deaktiviert den Link. |
| `state` | Zeichenfolge | `ready` | `ready`, `preparing`, `error` | `ready` für eine verfügbare Datei, `preparing` während der Erzeugung, `error` bei Fehlschlag. Die Fehlerzeile zeigt Fehlersymbol, Meldung und Wiederholung in einem Raster. Der volle Dateiname steht im Tooltip und im zugänglichen Namen. Die sichtbare Zeile bricht auf höchstens zwei Zeilen um. Fehler und Erläuterung stehen innerhalb des Rahmens eine Größenstufe kleiner. Die Wiederholung steht am Zeilenende, in schmalen Spalten unter 360 px oder bei Platz für weniger als 16 Zeichen unter dem Text. Bei noch weniger Platz bleibt ein zugänglich benanntes Symbol mit Tooltip. Fehler werden sofort vorgelesen. |
| `error-text` | Zeichenfolge | leer | — | Erklärt die Ursache und den nächsten Schritt unterhalb des Dateinamens, etwa „Der Server antwortet nicht. Versuchen Sie es erneut.“ |
| `target` | Zeichenfolge | leer | — | Ohne Angabe wird im selben Tab heruntergeladen. `_blank` öffnet die Vorschau in einem neuen Tab, gekennzeichnet durch Symbol und Ansage. |
| `value` | Zahl | — | 0 bis 100 | Prozentwert während der Vorbereitung, begrenzt auf 0–100. Zeigt den Fortschrittsring und den Prozentwert. Ohne Wert erscheinen Ladeindikator und Meldung ohne Prozentwert. |
| `cancelable` | boolesch | nein | — | Ermöglicht den Abbruch während der Vorbereitung. Ohne Abbruch des Ereignisses wird die Zeile wieder bereit. Ein Handler kann das Verhalten übernehmen. |
| `aria-label` | Zeichenfolge | leer | — | Eigener zugänglicher Name. Ersetzt Dateiname und Größe, nennen Sie also die Datei auch hier. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | Eine Datei wurde angefordert. Brechen Sie das Ereignis ab, um den Download selbst zu übernehmen. Während der Generierung setzen Sie `state="preparing"` und aktualisieren `value`. Setzen Sie anschließend `href` und `ready` oder den Fehlerzustand. Der frühere Name `sf-file-download-download` bleibt bis zum 1. Januar 2027 verfügbar. |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | Nach einem Fehler wurde ein neuer Versuch angefordert. Erzeugen Sie die Datei erneut und setzen Sie den Zustand. Die fertige Datei wird wie bei der ursprünglichen Anfrage heruntergeladen. |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | Die Vorbereitung wurde abgebrochen. Stoppen Sie den Vorgang. Standardmäßig kehrt die Zeile sofort zu `ready` zurück. Ein Handler, der das Ereignis abbricht, setzt den Zustand selbst. In beiden Fällen wird der Abbruch angekündigt. |

### CSS-Variablen

Die Namen der öffentlichen CSS-Variablen sind stabil. Setzen Sie die Werte am Element oder an einem übergeordneten Element.

| Variable | Wirkung |
|:---|:---|
| `--sf-file-download-background-color` | Grundfarbe der Fläche. Beim Überfahren, Drücken oder Sperren gelten eigene Farben. |
| `--sf-file-download-border-color` | Standardrahmenfarbe. |
| `--sf-file-download-radius` | Eckenradius. |
| `--sf-file-download-padding` | Innenabstand. |
| `--sf-file-download-gap` | Abstand zwischen Symbol, Dateiname und Größenangabe. |
| `--sf-file-download-icon-size` | Symbolgröße. |
| `--sf-file-download-icon-color` | Symbolfarbe. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-file-download>`, Vertrag `smart.file-download` in Version `1.6.3` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Link angekündigt. Geben Sie eine Beschriftung oder ein `aria-label` an. Tastatur: Tabulator, Eingabe, Leertaste. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-download` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-download` |

## Siehe auch

- [Schaltflächen](/de/smart/actions/buttons/) für Aktionen ohne Datei.
- [Klassenbasierter Dateidownload](/de/components/actions/download-file/) für statisches Markup.
