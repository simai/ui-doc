---
title: "Badges"
description: "Zeigen Sie neben einem Objekt einen kurzen Status, eine Kategorie oder einen Zähler."
profile: reference
---

# Badges

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

Ein Badge zeigt neben einem Objekt einen kurzen Status, eine Kategorie oder einen Zähler. Es ergänzt den Hauptinhalt. Verwenden Sie für Aktionen, Filter oder [Benachrichtigungen](/de/components/feedback/alerts/) die entsprechenden Bedienelemente. Für einen Status ohne Text eignet sich der [Statuspunkt](/de/components/feedback/dot/).

## Beispiel

:::example {id="components/badges/basic" label="Status-Badge"}
:::

## HTML-Struktur

Die Textelemente sind als `sf-badge` → `sf-badge-text-container` → `sf-badge-text` verschachtelt. Das Symbol `sf-icon` steht in `sf-badge-icon-container`.

- Auf dem `sf-badge`-Block – ein Art-Klasse, eine Farbklasse und eine Größenklasse. Ohne Art- und Farbklasse wird der Bade in der Standardfarbe des Textes gefüllt, ohne Größe wird die Stufe `1/3` verwendet.
- Platzieren Sie Text in `sf-badge-text`. Er bleibt auf einer Zeile und schneidet mit einer Ellipse, wenn der Speicherplatz begrenzt ist.
- Legen Sie ein optionales Symbol vor oder nach dem Text.

Zusätzliche Badge-Klassen:

- `sf-badge--line-text` passt das Badge an den umgebenden Text an. Die Höhe entspricht der Zeilenhöhe, die Zahl übernimmt die Schriftgröße. Eine einzelne Ziffer steht in einem Kreis von einer Zeilenhöhe.
- `sf-badge--disabled` stilisiert ein Badge innerhalb einer deaktivierten Steuerung, wie eine Auswahlkarte oder Menüpunkt. Es verwendet deaktivierte Farben in jedem Erscheinungsbild.
- `sf-badge--dot` zeigt einen Punkt an einem Anker ohne eine Zahl. Seine Größe folgt der Größe des Ankers.
- `sf-badge-spinner` ersetzt das Symbol durch einen Spinner, während die Arbeit im Gange ist, wobei das Abzeichen die gleiche Größe hat.

## Varianten

