---
title: "Standardwerte für Tabellen"
description: "Förmlich eine Tabelle mit der Klasse *table*: Breite, Zellenabstände, Zeilengrenzen und Farbvariablen; *table-sm* verringert die Zellenabstände."
---

# Standardwerte für Tabellen

Mit `table` erhält eine HTML-Tabelle die Standarddarstellung des Frameworks. `table-sm` verringert die Zellabstände für eine kompakte Tabelle.

## Beispiel

### Tabelle mit und ohne Klasse

Links eine Tabelle ohne Klasse, rechts – mit `table`.

:::example {id="utilities/tables/tables-default-parameters" label="Tabelle ohne Klasse und mit table"}
:::

### Kürzere Abstände in den Zellen

`table-sm` verringert den Abstand der Zellen von 8px auf 4px. Dies ist keine Interface-Dichte: Die kompakte Dichte wird von der Seitenfläche ([Dichte](/de/guide/size-and-type/density/)) bestimmt, während `table-sm` den Abstand dieser Tabelle nur ändert.

:::example {id="utilities/tables/tables-default-parameters-small" label="table und table table-sm"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `table` | `--sf-table-color: var(--sf-on-surface); --sf-table-head-color: var(--sf-on-surface-variant); --sf-table-border-color: var(--sf-outline-variant); --sf-table-accent-bg: var(--sf-transparent); --sf-table-stripe-color: var(--sf-on-surface); --sf-table-stripe-bg: var(--sf-surface-state-hover); --sf-table-active-color: var(--sf-on-surface); --sf-table-active-bg: var(--sf-surface-state-select); --sf-table-hover-color: var(--sf-on-surface); --sf-table-hover-bg: var(--sf-surface-state-select); width: 100%; inline-size: 100%; margin-bottom: var(--sf-b6); -webkit-margin-after: var(--sf-b6); margin-block-end: var(--sf-b6); color: var(--sf-table-color); vertical-align: top; border-color: var(--sf-table-border-color); text-align: start; null { :where(.table) { caption-side: bottom; border-collapse: collapse }; :where(.table) :where(tbody, td, tfoot, th, thead, tr) { border-color: inherit; border-style: solid; border-width: 0 } }; .table > :not(caption) > * > * { height: var(--sf-ui-1--control-height); block-size: var(--sf-ui-1--control-height); padding: calc(calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)) / 2) calc(var(--sf-space-1) / 2); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); background-image: linear-gradient(var(--sf-table-accent-bg), var(--sf-table-accent-bg)) }; .table > :not(caption) > * > :where(:first-child) { padding-inline-start: var(--sf-space-1) }; .table > :not(caption) > * > :where(:last-child) { padding-inline-end: var(--sf-space-1) }; .table > thead { vertical-align: middle }; .table > tbody { vertical-align: middle }; .table > tfoot { vertical-align: middle }; .table > thead > tr > th { text-align: start }; .table > tbody > tr > th[scope=row] { text-align: start }; .table > thead > tr > th { color: var(--sf-table-head-color); font-weight: var(--sf-weight--medium) }; .table > tbody > tr > th[scope=row] { font-weight: var(--sf-font-weight-bold) }; .table > tbody > tr:where(:hover) > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > * { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }; .table > :not(caption) > * > :where(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)) { width: 0; inline-size: 0; white-space: nowrap }; .table .table-key-line { display: none }; .table > tbody > tr > * > a:where([href]:not(.sf-button)) { color: var(--sf-link); text-decoration-color: currentColor; text-underline-offset: var(--sf-a3) }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):hover { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)).focus-visible { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):focus-visible { text-decoration-line: underline }; .table > :not(caption) > * > * > .line-clamp-2 { margin-bottom: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); -webkit-margin-after: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); margin-block-end: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px) }; .table > caption { padding-top: var(--sf-space-1/2); padding-bottom: var(--sf-space-1/2); padding-block: var(--sf-space-1/2); color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-align: start }; .table > caption.sr-only { padding: 0 }; .table .table-numeric { font-feature-settings: "tnum"; font-variant-numeric: tabular-nums; text-align: end; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) { ab md: word-break: normal; word-wrap: normal }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > :not(.table-key):not(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)):not(:has(> .sr-only:only-child)) { ab md: display: none }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key { ab md: white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) { ab md: width: 100%; inline-size: 100%; max-width: 0; max-inline-size: 0 }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) > a[href] { ab md: display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> .table-key-line) { ab md: height: var(--sf-ui-2--control-height); block-size: var(--sf-ui-2--control-height) }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) .table-key-line { ab md: display: block; overflow: hidden; color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-overflow: ellipsis; white-space: nowrap }` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-b6` | `1rem` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-ui-2--control-height` | `calc(var(--sf-text--height-2) + 2 * var(--sf-ui-2--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-weight--medium` | `500` |
| `--sf-font-weight-bold` | `var(--sf-weight--bold)` |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-link` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-space-1/2` | `0.5rem; ab lg: 0.75rem` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-ui-1/2--control-height` | `calc(var(--sf-text--height-1\/2) + 2 * var(--sf-ui-1\/2--space-y-tightness-default))` |
| `--sf-b2` | `0.75rem` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/2)`.

## Anwendung

```html
<table class="table">
  <thead>
    <tr><th>Stadt</th><th>Land</th></tr>
  </thead>
  <tbody>
    <tr><td>Moskau</td><td>Russland</td></tr>
  </tbody>
</table>
```

Was bestimmt `table`:

- Breite `100%` und Abstand `1rem` unter der Tabelle;
- Abstand `0.5rem` in jeder Zelle und die Linie `1px` darunter;
- Ausrichtung des Textes an den Anfang der Zeile, in den Zellen – an die Obere Kante, in der Überschrift – an die Unterseite;
- Farbvariablen, die andere Tabellenklassen lesen.

| Variable | Standardmäßig | Was schmückt? |
| :--- | :--- | :--- |
| `--sf-table-color` | `var(--sf-on-surface)` | Text |
| `--sf-table-border-color` | `var(--sf-outline-variant)` | Linien |
| `--sf-table-accent-bg` | transparenter | Hintergrund der Zelle; er wird durch Striche und Hintergrundbeleuchtung verändert |
| `--sf-table-stripe-bg`, `--sf-table-stripe-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | Strassenstreifen `table-stripe` |
| `--sf-table-active-bg`, `--sf-table-active-color` | `var(--sf-surface-state-select)`, `var(--sf-on-surface)` | `table-active` |
| `--sf-table-hover-bg`, `--sf-table-hover-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | `table-hover` |

Die Variable wird auf der Tabelle festgelegt, um eine Tabelle zu übermalen, oder im Thema des Projekts – um alle Tabellen zu betrifft.

Der Abstand unter der Tabelle entfernt `m-bottom-0`.

## Einschränkungen

- Zusammen mit der Klasse werden Regeln für alle Elemente `table` auf der Seite `border-collapse: collapse` und die Unterschrift `caption` unter der Tabelle hinzugefügt.
- Kopfzellen (`th`) werden vom Browser standardmäßig zentriert. Die Klasse `table` setzt die Ausrichtung für die Tabelle, die Kopfzelle `th` übernimmt sie jedoch nicht. Sollen die Überschriften bündig über den Daten stehen, geben Sie den `th`-Zellen die Klasse `text-start`.
- Es gibt keine Präfixe für die Bildschirmbreite und den Status.

## Siehe auch

- [Abwechselnd Zeilen und Spalten ](/de/utilities/tables/tables-alternating-rows-and-columns/)
- [Aktive Zeilen und Zellen](/de/utilities/tables/tables-active-rows-and-cells/)
- [Grenzen der Tabelle](/de/utilities/tables/table-border/)
- [Tabelle-Vorlage](/de/utilities/tables/table-layout/)
- [Grenzen und Intervalle der Tabelle](/de/utilities/tables/table-border-spacing/)
