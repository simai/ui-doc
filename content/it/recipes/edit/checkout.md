---
title: "Completamento dell’ordine"
description: "Visualizzare i prezzi e i tempi di consegna, limitare le date di consegna, includere il codice di chiamata del paese e mantenere il totale nel pulsante principale sui telefoni."
---

# Completamento dell’ordine

Il cliente controlla il carrello, sceglie modalità e data di consegna, inserisce telefono e indirizzo, seleziona il pagamento e conferma. Mostra quanti passaggi restano e permetti di tornare indietro conservando i dati. Affianca prezzo e tempi per confrontare le modalità di consegna e abilita solo le date disponibili. Sul computer il totale rimane visibile nella colonna a destra, sul telefono compare nel pulsante principale.

## Esempio

Selezionare Avanti per avanzare o selezionare un passaggio completato per rivisitarlo. Scegliere un metodo di consegna diverso per ricalcolare il totale. Restringi l’esempio alla larghezza del telefono. Il totale si sposta dalla colonna laterale al pulsante Avanti.

:::example {id="recipes/checkout/overview" label="Negozio di tè" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## Quando usarla

| Situazione | Cosa usare |
|:---|:---|
| Gli acquirenti effettuano i propri ordini sul sito web del negozio | Questa ricetta |
| Due a sei metodi di consegna e pagamento differiscono in termini di prezzo e tempistica | Righe in un frame con un prezzo e un tempo in ogni riga |
| La consegna non è disponibile in alcune date | Un raccoglitore di data con limiti |
| Riordinare con un clic di un ordine precedente | Un pulsante e conferma |
| Un manager entra nell’ordine nell’interfaccia di amministrazione | [Salvataggio e errori di forma](/it/recipes/edit/save-and-errors/) |
| Passi traccia l’ordine dopo il pagamento | [Stato dell’ordine](/it/recipes/progress/order-status/) |

## Carrello

Metti una casella di controllo accanto a ciascun articolo, una casella di controllo del produttore sopra gli articoli del produttore e seleziona tutto sopra il carrello. Rimuovi selezionati rimuove tutti gli articoli controllati. Il controllo della quantità rimuove anche un singolo articolo: ad una quantità di uno, il pulsante meno diventa un pulsante cestino. Rimuovere gli articoli dal carrello dello shopper è reversibile, quindi applicalo immediatamente e offri Annulla in un brindisi.

Selezionare un produttore per selezionare i suoi elementi. Deselezionare un elemento per inserire sia il produttore che Seleziona tutte le caselle di controllo nel loro stato misto. Selezionare Rimuovi selezionato, quindi Annulla nel brindisi.

:::example {id="recipes/checkout/cart" label="Carrello" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## Stati

:::example {id="recipes/checkout/states" label="Stati di checkout" preview=sandbox}
:::

## Sul telefono

La riga passo diventa «Passaggio 2 di 4». I campi formano una colonna. Il totale si sposta dalla colonna sommaria al pulsante primario, ad esempio «Avanti · 50,70 €». Aprire l’esempio a schermo intero e selezionare la larghezza del telefono.

:::example {id="recipes/checkout/phone" label="Telefono" preview=sandbox}
:::

## Densità

Il checkout del negozio utilizza la densità standard. Usa la densità compatta solo quando un gestore effettua le stesse scelte nell’interfaccia di amministrazione.

:::example {id="recipes/checkout/density" label="Densità" preview=sandbox}
:::

## Testi dell’interfaccia

- **Carrello.** Usa «Seleziona tutto» e «Rimuovi selezionato». Nomina ciò che è stato rimosso nel brindisi, ad esempio «2 articoli rimossi dal carrello» o «Rimossa dal carrello: ciotola per tè, 80 ml». Includi Annulla.
- **Metodo.** Descrivi il servizio che riceve lo shopper, ad esempio «Consegna del corriere», «Punto di prelievo» o «Servizio postale». Aggiungi una breve spiegazione come «Consegnato durante la fascia oraria scelta».
- **Tempo.** Usa frasi come «2–3 giorni» o «domani». **Prezzo.** Usa un importo come «3,50 €» o «Gratuito».
- **Errore.** Spiega cosa fare, ad esempio «Scegli un metodo di pagamento» o «Inserisci il numero di telefono completo».
- ** Pulsante primario.** Sul passaggio finale, utilizzare «Effettua ordine». Sui telefoni, includere il totale, ad esempio «Avanti · 50,70 €».

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Selezionare un articolo, gli articoli di un produttore o tutti gli articoli | [Casella di controllo](/it/smart/forms/checkbox/) | `checked`. Utilizzare `indeterminate` per la selezione parziale. |
| Rimuovi tutti gli elementi selezionati | [Pulsante](/it/smart/actions/buttons/) | Rimuovere gli usi selezionati `appearance="ghost"`, `scheme="on-surface"` e `icon-start="delete"`. Impostare `disabled` quando non è selezionato nulla. |
| Modificare la quantità o rimuovere un articolo | [Quantità](/it/smart/forms/quantity/) | `min="1"`, `removable` e `remove-label="Rimuovi dal carrello"`. La pagina rimuove la riga su `sf-input-quantity-remove`. |
| Annulla dopo la rimozione | [Notifica temporanea](/it/smart/feedback/toast/) | `SF.notify({action: {label: 'Undo', onSelect}})` |
| Mostra i progressi e rivisita i passaggi completati | [Passi](/it/smart/navigation/steps/) | `navigation="visited"` e `current`. Sui telefoni, utilizzare `layout="count"`. |
| Opzioni di consegna e pagamento in un unico frame, con prezzo e tempo alla fine di ogni riga | [Schede di scelta](/it/smart/forms/input-choice/) | `layout="list"`, `items[].price`, `term`, `caption`, `badge` |
| Scegli solo una data disponibile | [Selezione data](/it/smart/forms/datepicker/) | `min-date`, `max-date` |
| Festività o giorno di chiusura del magazzino nel calendario | [Data](/it/smart/forms/datepicker/) | `holidays` con `{date, kind, name?}`: il giorno è segnato da un punto e il suo nome compare in una riga sotto la griglia |
| Campo telefonico con bandiera del paese e codice di chiamata | [Telefono](/it/smart/forms/country-code/) | `iso2="it"`, `preferred` |
| Campi a colonna singola | Griglia pagina | `max-w-g8` |
| Torna all’inizio, il prossimo alla fine | [Pulsante](/it/smart/actions/buttons/) | Indietro utilizza `appearance="ghost"` e `scheme="on-surface"`. Il prossimo è primario. |
| Ordina il totale a destra o nel pulsante principale sui telefoni | Scheda di pagina | Colonna `bg-surface-card` e testo del pulsante che mostra "Avanti" e il totale dell'ordine |
| Riepilogo prima di effettuare l’ordine | [Elenco delle descrizioni](/it/smart/content/list-description/) | `items[].label`, `value` |

## Accessibilità

- Nomina ogni casella di controllo articolo dopo il suo articolo e ogni casella di controllo produttore dopo il produttore. I lettori di schermo annunciano una selezione parziale come mista.
- Il pulsante cestino nel campo quantità ha il proprio stop Tab e il nome «Rimuovi dal carrello». Entrando 0 e premendo Invio rimuove anche l’elemento.
- Dopo la rimozione, spostare l’attenzione su Seleziona tutto. Il brindisi con Annulla utilizza un annuncio educato.

- Presentare i metodi come gruppo radio etichettato. Su e Giù selezionare un metodo. La scheda si sposta nel campo successivo.
- Presentare i passaggi come elenco numerato. Contrassegnare il passaggio corrente e fare i pulsanti dei passi completati in modo che gli utenti possano tornare a loro.
- Lascia che gli utenti aprano il calendario dalla tastiera. I giorni non disponibili non possono essere selezionati e vengono annunciati come non disponibili.
- Nomina l’area di riepilogo dell’ordine «Il tuo ordine». Annuncia il totale alla conferma, senza ripeterlo ad ogni modifica. Sui telefoni, il nome accessibile del pulsante include il totale, ad esempio «Avanti, 50,70 €».

## Indicazioni pratiche

- **Mostra il prezzo e la tempistica nella riga del metodo. ** Gli acquirenti possono confrontare i metodi senza aprirli ciascuno.
- **Esplicare le opzioni non disponibili.** Conservare un metodo che non può essere consegnato all’indirizzo nell’elenco, disabilitato e con un motivo.
- **Mantieni il totale visibile.** Su uno schermo ristretto, mettilo nel pulsante principale, dove gli utenti possono vederlo senza espandere un pannello.

## Blocco per l’IA

```html
<!-- Ricetta «Completamento dell’ordine» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Mostra i passaggi Carrello, Consegna, Pagamento e Conferma in sf-steps navigation="visited". Su schermi stretti usa layout="count".
2. Per consegna e pagamento usa sf-input-choice layout="list" con label, caption, price, term e badge. Per le opzioni non disponibili imposta disabled e spiegane il motivo in caption.
3. Per la data di consegna usa sf-input-date con min-date e max-date. Per il telefono usa sf-input-country con iso2="it".
4. Disponi i campi in una colonna con larghezza massima max-w-g8. Metti «Indietro» all’inizio con ghost e on-surface e l’azione principale alla fine. Chiama l’ultimo pulsante «Conferma ordine».
5. Mostra il riepilogo in una colonna a destra. Sotto 44rem nascondi la colonna e inserisci il totale nel pulsante principale, ad esempio «Avanti · 50,70 €».
6. Nel carrello metti un sf-checkbox con il nome del prodotto a sinistra di ogni articolo. Aggiungi una casella per ogni gruppo di produttori e «Seleziona tutto» sopra il carrello. Usa indeterminate per una selezione parziale. Per «Rimuovi selezionati» usa sf-button con ghost, on-surface e icon-start="delete". Imposta disabled senza selezione.
7. Usa sf-input-quantity con min="1", removable e remove-label="Rimuovi dal carrello". Su sf-input-quantity-remove la pagina rimuove la riga.
8. Rimuovi subito gli articoli senza conferma. Poi chiama SF.notify con l’azione «Annulla», che ripristina gli articoli nelle posizioni originali. -->
<sf-steps aria-label="Completamento dell’ordine" navigation="visited" current="1"
  items='[{"label":"Carrello"},{"label":"Spedizione"},{"label":"Pagamento"},{"label":"Conferma"}]'></sf-steps>
<sf-input-choice layout="list" label="Metodo di spedizione" name="delivery" required items='[
  {"value":"courier","label":"Consegna corriere","caption":"Scegli una comoda finestra di consegna","price":"3,50 €","term":"2–3 giorni"},
  {"value":"pickup","label":"Luogo del ritiro","caption":"Oltre 2.000 località","price":"1,50 €","term":"1–2 giorni","badge":"Miglior rapporto qualità/prezzo"}]'></sf-input-choice>
<sf-input-date label="Data di consegna" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="Telefono" iso2="it" required></sf-input-country>
<sf-button id="next" text="Avanti"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? 'Avanti · 50,70 €' : 'Avanti');
  narrow.addEventListener('change', label);
  label();
</script>
```

## Dove si usa

Larena negozi e siti di clienti con carrelli della spesa.

## Considerazioni

Usa `min-date` e `max-date` per i limiti di data non disponibili e `weekend` per il fine settimana.

## Vedi anche

- [Ordinare o richiedere lo stato](/it/recipes/progress/order-status/)
- [Schede di scelta](/it/smart/forms/input-choice/), [Selezione data](/it/smart/forms/datepicker/), [Telefono](/it/smart/forms/country-code/)
- [Passi](/it/smart/navigation/steps/)
