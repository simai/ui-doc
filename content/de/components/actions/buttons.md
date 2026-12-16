---
title: "Schaltflächen"
description: "Lösen Sie Aktionen auf der Seite aus, etwa das Speichern, das Absenden eines Formulars oder das Bestätigen einer Auswahl."
profile: reference
---

# Schaltflächen

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

Eine Schaltfläche löst eine Aktion auf der aktuellen Seite aus, etwa Änderungen speichern, ein Formular absenden oder eine Auswahl bestätigen. Für die Navigation zu einer anderen Seite verwenden Sie einen Link, für eine Aktion ohne sichtbare Beschriftung eine [Symbolschaltfläche](/de/components/actions/icon-buttons/).

## Beispiel

:::example {id="components/buttons/basic" label="Standardschaltfläche"}
:::

## HTML-Struktur

Das Beispiel oben zeigt die minimale Struktur. Zwei Bestandteile sind erforderlich:

1. Ein natives `<button>` mit der Blockklasse `sf-button` und Klassen für Aussehen (`sf-button--default`), Farbschema (`sf-button--primary`) und Größe (`sf-button--size-1`).
2. Ein `<span class="sf-button-text-container">` mit dem sichtbaren Etikett.

- Verwenden Sie `type="button"`, um unbeabsichtigte Formular-Einreichung zu vermeiden. Verwenden Sie `type="submit"` für die Formular-Einreichaktion oder `type="reset"`, um sie zurückzusetzen.
- Legen Sie ein `<i class="sf-icon" aria-hidden="true">` Symbol vor oder nach dem Etikettbehältnis.
- Die Klasse `sf-button` sagt dem Loader, dass er die Komponenten CSS und JavaScript laden soll.

### Schaltfläche oder anderes Element

