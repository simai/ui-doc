---
title: "Registerkarten"
description: "Wechseln Sie zwischen zusammengehörigen Inhaltsbereichen, ohne die Seite zu verlassen."
profile: reference
---

# Registerkarten

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Registerkarten zeigen jeweils einen von mehreren zusammengehörigen Inhaltsbereichen. Der Wechsel erfolgt auf derselben Seite. Die kurzen Bezeichnungen beziehen sich auf dasselbe Objekt. Für Abläufe mit fester Reihenfolge verwenden Sie eine [Schrittanzeige](/de/components/navigation/step/).

## Beispiel

:::example {id="components/tabs/overview" label="Unterstrichene Registerkarten"}
:::

## HTML-Struktur

`sf-tabs` enthält `sf-tabs-top-container` mit der Liste `sf-tabs-top` für die Registerkarten. Daneben steht `sf-tabs-main-container` mit den zugehörigen Panels `sf-tabs-main-tab`.

- Wenden Sie `flex flex-col` auf die Wurzel `sf-tabs` an. Wurzelmodifikatoren setzen die Variante und Größe.
- `sf-tabs-top-container` verwendet das Dienstprogramm `flex` und zeichnet die Zeile unterhalb der Registerkarten.
- Geben Sie `sf-tabs-top` das Dienstprogramm `flex` und ein `aria-label`. Legen Sie die Tabs direkt in sie.
- Jede Registerkarte ist ein `sf-button` (oder `sf-icon-button`) mit einer Schaltfläche Variante, Schema und Größe, typisch `sf-button--default sf-button--primary sf-button--size-1`. Legen Sie das Etikett in `sf-button-text-container`. Die Registerkarte Variante liefert die Farben, und die Registerkarte arrangiert sein eigenes Symbol und Etikett ohne `flex items-cross-center` auf der Schaltfläche.
- Die Panels in `sf-tabs-main-container` entsprechen den Registern in Quellreihenfolge. Geben Sie eine `sf-tabs-main-tab` pro Registerkarte an.
- Die Tabzeile weder wickelt noch scrollt. Tabs, die nicht passen, bewegen sich in eine Schaltfläche am Ende. Die gewählte Registerkarte bleibt sichtbar und die Tab-Ordnung bleibt gleich.

## Varianten

### Darstellung

