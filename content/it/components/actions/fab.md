---
title: "Pulsante di azione mobile"
description: "Evidenzia un'azione principale attraverso un pulsante circolare con icona."
profile: reference
---

# Pulsante di azione mobile

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

Il pulsante di azione mobile (FAB) è un pulsante circolare con icona. Riservalo all’azione principale e frequente di una schermata, come creare un record o scrivere un messaggio. Per una normale azione senza etichetta visibile usa un [pulsante con icona](/it/components/actions/icon-buttons/).

## Esempio

:::example {id="components/fab/overview" label="Pulsante fluttuante"}
:::

## Markup

L’esempio usa un `<button type="button">` nativo con le classi del blocco `sf-fab`, della variante (`sf-fab--default sf-fab--primary`), dello schema (`sf-fab--size-1`) e della dimensione (`<i class="sf-icon" aria-hidden="true">`).

- Se il pulsante non ha un’etichetta visibile, fornisci il nome dell’azione con `aria-label`.
- Le utilità di layout stabiliscono la posizione sopra il contenuto (`fixed` e distanze dai bordi). La classe `sf-fab` definisce soltanto l’aspetto del pulsante.
- Mostra al massimo un pulsante di azione mobile per schermata.

## Varianti

### Vista e schema

Abbina la classe della variante a quella dello schema. Il CSS prevede quattro combinazioni: `default primary` per l’azione principale con riempimento di accento; `default on-surface` per un pulsante scuro ad alto contrasto, chiaro nel tema scuro; `tonal primary` e `tonal on-surface` per un riempimento discreto quando il contenuto deve rimanere in primo piano.

:::example {id="components/fab/variants" label="Vista e schema"}
:::

### Dimensione

Le dimensioni `1`, `2` e `3` regolano insieme la spaziatura interna e la dimensione dell’icona. `1` è adatta alla maggior parte degli schermi; `2` e `3` sono adatte alle interfacce tattili di grandi dimensioni.

:::example {id="components/fab/sizes" label="Dimensioni del pulsante di azione mobile"}
:::

## Stati

Il pulsante gestisce il passaggio del puntatore e la pressione. Un FAB con riempimento attiva un’azione e non mantiene uno stato premuto. Le classi `active` e `aria-pressed` non hanno effetto e il Framework lo segnala nella console. Per un comando a due stati usa un [pulsante](/it/components/actions/buttons/) o un [pulsante con icona](/it/components/actions/icon-buttons/) nella variante `outline` o `ghost`.

### Stato disabilitato

L’attributo nativo `disabled` applica un riempimento grigio a ogni variante ed esclude il pulsante dal focus e dall’attivazione. La classe `disabled` disabilita soltanto gli effetti di passaggio del puntatore e pressione.

:::example {id="components/fab/state-disabled" label="Stato disabilitato"}
:::

### Focus

Con Tab il pulsante mostra l’anello di focus tramite `:focus-visible`. Il clic del mouse non lo mostra. Nell’esempio la classe `focus-visible` applica lo stesso stile di `:focus-visible`.

:::example {id="components/fab/state-focus" label="Pulsanti fluttuanti nel focus"}
:::

## Accessibilità

- Assegna con `aria-label` un nome che descriva l’azione, ad esempio «Crea attività».
- Icona decorativa: `aria-hidden="true"`.
- Lascia spazio attorno al pulsante fisso per evitare che copra testo e campi.
- Il pulsante segue l’ordine di tabulazione del markup. Inseriscilo accanto al contenuto su cui agisce.

## JavaScript

Il markup `sf-fab` funziona anche senza script. Il componente registra la classe `Fab` per il pulsante «Torna in alto». La classe crea un pulsante fisso nell’angolo inferiore alla fine della riga, lo mostra dopo 200 pixel di scorrimento e torna all’inizio della pagina quando viene premuto. Se il sistema richiede di ridurre il movimento, il ritorno è immediato. I parametri sono `icon` (predefinito `arrow_upward`, freccia in su), `size`, `type` e `scheme`. `attrs` vengono trasferiti sul pulsante. Senza `aria-label`, il pulsante riceve il nome «Torna in alto» nella lingua della pagina. Il componente non emette eventi.

`SF.Loader` è disponibile all’evento `sf-loader-init` su `window`. `SF.Loader.ready('Fab', callback)` passa la classe dopo la registrazione. Scorri il testo nell’esempio per far comparire il pulsante nell’angolo inferiore. La scheda JavaScript mostra il codice. La prima parte serve solo al riquadro della documentazione, dove l’area scorrevole è il blocco di testo al posto della pagina.

:::example {id="components/fab/back-to-top" label="Pulsante «Torna in alto»"}
:::

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-fab` |
| Modificatori | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| Dimensioni | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-fab`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-fab--background-color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `none` | `box-shadow` |
| `--sf-fab--focus-ink` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## Vedi anche

- [Pulsanti con icona](/it/components/actions/icon-buttons/)
