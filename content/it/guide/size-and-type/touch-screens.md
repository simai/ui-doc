---
title: "Schermi tattili"
description: "Come distinguere lo spazio disponibile dal tipo di input, gestire gesti e voci specifiche per dispositivo e garantire bersagli tattili di almeno 44 px."
---

# Schermi tattili

Su telefoni e tablet occorre decidere sia cosa mostrare in poco spazio sia come interagire usando un dito. Il Framework distingue i due aspetti e definisce regole comuni per i gesti, così i componenti misurano lo spazio e rispondono al tocco in modo coerente.

## Layout e puntatore

- **Layout** indica lo spazio disponibile per il componente. Il layout è `phone` se il contenitore dimensionale più vicino (un antenato con `container-type`) è largo meno di 600 px, oppure `desktop` da 600 px in su. In assenza di un contenitore si misura la pagina. Il layout determina **cosa** mostra il componente.
- **Puntatore** indica il tipo di input. È `coarse` se la pagina dispone di input tattile e non ha un puntatore preciso come mouse o touchpad. Negli altri casi è `fine`. Determina quali gesti funzionano e come sostituire il passaggio del puntatore.

Le due proprietà sono indipendenti. Un tablet con tastiera può avere un puntatore impreciso e un layout `desktop`; una finestra stretta su un computer può avere un puntatore preciso e un layout `phone`. Il core fornisce entrambe tramite [`SF.device`](/it/guide/functions/screen/device/). I componenti riutilizzano queste misurazioni.

## Voci specifiche per telefono o computer

Puoi contrassegnare qualsiasi elemento, come un’impostazione, una voce di menu, una scheda o una colonna, con `devices: ["phone"]` o `devices: ["desktop"]`. Nell’altro layout la voce è **nascosta** e il suo valore viene conservato. Disabilita una voce e spiega il motivo quando è prevista nel layout corrente ma temporaneamente indisponibile.