`sf-tabs--underline`, `sf-tabs--pills` • [Referenz](#css-klassen)

Tabs haben zwei Varianten. Die Standard-Unterstreichung Variante (explizit `sf-tabs--underline`) platziert Text Tabs nebeneinander und unterstreicht das ausgewählte Etikett auf seine Textbreite. Verwenden Sie es für Seiten-oder Kartenabschnitte. Die `sf-tabs--pills` Variante hinterlässt 4 px zwischen Tabs. Die gewählte Pille verwendet eine weiche Primärfüllung (`--sf-primary-container`). Andere Pillen haben einfachen Text, keine Grenze, und ein Highlight auf Hover. Verwenden Sie Pillen für Filter oder Periodenauswahl.

Das ausgewählte Etikett wird halbkalt, ohne die Breite zu ändern, so dass benachbarte Tabs an Ort und Stelle bleiben.

:::example {id="components/tabs/appearance" label="Linie und farbige Fläche"}
:::

### Größe

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [Referenz](#css-klassen)

Die Registerkarten verwenden die Größenstufen der Schaltflächen. Der Modifikator am Wurzelelement bestimmt Schriftgröße, Innenabstände und Abstand zum Symbol. Geben Sie den Schaltflächen der Einträge dieselbe Größe (`sf-button--size-1/2`, `sf-button--size-1`, `sf-button--size-2`). Eine Registerkarte der Stufe 1 ist mit 40 px genauso hoch wie eine Schaltfläche derselben Größe.

:::example {id="components/tabs/sizes" label="Drei Größen"}
:::

### Platzierung

`sf-tabs--vertical` • [Referenz](#css-klassen)

Tabs bilden standardmäßig eine Zeile über den Panels. Verwenden Sie `sf-tabs--vertical`, um sie in einer Spalte neben dem Panel zu platzieren, z.B. in Einstellungen mit vielen Abschnitten. Wenden Sie `flex flex-row` auf die Root- und `flex flex-col` auf die Liste an.

:::example {id="components/tabs/orientation" label="Platzierung"}
:::

### Nur Symbole

Der Punkt kann eine Ikone-Button-Komponente `sf-icon-button` sein – für eine kompakte Werkzeugleiste. Jeder muss einen `aria-label` haben, die Ikone ist über `aria-hidden="true"` unsichtbar.

:::example {id="components/tabs/icons" label="Registerkarten mit Symbolen"}
:::

## Zustände

### Ausgewählt

Die ausgewählte Registerkarte und das ausgewählte Panel empfangen `selected`. Andere Panels erhalten `hidden`. Stellen Sie die erste Registerkarte mit einem Null-basierten `data-active-index` auf dem Root oder `selected` auf einem Tab ein. Andernfalls öffnet sich die erste Registerkarte. Das Skript hält `data-active-index` synchron und ändert die Attribut-Schalter-Registerblätter.

:::example {id="components/tabs/state-selected" label="Zweite Registerkarte geöffnet"}
:::

### Deaktiviert

Der Attribut `disabled` auf einer Schaltfläche (oder der Klasse `disabled`, oder `aria-disabled="true"`) verhindert die Auswahl eines Elements: Klick und Pfeiltasten werden ignoriert.

:::example {id="components/tabs/disabled" label="Deaktivierte Registerkarte"}
:::

### Fokus

Der fokussierte Element erhält ein Knopf-Design über `:focus-visible`. Im Beispiel wird der Fokus durch die Klasse `focus-visible` dargestellt, die vom CSS der Schaltfläche wie der Pseudoklasse gelesen wird.

:::example {id="components/tabs/state-focus" label="Eintrag mit Tastaturfokus"}
:::

## Verwendung

### Frühere Bezeichnungen

Frühere Namen bleiben bis 2027-01-01 verfügbar. Ihre Verwendung erscheint in `SF.deprecations`.

| Bisher | Neu |
|:---|:---|
| `sf-tabs` ohne Modifikator: gefüllte Tasten | Entfernte Variante. Ohne Modifikator verwenden Tabs eine Unterstreichung. |
| `sf-tabs--full` | Unterstrichene Tabs teilen die Zeile gleichmäßig, jede mindestens so breit wie ihr Etikett. |
| `sf-tab` mit `nav > ul > li` und `sf-tab-inactive` / `sf-tab-active` Teilen | `sf-tabs` mit Tasten in `sf-tabs-top` |
| `data-active` an der Wurzel des `sf-tab` | `data-active-index` auf der Wurzel oder `selected` auf einer Registerkarte |
| `SF.Tab` | `SF.Tabs.init()` und `SF.Tabs.activate()` |
| `sf:tab-change`-Ereignis | Klassenbasierte Tabs haben kein Änderungsereignis. Beobachten Sie `data-active-index` oder verwenden Sie `<sf-tabs>` mit seinem `sf-tabs-change` Ereignis. |

Die frühere Single-Tab-Seite leitet hier um.

## Barrierefreiheit

Das Skript weist Rollen und Beziehungen automatisch zu:

- `sf-tabs-top` erhält `role="tablist"` und `aria-orientation` (`vertical` für `sf-tabs--vertical`). Wenn der Liste ein `aria-label` fehlt, nimmt sie das Etikett aus der Wurzel.
- Punkte erhalten `role="tab"`, `aria-selected`, `aria-controls` und den Namen aus dem Beschriftungstext, die Panel erhalten `role="tabpanel"`, `aria-labelledby` und `tabindex="0"`;
- Nur die ausgewählte Registerkarte bleibt in der Tab-Reihenfolge.

Links und Rechts (oben und unten für vertikale Tabs) wählen und öffnen Sie die angrenzende verfügbare Tab. Horizontale Navigation kehrt in rechts-nach-links Layouts. Home und Ende wählen Sie die ersten und letzten Tabs. Enter und Space aktivieren Sie die Schaltfläche. Geben Sie jeder Gruppe einen eigenen `aria-label`.

## JavaScript

Das Skript lädt automatisch für jeden `.sf-tabs`, einschließlich später hinzugefügter Instanzen. Es beobachtet Tabs und Panels, so dass Sie Paare hinzufügen können, ohne neu zu zünden. Es überspringt Wurzeln, die von der smarten Komponente `<sf-tabs>` gerendert werden. Nur die intelligente Komponente versendet das Event `sf-tabs-change`.

:::example {id="components/tabs/dynamic" label="Registerkarte hinzufügen"}
:::

`SF.Tabs.activate(root, index)` öffnet eine Registerkarte nach Index. `SF.Tabs.init(target)` initialisiert Wurzeln innerhalb von `target` und aktualisiert geänderte Markup. Die Komponente registriert die Klasse `Tabs`. `SF.Loader` ist verfügbar, wenn `window` `sf-loader-init` empfängt. `SF.Loader.ready('Tabs', callback)` ruft `callback` auf, wenn das Skript geladen wird.

:::example {id="components/tabs/activate" label="Registerkarte per Code aktivieren" preview=sandbox}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-tabs` |
| Bestandteile | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| Modifikatoren | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| Größen | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-tabs`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-tabs-color` | Ausruhen von Text und Symbolfarbe in den Varianten `underline` und `full`. Die ausgewählte Registerkarte hat eine eigene Farbe. | `var(--sf-on-surface-variant)` (abhängig von Darstellung) |
| `--sf-tabs-indicator-color` | Unterstreichen Sie die Farbe für die ausgewählte Registerkarte in der Variante `underline`. | `var(--sf-primary)` (abhängig von Darstellung) |
| `--sf-tabs-indicator-width` | Unterstreichen Sie die Dicke unter dem ausgewählten Etikett in der unterstrichenen Variante. Tabhöhe bleibt gleich. | `calc(var(--sf-px) * 2)` (abhängig von Darstellung und Größe) |
| `--sf-tabs-border-color` | Unterhalb der Tab-Zeile ist die Farbgebung des Dividers. Die `pills`, `full` und die vertikalen Varianten lassen den Divider aus. | `var(--sf-outline-variant)` (abhängig von Darstellung) |
| `--sf-tabs-border-width` | Unterhalb der Tab-Zeile. Die `underline`-Zeile sitzt auf dem Teiler. | `var(--sf-px)` (abhängig von Darstellung) |
| `--sf-tabs-gap` | Abstand zwischen Registerkarten. Bei der Linienvariante liegen die Einträge direkt aneinander. Zwischen gefüllten Elementen gilt `--sf-space-1`, zwischen vertikal angeordneten Zeilen `--sf-space-1/4`. | `var(--sf-space-0)` (abhängig von Darstellung und Größe) |
| `--sf-tabs-padding-inline` | Inline-Paddierung von Unterstrichen und vertikalen Tabs. Das Label hat keine Polsterung, so dass die Unterstriche seiner Textbreite entsprechen. Unterstriche verwenden die Knopfpolsterung für die Tabsgröße (--sf-ui-N--space-x, wo N die Größe ist). Sofern die Tabs die Zeile nicht gleich teilen (fit), hat die erste Tabs keine führende Polsterung und die letzte hat keine hintereinanderliegende Polsterung. Vertikale Verwendungen --sf-space-1, wie eine Menüspalte. | `var(--sf-ui-1--space-x)` (abhängig von Darstellung und Größe) |
| `--sf-tabs-sticky-top` | Top Offset einer klebrigen Tab-Zeile. Stellen Sie es auf die Höhe des festen Kopfes über der Reihe. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-tabs`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## Siehe auch

- [Schritte](/de/components/navigation/step/)
- [Tabs intelligente Komponente](/de/smart/navigation/tabs/)