### Darstellung

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [Klassenreferenz](#css-klassen)

Ein Badge ohne Darstellungsklasse hat eine dezente graue Fläche im Farbton `neutral`. `sf-badge--tonal` übernimmt die Farbe der gewählten Rolle bzw. des Status. `sf-badge--outline` zeigt nur den Rahmen und eignet sich für Versions- oder Typangaben neben einer Überschrift. `sf-badge--main` ist vollständig gefüllt und für einen auffälligen Zähler im Fehlerzustand (`sf-badge--main sf-badge--error`) vorgesehen. Mit einer anderen Farbe erscheint `main` wie ein Badge mit dezenter Füllung.

:::example {id="components/badges/types" label="Darstellungsvarianten eines Badges"}
:::

### Farbe

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [Klassenreferenz](#css-klassen)

Verwenden Sie eine Themenrolle (`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary` oder `sf-badge--on-surface`) oder einen Status (`sf-badge--info`, `sf-badge--success`, `sf-badge--warning` oder `sf-badge--error`). Wählen Sie einen Status basierend auf seiner Bedeutung. Die `on-surface`-Rolle hat kein tonales Aussehen.

:::example {id="components/badges/overview" label="Badge-Farben je Darstellungsvariante"}
:::

### Farbe aus der Palette

`sf-badge--<farbton>` • [Klassenreferenz](#css-klassen)

Datenabhängige Farben, etwa für Katalogbereiche oder Projektkennzeichnungen, wählen Sie ausschließlich aus der [statischen Palette](/de/guide/colour/palettes/#statische-palette), über eine Tonklasse: `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet` – für jeden der sechzehn Namen von `red` bis `gray`. Die Klasse setzt selbst die Fläche (Ton 50 auf Füllstufe 24, `--sf-teal-50--alfa-24`) und den Text `--sf-on-surface`. Dadurch ist das Badge in hellem und dunklem Farbschema gleich gut lesbar. Verwenden Sie keinen eigenen Farbcode (`#00838f`). Für Erfolg oder Fehler verwenden Sie die Statusklassen: Mit einer Statusklasse wirkt der Ton nicht. Das HTML finden Sie im gleichnamigen Tab.

:::example {id="components/badges/palette" label="Badges in Palettenfarben"}
:::

### Größe

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [Klassenreferenz](#css-klassen)

Die Stufen `sf-badge--size-1/3`, `sf-badge--size-1/2` und `sf-badge--size-1` sind auf Desktop und Smartphone 24, 28 bzw. 32 px hoch. Schriftgröße, Innenabstände und Symbolgröße ändern sich gemeinsam. Badges derselben Größenstufe bleiben bei allen Darstellungen gleich hoch, sodass `tonal`, `outline` und `main` nebeneinander bündig ausgerichtet sind. Wählen Sie die Stufe der umgebenden Bedienelemente. Für einen kreisrunden Zähler mit einer Ziffer setzen Sie `sf-badge--figure`. Dann entspricht die Breite der Höhe.

:::example {id="components/badges/sizes" label="Badge-Größen"}
:::

Abstand vom Rand – `--sf-space-1/2`: 12 px auf dem Computer und 8 px auf dem Smartphone, wie bei allen Abstandsschritten; dichter `sf-badge--tight` – Abstand im eigenen Maß.

:::example {id="components/badges/tight" label="Kompaktes neben normalem Badge"}
:::

### Im Fließtext

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [Klassenreferenz](#css-klassen)

Die Klassen `sf-badge--line-1/2`, `sf-badge--line-1` und `sf-badge--line-2` passen das Badge an die Zeile der jeweiligen Textstufe an. Das Badge übernimmt die Zeilenhöhe, seine Beschriftung ist eine Schriftstufe kleiner und fügt keine vertikalen Innenabstände hinzu. Tabellenzeilen und Feldgruppen behalten so ihre Höhe.

:::example {id="components/badges/line" label="Badge im Fließtext"}
:::

### Symbole

Das Symbol in `sf-badge-icon-container` steht am logischen Anfang oder Ende des Badges und übernimmt dessen Farbe und Größe. Geben Sie bei einem reinen Symbol-Badge oder einem abgekürzten Zähler in `sr-only` den vollständigen Text an. Mit `sf-badge--icon-only` bleibt nur das Symbol sichtbar. Das Badge wird quadratisch, der ausgeblendete Text liefert seinen zugänglichen Namen.

:::example {id="components/badges/icons" label="Badges mit Symbolen"}
:::

### Badge am Bezugselement

Setzen Sie den Zähler oder Punkt als direktes Kindelement in sein Bezugselement. Das Framework übernimmt die Positionierung. Als Bezugselement eignen sich ein Avatar (`sf-avatar`), eine Symbolschaltfläche (`sf-icon-button`) oder ein Wrapper (`sf-badge-anchor`) um ein Symbol oder ein anderes Element:

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

Der Mittelpunkt des Badges liegt an der oberen, in Schreibrichtung letzten Ecke (bei LTR rechts, bei RTL links). Beim Kreis liegt er im Winkel von 45° auf dem Rand, bei einer abgerundeten Ecke auf dem entsprechenden Kreisbogen und beim Quadrat direkt auf der Ecke. Das Badge überlappt das Bezugselement und ragt höchstens um seine halbe Größe darüber hinaus. Der Statusindikator eines Avatars bleibt an der unteren Ecke.

:::example {id="components/badges/anchored" label="Badge am Bezugselement"}
:::

Umschließen Sie das Symbol mit `sf-badge-anchor`. Der Text des Symbols ist seine Ligatur. Platzieren Sie das Badge deshalb außerhalb von `sf-icon`. Der Wrapper unterstützt `sf-badge-anchor--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` und `--size-3` (Standard: `1`). Wählen Sie als Form `sf-badge-anchor--square` (Standard), `--rounded` (Eckenradius der Bedienelemente) oder `--round`. Der Wrapper kann auch als Bezugselement für eine Paketkomponente dienen.

:::example {id="components/badges/anchor-wrapper" label="Wrapper um das Symbol"}
:::

| Attribut | Funktion |
|:---|:---|
| `data-count` | Eine ganze Zahl. Ein Null (`0`), leer oder negativer Wert versteckt das Abzeichen. |
| `data-dot` | Ein Punkt ohne Zahl zeigt etwas Neues an. Er erscheint, wenn `data-count` abwesend ist. |
| `data-cap` | Die Schwellenwerte für `99`. Größere Zählungen erscheinen als `99+`. |
| `data-label` | Eigene Formulierungen: Für einen Punkt wird die Textentsprechung angegeben, für einen Zähler die durch `\|` getrennten Pluralformen. `{count}` steht an der Position der Zahl, etwa `{count} Anfrage\|{count} Anträge\|{count} Anträge`. |

Das Skript `SF.AnchoredBadge` überwacht solche Badges und reagiert auch auf später hinzugefügte oder geänderte Elemente. Die Seite muss nur die Attribute aktualisieren. `SF.AnchoredBadge.init(scope)` verarbeitet einen Teilbaum sofort, `update(badge)` ein einzelnes Badge. Pro Seite läuft unabhängig von der Zahl der Elemente nur eine Skriptinstanz. Sie schreibt den Namen des Bezugselements nur bei Änderungen und hängt die Ergänzung nie doppelt an.

Der Schritt Ankergröße bestimmt die Größe des Abzeichens:

| Schritt des Ankeres | Zähler | Punkt | Schlaufe |
|:---|:---|:---|:---|
| `1/4`, `1/3` | als Punkt dargestellt | 6px | 1px |
| `1/2` | als Punkt dargestellt | 8px | 2px |
| `1` | 16 px hoch | 12px | 2px |
| `2` | 16 px hoch | 12px | 2px |
| `3` | 16 px hoch | 16px | 2px |

Werte gehen von einer 16px-Wurzelschriftgröße aus. Ein Icon-Button oder Wrapper verwendet seinen `--size-N`-Schritt. Avatare bei `1/4`, `1/3`, `--line-1/2` oder `--line-1` verwenden Ankerschritt `1/3`. Avatare bei `1/2` oder `--line-2` verwenden `1/2`. An den Ankern `1/3` und `1/2` erscheint eine Zahl als Punkt, mit der exakten Anzahl in seinem zugänglichen Namen und Tooltip. Ziffern verwenden tabellarische Zahlen: Eine Ziffer bildet einen Kreis, während zwei oder drei Ziffern das Abzeichen erweitern.

Zähler und Punkt am Bezugselement verwenden in beiden Farbschemata die Fehlerrolle: `--sf-error` für die Fläche und `--sf-on-error` für die Ziffern. So hebt der Zähler neue Inhalte hervor. Farbklassen am Badge ändern diese Darstellung nicht.

Ein Ring trennt das Abzeichen von seinem Anker und entspricht der darunter liegenden Oberfläche. Ein expliziter `--sf-badge-ring-color` hat Vorrang. Ansonsten verwendet der Ring die erhöhte Framework Oberflächenfarbe eines Dropdowns, Kontextmenüs, Untermenüs, Admin-Menüs, Schubladen, Popover, Modal oder Toast. Er fällt zurück auf die Seitenoberfläche, `--sf-surface-page`. Dies funktioniert sowohl in hellen als auch dunklen Themen.

Die Smart-Komponenten [Avatar](/de/smart/content/avatar/), [Symbole](/de/smart/content/icons/) und [Symbolschaltflächen](/de/smart/actions/icon-buttons/) erzeugen das Badge über `badge-count`, `badge-dot`, `badge-cap` und `badge-label`. In der [kompakten Menüleiste](/de/components/navigation/menu/#zähler-und-leiste) wandert der Zähler einer Zeile auf ihr Symbol.

## Barrierefreiheit

- Ein Abzeichen ist nicht interaktiver Text. Er hat keine Rolle und erhält keinen Fokus.
- Fördern Sie Bedeutung im Text, mit Farbe als Verstärkung.
- Deko-Icons mit `aria-hidden="true"` ausblenden. Für ein Icon-Only-Abzeichen oder eine Abkürzung wie          .99+ ., den Volltext in `sr-only` und verstecken Sie den sichtbaren Teil vor Bildschirmlesern.
- Ein Zähler braucht Kontext, etwa „3 neue Nachrichten“. Geben Sie ihn im benachbarten Text oder über `sr-only` an.
- Ein am Bezugselement befestigtes Badge ergänzt dessen zugänglichen Namen. Ziffern und Punkt sind für Screenreader ausgeblendet. Stattdessen wird `aria-label` am Bezugselement bzw. am umgebenden Link oder der Schaltfläche ergänzt, etwa „Anna Berger, 3 ungelesene Nachrichten“. Ein Punkt bedeutet „neuer Inhalt“. Auf Englisch lauten die Ausgaben „3 unread“ und „new“. Auch bei der sichtbaren Angabe `99+` enthält der zugängliche Name die genaue Anzahl.
- Wenn sich der Wert ändert, während der Benutzer auf der Seite ist, verwenden Sie `aria-live` oder `role="status"` in der umliegenden Region, um ihn anzukündigen.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-badge` |
| Bestandteile | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| Modifikatoren | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| Größen | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-badge`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-badge-background-color` | Hintergrundfarbe des Badges. Diese Variable hat Vorrang vor der Farbklasse `sf-badge--<Farbton>`. Die Klasse verwendet Ton 50 auf Füllstufe 24. | `var(--sf-surface-container)` (verschiedenes Aussehen, Schema, Status und Farbton) |
| `--sf-badge-color` | Farbe von Text und Symbol. Diese Variable hat Vorrang vor der Farbklasse `sf-badge--<Farbton>`, die `--sf-on-surface` verwendet. | `var(--sf-on-surface)` (verschiedenes Aussehen, Schema, Status und Farbton) |
| `--sf-badge-border-color` | Rahmenfarbe. Sie wird erst bei einer Rahmenbreite größer als null sichtbar. Im Grundzustand wird die Grafikfarbe des dezenten Rands verwendet, etwa wenn eine invertierte Fläche eine sichtbare Abgrenzung erfordert. Bei der Standardbreite 0 bleibt der Rand unsichtbar. | `var(--sf-on-neutral-container-graphic)` (abhängig von Darstellung und Farbschema und Status) |
| `--sf-badge-border-width` | Die Rahmenstärke an allen Seiten, Länge. Der Rahmen wird innerhalb der Badge-Größe gezeichnet: der Abstand gibt der Rahmenbreite nach, weshalb das Badge die gleiche Höhe und Breite wie der Rahmen hat, mit oder ohne Rahmen. | `0` (abhängig von Darstellung) |
| `--sf-badge-radius` | Eckenradius. | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | Innenabstand vor und nach dem Text. Standardmäßig gilt in jeder Größe `--sf-space-1/2`. `sf-badge--tight` (auch `sf-badge tight`) verwendet `--sf-space-1/3`. Bei einer einzelnen Ziffer und beim klassenbasierten Zähler gilt `--sf-space-1/4`, damit das Badge rund bleibt. Ein Badge mit ausschließlich einem Symbol (`sf-badge--icon-only`) übernimmt den vertikalen Abstand und bleibt quadratisch. | `var(--sf-space-1/2)` (verschiedene Größen und Engegrade) |
| `--sf-badge-padding-block` | Padding über und unter dem Text. | `var(--sf-ui-1/3--space-y-tightness-low)` (abhängig von Größe) |
| `--sf-badge-gap` | Abstand zwischen Symbol und Text; für ein Symbol mit Namen und Wert – Abstand an beiden Seiten des Trennzeichens, dort `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | Farbe des Ringes, der ein Abzeichen von seinem Avatar, Symbol oder Symbol-Knopfanker trennt. Passen Sie die Oberfläche unter dem Anker an. Framework Flächen (Menüs, Listen, Schubladen, Modals und Toasts) liefern diesen Wert. Stellen Sie ihn für benutzerdefinierte Oberflächen ein. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | 1 px breite Trennlinie zwischen Name und Wert im selben Badge („sf-wizard | 1.5.3“): bei einem Badge mit Rahmen dessen Rahmenfarbe, bei einem gefüllten Badge `--sf-outline`. | `var(--sf-outline)` (abhängig von Darstellung und Farbschema und Status) |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-badge`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-badge--anchor-border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## Siehe auch

- [Statuspunkt](/de/components/feedback/dot/)
- [Alerts](/de/components/feedback/alerts/)
- [Schwierige intelligente Komponente](/de/smart/feedback/badges/)
