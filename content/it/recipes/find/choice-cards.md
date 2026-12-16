---
title: "Schede di scelta"
description: "Seleziona una o più opzioni con un prezzo, un termine di consegna o una descrizione, ad esempio spedizione, pagamento, piani, moduli o modelli."
---

# Schede di scelta

Usa le schede per scegliere tra metodi di consegna o pagamento, piani, modelli di sito o moduli da installare. Affianca prezzo, durata o spiegazione al nome di ogni opzione. L’intera scheda deve essere selezionabile.

## Esempio

Prova a effettuare il checkout in un negozio di pompe. Seleziona un metodo di spedizione per aggiornare il totale sottostante. Seleziona l’ordine di luogo senza scegliere un metodo di pagamento per visualizzare l’errore e spostare la messa a fuoco sul gruppo.

:::example {id="recipes/choice-cards/overview" label="Spedizione e pagamento" preview=sandbox log="change" log_console=true log_open=false}
:::

## Quando usarla

| Se | Layout |
|:---|:---|
| Due o sei opzioni, ognuna con una descrizione, un prezzo o una stima del tempo | Righe con `layout="list"`: un bordo, separatori tra le righe e un indicatore radio all'inizio. Adatto per la spedizione e il pagamento. |
| Confrontare due a quattro offerte | Piastrelle con `layout="tile"`: un indicatore radio in alto a destra e un prezzo inferiore a un divisore. Adatto per piani e moduli. |
| Scegli per aspetto | Utilizzare `layout="picture"` con un'immagine edge-to-edge e un'etichetta qui sotto, ad esempio per i modelli di sito. |
| Consentire diverse selezioni | Utilizzare `multiple` per visualizzare le caselle di controllo all'interno delle schede. |
| Più di sei opzioni | Visualizza i primi sei e un pulsante «Mostra tutti N» qui sotto. |
| Opzioni brevi senza spiegazioni | Utilizzare [pulsanti radio](/it/smart/forms/radio/), uno [controllo segmentato](/it/smart/actions/segmented/) o uno [a discesa](/it/smart/navigation/dropdown/). |

## Varianti

### Riquadri e immagini

Usa le tessere con il prezzo sotto un divisore per i piani. Usa le immagini per i modelli di sito.

:::example {id="recipes/choice-cards/variants" label="Piano e modello" preview=sandbox log="change" log_console=true log_open=false}
:::

### Molte opzioni

Il programma di installazione Larena offre nove moduli. Mostra i primi sei e un pulsante «Mostra tutti 9». Un modulo selezionato rimane visibile anche se altrimenti sarebbe nascosto.

:::example {id="recipes/choice-cards/variants-2" label="Moduli" preview=sandbox log="change" log_console=true log_open=false}
:::

## Stati

:::example {id="recipes/choice-cards/states" label="Stati di selezione" preview=sandbox}
:::

## Sul telefono

Le righe di elenco rimangono righe, le tessere si impilano verticalmente e le schede immagine si trasformano in righe con l’immagine a sinistra e l’etichetta a destra.

## Densità

Il negozio utilizza densità regolare. L’installazione Larena e l’area di amministrazione utilizzano densità compatta, con imbottitura e testo un passo più piccoli.

:::example {id="recipes/choice-cards/density" label="Densità regolare e compatta" preview=sandbox}
:::

## Testi dell’interfaccia

- Dare al gruppo un’etichetta che nomini la scelta: «Spedizione», «Pagamento» o «Piano».
- Tieni i nomi delle opzioni brevi. Usa la descrizione per distinguerli: «Oltre 2.000 posizioni di ritiro. Tenuto per 7 giorni».
- Mettere il prezzo e il tempo in campi separati al limite: «1,50 €», «1–2 giorni». Scrivi «Gratuito» per un’opzione gratuita.
- Spiega perché un’opzione non è disponibile: «Temporariamente non disponibile per pompe di peso superiore a 20 kg».
- Indicare la prossima azione in un errore: «Scegli un metodo di pagamento».
- Includere il numero di opzioni nell’etichetta del pulsante: «Mostra tutti 9».

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Gruppo | [Schede di scelta](/it/smart/forms/input-choice/) | Posiziona `label` sopra le carte. Scegli `list`, `tile` o `picture` per `layout`. Imposta `multiple` per consentire diverse selezioni. |
| Carta | [Schede di scelta](/it/smart/forms/input-choice/) | Una voce `items`: `value`, `label`, `caption`, `price`, `term`, `badge`, `icon`, `image`, `disabled`. |
| Suggerimento ed errore | [Schede di scelta](/it/smart/forms/input-choice/) | `hint`, `required`, `invalid` e `error-message` |
| Mostra tutti | [Pulsante](/it/smart/actions/buttons/) | Usa `appearance="ghost"` e `scheme="on-surface"` sotto le carte. La pagina mostra i primi sei e tutte le carte selezionate. |
| Nessuna opzione | [Avviso](/it/smart/feedback/alert/) | Utilizzare `status="warning"` e spiegare il motivo e l'azione successiva. |
| Caricamento | [Segnaposto di caricamento](/it/smart/feedback/skeleton/) | Corrispondere le dimensioni della riga. |

