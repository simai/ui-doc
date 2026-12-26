---
title: "Impostazioni predefinite delle tabelle"
description: "La classe table definisce larghezza, spaziatura delle celle, linee sotto le righe e variabili di colore. table-sm riduce la spaziatura delle celle."
---

# Impostazioni predefinite delle tabelle

La classe `table` applica alla tabella l’aspetto del framework: larghezza piena, spaziatura interna delle celle, linea sotto ogni riga e colori secondo i ruoli del tema. Le altre classi per fasce, evidenziazioni e bordi richiedono questa base. `table-sm` dimezza la spaziatura interna delle celle.

## Esempio

### Tabella con e senza classe

A sinistra la tabella non ha classi. A destra usa `table`.

:::example {id="utilities/tables/tables-default-parameters" label="Tabella senza classe e con table"}
:::

### Ridurre la spaziatura interna delle celle

`table-sm` riduce la spaziatura interna delle celle da 8 px a 4 px. La densità compatta
dell’interfaccia si imposta su un’area della pagina
([Densità](/it/guide/size-and-type/density/)), mentre `table-sm` modifica solo la spaziatura di questa tabella.

:::example {id="utilities/tables/tables-default-parameters-small" label="table e table table-sm"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `table` | `--sf-table-color: var(--sf-on-surface); --sf-table-head-color: var(--sf-on-surface-variant); --sf-table-border-color: var(--sf-outline-variant); --sf-table-accent-bg: var(--sf-transparent); --sf-table-stripe-color: var(--sf-on-surface); --sf-table-stripe-bg: var(--sf-surface-state-hover); --sf-table-active-color: var(--sf-on-surface); --sf-table-active-bg: var(--sf-surface-state-select); --sf-table-hover-color: var(--sf-on-surface); --sf-table-hover-bg: var(--sf-surface-state-select); width: 100%; inline-size: 100%; margin-bottom: var(--sf-b6); -webkit-margin-after: var(--sf-b6); margin-block-end: var(--sf-b6); color: var(--sf-table-color); vertical-align: top; border-color: var(--sf-table-border-color); text-align: start; null { :where(.table) { caption-side: bottom; border-collapse: collapse }; :where(.table) :where(tbody, td, tfoot, th, thead, tr) { border-color: inherit; border-style: solid; border-width: 0 } }; .table > :not(caption) > * > * { height: var(--sf-ui-1--control-height); block-size: var(--sf-ui-1--control-height); padding: calc(calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)) / 2) calc(var(--sf-space-1) / 2); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); background-image: linear-gradient(var(--sf-table-accent-bg), var(--sf-table-accent-bg)) }; .table > :not(caption) > * > :where(:first-child) { padding-inline-start: var(--sf-space-1) }; .table > :not(caption) > * > :where(:last-child) { padding-inline-end: var(--sf-space-1) }; .table > thead { vertical-align: middle }; .table > tbody { vertical-align: middle }; .table > tfoot { vertical-align: middle }; .table > thead > tr > th { text-align: start }; .table > tbody > tr > th[scope=row] { text-align: start }; .table > thead > tr > th { color: var(--sf-table-head-color); font-weight: var(--sf-weight--medium) }; .table > tbody > tr > th[scope=row] { font-weight: var(--sf-font-weight-bold) }; .table > tbody > tr:where(:hover) > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > * { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }; .table > :not(caption) > * > :where(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)) { width: 0; inline-size: 0; white-space: nowrap }; .table .table-key-line { display: none }; .table > tbody > tr > * > a:where([href]:not(.sf-button)) { color: var(--sf-link); text-decoration-color: currentColor; text-underline-offset: var(--sf-a3) }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):hover { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)).focus-visible { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):focus-visible { text-decoration-line: underline }; .table > :not(caption) > * > * > .line-clamp-2 { margin-bottom: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); -webkit-margin-after: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); margin-block-end: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px) }; .table > caption { padding-top: var(--sf-space-1/2); padding-bottom: var(--sf-space-1/2); padding-block: var(--sf-space-1/2); color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-align: start }; .table > caption.sr-only { padding: 0 }; .table .table-numeric { font-feature-settings: "tnum"; font-variant-numeric: tabular-nums; text-align: end; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) { a partire dalla larghezza md: word-break: normal; word-wrap: normal }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > :not(.table-key):not(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)):not(:has(> .sr-only:only-child)) { a partire dalla larghezza md: display: none }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key { a partire dalla larghezza md: white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) { a partire dalla larghezza md: width: 100%; inline-size: 100%; max-width: 0; max-inline-size: 0 }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) > a[href] { a partire dalla larghezza md: display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> .table-key-line) { a partire dalla larghezza md: height: var(--sf-ui-2--control-height); block-size: var(--sf-ui-2--control-height) }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) .table-key-line { a partire dalla larghezza md: display: block; overflow: hidden; color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-overflow: ellipsis; white-space: nowrap }` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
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
| `--sf-space-1` | `var(--sf-b2); a partire dalla larghezza lg: var(--sf-b6)` |
| `--sf-weight--medium` | `500` |
| `--sf-font-weight-bold` | `var(--sf-weight--bold)` |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-link` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-space-1/2` | `0.5rem; a partire dalla larghezza lg: 0.75rem` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-ui-1/2--control-height` | `calc(var(--sf-text--height-1\/2) + 2 * var(--sf-ui-1\/2--space-y-tightness-default))` |
| `--sf-b2` | `0.75rem` |

Nel CSS la barra obliqua nel nome della classe richiede un carattere di escape: `var(--sf-space-1\/2)`.

## Utilizzo

```html
<table class="table">
  <thead>
    <tr><th>Città</th><th>Paese</th></tr>
  </thead>
  <tbody>
    <tr><td>Roma</td><td>Italia</td></tr>
  </tbody>
</table>
```

Quali proprietà imposta `table`:

- Una larghezza pari a `100%` e un margine di `1rem` sotto la tabella.
- Una spaziatura interna di `0.5rem` in ogni cella e una linea di `1px` sotto di essa.
- Il testo è allineato all’inizio della riga, il contenuto delle celle in alto e quello dell’intestazione in basso.
- Le variabili di colore utilizzate dalle altre classi per le tabelle.

| Variabile | Valore predefinito | Effetto |
| :--- | :--- | :--- |
| `--sf-table-color` | `var(--sf-on-surface)` | Colore del testo |
| `--sf-table-border-color` | `var(--sf-outline-variant)` | Colore delle linee |
| `--sf-table-accent-bg` | Trasparente | Sfondo delle celle, modificato dalle fasce e dall’evidenziazione |
| `--sf-table-stripe-bg`, `--sf-table-stripe-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | Fasce di `table-stripe` |
| `--sf-table-active-bg`, `--sf-table-active-color` | `var(--sf-surface-state-select)`, `var(--sf-on-surface)` | `table-active` |
| `--sf-table-hover-bg`, `--sf-table-hover-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | `table-hover` |

Imposta la variabile sulla tabella per cambiare solo quella tabella oppure nel tema del progetto per cambiare tutte le tabelle.

La classe `m-bottom-0` elimina il margine sotto la tabella.

## Limitazioni

- La classe introduce alcune regole per tutti gli elementi `table` della
  pagina: `border-collapse: collapse` e didascalia `caption` sotto la tabella.
- Il browser centra le celle di intestazione `th`. La classe `table` allinea il testo della tabella, ma `th` non eredita questa impostazione. Per allineare i titoli ai dati, applica alle celle `th` la classe `text-start`.
- Non sono disponibili prefissi di larghezza o di stato.

## Vedi anche

- [Alternanza di righe e colonne](/it/utilities/tables/tables-alternating-rows-and-columns/)
- [Righe e celle attive](/it/utilities/tables/tables-active-rows-and-cells/)
- [Bordi della tabella](/it/utilities/tables/table-border/)
- [Layout della tabella](/it/utilities/tables/table-layout/)
- [Bordi e spaziatura delle tabelle](/it/utilities/tables/table-border-spacing/)
