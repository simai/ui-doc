---
title: "Filtri in un pannello laterale"
description: "Filtrare un elenco su più criteri con un pulsante Filtri, un pannello laterale di controlli, un conteggio dei risultati e tag rimovibili sopra l’elenco."
---

# Filtri in un pannello laterale

Quando si combinano criteri come stato, consegna e responsabile, raggruppa i filtri in un pannello laterale. L’elenco rimane visibile accanto al pannello e il pulsante indica in anticipo quanti record verranno mostrati. Sopra l’elenco, ogni filtro attivo diventa un tag rimovibile con una pressione.

## Esempio

Seleziona Filtri, scegli Pagato e Corriere, oppure inserisci un prezzo massimo. Il pulsante del pannello aggiorna il conteggio degli ordini. Mostra applica i filtri e chiude il pannello. Usa i tag sopra l’elenco per cancellare i filtri individualmente.

:::example {id="recipes/filter-drawer/overview" label="Ordini" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## Quando usarla

- Gli utenti combinano tre o più criteri.
- L’elenco è lungo e gli utenti cambiano i filtri occasionalmente.

Per un criterio con due o cinque valori, utilizzare una [controllo segmentato](/it/smart/actions/segmented/) sopra l'elenco, come in [Lista di registrazione](/it/recipes/find/resource-list/). Utilizzare una visualizzazione salvata in [Visualizzazione dati](/it/sets/view/table/) per una combinazione di filtri che gli utenti salvano e riutilizzano.

## Stati

I filtri applicati rimangono visibili quando il pannello laterale si chiude: il pulsante recita «Filtri · 2», e ogni condizione ha un tag rimovibile. Se non ci sono elementi corrispondenti, mostra uno stato vuoto con il pulsante «Ripristina filtri». Il pulsante Applica è occupato mentre l’elenco viene aggiornato.

:::example {id="recipes/filter-drawer/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, visualizza Filtri come icona accanto alla ricerca. Apri il pannello laterale dal basso a larghezza piena e posiziona i tag filtro applicati sotto la ricerca. Apri l’esempio a schermo intero e seleziona una larghezza del telefono.

:::example {id="recipes/filter-drawer/phone" label="Telefono" preview=sandbox}
:::

## Densità

I filtri di amministrazione utilizzano una densità compatta. `data-sf-density="compact"` riduce le caselle di controllo del pannello laterale, gli interruttori e i pulsanti di una dimensione.

:::example {id="recipes/filter-drawer/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Cerca | [Campo testo](/it/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Pulsante filtri | [Pulsante](/it/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, `icon-start="filter_list"`, `data-drawer="toggle"`. Punto `aria-controls` per il pannello `id`. |
| Pannello | [Pannello laterale](/it/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="Filtri"` |
| Valori multipli per criterio | [Casella di controllo](/it/smart/forms/checkbox/) | All'interno di una `fieldset` con una `legend` |
| Un valore per criterio | [Pulsanti di opzione](/it/smart/forms/radio/) | All'interno di una `fieldset` con «Qualsiasi» come prima opzione |
| Fascia di prezzo | [Slider intervallo](/it/smart/forms/range-slider/) | Imposta `field` e `label="Prezzo, €"` in un blocco `measure-narrow`. I campi minimi e massimi condividono la larghezza equamente sotto la pista, incluso nel pannello del telefono a larghezza totale. Metti l'unità nell'etichetta e imposta `lower-label` e `upper-label`. |
| Azioni del panel | [Pulsante](/it/smart/actions/buttons/) | «Mostra ordini N» utilizza la variante predefinita e gli aggiornamenti dopo ogni scelta. Reset utilizza `appearance="ghost"` e `scheme="on-surface"`. |
| Filtri applicati | [Tag](/it/smart/content/tags/) | `kind="default"` e `closable`, con il nome della condizione in `close-label`. Seguire con Cancella tutti utilizzando `appearance="ghost"` e `size="1/2"`. |
| Nessun risultato | [Stato vuoto](/it/smart/feedback/empty-state/) | Nello slot `empty` dell'elenco, utilizzare `kind="nothing-found"` e un'azione "Ripristina filtri". |

## Accessibilità

- Il pulsante Filtri identifica il pannello laterale tramite `aria-controls` e indica il numero di condizioni attive: «Filtri, 2 selezionati».
- Il pannello laterale è una finestra di dialogo denominata «Filtri». `Escape` lo chiude e restituisce la messa a fuoco al pulsante.
- Condizioni di gruppo in una `fieldset` con una `legend`.
- Nominare sia le maniglie dei prezzi che i due ingressi: «Prezzo minimo» e «Prezzo massimo».
- Assegna a ciascun pulsante di rimozione un nome come «Rimuovi: Pagato». Annuncia il numero di ordini corrispondenti dopo l’applicazione dei filtri.

## Indicazioni pratiche

:::example {id="recipes/filter-drawer/do-dont" label="Indicazioni pratiche"}
:::

- **Mantieni visibili i filtri applicati.** I tag sopra l’elenco spiegano perché appaiono meno record.
- **Mostra il conteggio dei risultati prima di applicare i filtri.** «Mostra 3 ordini» visualizza in anteprima il risultato. «Nessun ordine» indica all’utente che l’applicazione dei filtri restituirà un elenco vuoto.
- ** Distinguere le azioni.** Fare Mostra l’azione primaria e Reimpostare un’azione secondaria sottomessa.
- **Mantieni l'elenco visibile.** Un pannello laterale non modale (`modal="false"`) lascia l'elenco visibile accanto ad esso senza uno sfondo.

## Blocco per l’IA

```html
<!-- Ricetta «Filtri in un pannello laterale» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-drawer modal="false" placement="inline-end" size="1/2" heading="Filtri". Aprilo con sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" aria-controls="<ID del pannello>".
2. Per più valori ammessi raggruppa i controlli sf-checkbox in un fieldset con legend. Per una scelta singola usa sf-radio in un fieldset, con «Qualsiasi» per primo.
3. In fondo al pannello mostra «Mostra N record» con il pulsante predefinito e aggiorna N a ogni selezione. A zero mostra «Nessun record». Per «Ripristina» usa appearance="ghost" scheme="on-surface". Evita il generico «Applica».
4. Sopra l’elenco mostra i filtri applicati con sf-tag kind="default" closable e un close-label distinto. Dopo i tag aggiungi «Cancella tutti» con sf-button appearance="ghost" scheme="on-surface" size="1/2". Ometti la riga se non ci sono filtri.
5. Senza risultati usa sf-empty-state slot="empty" kind="nothing-found" con l’azione «Reimposta filtri».
6. Il pannello può spostare i suoi contenuti. Cerca i campi quando gestisci l’evento e registra i gestori su document.
7. Usa sf-slider-range field label="Prezzo, €" lower-label="Prezzo minimo" upper-label="Prezzo massimo". Imposta class="measure-narrow" sul contenitore per mostrare entrambi i campi sotto il cursore anche a piena larghezza sul telefono. Metti l’unità in label e ometti suffix. Per l’intervallo selezionato usa un tag, ad esempio «fino a 5.000 €». -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Numero d’ordine o cliente" aria-label="Ordini di ricerca"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtri" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="Filtri selezionati">
    <sf-tag kind="default" closable text="Pagato" close-label="Rimuovi il filtro Pagato"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Cancella tutto"></sf-button>
  </div>
  <sf-list id="orders" label="Ordini">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Nessun ordine corrisponde a questi filtri."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="Filtri">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Stato</legend>
        <sf-checkbox name="status" value="new" label="Nuovo"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="Pagato" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Spedizione</legend>
        <sf-radio name="delivery" value="any" label="Qualsiasi" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="Consegna corriere"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="Prezzo, €" min="0" max="20000" step="500" value="0,20000" field lower-label="Prezzo minimo" upper-label="Prezzo massimo" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="Mostra 3 ordini"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="Ripristina"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## Vedi anche

- [Lista di registrazione](/it/recipes/find/resource-list/) — filtro su un criterio
- [Sezione vuota e prima azione](/it/recipes/progress/empty-state/)