## Accessibilità

Navigazione tastiera:

1. La scheda entra nel gruppo alla carta selezionata o alla prima carta se non è selezionata nessuna. I tasti freccia si spostano e selezionano, saltando le opzioni disabilitate.
2. In modalità `multiple`, ogni scheda è un arresto Tab. Lo spazio attiva la selezione.
3. «Mostra tutto 9» è un pulsante normale. Dopo l’attivazione, la messa a fuoco si sposta sulla prima scheda appena rivelata.
4. L’invio senza un metodo di pagamento focalizza il gruppo e annuncia l’errore come sua descrizione.

| Elemento | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Gruppo | «Spedizione, gruppo, i tempi di consegna iniziano al pagamento» | `label`, `hint` |
| Carta | «Punto di ritiro, miglior prezzo, 1,50 €, 1–2 giorni, selezionato» | `label`, `badge`, `price`, `term` |
| Scheda disabili | «Postale consegna, non disponibile, temporaneamente non disponibile..». | `disabled`, `caption` |

## Indicazioni pratiche

:::example {id="recipes/choice-cards/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- **Rendi cliccabile l’intera scheda.** Dai al puntatore e tocca gli utenti un target più grande dell’indicatore radio.
- **Mostra la selezione con un bordo, un riempimento leggero e l’indicatore radio.** Tieni l’indicatore visibile accanto al riempimento.
- **Limitare il set iniziale a sei carte.** «Mostra tutto N» mantiene una lunga lista di opzioni da travolgere il modulo.

## Blocco per l’IA

```html
<!-- Ricetta «Schede di scelta» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-input-choice con label quando ogni opzione ha una descrizione, un prezzo o una durata. Per consegna e pagamento usa layout="list"; per piani e moduli layout="tile"; per scelte visive, come i modelli di sito, layout="picture". Per la selezione multipla usa multiple.
2. Ogni scheda è una voce di items con value, label, caption, price, term, badge, icon, image e disabled. Per un’opzione disabilitata spiegane il motivo in caption.
3. Se la scelta è obbligatoria usa required. In caso di errore imposta invalid e error-message e porta il focus sul gruppo.
4. Con più di sei opzioni mostra le prime sei e tutte quelle selezionate. Sotto aggiungi un sf-button appearance="ghost" scheme="on-surface" con testo «Mostra tutte e N». Dopo l’attivazione focalizza la prima scheda appena rivelata.
5. Se mancano opzioni, spiega motivo e azione successiva in sf-alert status="warning". Durante il caricamento usa sf-skeleton delle dimensioni delle righe.
6. Per opzioni brevi senza spiegazioni usa sf-radio, sf-segmented oppure sf-dropdown. -->
<sf-input-choice name="delivery" label="Spedizione" layout="list" value="pickup" hint="Il termine di consegna inizia quando il pagamento è ricevuto." items='[
  {"value":"courier","label":"Consegna corriere","caption":"Scegli una finestra di consegna. Chiameremo un’ora prima dell’arrivo.","price":"3,50 €","term":"2–3 giorni"},
  {"value":"pickup","label":"Luogo del ritiro","caption":"Oltre 2.000 località, con ritiro di sette giorni","price":"1,50 €","term":"1–2 giorni","badge":"Miglior rapporto qualità/prezzo"},
  {"value":"post","label":"Poste Italiane","caption":"Temporaneamente non disponibile per pompe di peso superiore a 20 kg","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="Pagamento" layout="list" required error-message="Scegli un metodo di pagamento." items='[
  {"value":"card","label":"Paga con carta online","caption":"Visa, Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"Bonifico istantaneo","caption":"Scansiona il codice QR nella tua app bancaria","icon":"qr_code_2"}]'></sf-input-choice>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Negozi Larena e Bitrix | Checkout: spedizione e pagamento |
| Installatore di Larena | Modello e moduli del sito |
| simai.io portale | Piano |

## Note di implementazione

La pagina fornisce lo segnaposto di caricamento per le schede di scelta perché il campo non ha nulla di suo. Inoltre implementa il limite di sei carte e «Mostra tutto N».

## Vedi anche

- [Schede di scelta](/it/smart/forms/input-choice/) — tutte le impostazioni
- [Pulsanti di opzione](/it/smart/forms/radio/) — scelte brevi senza descrizioni
- [Modulo impostazioni](/it/recipes/edit/settings-form/) — scelte in un modulo più ampio