Il componente contrassegna le proprie voci che dipendono dal layout, ad esempio un’impostazione disponibile solo per la vista tabella. L’indicazione dell’autore della pagina ha la precedenza: il componente aggiunge il proprio valore solo in assenza di `devices`. Attualmente le [impostazioni](/it/smart/navigation/settings/#telefono-e-computer) (`sf-settings`) leggono queste indicazioni. Le voci dei menu contestuali, le schede e le azioni degli elenchi appaiono in tutti i layout.

Le colonne per computer e telefono si configurano in **un unico elenco**, con una casella di controllo per il computer e un interruttore «Sul telefono» per ogni colonna. L’ordine è comune ai due layout, senza schede separate «Computer» e «Telefono».

## Gesti

Un gesto offre una scorciatoia. Ogni azione associata a un gesto deve avere anche un pulsante visibile che la esegua con un tocco:

| Gesto | Alternativa visibile |
|:---|:---|
| Scorrimento tra sezioni | Scheda della sezione |
| Scorrimento del pannello verso il basso | «×» e pulsante sulla maniglia del pannello |
| Pressione prolungata | «Seleziona» e «⋯» |
| Trascinamento | «Sposta in…» |
| Pizzico con due dita | «+» e «−» |

I gesti previsti sono:

- Tocco.
- Pressione prolungata di 500 ms, come per far comparire un suggerimento.
- Scorrimento orizzontale solo fra pagine dello stesso livello: sezioni di un record, colonne di una bacheca o immagini di una galleria.
- Scorrimento verso il basso sulla maniglia o sull’intestazione per chiudere un pannello a scomparsa, oppure verso il bordo per chiudere un pannello laterale a tutto schermo.

Le righe degli elenchi non prevedono azioni a scorrimento. Il gesto che parte dal bordo dello schermo è riservato al comando Indietro del sistema. Il pizzico serve solo per immagini e mappe.

## Pressione prolungata

Su una superficie che consente la selezione multipla, una pressione prolungata attiva la modalità di selezione e seleziona l’elemento. Da quel momento ogni tocco seleziona o deseleziona un elemento, tutte le caselle sono visibili e la barra delle azioni collettive mostra il conteggio e le azioni disponibili. «×» o `Escape` chiudono la modalità. Il pulsante visibile «Seleziona» permette di attivarla senza il gesto. Su una superficie senza selezione, la pressione prolungata apre il menu «⋯» dell’elemento.

Mentre il dito tiene premuto l’elemento, il menu contestuale del browser resta nascosto. Rimane disponibile sui campi di input. Il core misura la durata con [`SF.longPress`](/it/guide/functions/screen/long-press/). Annuncia la nuova modalità agli screen reader, ad esempio «Elementi selezionati: N». Se la piattaforma lo consente, puoi aggiungere una breve vibrazione.

## Interazioni senza hover

I controlli che con il mouse appaiono al passaggio del puntatore (casella di controllo, maniglia di trascinamento, «⋯») su un puntatore impreciso sono sempre visibili o appaiono in modalità di selezione. Un pulsante nascosto non occupa spazio.

## Conflitti tra gesti

- Un gesto di scorrimento che cambia pagina non parte da pulsanti, campi, cursori o aree che scorrono nella stessa direzione. L’area gestisce lo scorrimento e, raggiunto il bordo, non lo trasferisce alla pagina (`overscroll-behavior: contain`).
- Non annidare due superfici che rispondono allo stesso gesto sullo stesso asse.
- Lo scorrimento verticale della pagina ha la precedenza finché il movimento non è chiaramente orizzontale.
- Con `prefers-reduced-motion: reduce` il passaggio tra pagine e l’assestamento del pannello avvengono senza animazione. I gesti continuano a funzionare.

## Area di tocco di 44 px

Con un puntatore impreciso ogni bersaglio ha un’area di tocco di almeno 44 × 44 px (`--sf-hit--touch`). Le dimensioni visibili seguono la [scala delle dimensioni](/it/guide/size-and-type/size-ladder/). Si amplia solo l’area che riceve il tocco. Con un puntatore preciso la geometria rimane invariata.

- **Righe adiacenti**, ad esempio righe delle impostazioni, di menu, di elenchi o schede di qualsiasi dimensione e aspetto: la riga stessa raggiunge almeno 44 px di altezza. Tra due righe non c’è spazio. Un bersaglio di 44 px su una riga alta 28 px si sovrapporrebbe a quella accanto e potrebbe intercettarne i tocchi. Testo, spaziatura e sottolineatura delle schede mantengono le dimensioni del componente.
- **Controlli isolati**, ad esempio caselle di controllo, interruttori e pulsanti di opzione senza testo o pulsanti con sola icona: la dimensione visibile resta invariata. Un’area invisibile raggiunge 44 px su ciascun asse dove il controllo è più piccolo. Si estende sotto gli elementi vicini e intercetta solo i tocchi nello spazio vuoto: i bordi e il testo dei vicini restano interattivi.
- **Due controlli isolati i cui centri distano meno di 44 px** sono troppo vicini. Aumenta la distanza fra loro.
- **Casi senza area aggiuntiva:** i controlli con testo usano l’intera riga. Per i pulsanti dentro schede o righe delle impostazioni si ingrandisce la riga. Il pulsante di rimozione di un tag ha già un’area di 24 px, quelli nell’intestazione del pannello laterale ne hanno una di 44 px.

La regola è definita nel core e viene inclusa automaticamente negli stili dei componenti.

## Valori

| Misura | Riferimento | Valore |
|:---|:---|:---|
| Soglia del layout `phone` | `SF.device.PHONE_BELOW` | 600 px |
| Pressione prolungata | `SF.longPress.ms` | 500 ms |
| Area di tocco con puntatore impreciso | `--sf-hit--touch` (`--sf-d1`) | 44 px |

I valori sono gli stessi su computer, in un’area compatta e sul telefono.

## Dettagli da considerare

- La soglia di 600 px coincide con quella a cui cambiano le viste del set `view` (bacheca, calendario e schede). È indipendente dalla scala dei breakpoint `sm`…`xxl`.
- La regola dei 44 px vale per le parti elencate sopra. Le righe disegnate dai singoli set, come le tabelle di `view` o gli elenchi Pro, la ereditano quando sono costruite con queste parti.
- Se il contenitore di un controllo isolato non genera un proprio riquadro (`display: contents`), l’area di tocco si estende sotto il primo riquadro antenato. L’elemento visibile rimane il bersaglio.

## Vedi anche

- [Dispositivo: layout e puntatore](/it/guide/functions/screen/device/) — `SF.device` negli script.
- [Pressione prolungata](/it/guide/functions/screen/long-press/) — `SF.longPress`.
- [Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/) — valori per mobile e desktop.
- [Focus](/it/guide/size-and-type/focus/) — anello di focus da tastiera.