| Aufgabe | Element |
|:---|:---|
| Eine Aktion auf der aktuellen Seite ausführen | `<button>` mit `sf-button` |
| Zu einer Seite oder einem Abschnitt navigieren | Ein `<a href>` Link. Um den Link als Schaltfläche zu stylen, verwenden Sie die `sf-button` Klassen und Teile ([Beispiel](/de/guide/components/surfaces-and-accessibility/#barrierefreiheit-in-der-komponente-und-im-projekt)). |
| Nur ein Symbol für die Aktion anzeigen | Eine [Icon-Taste](/de/components/actions/icon-buttons/) mit einem zugänglichen Namen |
| Eine Einstellung einschalten | Ein Umschaltknopf mit `aria-pressed` |

Ersetzen Sie die Schaltfläche nicht durch eine Link-Knopf für äußere Erscheinung: Der richtige Element behält die erwartete Tastatur-, Browser- und Hilfstechnikfunktion.

## Varianten

Die Knopf-Elemente werden durch unabhängige Achsen beschrieben: Ansicht, Schema, Größe, Ikone, Dichte, Radius und Sektoren. An jeder Achse nimmt der Knopf ein Wert an.

### Darstellung

Die Klasse `sf-button--{Darstellung}` legt das visuelle Gewicht der Aktion fest. `default` kennzeichnet die in der Regel einzige Hauptaktion der Ansicht. `tonal` hebt eine weitere wichtige Aktion mit dezenter Füllung hervor. `outline` eignet sich für eine zweite markante Aktion im neutralen Schema `on-surface`, etwa „Exportieren“, „Filter“ oder „Zurück“. `ghost` hat das geringste Gewicht und eignet sich für Tabellenzeilen, Karten oder Aktionen im Fließtext. Verwenden Sie für „Abbrechen“ immer `ghost on-surface`, nicht `outline`. `outline primary` ist einem zweiten Handlungsaufruf im Einstiegsbereich einer Website vorbehalten. `surface` ist für farbige Flächen und Bilder vorgesehen. Hintergrund und Rahmen verwenden halbtransparente Stufen der [neutralen Farbskala](/de/guide/colour/palettes/) und funktionieren in beiden Farbschemata.

:::example {id="components/buttons/variants" label="Darstellungsvarianten der Schaltfläche"}
:::

### Farbschema

Das Farbschema legt die Klasse `sf-button--{Schema}` fest. `primary` kennzeichnet eine hervorgehobene Aktion, `on-surface` eine neutrale und `danger` eine irreversible oder gefährliche Aktion wie „Löschen“ in der roten Fehlerfarbe. Nur `outline danger` erhält einen farbigen Rahmen. Bei den anderen Schemata bleibt der Rahmen neutral grau. Das Schema `secondary` ist bei jeder Darstellungsvariante verfügbar.

:::example {id="components/buttons/schemes" label="Kombinationen aus Darstellung und Farbschema"}
:::

Für einen Low-Emphase-Button neben einem Feld oder in einem Panel-Header kombinieren `sf-button--on-surface sf-button--on-surface-variant`. Seine Füllung, Grenze und Zustände folgen `on-surface`, während der Text und das Symbol `--sf-on-surface-variant` verwenden. Die Variante `default` behält ihre inverse Vordergrundfarbe.

Die zweitäre Farbpalette ist fast neutral und sieht bei der `tonal on-surface`-Schaltfläche so grau aus wie die `tonal secondary`-Schaltfläche. Für eine weiche farbige Schaltfläche verwenden Sie `tonal primary`.

### Schaltfläche mit Menü

Eine geteilte Schaltfläche bietet eine Hauptaktion und daneben ein Pfeilmenü für alternative Ausführungen derselben Aktion. Das umschließende `<span class="sf-button-split">` enthält die Aktion als `.sf-button` und eine quadratische `.sf-icon-button` derselben Größe mit dem Symbol `expand_more`. Geben Sie dem Pfeil `aria-haspopup="menu"`, `aria-expanded` und ein verständliches `aria-label`. Die Teile schließen bündig aneinander an und haben innen gerade Ecken und eine 1 px breite Trennlinie. Für die Hauptaktion verwenden Sie `default primary`, für eine gewöhnliche Aktion `outline on-surface`. Soll die geteilte Schaltfläche die ganze Zeile füllen, kombinieren Sie `sf-button-split--full-width` mit einer Schaltfläche in voller Breite. In der Smart-Komponente entspricht dies `<sf-button menu split>`.

:::example {id="components/buttons/split" label="Geteilte Schaltfläche"}
:::

### Größe

Größen `1/3`, `1/2`, `1`, `2` und `3` Skala Höhe, Polsterung, Text und Symbole zusammen. Größe `1` ist Standard für Formulare und Symbolleisten. Passen Sie die Größe der Felder in der gleichen Zeile.

:::example {id="components/buttons/sizes" label="Schaltflächengrößen"}
:::

### Symbole

Das Symbol steht vor dem Text, danach oder an beiden Seiten; die Reihenfolge wird vom HTML bestimmt. Die Größe des Symbols folgt der Größe der Schaltfläche. Der dekorativen Ikone geben Sie `aria-hidden="true"`.

:::example {id="components/buttons/icons" label="Symbole in einer Schaltfläche"}
:::

### Höhe

Überschreiben Sie die Höhe, um eine Taste mit benachbarten Steuerelementen auszurichten oder geben Sie ihr mehr Gewicht, während der Text und Symbole auf ihre ursprüngliche Größe. Fügen Sie eine Höhe Klasse neben `sf-button--size-*`. Ohne eine Höhe Klasse, die Schaltfläche verwendet die Standardhöhe für seine Größe.

:::example {id="components/buttons/height" label="Höhe der Schaltfläche"}
:::

| Klasse | Höhe mit `sf-button--size-1` | Wann nehmen? |
|:---|:---|:---|
| `sf-button--height-low` | 32 | Dichte Tabellen und Werkzeugleisten |
| ohne Klasse | 40 | fast überall |
| `sf-button--height-high` | 48 | Eine große eigenständige Aktion |
| `sf-button--height-highest` | 56 | Die größte eigenständige Aktion |

Jede Höhe entspricht einem Schritt auf der Taste [Größenskala](/de/guide/size-and-type/size-ladder/). Die Seitenpolsterung erhöht sich mit der Höhe, um den Kanten-zu-Icon-Abstand zu halten. In einer kompakten Region (`data-sf-density="compact"`) verschiebt jede Höhe einen Schritt nach unten. Die Variablen `--sf-button-padding-block` und `--sf-button-padding-inline` überschreiben die Höhenklasse.

### Eckenradius

Die Schaltfläche verwendet den Eckenradius für Bedienelemente (`radius-ui`). `radius-square` ergibt gerade Ecken, `radius-rounded` vollständig gerundete Enden. `radius-default` bleibt aus Kompatibilitätsgründen erhalten und verwendet denselben Wert `--sf-radius--ui`. Andere `radius-*`-Klassen haben hier keine Wirkung. Die im Abschnitt „Variablen“ beschriebene Variable `--sf-button-radius` gilt nicht für Symbolschaltflächen vom Typ `sf-icon-button`. Für eine quadratische Symbolschaltfläche setzen Sie `radius-square` direkt an der jeweiligen Schaltfläche.

:::example {id="components/buttons/radius" label="Eckenradius der Schaltfläche"}
:::

### Segmente

Mit `segment-start`, `segment-middle` und `segment-end` schließen mehrere Schaltflächen bündig aneinander an. Innen sind die Ecken gerade, gemeinsame Kanten erhalten nur einen Rahmen. Geben Sie der Gruppe `role="group"` und einen gemeinsamen zugänglichen Namen. Jedes Segment kann eine unabhängige Umschaltfläche sein. Verwenden Sie dafür `outline` im Farbschema `on-surface` mit `aria-pressed`. Für eine einzelne Auswahl aus mehreren Ansichten, Zeiträumen oder Farbschemata verwenden Sie [`sf-segmented`](/de/smart/actions/segmented/).

:::example {id="components/buttons/segments" label="Segmentierte Schaltflächen"}
:::

## Zustände

Die Schaltfläche reagiert selbst auf das Überfahren mit der Maus und auf das Drücken. Die übrigen Zustände legt das HTML fest. Zustandsklassen steuern keine Netzwerkanfrage. Die Anwendung setzt sie vor der Aktion, entfernt sie anschließend und gibt das Ergebnis aus.

### Fokus

Die Tabierung auf eine Schaltfläche zeigt einen `:focus-visible` Ring. Klicken mit einer Maus nicht. Das Beispiel verwendet die `focus-visible` Klasse, die die Komponente CSS wie `:focus-visible` behandelt.

:::example {id="components/buttons/state-focus" label="Schaltflächen mit Tastaturfokus"}
:::

### Gedrückt

Eine Umschaltfläche mit unveränderlicher Beschriftung meldet ihren Zustand über `aria-pressed="true"` oder `"false"`. Ändert sich die Beschriftung selbst, etwa von „Zu Favoriten hinzufügen“ zu „In Favoriten“, lassen Sie `aria-pressed` weg und setzen für den gedrückten Zustand `sf-button--pressed`. Das Attribut und die Klasse sind für neutrale Umschaltflächen vom Typ `outline` oder `ghost` im Farbschema `on-surface` vorgesehen (Entscheidung C211). Gefüllte, getönte und primäre Schaltflächen lösen Aktionen aus. Die Klasse `active` kennzeichnet das momentane Drücken oder den aktuellen Eintrag.

:::example {id="components/buttons/state-active" label="Umschaltflächen"}
:::

### Deaktiviert

Das native `disabled`-Attribut gibt allen Tastenstilen ein graues Aussehen und verhindert Fokus und Aktivierung. Die `disabled`-Klasse unterdrückt nur Schwebe-, Druck- und Fokuseffekte, außer bei `sf-button--surface`, wo es auch deaktiviertes Styling anwendet. `aria-disabled="true"` ändert an sich nicht das Styling oder verhindert die Aktivierung.

:::example {id="components/buttons/state-disabled" label="Deaktivierte Schaltflächen"}
:::

### Wird geladen

Kombinieren Sie `loading sf-button-state-loading` mit nativem `disabled` und `aria-busy="true"`, um eine wiederholte Aktivierung zu verhindern. Jede Variante nimmt ihr deaktiviertes Aussehen an und zeigt eine [Spinner](/de/components/feedback/spinner/) Größe, die zu ihrem Symbol passt.

- Auf einem beschrifteten Button mit einem Icon ersetzt der Spinner das führende oder, falls nicht vorhanden, das hintere Icon.
- Bei einer Taste ohne Ikone liegt der Spinner über der Beschriftung. Die Beschriftung bleibt an Ort und Stelle und wird transparent, weshalb die Breite der Taste nicht verändert wird;
- Auf einem [Icon-Button](/de/components/actions/icon-buttons/) ersetzt der Spinner das Symbol.

Die Beschriftung bleibt im HTML und liefert weiterhin den zugänglichen Namen. `aria-busy="true"` signalisiert die laufende Aktion. Der [Ladeindikator](/de/components/feedback/spinner/) hat die Textfarbe der deaktivierten Schaltfläche. Sie können die Farbe mit `--sf-loader--color` an der Schaltfläche oder einem übergeordneten Element ändern. Normalerweise erscheint ein Kreisbogen. Bevorzugt der Benutzer reduzierte Bewegung, erscheint stattdessen der gesamte Ring mit 32 % Deckkraft.

:::example {id="components/buttons/state-loading" label="Schaltflächen im Ladezustand"}
:::

Laden pro Schritt: Schaltfläche mit Ikone, Schaltfläche ohne Ikone neben einer identischen Schaltfläche im Ruhezustand (gleiche Breite) und Schaltfläche mit einer Ikone.

:::example {id="components/buttons/loading-sizes" label="Ladezustand in allen Größen"}
:::

Der Konstruktor `Buttons` zeichnet den Spinner selbst. Stellen Sie den Spinner-Block an die Stelle der Ikone in der Layout-Struktur und für die Taste ohne Ikone vor der Beschriftung mit der Klasse `sf-button-spinner--overlay`:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">Speichern</span>
</button>
```

Der `sf-button--loading` Modifikator in der Klassenliste entfernt nur die Füllung aus `sf-button--default` in Kombination mit `sf-button--primary` oder `sf-button--danger`. Er gibt keinen Spinner wieder. Verwenden Sie `loading sf-button-state-loading` für den Ladezustand.

## Barrierefreiheit

- Nennen Sie das Ergebnis im Etikett, wie z.B. -Speichern statt -Ja.
- Eine Taste ohne sichtbaren Text erhält ein beschreibendes Label über `aria-label`; dazu gibt es [eine Taste mit Ikone](/de/components/actions/icon-buttons/).
- Verwenden Sie `aria-pressed` für einen Toggle und `<a>` für die Navigation.
- Verwenden Sie native `disabled`, um die Schaltfläche zu deaktivieren. Farbe oder eine Klasse allein ist unzureichend.
- Während der Ladenphase setzen Sie `aria-busy="true"` und speichern Sie die Beschriftung: Der Spinner soll kein einziger Anzeichen für die Arbeit sein. Die Beschriftung unter dem Spinner bleibt sichtbar und ist der Namen der Schaltfläche.
- Nach einer asynchronen Aktion melden Sie das Ergebnis neben dem Button oder in einer Statusregion.
- Windows-Hochkontrastmodus gilt die gleiche Füllung auf alle Tasten. Gefüllte und klangliche Tasten ziehen einen 1 px Rand innerhalb der Taste Höhe, um sie von skizzierten Tasten zu unterscheiden.
- Logische Abstände und Segmentkanten spiegeln sich in rechts-links Layouts (`dir="rtl"`). Verwenden Sie Dienstprogramme auf dem Container, um Knöpfe auf schmalen Bildschirmen zu wickeln oder zu dehnen.

## JavaScript

Die Komponente registriert die `Buttons` Klasse, die aus ihren Parametern einen Button baut. `SF.Loader` ist verfügbar, wenn `window` `sf-loader-init` feuert. `SF.Loader.ready('Buttons', callback)` gibt die Klasse sofort an den Callback weiter, wenn sie bereits registriert ist oder sobald die Registrierung abgeschlossen ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: 'Speichern', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| Parameter `param` | Standardwert | Zweck |
|:---|:---|:---|
| `text` | leer | Unterschrift |
| `type` | `default` | Aussehen: `default`, `tonal`, `outline`, `surface` oder `ghost` |
| `scheme` | `primary` | Struktur |
| `size` | `1` | Größe |
| `icon`, `iconPosition` | —, `start` | Symbol und Position (`start` oder `end`) |
| `iconLeft`, `iconRight` | — | Explizite Symbole vor und nach dem Label |
| `height` | `default` | Höhe: `low`, `default`, `high` oder `highest`. Setzt die Klasse `sf-button--height-{Wert}`. |
| `radius` | — | Fügt die Klasse `radius-{Wert}` hinzu. |
| `loading` | `false` | Setzt `loading`, `aria-busy="true"` und `disabled` und macht einen Spinner. |
| `disabled` | `false` | Setzt native `disabled`. |

Der `<button>` erhält die Attribute in `attrs`. Wenn `attrs` `type` auslässt, wird der Button `type="button"`.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-button` |
| Bestandteile | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| Modifikatoren | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| Größen | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-button`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-button-background-color` | Ausruhen füllen. Hover, gepresst, und deaktivierte Zustände verwenden ihre eigenen Füllungen. | `var(--sf-primary)` (abhängig von Darstellung und Farbschema) |
| `--sf-button-color` | Ausruhende Etikettenfarbe. | `var(--sf-on-primary)` (abhängig von Darstellung und Farbschema) |
| `--sf-button-border-color` | Ausruhende Randfarbe. Sichtbar, wenn die Randbreite Null übersteigt. | `transparent` (abhängig von Darstellung und Farbschema) |
| `--sf-button-border-width` | Rahmenbreite an allen Seiten (bei outline: `var(--sf-px)`). | `0` (abhängig von Darstellung) |
| `--sf-button-radius` | Eckenradius. | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | Innenabstand vor und nach dem Inhalt entlang der Inline-Achse. | `var(--sf-ui-1--space-x)` (abhängig von Größe) |
| `--sf-button-padding-block` | Polsterung über und unter dem Inhalt. | `var(--sf-ui-1--space-y-tightness-default)` (abhängig von Größe und Abstand) |
| `--sf-button-max-width` | Maximale Breite vor `overflow="truncate"` fügt eine Ellipse hinzu. Das `max-width` Attribut hat Vorrang, und die Behälterbreite bleibt die obere Grenze. | `100%` |
| `--sf-button-pressed-background-color` | Füllen Sie für einen Toggle in seinem on-state (`pressed`, `aria-pressed="true"`). Hover, Presse und deaktivierte Stile haben Vorrang. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | Beschriftung und Symbolfarbe eines Umschaltens in seinem Zustand. | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-button`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-button--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--outline.sf-button--primary`: `var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button--outline`: `solid` | `border-style` |
| `--sf-button--border-top-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button--outline`: `var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button .sf-button-text-container`: `transparent` | `background-color` |
| `--sf-button-text-container--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`: `var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## Siehe auch

- [Icon-Tasten](/de/components/actions/icon-buttons/)
- [Knopfgruppe](/de/components/actions/button-group/)
- [Knopfe intelligente Komponente](/de/smart/actions/buttons/)
