---
title: "Che cos’è un componente"
description: "Un componente fornisce un elemento di interfaccia già pronto, coerente con il tema e riutilizzabile su più pagine."
---

# Che cos’è un componente

Questa pagina definisce il componente, spiega come viene caricato nella pagina e ne descrive le parti e la struttura interna.

## Che cos’è un componente

Un componente offre un elemento pronto all’uso, coerente con il tema e riutilizzabile su ogni pagina. Vediamo dove si colloca fra i livelli del framework.

Un **componente** è un elemento di interfaccia riutilizzabile, con struttura HTML stabile e stili predefiniti. Ne sono esempi i pulsanti, i campi di testo, le caselle di controllo, le notifiche e le schede. Il componente definisce l’aspetto dell’elemento e le parti che lo compongono.

Il componente ricava i suoi valori dai livelli già descritti:

- I **token** stabiliscono colori, dimensioni, raggi, ombre e durate ([Token, colori e temi](/it/guide/colour/) e [Dimensioni, spaziatura, testo e forma](/it/guide/size-and-type/)).
- Le **utility** dispongono le parti interne ([Layout delle parti di un componente](/it/guide/utilities/layout/#il-layout-delle-parti-di-un-componente)).
- Il **CSS del componente** collega i token alle parti e definisce varianti e stati.
- Un **breve script JavaScript** svolge le operazioni che lo richiedono, per esempio associare l’etichetta al campo, attivare una maschera di immissione o ripristinare l’aspetto dopo il reset del modulo.

I componenti si adattano così ai cambi di tema o di lingua e leggono gli stessi token dell’intera pagina.

I livelli del framework:

| Livello | Cosa fornisce | Esempio |
|:---|:---|:---|
| Utility | Una proprietà | `gap-2`, `flex`, `shadow-raised` |
| Componente | Struttura e aspetto di un elemento | `.sf-button`, `.sf-input` |
| Componente smart | Comportamento, stato ed eventi sulle stesse classi | `<sf-button>` |

La gestione dei dati e le decisioni applicative restano agli altri livelli: l’`<input>` nativo memorizza il valore, il browser invia il modulo e il progetto gestisce la richiesta al server.

**Vedi anche:** [Layout delle parti di un componente](/it/guide/utilities/layout/#il-layout-delle-parti-di-un-componente) e [Componenti smart](/it/guide/smart-components/).

## Come viene caricato il componente

Il Loader attiva il componente **riconoscendone la classe nel markup**. Scansiona la pagina e carica il CSS e il JavaScript richiesti dalla classe radice ([Come funziona il Loader](/it/guide/connection/loader/)). Ogni componente ha la propria regola: per esempio `sf-button` nell’attributo `class` carica il pulsante, mentre `sf-input` carica il campo.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Salva le modifiche</span>
</button>
```

Il Loader elabora anche il markup aggiunto in un secondo momento, per esempio dopo una risposta del server.

Il JavaScript del componente di base riconosce sia gli elementi esistenti sia quelli aggiunti successivamente e inizializza ciascuno una sola volta. Lo script del campo, per esempio, assegna un ID al controllo e gli associa l’etichetta e il suggerimento ([Campi dei moduli](/it/guide/components/form-fields/)).

**Vedi anche:** [Come funziona il Loader](/it/guide/connection/loader/) e [Caricamento delle utility](/it/guide/utilities/loading/).

## Anatomia: radice, parti, modificatori e stati

I componenti condividono una convenzione per i nomi. Il nome della classe permette di riconoscere la radice, una parte, una variante o uno stato.

| Tipo | Sintassi | Esempio |
|:---|:---|:---|
| Radice | `sf-<componente>` | `sf-button`, `sf-input`, `sf-checkbox` |
| Parte | `sf-<componente>-<parte>` | `sf-button-text-container`, `sf-input-field`, `sf-checkbox-box` |
| Modificatore | `sf-<componente>--<valore>` | `sf-button--outline`, `sf-button--primary`, `sf-input--filled` |
| Modificatore di dimensione | `sf-<componente>--size-<livello>` | `sf-button--size-1`, `sf-input--size-1/2` |
| Stato | Classe breve senza prefisso o attributo nativo | `error`, `active`, `loading`, `disabled`, `:disabled` |
| Classi comuni | Senza il prefisso del singolo componente | `sf-icon`, `radius-rounded` |

Il Loader riconosce la radice, che dà il nome alle altre parti. Per una parte si aggiunge un trattino al nome della radice: `sf-input-label`, `sf-input-text`, `sf-input-field`, `sf-input-hint-text-wrap`. Due trattini introducono il modificatore che seleziona una variante. Lo stato ha un nome breve indipendente dal componente perché, per esempio, «errore» o «premuto» hanno lo stesso significato ovunque.

Esempio di campo completo:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Email di lavoro</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">mail</i>
    <input type="email" name="email" autocomplete="email" placeholder="name@example.com">
  </span>
  <span class="sf-input-hint-text-wrap">La useremo solo per le notifiche</span>
</label>
```

L’esempio include la radice `sf-input` con due modificatori (dimensione e aspetto), le parti `sf-input-label`, `sf-input-text`, `sf-input-field` e `sf-input-hint-text-wrap`, l’icona comune `sf-icon` e le utility di layout (`flex`, `flex-col`, `items-cross-center` e `transition`).

**Le utility nel markup sono parte della struttura.** Il componente usa le utility per disporre e allineare le parti in righe o colonne. Negli esempi del catalogo le classi sono applicate direttamente alle parti: conservale quando copi il codice.

Le pagine del catalogo dei componenti (`/en/components/…`, in inglese) elencano tutte le parti e i modificatori nella sezione delle classi pubbliche.

**Vedi anche:** [Definizione di utility](/it/guide/utilities/what-is/#definizione), [Impostazioni comuni ai componenti](/it/guide/components/settings/#impostazioni-comuni-ai-componenti) e [Stati](/it/guide/components/states/).

## Struttura interna di un componente

Questa sezione presenta le variabili usate da varianti e stati per cambiare aspetto, i livelli della cascata e la cartella del componente nei sorgenti.

### Variabili del componente

Per colori e spaziature, ciascuna parte legge **la propria variabile**. Varianti e stati ne cambiano il valore:

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

Il nome identifica la parte, per esempio `--sf-button--background-color`, `--sf-input-field--border-color` o `--sf-checkbox-box--border-color`. Il valore proviene da un token: un ruolo di colore (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), un livello di opacità o della scala dimensionale. Varianti, stati e tema intervengono sulla stessa variabile senza contendersi la proprietà CSS.

Ci sono due tipi di variabili:

- **Pubbliche.** Alcuni componenti espongono variabili per colori, bordi, arrotondamenti e spaziature. Il nome presenta un solo trattino dopo il blocco: `--sf-badge-color`, `--sf-button-radius`. I nomi sono stabili; modifiche e rimozioni richiedono un avviso nel registro delle modifiche. Il framework non ne imposta il valore, che puoi dichiarare sul componente o su un suo antenato. Queste variabili cambiano l’aspetto a riposo; passaggio del puntatore, focus, disabilitazione ed errore si applicano sopra e rimangono visibili.
- **Interne.** Le altre variabili hanno due trattini dopo il blocco, come `--sf-button--background-color`. I modificatori ne impostano il valore e le parti lo leggono. Sono dettagli interni soggetti a modifica a ogni versione. Evita di impostarle nel progetto.

```css
/* Angoli più arrotondati per i pulsanti nelle schede dei piani tariffari */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

Le pagine dei componenti elencano le variabili pubbliche nella sezione «Variabili → Configurazione» e quelle interne nella sezione dedicata alla struttura. Solo alcuni componenti espongono variabili pubbliche. Per l’aspetto generale del progetto usa i token comuni. Per modificare la struttura di un componente smart usa il suo template ([Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design)).

### Livelli della cascata

Gli stili dei componenti si trovano nei [livelli della cascata](/it/guide/colour/cascade-layers/) del framework: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, `sf.states`. Riempimento, contorno e colore sono in `sf.paint`, prima delle utility, così un’utility di colore può ricolorare il componente. La geometria appartiene a `sf.components`, dopo le utility. Le reazioni al puntatore, al focus, alla pressione e alla disabilitazione sono in `sf.states`. Questo livello è l’ultimo, quindi lo stato rimane visibile anche se una variante usa un selettore più lungo.

### Cartella del componente nei sorgenti

Nei sorgenti del framework ogni componente si trova in `src/component/<nome>/`. La struttura è utile per chi legge il codice o sviluppa un componente per il framework:

| File o cartella | Funzione |
|:---|:---|
| `index.js` | Punto di ingresso che carica stili e script |
| `rule.js` | Regola con cui il Loader riconosce la classe da caricare |
| `scss/` | Stili. `index.scss` include i file `_css__…` e gli eventuali file `_var__…` |
| `js/` | Script del componente, se necessario |
| `json/<radice>.utility.json` | Utility applicate alle parti per il layout, se presenti (per esempio `buttons/json/button.utility.json`) |
| `docs/docs.md` | Note per gli sviluppatori su markup, impostazioni pubbliche e stati, se presenti |

La distribuzione pubblicata `ui` viene generata da questi sorgenti. Le modifiche si apportano ai sorgenti ([Sorgenti e file distribuiti](/it/guide/connection/delivery/#sorgenti-e-file-compilati)).

**Vedi anche:** [Livelli della cascata](/it/guide/colour/cascade-layers/) e [Sorgenti e file distribuiti](/it/guide/connection/delivery/#sorgenti-e-file-compilati).
