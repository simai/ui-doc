---
title: "Inhaltsverzeichnis"
description: "Abschnitte einer Seite verlinken und beim Scrollen den aktuellen Abschnitt hervorheben. Als Spalte, aufklappbare Zeile, Randmarken oder Ankerleiste."
---

# Inhaltsverzeichnis

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Das Inhaltsverzeichnis verlinkt Abschnitte derselben Seite und hebt beim Scrollen den aktuellen Abschnitt hervor. Die vier Darstellungen eignen sich für Dokumentation, Hilfeseiten, lange Artikel und Einstellungsformulare. Zu benachbarten Seiten gelangen Sie mit [Benachbarte Seiten](/de/smart/navigation/pager/), zu anderen Bereichen der Website mit einem [Menü](/de/smart/navigation/menu/).

## Beispiel

:::example {id="smart-components/contents/overview" label="Spalte" preview=sandbox}
:::

## Markup

Fügen Sie ein einzelnes Element ein.

```html
<sf-contents target="#article"></sf-contents>
```

Die Komponente sammelt standardmäßig die Überschriften `h2` und `h3` aus `<main>` oder, wenn es fehlt, aus `<body>`. Mit einem CSS-Selektor in `target` bestimmen Sie einen anderen Container. Setzen Sie das Inhaltsverzeichnis neben den Artikel in eine Rasterzelle. Siehe [Höhe der fixierten Spalte](#höhe-der-fixierten-spalte).

- `levels` wählt eine Überschriftenebene (`2`) oder einen Bereich (standardmäßig `2-3`). Tiefere Ebenen sind eingerückt.
- Überschriften ohne `id` erhalten eine aus ihrem Text abgeleitete ID. Überschriften unter `[hidden]` oder `[data-sf-contents-skip]` werden übersprungen.
- `label` legt die Überschrift der Liste und den Namen des Navigationsbereichs fest. Die Standardbeschriftung entspricht „Auf dieser Seite“ in der Seitensprache.

Eine vorbereitete Liste können Sie über die Eigenschaft `items` oder als Links innerhalb des Elements übergeben. Siehe [Quellen für Abschnitte](#quellen-für-abschnitte).

## Varianten

Mit `layout` wählen Sie die Darstellung. Einträge und Verhalten bleiben bei allen Varianten gleich.

| `layout` | Darstellung | Einsatz |
|:---|:---|:---|
| `column` | Haftende Überschrift und Liste an einer Linie mit Markierung des aktuellen Abschnitts | Dokumentation und Hilfe auf breiten Bildschirmen |
| `sheet` | Schaltfläche mit aktuellem Abschnitt und Lesefortschrittslinie. Öffnet die Liste. | Smartphones oder schmale Spalten |
| `rail` | Kurze Randstriche mit längerem Strich für den aktuellen Abschnitt. Beschriftungen erscheinen bei Mauszeiger oder Fokus. | Artikel und Landingpages mit dezenter Navigation |
| `bar` | Haftende Ankerleiste mit Unterstreichung des aktuellen Abschnitts | Lange Formulare und Einstellungsseiten |
| `auto` | Ab dem Haltepunkt `collapse` eine Spalte, darunter eine Schaltfläche | Dokumentation bei jeder Breite |

Die Spaltenansicht sehen Sie im [Beispiel](#beispiel) am Seitenanfang.

### Aufklappbare Zeile

`layout` • Standardwert `auto` • [Attributreferenz](#attribute)

Bei `layout="sheet"` zeigt eine Schaltfläche den aktuellen Abschnitt. Darunter verläuft eine Lesefortschrittslinie. Aktivieren Sie die Schaltfläche, um die Liste zu öffnen. Die Auswahl eines Abschnitts, Escape oder ein Klick außerhalb schließt sie.

:::example {id="smart-components/contents/sheet" label="Schaltfläche"}
:::

### Randmarken

`layout` • Standardwert `auto` • [Attributreferenz](#attribute)

Bei `layout="rail"` steht für jeden Abschnitt ein kurzer Strich am Rand. Der aktuelle Abschnitt hat einen längeren Strich. Abschnittsnamen erscheinen beim Überfahren und bei Fokus. Für Screenreader sind sie stets als Linknamen verfügbar.

:::example {id="smart-components/contents/rail" label="Randmarken"}
:::

### Ankerleiste

`layout` • Standardwert `auto` • [Attributreferenz](#attribute)

Mit `layout="bar"` stehen die Abschnittslinks über dem Inhalt. Der aktuelle Abschnitt ist unterstrichen. Beim Scrollen bleibt die Leiste oben stehen. Das eignet sich beispielsweise für ein langes Formular, dessen Abschnitte auf derselben Seite liegen.

:::example {id="smart-components/contents/bar" label="Ankerleiste"}
:::

Nicht passende Abschnitte wandern vollständig und in ihrer Reihenfolge in das Menü „Mehr (n)“ am Ende der Leiste. Wie bei den [Registerkarten](/de/smart/navigation/tabs/) bleibt der aktuelle Abschnitt sichtbar. Mit `overflow="scroll"` lässt sich die Leiste stattdessen horizontal scrollen.

:::example {id="smart-components/contents/bar-narrow" label="Schmale Leiste mit Mehr-Menü"}
:::

### Responsive Darstellung

`layout`, `collapse` • [Attributreferenz](#attribute)

Der Standard `layout="auto"` zeigt ab dem in `collapse` vorgegebenen Haltepunkt eine Spalte und darunter eine aufklappbare Zeile. Wählen Sie eine Rasterstufe von SIMAI Framework: `sm` (32rem), `md` (44rem), `lg` (60rem, Standard) oder `xl` (72rem). Eine CSS-Regel mit `@media` sorgt bereits bei der ersten Darstellung ohne JavaScript für die richtige Ansicht. Im Beispiel gilt `collapse="sm"`. Verkleinern Sie den Ansichtsbereich, bis aus der Spalte eine Schaltfläche wird.

:::example {id="smart-components/contents/auto" label="Spalte" preview=sandbox}
:::

### Größe

`size` • Standardwert `1/2` • [Attributreferenz](#attribute)

`size` bestimmt die Größe von Text und Schaltfläche der aufklappbaren Zeile. Zur Wahl stehen `1/2` (Standard) und `1`.

:::example {id="smart-components/contents/sizes" label="Zwei Größen"}
:::

### Linie

`line` • Standardwert `own` • [Attributreferenz](#attribute)

Die Spalteneinträge stehen an einer dünnen Linie. Ein verstärktes Segment kennzeichnet den aktuellen Abschnitt. Bei `own` zeichnet die Komponente selbst die Linie. Bei `edge` liegt sie bündig an der Trennlinie der Spalte, sodass die Markierung auf dieser Linie erscheint. Bei `none` entfällt die Linienmarkierung.

:::example {id="smart-components/contents/line" label="Eigene Linie, Spaltentrenner oder keine Linie"}
:::

### Untergeordnete Einträge

`expand` • Standardwert `all` • [Attributreferenz](#attribute)

Mit `expand="all"` bleiben alle Ebenen sichtbar. `expand="current"` öffnet nur den aktuellen Zweig und reduziert andere Abschnitte auf ihre obersten Einträge. Dadurch bleibt ein langes Inhaltsverzeichnis übersichtlich. Randmarken und Ankerleiste zeigen stets alle Einträge.

:::example {id="smart-components/contents/expand" label="Alle Ebenen oder aktueller Zweig"}
:::

## Verhalten

### Höhe der fixierten Spalte

Ein Element mit `position: sticky` bewegt sich nur innerhalb seines Elternelements. Damit Spalte, Randmarken oder Ankerleiste beim Scrollen sichtbar bleiben, muss ihr Container die Höhe des benachbarten Inhalts einnehmen. Eine Rasterzelle tut das standardmäßig. `align-items: start` oder `align-self: start` begrenzen die Zelle auf die Listenhöhe, sodass sie aus dem Sichtbereich scrollt.

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* Ohne align-items: start nimmt das aside die Höhe des Artikels ein. */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

Lassen Sie in einer `flex`-Zeile beim `aside` die Ausrichtung `align-self: stretch` bestehen. Die Spalte hält im Abstand `--sf-contents-inset-block-start` unter dem oberen Rand (Standard: `--sf-space-1`). Setzen Sie diesen Abstand bei einer fixierten Kopfzeile auf deren Höhe. Mit `sticky="false"` scrollt das Inhaltsverzeichnis normal mit.

### Quellen für Abschnitte

Die erste verfügbare Quelle in dieser Reihenfolge wird verwendet.

1. Kennt der Server die Abschnitte bereits, wie bei Docara, übergeben Sie `[{id, text, level?}]` über die Eigenschaft `items` oder eingebettetes JSON. Das Attribut nimmt keine Listen auf. Der Standard für `level` ist `2`.
2. Schreiben Sie Links als `<a href="#id">Text</a>` in das Element. Kennzeichnen Sie tiefere Ebenen mit `data-level="3"` oder `aria-level`. Die Komponente liest die Links beim Aufbau der Liste einmal ein.
3. Andernfalls sammelt sie die Überschriften aus `target`, deren Ebenen `levels` entsprechen.

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "Einführung", "level": 2},
    {"id": "cdn", "text": "Über ein CDN", "level": 3}
  ]}</script>
</sf-contents>
```

Die gerenderte Liste enthält normale Links (`<a href="#intro">`). Damit kann der Browser auch ohne JavaScript zum Abschnitt springen. Der Server rendert das Element aus seinem Snapshot (`static/default/*.html`), einschließlich Tag, JSON-Block und der mit `data-sf-static` markierten Liste.

### Aktueller Abschnitt

Aktuell ist der letzte Abschnitt, dessen Oberkante den oberen Rand des Scrollbereichs erreicht oder überschritten hat. Am Ende ist der letzte sichtbare Abschnitt aktiv. `scroll-padding-top` definiert den oberen Rand. Setzen Sie bei einer fixierten Kopfzeile `html { scroll-padding-top: … }`, damit Sprungziel und Markierung übereinstimmen. Liegen die Überschriften in einem scrollbaren Block, verfolgt die Komponente wie in den Beispielen den nächstgelegenen scrollbaren Vorfahren.

- Der aktuelle Link trägt `aria-current="location"`.
- Die Eigenschaft `current` enthält seine `id`.
- Beim Scrollen zu einem anderen Abschnitt oder dessen Auswahl meldet `sf-contents-change` die Daten `detail: {id, previous}`. Die Bestimmung des ersten aktuellen Abschnitts löst kein Ereignis aus.

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

Im Beispiel scrollen die Abschnitte in einem eigenen Container. Über `sf-contents-change` erscheinen die besuchten Abschnitte darunter in ihrer Reihenfolge. Ebenso könnte eine Analysesoftware die Besuche erfassen.

:::example {id="smart-components/contents/change" label="Abschnittswechsel" preview=sandbox log="sf-contents-change" log_open=false}
:::

### Abschnittslinks und URL

Ein Abschnittslink scrollt weich zum Ziel und setzt den Fokus darauf. Bei reduzierter Bewegung entfällt die Animation. Ein Abschnitt ohne `tabindex` erhält `tabindex="-1"`. Mit `hash="choose"` (Standard) schreibt die Auswahl die `#id` per `history.replaceState` in die URL. `hash="scroll"` aktualisiert sie auch beim Scrollen. Der Verlauf erhält keine zusätzlichen Einträge. Mit `hash="false"` bleibt die URL wie auf dieser Seite unverändert. Klicks mit gedrückter Modifikatortaste behalten das normale Browserverhalten.

### Aktionen

- `refresh()` erfasst die Überschriften nach einer Inhaltsänderung erneut.
- `toggle()` öffnet oder schließt die Liste der aufklappbaren Zeile. In anderen Darstellungen wird die Aktion abgelehnt.

### Darstellung

| Variable | Wirkung | Standardwert |
|:---|:---|:---|
| `--sf-contents-color` | Linkfarbe | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | Aktueller Link und seine Markierung (Balken, Randstrich oder Unterstreichung) sowie Lesefortschrittslinie | `--sf-primary` |
| `--sf-contents-line-color` | Spaltenlinie, Rand der Ankerleiste und Hintergrund der Fortschrittslinie | `--sf-outline-variant` |
| `--sf-contents-background-color` | Hintergrund der Ankerleiste und der geöffneten Liste | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | Einrückung tieferer Ebenen | `--sf-space-1/2` |
| `--sf-contents-gap` | Abstand zwischen Links | `0` (Spalte), `--sf-space-1/2` (Randmarken), `--sf-space-1/4` (Anker) |
| `--sf-contents-inset-block-start` | Abstand der haftenden Spalte, Randmarken oder Ankerleiste vom oberen Rand | `--sf-space-1` |
| `--sf-contents-z-index` | Stapelreihenfolge von Ankerleiste und geöffneter Liste | `--sf-z-index-5` |

## Barrierefreiheit

- Das Element rendert einen mit `label` benannten `<nav>`-Bereich. Ein weiteres umschließendes `<nav>` ist überflüssig.
- Mit Tab erreichen Sie alle Links. Der aktuelle Abschnitt trägt `aria-current="location"`.
- In der aufklappbaren Zeile setzt sich der Schaltflächenname aus Überschrift und Abschnitt zusammen („Überschrift: Abschnitt“). `aria-expanded` gibt den Zustand an. Eingabe oder Leertaste öffnet die Liste. Escape schließt sie und gibt den Fokus an die Schaltfläche zurück. Auch die Auswahl eines Abschnitts und ein Klick außerhalb schließen die Liste.
- Beschriftungen der Randmarken sind nur bei Fokus und beim Überfahren sichtbar. Als Linknamen stehen sie immer bereit.
- Die Lesefortschrittslinie ist dekorativ und vor assistiver Technik verborgen.
- Nach dem Wechsel liegt der Fokus auf dem Abschnitt. Mit Tab geht es in dessen Inhalt weiter.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `layout` | Zeichenfolge | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | Seitenliste mit Markierung, aufklappbare Zeile mit Lesefortschritt, Randmarken mit Beschriftungen bei Zeiger, Fokus oder Berührung oder haftende Ankerleiste mit Überlauf. Bei `auto` wählt CSS ab `collapse` die Spalte, darunter die aufklappbare Zeile, auch bei der ersten Darstellung. Unter `md` (44rem) öffnet die Liste am unteren Bildschirmrand. Für eine feste Übersicht über einem Artikel auf dem Smartphone verwenden Sie eine Spalte mit `sticky="false"`. Der frühere Alias `compact` für `sheet` gilt bis zum 1. Januar 2027. |
| `collapse` | Zeichenfolge | `lg` | `sm`, `md`, `lg`, `xl` | Haltepunkt für den Wechsel zwischen Spalte und aufklappbarer Zeile bei `auto`: sm 32rem, md 44rem, lg 60rem, xl 72rem. |
| `target` | Zeichenfolge | leer | — | CSS-Selektor für den Inhalt, dessen Überschriften bei fehlenden Einträgen erfasst werden. Ohne Angabe gilt main, ersatzweise body. Überschriften ohne ID erhalten eine. |
| `levels` | Zeichenfolge | `2-3` | — | Zu erfassende Überschriftenebenen, z. B. 2 oder 2-3. Tiefere Ebenen sind eingerückt. |
| `size` | Zeichenfolge | `1/2` | `1/2`, `1` | Größenstufe von Text und Bedienelementen der aufklappbaren Zeile. |
| `sticky` | boolesch | true | — | Hält jede Darstellung beim Scrollen unterhalb von `--sf-contents-inset-block-start` sichtbar. Die Schaltfläche der aufklappbaren Zeile erhält als Hintergrund die Seitenfläche. |
| `line` | Zeichenfolge | `own` | `own`, `edge`, `none` | Linie in Spalte und Ankerleiste: Bei `own` zeichnet die Komponente eine 1 px breite Linie. Bei `edge` zeichnet sie nur die 2 px starke Markierung am logischen Anfangsrand bzw. am unteren Rand der Ankerleiste. Legen Sie das Element dazu bündig an den Trenner des Containers, z. B. als erstes Kind an eine Spalte mit Rahmen oder Innenschatten. Bei `none` unterscheiden nur Farbe und Schriftstärke den aktuellen Abschnitt. `--sf-contents-inset-inline` bestimmt den Textabstand zur Linie. |
| `expand` | Zeichenfolge | `all` | `all`, `current` | Bei `all` zeigen Spalte und aufklappbare Liste alle Ebenen. Bei `current` öffnen sie nur den aktuellen Hauptabschnitt und seine Untereinträge. Andere Zweige zeigen nur den Haupteintrag. Randmarken und Ankerleiste zeigen stets alle Einträge. |
| `overflow` | Zeichenfolge | `more` | `more`, `scroll` | Bei `more` wandern vollständige Einträge der Reihe nach ins Menü „Mehr (n)“. Wie bei `sf-tabs` bleibt der aktuelle Eintrag sichtbar. `scroll` scrollt ohne sichtbaren Scrollbalken horizontal, wie vor 1.5.0 (Journaleintrag `behaviour-contents-bar-overflow-more`). |
| `hash` | Zeichenfolge | `choose` | `choose`, `scroll`, `false` | `choose` (Standard) aktualisiert die URL bei der Auswahl eines Abschnitts, `scroll` zusätzlich beim Scrollen. `false` lässt sie unverändert. `history.replaceState` fügt keinen Verlaufseintrag hinzu. Vor 1.5.0 bedeutete der boolesche Wert „ein“ dasselbe wie `scroll`. Heute bedeuten `true` und das leere Attribut `choose` (Journaleintrag `behaviour-contents-hash-choose`). |
| `label` | Zeichenfolge | — | — | Überschrift und Name des Navigationsbereichs. Standard ist die lokalisierte Beschriftung „Auf dieser Seite“. |
| `heading-level` | Ganzzahl | `2` | 2 bis 6 | Ebene der Listenüberschrift (`role="heading"` und `aria-level`). In der Spalte ist sie sichtbar, in allen Darstellungen benennt sie die Navigation. |
| `items` | Array | `[]` | Beispiel: `[{"id":"intro","text":"Einführung","level":2},{"id":"cdn","text":"Über ein CDN","level":3,"count":2,"status":"error"}]` | Für serverseitig bekannte Abschnitte: `[{id, text, level?, count?, status?}]`. Die Komponente verfolgt diese IDs und sammelt keine Überschriften. Die Standardebene ist 2. Eine positive Anzahl mit `error`, `warning` oder `success` ergänzt für den Eintrag und den zugänglichen Namen ein `sf-badge` mit `line="text"`, etwa „Kontakte: 2 Fehler“. Die Auswahl eines fehlerhaften Abschnitts fokussiert sein erstes ungültiges Feld. Links im Element verwenden `data-count` und `data-status`. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `refresh()` | Objekt | Erfasst die Überschriften im Ziel erneut, wenn sich der Seiteninhalt seit dem Aufbau geändert hat. |
| `toggle()` | Objekt | Öffnet oder schließt die Liste im Modus `sheet`. Bei anderen Darstellungen wird die Aktion mit dem bisherigen Grund `not-compact` abgelehnt. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-contents-change` | `{ id: any, previous: any }` | Beim Scrollen oder Auswählen hat sich der aktuelle Abschnitt geändert. Beim anfänglichen Ermitteln des Abschnitts wird kein Ereignis ausgelöst. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-contents>`, Vertrag `smart.contents`, Version `1.9.0` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Benannter Navigationsbereich. Tab bewegt den Fokus zwischen Links. Eingabe springt zum Abschnitt und fokussiert ihn. In der aufklappbaren Zeile öffnet Eingabe oder Leertaste die Liste. Escape schließt sie und bringt den Fokus zur Schaltfläche zurück. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/contents` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-contents` |

## Siehe auch

- [Benachbarte Seiten](/de/smart/navigation/pager/) öffnet die vorherige oder nächste Seite.
- [Menü](/de/smart/navigation/menu/) navigiert zwischen Bereichen der Website.
- [Registerkarten](/de/smart/navigation/tabs/) wechselt zwischen Panels auf derselben Seite.
