---
title: "Superfici e accessibilità"
description: "I componenti condividono i ruoli dei bordi, le coppie di superficie e ombra e i ruoli per il colore delle icone."
---

# Superfici e accessibilità

Questa pagina indica quali ruoli scegliere per i bordi, le superfici e le icone di un componente. Distingue inoltre gli aspetti dell’accessibilità già gestiti dal framework da quelli che dipendono dal markup del progetto.

## Superfici, elevazione e bordi

I componenti usano gli stessi ruoli per i bordi e le icone e le stesse coppie per l’elevazione. Il ruolo dipende dalla funzione della parte.

### Bordo del controllo e bordo dell’area

Per i bordi sono disponibili due ruoli neutri ([Bordi](/it/guide/colour/colour-roles/#bordi)). `--sf-outline` identifica il **bordo del controllo** per campi, elenchi a discesa, caselle, interruttori e pulsanti con contorno. Un campo deve essere riconoscibile prima di ricevere il focus o il puntatore. Su un telefono manca perfino il passaggio del puntatore. Perciò il bordo a riposo mantiene un contrasto di almeno 3:1 in entrambi i temi ([Contrasto](/it/guide/colour/contrast/)). `--sf-outline-variant` identifica il **bordo di un’area**, come il separatore, il margine di una scheda o di un pannello. È troppo tenue per un controllo. Il bordo disabilitato (`--sf-outline-disabled`) è più tenue di quello attivo, ma preserva la forma visibile del controllo.

### Elevazione: superficie e ombra

Gli elementi sopra la pagina, per esempio elenchi aperti, menu contestuali e pannelli sovrapposti, usano **superficie e ombra della stessa posizione**, come `--sf-surface-popup` con `--sf-shadow-overlay`. Per la relazione tra le due consulta [Superfici e ombre](/it/guide/colour/elevation/); per scegliere lo sfondo consulta [Sfondi](/it/guide/colour/surfaces/). I componenti usano solo le ombre previste. Le poche eccezioni (cursore, manopola dell’interruttore, icona in evidenza e copia dell’elemento trascinato) sono motivate nel contratto `elevation-shadow`.

### Colore dell’icona

L’icona di un componente usa uno dei tre ruoli: `on-surface` per il testo principale, `on-surface-variant` per quello attenuato o `on-surface-disabled` per lo stato disabilitato. Per i dettagli consulta [Tre ruoli per il colore delle icone](/it/guide/colour/colour-roles/#tre-ruoli-di-colore-per-le-icone).

**Vedi anche:** [Bordi](/it/guide/colour/colour-roles/#bordi), [Superfici e ombre](/it/guide/colour/elevation/), [Elevazione rispetto alla pagina](/it/guide/size-and-type/borders-and-radii/#elevazione-sulla-pagina) e [Tre ruoli per il colore delle icone](/it/guide/colour/colour-roles/#tre-ruoli-di-colore-per-le-icone).

## Accessibilità del componente e responsabilità dell’autore

Il componente soddisfa alcuni requisiti di accessibilità in modo automatico. Per gli altri è decisivo il markup dell’autore.

Il componente fornisce:

- Un anello di focus visibile, anche in modalità colori forzati.
- Un contrasto di almeno 3:1 per il bordo del controllo.
- Per i campi, l’associazione di etichetta, suggerimento e messaggio di errore al controllo.
- Nel costruttore del pulsante, `type="button"` come valore predefinito per evitare invii involontari del modulo.
- Lati logici che permettono di usare lo stesso markup sia da sinistra a destra sia da destra a sinistra.
- Disattivazione delle animazioni in base alla preferenza di sistema.

L’autore si occupa di:

- **Usare gli elementi nativi per il loro scopo.** `<button>` per un’azione, `<a>` per la navigazione, `<input>` per l’immissione. Evita di costruire un pulsante con un `<div>`. Per un link con aspetto di pulsante applica classi e parti del pulsante: `<a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-1"><span class="sf-button-text-container">Inizia</span></a>`. Il Loader riconosce la classe su qualsiasi elemento. I colori dei normali link non si applicano. Un link non supporta `disabled`: quando la destinazione non è disponibile, evita di presentarla come link.
- **Assegnare un nome accessibile.** L’etichetta descrive il risultato («Salva» invece di «Sì»). Per un pulsante privo di testo usa `aria-label`.
- **Nascondere le icone decorative** con `aria-hidden="true"`.
- **Segnalare un vero pulsante di commutazione** con `active` e `aria-pressed`.
- **Fornire un messaggio di errore** che spieghi come correggerlo.
- **Comunicare il risultato dell’azione** accanto al pulsante o in un’area di stato.
- **Aspetto del pulsante disabilitato.** La classe `.sf-button` applica i colori dello stato disabilitato quando è presente l’attributo `disabled`. La classe `disabled` elimina lo stile al passaggio del puntatore e alla pressione, ma solo la variante `surface` usa tale classe per colorare il pulsante. L’attributo `aria-disabled="true"` non ne cambia l’aspetto. Per mantenere il pulsante nell’ordine di focus usando `aria-disabled`, applica nel CSS di progetto i ruoli `--sf-surface-disabled`, `--sf-on-surface-disabled` e `--sf-outline-disabled` ([Stato disabilitato](/it/guide/colour/colour-roles/#stato-disabilitato)).

**Contatore personalizzato con pulsanti di incremento.** Per i numeri parti dal [campo quantità](/it/components/forms/quantity/) (`sf-quantity`) o da un `<input type="number">` nativo. L’input memorizza il valore e il browser gestisce tastiera e ruolo. Se devi creare un controllo «meno – valore – più», assegna all’elemento del valore `role="spinbutton"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` e `tabindex="0"`. Implementa questi tasti:

| Tasto | Azione |
|:---|:---|
| Freccia su | Aumenta di un passo |
| Freccia giù | Riduce di un passo |
| Pagina su / Pagina giù | Aumenta o riduce di un passo maggiore, se previsto |
| Home | Valore minimo |
| Fine | Valore massimo |

I comandi «meno» e «più» sono normali `<button>` con un nome accessibile. Al limite dell’intervallo, disabilita il pulsante corrispondente. Il controllo notifica una modifica confermata con l’evento `change` ([Evento `change`](/it/guide/smart-components/page/#l-evento-change)).

Altre decisioni a carico dell’autore:

- **Nome e valore.** Assegna al gruppo e all’elemento del valore un nome ricavato dall’etichetta visibile con `aria-labelledby`. Se il numero richiede un’unità, aggiungi `aria-valuetext` (per esempio «3 biglietti»). Genera ID univoci per ogni istanza, per esempio con un contatore di modulo (`project-counter-${++sequence}`); la classe base non offre una funzione per questo.
- **Focus al limite.** Se il pulsante con il focus viene disabilitato al raggiungimento del limite, il browser riporta il focus su `<body>` e chi usa la tastiera perde la posizione. Sposta il focus sull’elemento del valore prima di disabilitare il pulsante.
- **Annunci.** Lo screen reader annuncia le modifiche da tastiera tramite `aria-valuenow`. Evita di ripeterle nell’area di stato. Per i clic usa una sola area `role="status"` nel controllo con il testo «etichetta: valore». Nascondila visivamente con `sr-only`, perché il numero è già visibile nell’elemento del valore.
- **Pressione prolungata.** La ripetizione automatica è facoltativa. `sf-quantity` modifica il valore di un passo per pressione.
- **Aspetto del valore.** Il framework non fornisce una classe di campo per un elemento del valore isolato. `sf-quantity` offre un valore con bordo. Per un elemento personalizzato usa le utility `border-1 border-solid border-outline`.
- **Frecce sinistra e destra.** Sono facoltative. Se le gestisci, inverti le direzioni in RTL ([Direzione del testo](/it/guide/size-and-type/directions/)). Verifica la direzione al momento della pressione con `element.matches(':dir(rtl)')`; il framework non fornisce un helper dedicato.
- **Passo maggiore.** Pagina su e Pagina giù funzionano solo se il progetto definisce un passo maggiore. Altrimenti non hanno effetto.
- **Limiti aperti.** Se non esiste un massimo, ometti `aria-valuemax` e lascia Fine senza effetto. Lo stesso vale per minimo, `aria-valuemin` e Home.
- **Controllo disabilitato.** Entrambi i pulsanti ricevono `disabled`. L’elemento del valore riceve `aria-disabled="true"` e ignora le modifiche da tastiera. Con `tabindex="0"` resta raggiungibile per la lettura e mostra l’anello di focus.

Nel progetto verifica tastiera (Tab, Invio e barra spaziatrice), focus visibile, stati di disabilitazione e caricamento, entrambi i temi, schermo stretto ed entrambe le direzioni di scrittura.

**Vedi anche:** [Focus](/it/guide/size-and-type/focus/), [Stati](/it/guide/components/states/) e [Nome, etichetta e suggerimento](/it/guide/components/form-fields/#nome-etichetta-e-suggerimento).
