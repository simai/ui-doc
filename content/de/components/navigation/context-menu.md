---
title: "Kontextmenü"
description: "Bieten Sie unmittelbar neben dem ausgewählten Objekt eine kurze Liste passender Aktionen an."
profile: reference
---

# Kontextmenü

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

Das Kontextmenü zeigt in einem abgehobenen Panel eine kurze Liste von Aktionen zum ausgewählten Objekt, etwa einer Tabellenzeile, einer Datei oder einer Karte. Seine Breite richtet sich nach dem längsten Eintrag. Für die Auswahl eines Formularwerts verwenden Sie eine [Auswahlliste](/de/components/navigation/dropdown/).

## Beispiel

:::example {id="components/context-menu/overview" label="Aktionsmenü"}
:::

## HTML-Struktur

`sf-context-menu` enthält `relative`, darin befindet sich das Panel `sf-context-menu-content`.

- Die `sf-context-menu` Wurzel versorgt den Schatten.
- Fügen Sie den Zwischenwickel mit dem `relative` Dienstprogramm. Der CSS verwendet ihn, um die Panelgröße einzuschränken.
- Panels `sf-context-menu-content` mit den Hilfsklassen `flex flex-col` bietet Hintergrund, Rundung und Scrollbar, falls die Anzahl der Einträge mehr ist, als sie in der Ansicht Platz finden.
- Platzieren Sie `sf-context-menu-item` Zeilen (Buttons oder Links) direkt in `sf-context-menu-content`. Siehe [Rows](#zeilen) für ihre Markierung. Das Menü legt auch direkte `sf-button` Kinder als Zeilen dar, wie im Beispiel oben.
- Komponente – nur das Aussehen. Menü öffnen, an Objekt anbringen, mit Escape schließen und Fokus zurückgeben – Aufgabe des aufrufenden Codes oder des smarten Komponenten `<sf-menu-context>`.

## Varianten

### Zeilen

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [Referenz](#css-klassen)

Jeder `sf-context-menu-item` beginnt mit einer `sf-context-menu-item-lead` Spalte für den `sf-context-menu-item-icon`. Legen Sie den `sf-context-menu-item-label` in `sf-context-menu-item-text`. Beenden Sie die Zeile mit einem Wert (`sf-context-menu-item-value`) oder einer Tastaturkürzel ([Tasten](/de/components/content/kbd/), `sf-context-menu-item-shortcut`). Verwenden Sie `sf-context-menu-heading` für Gruppenüberschriften, `sf-context-menu-separator` zwischen Gruppen und `sf-context-menu-item--danger` für eine destruktive Aktion. Icons und Text sitzen 16 px von der Panelkante (12 px bei kompakter Dichte und auf Telefonen). Das Zeilen-Highlight startet 4 px vom Rand. Die `<sf-menu-context>` intelligente Komponente erzeugt die gleiche Markierung.

:::example {id="components/context-menu/rows" label="Menüeinträge mit Gruppe und Tastenkombinationen"}
:::

### Dichte

Menüreihen entsprechen der Kontrollhöhe für ihre Größe: 32 px bei normaler Dichte und 28 px bei kompakter Dichte (`data-sf-density="compact"` auf einer Region oder `<html>`). Jedes Touch-Ziel ist mindestens 44 px hoch.

:::example {id="components/context-menu/density" label="Normale und kompakte Abstände"}
:::

### Größe der Einträge

Stellen Sie die Größe auf den Buttons: `sf-button--size-1/2`, `sf-button--size-1` oder `sf-button--size-2`. Das Menü richtet die Etiketten mit dem Text in einem Feld der gleichen Größe aus, wenn Sie darunter positioniert sind. Verwenden Sie die gleiche Größe für alle Einträge in einem Menü.

:::example {id="components/context-menu/sizes" label="Einträge in drei Größen"}
:::

### Suche

`sf-context-menu-content--search` • [Referenz](#css-klassen)

In einem Menü mit Suche erhält der Bereich die Klasse `sf-context-menu-content--search` und scrollt nicht mehr als Ganzes. Oben steht `sf-context-menu-search` mit dem Eingabefeld `sf-context-menu-search-input`. Darunter bildet `sf-context-menu-list` einen eigenen Scrollbereich für die Einträge und den Hinweis „Keine Treffer“. Das Suchfeld bleibt an seiner Position. Die Bildlaufleiste beginnt darunter. Bei beiden Menügrößen beträgt der Abstand um das Suchfeld wie der Innenabstand des Menübereichs 8 px (`--sf-space-1/3`). Die Liste übernimmt den seitlichen und unteren Innenabstand. Die Einträge stehen deshalb genauso wie in einem Menü ohne Suche. Im Beispiel bestimmt `h-f6` die Höhe. Bei einem Menü an einer Schaltfläche begrenzt die Fensterhöhe das Menü.

:::example {id="components/context-menu/search" label="Menü mit Städtesuche"}
:::

## Zustände

### Ausgewählte Zeile

`sf-context-menu-item--chosen` • [Referenz](#css-klassen)

In einer Auswahlliste markiert `sf-context-menu-item--chosen` die ausgewählte Zeile mit einer weichen `--sf-primary-container` Füllung (Ebene 12 im Lichtthema, 24 im dunklen Thema). Ausgewählte und aktuelle Zustände verwenden die gleiche Rolle. Hover verwendet die nächste Ebene. Es ist kein hinteres Häkchen reserviert, so dass `sf-context-menu-item-value` sich auf die rechte Polsterung des Panels erstreckt. In einer Mehrauswahlliste legen Sie den `sf-context-menu-item-check` links in `sf-context-menu-item-lead`. Fügen Sie diese Spalte in jede Zeile ein, um die Etiketten auszurichten.

:::example {id="components/context-menu/chosen" label="Ausgewählte Zeile"}
:::

## Barrierefreiheit

- Die statische Struktur `sf-context-menu` weist keine Rollen zu. Legen Sie ihr keinen `role="menu"` zu, wenn Sie keine vollständige Tastaturmodell-Unterstützung für ein Menü bereitstellen.
- Verwenden Sie `<sf-menu-context>` für eine flache Aktionsliste mit einem `aria-label`. Es weist `menuitem` direkt Tasten und Links zu, hält einen Artikel in der Tab-Reihenfolge und bewegt den Fokus mit Up, Down, Home und End.
- Der Trigger-Button meldet den Menüzustand mit `aria-expanded`. Rückgängiger Fokus darauf, wenn das Menü geschlossen wird.
- Die `sf-context-menu-item--chosen` Füllung bietet nur ein visuelles Queue. Eine ausgewählte Zeile benötigt `aria-checked="true"` und die `menuitemradio` Rolle. Verwenden Sie `menuitemcheckbox` für eine Checkbox-Zeile. `<sf-menu-context>` liefert diese Rollen und Tastatursteuerungen.
- Halten Sie die primäre Aktion außerhalb des Kontextmenüs zur Verfügung.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-context-menu` |
| Bestandteile | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| Modifikatoren | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| Größen | `sf-context-menu--size-1` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-context-menu`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-context-menu-background-color` | Menü füllen, einschließlich der festen Fußzeile. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | Ausruhende Zeile Label Farbe. Aktuelle, destruktive und deaktivierte Reihen haben ihre eigenen Farben. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | Farbe des dünnen Menürandes. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | Menürandbreite. | `var(--sf-px)` |
| `--sf-context-menu-radius` | Eckradius des Menüs und dessen Schatten. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | Abstand vom Menürand der Highlightzeile links und rechts; dort stehen der Suchleitext und die Spaltenabstände der Scrollleiste an den Seiten des Schiebereglers. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | Gap über dem ersten Zeilen-Highlight und unter dem letzten. Der Suchkopf fügt diese Polsterung über und unter einem Zeilenhöhenfeld hinzu. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | Eckradius von schwebenden, ausgewählten oder aktuellen Zeilen-Highlights. Standardmäßiger Steuerradius. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | Abstand zwischen den Reihen. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | Feste Panelbreite in Drill-Down-Menüs (`submenu="drill"`), einschließlich Einstellungspanels. Lange Wörter und Werte erweitern das Panel nicht. Standardwerte auf `--sf-popup-menu-max-width`, die maximale Menübreite für die aktuelle Dichte. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-context-menu`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-context-menu--block-space` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu[data-sf-sheet]`: `var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`: `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu--panel .sf-context-menu-body`: `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu-choice-option.sf-context-menu-item`: `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`: `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`: `currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`: `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu-item-switch:dir(rtl)`: `-1` | `transform` |
| `--sf-context-menu-switch--seat` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu-item-switch`: `var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu-item-switch`: `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-context-menu-item-switch`: `var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## Siehe auch

- [Dropdown](/de/components/navigation/dropdown/)
- [Knopf](/de/components/actions/buttons/)
- [Kontextmenü intelligente Komponente](/de/smart/navigation/context-menu/)
