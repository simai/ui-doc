---
title: "Modulo in una finestra di dialogo"
description: "Salvare un breve modulo senza uscire dalla pagina. Mostra gli errori accanto ai campi e chiedere prima di chiudere una finestra di dialogo con modifiche non salvate."
---

# Modulo in una finestra di dialogo

Una finestra di dialogo permette di compilare due o tre campi e tornare all’elenco dopo il salvataggio. Mostra gli errori accanto al campo interessato e attendi la risposta del server prima di chiudere. Se l’utente preme Esc con modifiche in sospeso, chiedi conferma prima di scartarle.

## Esempio

Selezionare Nuova pagina e quindi Crea pagina senza immettere nulla. Il campo Titolo mostra un errore e riceve messa a fuoco. Inserire uno spazio in Indirizzo per attivare un secondo errore. Un riepilogo sopra i campi ora si collega a entrambi. Inizia a digitare e premere Escape per visualizzare la conferma di scarto. Abilitare l’opzione di errore server per provare un salvataggio non riuscito.

:::example {id="recipes/dialog-form/overview" label="Nuova pagina" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## Quando usarla

| Situazione | Cosa usare |
|:---|:---|
| Creare o rinominare un record con uno o cinque campi senza lasciare un elenco | Questa ricetta |
| Più di cinque campi, schede o sezioni | Una pagina separata come [Modulo impostazioni](/it/recipes/edit/settings-form/) o un lato [pannello laterale](/it/smart/overlays/drawer/) |
| Una domanda sì o no senza campi | Una finestra di dialogo delle domande o [conferma](/it/smart/actions/confirm/) |
| Modificare un valore in una riga di elenco | Modifica in linea nella [elenco](/it/smart/content/list/) |

## Stati

Gli esempi seguenti sono in linea, quindi puoi confrontare i loro stati. In un prodotto, questi sono stati di una singola finestra di dialogo modale sopra la pagina.

:::example {id="recipes/dialog-form/states" label="Stati di dialogo" preview=sandbox}
:::

Limitare una finestra di dialogo a cinque campi. Utilizzare una pagina per moduli più lunghi.

## Sul telefono

Aprire l’esempio alla larghezza del telefono. Le azioni piè di pagina condividono la riga in modo uguale, con l’azione primaria prima. Una finestra di dialogo a un campo viene visualizzata sopra la pagina, mentre una finestra di dialogo a quattro campi riempie lo schermo.

:::example {id="recipes/dialog-form/phone" label="Dialoghi sui telefoni" preview=sandbox}
:::

## Densità

In un’interfaccia di amministrazione compatta, la finestra di dialogo è più stretta di un passo in larghezza, i campi e i pulsanti sono più corti e le azioni del piè di pagina sono più vicine.

:::example {id="recipes/dialog-form/density" label="Densità standard e compatta" preview=sandbox}
:::

## Testi dell’interfaccia

- Nominare l’attività e il suo oggetto nell’intestazione: «Nuova pagina» o «Rinomina sezione».
- Denomina il pulsante principale dopo l’azione, ad esempio «Crea pagina» o «Salva».
- Spiega la correzione sotto il campo: «Inserisci un titolo di pagina» o «Usa solo lettere, numeri e trattini latini».
- Assegnare il conteggio nel riepilogo, ad esempio «Fix 2 campi» e collegamento ai campi interessati.
- Spiega che l’input è stato mantenuto dopo un errore del server: «Il server non ha risposto. Le voci sono ancora qui. Selezionare Crea pagina per riprovare».
- Chiedi «Chiudi senza salvare?» e offri SCARICA e continua a modificare.
- Omettete un avviso separato di modifiche non salvate. La conferma su close protegge già le modifiche.

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Finestra di dialogo | [Dialogo modale](/it/smart/overlays/modal/) | Impostare `heading` sull'attività e `initial-focus="first"`. Utilizzare `close-on-overlay="false"` per mantenere aperta una finestra di dialogo del modulo quando si fa clic sullo sfondo. |
| Riepilogo degli errori | [Avviso](/it/smart/feedback/alert/) | Utilizzare `status="error"` con i collegamenti di campo. Concentrare il wrapper con `tabindex="-1"`. Mostrarlo per due o più errori. |
| Campi | [Campo testo](/it/smart/forms/inputs/), [Elenco a discesa](/it/smart/navigation/dropdown/), [Casella di controllo](/it/smart/forms/checkbox/) | Colonna singola con etichette sopra i campi. Utilizzare `required` e `error-message` per un campo richiesto. |
| Azioni | [Pulsante](/it/smart/actions/buttons/) | Metti l'azione primaria al primo posto all'inizio, con `native-type="submit"` e `form`. Metti Annulla per ultimo, con `appearance="ghost"` e `scheme="on-surface"`. Separali con `gap-1/3`. |
| Risparmio | [Pulsante](/it/smart/actions/buttons/) | Impostare `loading` sull'azione primaria, creare i campi `readonly`, disabilitare Annulla e mantenere aperta la finestra di dialogo. |
| Chiudere senza salvare? | [Dialogo modale](/it/smart/overlays/modal/) | Utilizzare una seconda finestra di dialogo con `size="question"`. Su `sf-modal-close` con modifiche in sospeso, chiamare `preventDefault()` e chiedere conferma. Mettere Discard al primo posto con `status="danger"`. Dare l'enfasi bassa Continua a modificare messa a fuoco delle azioni. |

## Accessibilità

Sequenza tastiera:

1. La finestra di dialogo si apre, lo stato attivo passa al titolo e lo stato attivo rimane nella finestra di dialogo.
2. Premi Tab per attraversare i campi, Crea pagina, Annulla e il pulsante di chiusura.
3. Immettere in un campo di una riga invia il modulo. Per un errore, mettere a fuoco il campo. Per due o più, mettere a fuoco il riepilogo e utilizzare i relativi collegamenti per raggiungere i campi.
4. Escape chiude una finestra di dialogo immodificata. Se ci sono modifiche, aprire la conferma con focus su Continua modifica. Alla chiusura, tornare a fuoco sul pulsante di apertura.

| Elemento | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Finestra di dialogo | «Nuova pagina», dialogo | `heading` |
| Chiudi pulsante | «Chiudi» | Dialog, nella lingua della pagina |
| Campo non valido | «Titolo, richiesto, voce non valida, Inserisci il titolo di una pagina» | `required`, `invalid`, `error-message` |
| Risparmio | «Crea pagina, occupato» | `loading` |
| Risultato | «Pagina ‘Pompe da giardino’ create» | Linea di stato con `role="status"` sulla pagina |

## Indicazioni pratiche

:::example {id="recipes/dialog-form/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- **Mantenere abilitata l’azione primaria.** In un invio non valido, spiegare il problema e spostare la messa a fuoco sul campo. Un pulsante disabilitato non dà all’utente alcun modo per scoprire cosa manca.
- **Impedisci la chiusura toccando lo sfondo per le finestre di dialogo dei moduli.** Un clic accidentale all’esterno della finestra di dialogo dovrebbe preservare l’input.
- **Mostra ogni errore accanto al suo campo.** Aggiungi un riepilogo collegato sopra i campi per due o più errori.

## Blocco per l’IA

```html
<!-- Ricetta «Modulo in una finestra di dialogo» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-modal con un titolo che esprima l’azione, initial-focus="first" e close-on-overlay="false". Disponi al massimo cinque campi in colonna, ciascuno con l’etichetta sopra.
2. Usa <form slot="content" novalidate>. Per il pulsante principale nel piè di pagina usa sf-button native-type="submit" form="<id-modulo>". Anche Invio da un campo a riga singola invia il modulo.
3. Posiziona l’azione principale all’inizio del piè di pagina e poi «Annulla» con appearance="ghost" e scheme="on-surface". Usa gap-1/3. Posiziona un’azione distinta sul record, ad esempio «Elimina prodotto», all’estremità opposta.
4. Imposta invalid e error-message sui campi interessati. Con un solo errore focalizza il campo. Con almeno due errori mostra sopra i campi un sf-alert status="error" con collegamenti e focalizza il contenitore con tabindex="-1". Lascia abilitato il pulsante principale.
5. Durante la richiesta imposta loading sul pulsante principale, readonly sui campi e disabled su «Annulla». Impedisci la chiusura su sf-modal-close. In caso di errore mostra sf-alert status="error" nella finestra e conserva i dati.
6. Segna la finestra come unsaved quando contiene modifiche. Su sf-modal-close con modifiche chiama preventDefault() e apri una seconda finestra con size="question". Metti «Scarta modifiche» per primo con status="danger". Per «Continua a modificare» usa un pulsante discreto e assegnagli il focus con data-sf-safe e initial-focus="safe".
7. Nella finestra ometti l’avviso «Ci sono modifiche non salvate». -->
<sf-modal id="new-page" heading="Nuova pagina" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="Titolo" required error-message="Inserisci un titolo di pagina"></sf-input>
    <sf-input name="slug" label="Indirizzo" hint="Anteprima: negozio.example.it/catalogo/slug"></sf-input>
    <sf-dropdown name="parent" label="Sezione" options='[{"text":"Catalogo","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="Mostra nel menu del sito"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Crea pagina" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="Annulla" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="Chiudere senza salvare?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">Il titolo e l’indirizzo della nuova pagina andranno persi.</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="SCARICA LE MODIFICHE" status="danger"></sf-button>
    <sf-button text="Continua a modificare" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Larena somministrazione | Creare una sezione di pagina o catalogo o rinominare un elemento |
| SIMAI Pro | Creare una cartella o modificare le proprietà dei record |
| simai.io portale | Creare un sito o invitare qualcuno a un progetto |

## Considerazioni

Montare il modulo dai campi. La pagina gestisce la conferma di scarto e il layout del telefono, come negli esempi sopra.

## Vedi anche

- [Dialogo modale](/it/smart/overlays/modal/) — impostazioni di dialogo
- [Modulo impostazioni](/it/recipes/edit/settings-form/) — moduli con più di cinque campi
- [Cancellazione](/it/recipes/remove/delete/) — un dialogo che conferma un’azione distruttiva
