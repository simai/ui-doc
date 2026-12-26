---
title: "Pulsanti"
description: "Avvia un’azione con un pulsante provvisto di etichetta, icona e stato di caricamento."
---

# Pulsanti

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

Un pulsante avvia un’azione, ad esempio salvare, inviare o aprire una finestra. Gli attributi ne controllano aspetto, colore, dimensioni, icone e stato di caricamento. Usa il componente quando generi il pulsante da un template o da JavaScript e devi aggiornarlo durante l’uso.

Per il markup statico senza JavaScript, vedi [Pulsanti con classi CSS](/it/components/actions/buttons/).

## Esempio

:::example {id="smart-components/buttons/overview" label="Pulsanti accanto"}
:::

Per creare un pulsante è sufficiente un’etichetta.

```html
<sf-button text="Salva"></sf-button>
```

Puoi anche scrivere l’etichetta tra i tag o inserirla in un elemento figlio con `slot="text"`.

## Quando usarlo

- **Pulsante o collegamento.** Usa un pulsante per salvare, inviare o aprire una finestra. Per passare a un’altra pagina puoi usare un [collegamento con l’aspetto di un pulsante](#pulsante-con-collegamento).
- **Azione principale.** Riserva `default` all’azione per cui l’utente ha aperto la schermata. Per le altre azioni usa `tonal`, `outline` o `ghost`.
- **Etichetta.** Scegli un verbo che anticipi il risultato, ad esempio «Salva» o «Invia rapporto». «OK» e «Sì» lasciano il risultato implicito.
- **Azione distruttiva.** Usa `status="danger"` e indica che cosa si perde, ad esempio «Elimina progetto».

## Operazioni frequenti

### Salvataggio con caricamento

Durante l’elaborazione della richiesta, il pulsante mostra un indicatore di caricamento e impedisce un secondo invio.

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### Eliminazione

Usa il rosso dello stato `danger` e nomina nell’etichetta l’oggetto dell’operazione irreversibile.

```html
<sf-button status="danger" icon-start="delete" text="Elimina progetto"></sf-button>
```

Per aprire la richiesta di conferma usa `appearance="outline"`. Per il pulsante che conferma definitivamente l’eliminazione usa `default`. Per l’azione a icona nella riga di una tabella o di un elenco usa `ghost`.

### Pulsante con menu

`menu` • [riferimento](#attributi)

Se il pulsante offre più azioni senza una scelta principale, `menu` lo trasforma in un pulsante di menu. Il clic apre il [menu contestuale](/it/smart/navigation/context-menu/) sotto il pulsante e una freccia compare all’estremità del pulsante. La riga selezionata viene comunicata con l’evento `sf-button-select` e `{id, entry}`. Il pulsante non emette `sf-button-press`. Imposta le voci tramite la proprietà che accetta gli stessi record del menu contestuale.

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Tabella Excel', icon: 'table_view'},
  {id: 'csv', text: 'Testo con separatori', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="Scegliere il formato del file" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### Pulsante diviso

`split`, `menu` • [riferimento](#attributi)

Un pulsante diviso combina un’azione frequente con alcune alternative. La parte con l’etichetta esegue l’azione principale ed emette `sf-button-press`. La freccia apre il menu delle alternative; la scelta emette `sf-button-select`. Non ripetere nel menu l’azione principale. Le due parti sono raggiungibili separatamente con Tab.

Sono supportati il pulsante principale (`default` con `primary`) e quello secondario (`outline` con `on-surface`). Se due azioni sono entrambe frequenti, usa due pulsanti. Se nessuna prevale, usa un singolo pulsante con menu.

:::example {id="smart-components/buttons/split" label="«Aggiungi prodotto» e «Salva» con altri opzioni" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### Pulsante con collegamento

Il collegamento mantiene le funzioni native del browser: Invio, apertura in una nuova scheda e indirizzo visibile al passaggio del puntatore. La demo registra il clic nel log e resta sulla stessa pagina.

:::example {id="smart-components/buttons/link" label="Link" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/it/guide/" appearance="outline" text="Guida"></sf-button>
```

Sono ammessi indirizzi relativi, frammenti, URL HTTP e HTTPS, indirizzi email e numeri di telefono. Con un protocollo diverso, ad esempio FTP, il controllo rimane un pulsante. Nei collegamenti disabilitati o in caricamento la destinazione è rimossa per impedire la navigazione.

### Invio del modulo

Un pulsante di invio trasmette al modulo il proprio nome e valore come un pulsante HTML nativo.

:::example {id="smart-components/buttons/form" label="Forma" preview=sandbox log_console=true log_open=false}
:::

Per inviare il modulo imposta `native-type="submit"`. Il tipo predefinito è `button`.

## Aspetto

Aspetto, colore, dimensioni e forma sono indipendenti. Imposta ciascuno con il relativo attributo.

### Aspetto

`appearance` • valore predefinito `default` • [riferimento](#attributi)

L’aspetto distingue la priorità di un’azione rispetto alle altre.

:::example {id="smart-components/buttons/appearance" label="Tipi" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `default` | Azione principale della schermata, normalmente una sola. |
| `tonal` | Azione importante ma secondaria, con sfondo tenue. |
| `outline` | Azione secondaria con bordo, ad esempio «Indietro» o «Modifica». |
| `ghost` | Azione discreta senza sfondo né bordo a riposo, ad esempio «Annulla» o un’azione accanto al testo. |
| `plain` | Strumento testuale senza sfondo né bordo, anche al passaggio del puntatore. Una sottolineatura segnala l’interazione. |

Per una barra degli strumenti con sfondo colorato o fotografico usa `tonal` con `scheme="on-surface"`.

Per un’icona senza sfondo in tutti gli stati, ad esempio l’ingranaggio per configurare le colonne nell’intestazione di una tabella, usa un [pulsante con icona](/it/smart/actions/icon-buttons/#stile) con `appearance="plain"`.

### Colore e stato

`scheme`, `status` • valore predefinito `scheme="primary"` • [riferimento](#attributi)

Il colore distingue l'azione evidenziata dall'azione neutra, mentre lo stato segnala il pericolo.

:::example {id="smart-components/buttons/scheme" label="Colori" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `primary` | Azione principale |
| `on-surface` | Azione neutra accanto a quella principale, ad esempio «Annulla» o un comando della barra degli strumenti. |
| `on-surface-variant` | Pulsante simile a un campo: posizionato accanto ai campi, in forma di `outline` o `tonal`. In forma di `default` è identico a `on-surface` |

`status="danger"` colora il pulsante di rosso errore su qualsiasi altro colore: per l'eliminazione e azioni irreversibili. Il pulsante si comporta come un normale pulsante.

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Scegli la taglia in base ai controlli e alla riga che ospitano il pulsante.

:::example {id="smart-components/buttons/sizes" label="Dimensioni" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `1/3` | Righe e celle di tabelle fitte. |
| `1/2` | Barre degli strumenti e moduli compatti. |
| `1` | Moduli, finestre di dialogo e pannelli. |
| `2` | azione evidente sulla pagina |
| `3` | Azione principale in una schermata introduttiva o in uno stato vuoto. |

Pulsante e campo della stessa taglia hanno la stessa altezza. Usa la stessa taglia quando li disponi sulla stessa riga.

### Altezza

`height` • valore predefinito `default` • [riferimento](#attributi)

Con `height` cambi l’altezza del pulsante mantenendo la dimensione impostata da `size` per testo e icone. Puoi così allinearlo a controlli di altezze diverse o metterlo in risalto senza ingrandire il testo.

:::example {id="smart-components/buttons/height" label="Altezza" preview=inline}
:::

| Valore | Altezza a `size="1"` | Quando usarlo |
| :--- | :--- | :--- |
| `low` | 32 | tabelle e pannelli compatti |
| `default` | 40 | nella maggior parte dei casi |
| `high` | 48 | Azione singola importante |
| `highest` | 56 | azione singola di massima evidenza |

All’aumentare dell’altezza cresce anche la spaziatura laterale. In una zona con `data-sf-density="compact"` la scala si sposta di un livello verso il basso. Il componente traduce `height` nella classe CSS di altezza corrispondente. Vedi [Altezza dei pulsanti con classi CSS](/it/components/actions/buttons/#altezza).

### Arrotondamento

`radius` • [riferimento](#attributi)

Il bordo arrotondato adatta il pulsante alla forma degli elementi vicini.

:::example {id="smart-components/buttons/radius" label="Arrotondamento" preview=inline}
:::

`square` elimina il raggio, `rounded` rende i bordi completamente arrotondati. Senza l'attributo il pulsante è arrotondato, come tutti gli elementi di controllo.

### A tutta larghezza

`full-width` • valore predefinito falso • [riferimento](#attributi)

Con `full-width` il pulsante si estende alla larghezza del contenitore e centra testo e icona. È utile in una colonna stretta, ad esempio in un modulo di accesso o in una scheda su telefono con azioni sovrapposte.

:::example {id="smart-components/buttons/full-width" label="A tutta larghezza della colonna" preview=inline}
:::

L’altezza rimane invariata. Senza l’attributo il pulsante si adatta al contenuto.

### Icone

`icon-start`, `icon-end` • [riferimento](#attributi)

Un’icona prima o dopo l’etichetta aiuta a riconoscere l’azione.

:::example {id="smart-components/buttons/icons" label="Icone" preview=inline}
:::

| Attributo | Posizione dell’icona | Quando usarlo |
| :--- | :--- | :--- |
| `icon-start` | prima dell’etichetta | L'azione viene riconosciuta dal segno: «Scarica», «Aggiungi» |
| `icon-end` | dopo l’etichetta | Pulsante che va avanti o apre l'elenco: «Successivo», «Di più» |

```html
<sf-button text="Scarica il rapporto" icon-start="download"></sf-button>
```

Per una singola icona puoi usare `icon` e specificare il lato con `icon-position`. Per inserire un’immagine come elemento figlio usa `slot="icon-start"` o `slot="icon-end"`. Per una sola icona senza testo, vedi [Pulsanti con icona](/it/smart/actions/icon-buttons/).

### Gruppo di pulsanti

`segment` • [riferimento](#attributi)

Le azioni correlate sono allineate e lette come un singolo pulsante composto da più parti.

:::example {id="smart-components/buttons/segments" label="Gruppi di pulsanti"}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `start` | Primo pulsante del gruppo. |
| `middle` | qualsiasi pulsante tra il primo e l'ultimo |
| `end` | Ultimo pulsante del gruppo. |

Assegna al gruppo `role="group"` e un nome con `aria-label`. Usa `segment` per azioni distinte. Per scegliere un’unica opzione nel gruppo usa il [selettore segmentato](/it/smart/actions/segmented/), che gestisce selezione, tastiera e accessibilità.

## Stati

Il componente gestisce gli stati di passaggio del puntatore, pressione e focus. Usa gli attributi per gli altri stati.

### Stato disabilitato

`disabled` • [riferimento](#attributi)

Un pulsante non disponibile indica che l'azione non può essere eseguita in questo momento.

:::example {id="smart-components/buttons/state-disabled" label="Inaccessibili" preview=inline}
:::

Il pulsante disabilitato non risponde ai clic ed è escluso dall’ordine di Tab. Spiega il motivo nel testo accanto al pulsante.

### Caricamento

`loading` • [riferimento](#attributi)

Mentre l'azione viene eseguita, il pulsante mostra il caricamento e non può essere riattivato.

:::example {id="smart-components/buttons/loading" label="Caricamento" preview=inline}
:::

| Pulsante | Posizione dell’indicatore di caricamento |
| :--- | :--- |
| con icona | Al posto della prima icona disponibile: quella iniziale, altrimenti quella finale. |
| senza icona | sopra l’etichetta; la larghezza del pulsante non cambia |
| [con solo l'icona](/it/smart/actions/icon-buttons/) | al posto dell’icona |

L’indicatore di caricamento segue la taglia del pulsante.

:::example {id="smart-components/buttons/loading-sizes" label="Caricamento per dimensioni" preview=inline}
:::

Tutte le taglie usano un [indicatore di caricamento](/it/smart/feedback/spinner/) ad arco.

### Attivo e inattivo

`pressed`, `text-pressed` • [riferimento](#attributi)

Un pulsante a due stati attiva e disattiva un’impostazione, ad esempio il grassetto o l’aggiunta ai preferiti.

:::example {id="smart-components/buttons/toggle" label="Interruttori" preview=sandbox log_console=true log_open=false}
:::

`pressed` indica lo stato attivo, `pressed="false"` quello inattivo. Senza l’attributo è un pulsante normale. Il codice della pagina deve aggiornare lo stato.

Usa `text-pressed` quando l’etichetta descrive lo stato. Ad esempio «Aggiungi ai preferiti» diventa «Nei preferiti». Il pulsante mantiene l’aspetto premuto e il lettore di schermo pronuncia la nuova etichetta.

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="Grassetto"></sf-button>
<sf-button pressed="false" icon-start="star" text="Aggiungi ai preferiti" text-pressed="Nei preferiti"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Ciclo di valori

`cycle`, `theme-cycle`, `value` • [riferimento](#attributi)

Un singolo pulsante scorre diversi valori: ogni pressione imposta il valore successivo, dopo l'ultimo torna al primo. È adatto per la velocità di riproduzione, l'ordine di ordinamento e il tema. Premi i pulsanti nell'esempio: il log mostrerà l'evento `change`. Per la velocità, il valore è indicato accanto al simbolo; per l'ordinamento, ogni valore ha il proprio simbolo.

:::example {id="smart-components/buttons/cycle" label="Pulsanti ciclici: velocità e ordinamento" preview=sandbox log_console=true log_open=false}
:::

Il pulsante del tema cambia il tema della pagina. Questo esempio ha il proprio tema, quindi il clic cambia il tema solo all'interno di esso.

:::example {id="smart-components/buttons/cycle-theme" label="Pulsante tema" theme_switch=true log_console=true log_open=false}
:::

`cycle` contiene le voci `{value, label, icon, pressed?}`; `value` indica quella corrente. L’etichetta e l’icona identificano il valore attuale. Il suggerimento indica anche il successivo. Quando la voce specifica `icon`, si vede solo l’icona e l’etichetta resta nel nome accessibile: usa icone diverse per valori diversi. Senza icona il valore appare come testo. Per un’icona comune usa `icon-start`; con `aria-label` puoi aggiungere un prefisso, ad esempio «Velocità: 1,5×». La voce con `pressed: true` appare premuta mentre è attiva. Il clic emette `change` con `{previous, value, item}`.

```html
<sf-button icon-start="speed" aria-label="Velocità" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1,5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` — interruttore pronto per il cambio di tema della pagina: senza valore segue tre temi, partendo dal tema opposto al visibile, poi «come nel sistema»; `theme-cycle="light dark"` modifica solamente il tema chiaro e scuro. Il pulsante ciclo non è un interruttore: `pressed` e `text-pressed` accanto a `cycle` non hanno effetto.

## Combinazione dei tasti

`shortcut`, `shortcut-listen` • [riferimento](#attributi)

`shortcut` mostra la scorciatoia sul pulsante. Aggiungi `shortcut-listen` per attivarlo dalla tastiera. Nella demo premi Alt+K (⌥ K su Mac) per azionare la ricerca e vedere l’evento nel log.

:::example {id="smart-components/buttons/shortcut" label="Combinazioni tasti" preview=sandbox log_console=true log_open=false}
:::

| Sintassi | macOS | Altri sistemi |
| :--- | :--- | :--- |
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

Separa i modificatori con `+` e scrivi il tasto principale per ultimo. `mod` indica Cmd su Mac e Ctrl sulle altre piattaforme. La scorciatoia viene visualizzata con il componente [Tasti](/it/components/content/kbd/).

| Sintassi | Tasti |
| :--- | :--- |
| `ctrl`, `alt`, `shift`, `meta` | modificatori |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Invio, Esc, Tab, Spazio, Backspace e Canc |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | Frecce e passaggi tra le pagine |
| `plus` | tasto + |

Tenete presente che una combinazione senza modificatori, ad esempio `/`, non viene rilevata mentre il focus è all'interno del campo di input.

## Uso da JavaScript

Puoi creare il pulsante, configurarne le proprietà e registrare gestori come per un normale elemento DOM.

### Attivazione

Ascolta `sf-button-press` per distinguere l’attivazione da parte dell’utente da un clic generato dal codice.

| Cosa è successo | `sf-button-press` | `click` |
| :--- | :--- | :--- |
| Clic, premere Invio o spazio su un pulsante o collegamento | sì | sì |
| combinazione `shortcut-listen` | sì | sì |
| chiamata `click()` dal tag dal codice | no | sì |
| Clic su un collegamento non raggiungibile | no | sì |
| Pulsante non disponibile o in caricamento, collegamento in caricamento | no | no |

`detail` a `sf-button-press` — oggetto vuoto. Il metodo `onClick(handler)` si iscrive a `click`.

### Proprietà e metodi

A ogni attributo corrisponde una proprietà in camelCase. La tabella riporta le più usate. Vedi anche [Attributi](#attributi).

| Proprietà | Cosa offre |
| :--- | :--- |
| `loading`, `disabled` | Caricamento e stato disabilitato: `true` o `false` |
| `pressed` | `true`, `false` o `undefined`, se il pulsante non è un interruttore |
| `text` | Etichetta |
| `dataAttributes` | attributi `data-*`, registrati sul tag: `data-add` — `.add` |

Per le operazioni disponibili, vedi [Metodi](#metodi).

```js
const button = await SF.createAsync('button', {
  text: 'Esporta',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## Accessibilità

L’etichetta fornisce il nome accessibile. Per un pulsante con la sola icona assegna `aria-label` e preferisci [Pulsanti con icona](/it/smart/actions/icon-buttons/).

```html
<sf-button-icon icon="close" aria-label="Chiudi"></sf-button-icon>
```

Tab porta il focus sul pulsante interno. Invio e Spazio lo attivano. Per spostarvi il focus da codice usa il metodo dell’elemento.

```js
document.querySelector('sf-button').focus();
```

Per spiegare perché un’azione è disabilitata, collega al pulsante un testo descrittivo.

```html
<sf-button text="Invia" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">Compilare l'indirizzo per inviare.</p>
```

Un pulsante che apre un menu o un pannello ne comunica lo stato.

```js
menuButton.expanded = true; // aria-expanded="true" sul pulsante interno
```

Il lettore di schermo riceve la scorciatoia da `aria-keyshortcuts`, impostato automaticamente. La rappresentazione grafica dei tasti è nascosta alle tecnologie assistive. Per un’azione distruttiva, rendi esplicita l’operazione anche nell’etichetta. Vedi [Eliminazione](#eliminazione).

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Dimensione del pulsante: da `1/3` (più piccolo) a `3` (più grande). |
| `height` | stringa | `default` | `low`, `default`, `high`, `highest` | Altezza indipendente da `size`, che controlla testo e icone. In ordine `low/default/high/highest`, su computer le altezze in pixel sono: taglia `1/3` 24/28/32/40, `1/2` 28/32/40/48, `1` 32/40/48/56, `2` 40/48/56/68, `3` 48/56/68/80. Su telefono sono rispettivamente 20/24/28/36, 24/28/36/44, 28/36/44/52, 36/44/52/64 e 44/52/64/76. La spaziatura laterale cresce di metà dell’incremento. La densità compatta sposta la scala di un gradino verso il basso. Un valore sconosciuto usa `default` e genera un avviso in console. |
| `appearance` | stringa | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | `default` ha uno sfondo pieno, `tonal` tenue, `outline` un bordo, `ghost` nessuno sfondo o bordo a riposo. `plain` resta senza sfondo né bordo in tutti gli stati e sottolinea il testo al passaggio del puntatore, al focus da tastiera, alla pressione o con il menu aperto. `link` è il precedente nome di `ghost`; per la navigazione usa `href`. Fino al 1º gennaio 2027 `surface` equivale a `tonal` con `on-surface` e genera un avviso per pagina. Per le azioni distruttive usa `default`, `outline` o `ghost`: in transizione `tonal` e `surface` con `danger` usano `outline`. |
| `scheme` | stringa | `primary` | `primary`, `on-surface`, `on-surface-variant` | Famiglia di colori. `on-surface-variant` usa il riempimento e il bordo di `on-surface`, con testo e icone nel colore `--sf-on-surface-variant`. È utile per i pulsanti simili a campi. Il vecchio nome `secondary` equivale a `on-surface` fino al 1º gennaio 2027 e causa un avviso per pagina. Il colore resta disponibile nel Core per badge, schede e segmenti. Un eventuale `status` ha la precedenza. |
| `status` | stringa | vuoto | vuoto, `danger` | `danger` segnala azioni distruttive o irreversibili con il colore di errore e conserva il normale comportamento del pulsante. Il vecchio nome è `error`. Gli altri stati, inclusi `success`, `warning` e `info`, vengono ignorati con un avviso per pagina. |
| `text-position` | stringa | `center` | `start`, `center`, `end`, `justify` | Allineamento del testo del pulsante rispetto al testo: `start` — all'inizio, `center` — al centro, `end` — alla fine. |
| `text` | stringa | vuoto | — | Testo del pulsante, ad esempio `Salva`. |
| `segment` | stringa | vuoto | vuoto, `start`, `middle`, `end` | Posizione del pulsante all'interno di un gruppo composto: `start`, `middle` o `end` forma angoli retti con i vicini; vuoto significa pulsante isolato. |
| `icon` | stringa | vuoto | ad esempio `home`, `settings`, `search`, `edit`, `check`, `close` | Icona del pulsante per nome, ad esempio `edit`. |
| `icon-start` | stringa | vuoto | ad esempio `home`, `settings`, `search`, `edit`, `check`, `close` | Icona prima dell’etichetta, ad esempio `add`. |
| `icon-end` | stringa | vuoto | ad esempio `home`, `settings`, `search`, `edit`, `check`, `close` | Icona dopo l’etichetta, ad esempio `arrow_forward`. |
| `icon-position` | stringa | `start` | `start`, `end` | Dove va l'icona da `icon`: `start` — prima dell’etichetta, `end` — dopo. |
| `radius` | stringa | vuoto | vuoto, `default`, `square`, `rounded` | Arrotondamento dei bordi: `square` — retti, `rounded` — completamente arrotondati. |
| `full-width` | sì/no | no | — | Estende il pulsante al contenitore come in `sf-segmented`, centrando il contenuto. Senza attributo la larghezza segue il contenuto. L’altezza resta invariata. |
| `overflow` | stringa | `wrap` | `wrap`, `truncate` | Gestisce un’etichetta più lunga del pulsante, con gli stessi valori di `overflow` in `sf-list-description`. Il valore predefinito `wrap` mantiene l’etichetta intera. `truncate` la dispone su una riga e la tronca con i puntini di sospensione al minore tra `max-width` e la larghezza del contenitore. Icone, freccia del menu e tasti conservano le proprie dimensioni. Quando il testo è troncato, al passaggio del puntatore o al focus da tastiera il suggerimento del Framework mostra l’etichetta completa oppure `title` dell’host, se impostato dalla pagina. Il browser non vi sovrappone il suggerimento nativo di `title`. Il nome accessibile rimane l’etichetta completa. Se il testo entra nello spazio disponibile, il suggerimento non compare. |
| `max-width` | stringa | vuoto | — | Con `overflow="truncate"` imposta la larghezza massima tramite una lunghezza CSS, anche `min()` o `var()`. Ha priorità sulla variabile pubblica `--sf-button-max-width`. Se omesso, vale il limite disponibile nel contenitore. |
| `loading` | sì/no | no | — | Caricamento: indicatore di attesa di dimensioni pari a un'icona al posto dell'icona iniziale (altrimenti al posto dell'icona finale); senza icona si sovrappone al testo, mentre il testo mantiene il proprio spazio, quindi la larghezza non cambia. L’indicatore di attesa utilizza lo stile della pagina (`data-sf-spinner`) e il colore del testo. Durante il caricamento il pulsante è non disponibile, ma mantiene il suo colore di schema; il pulsante che è anche disattivato appare disattivato. |
| `disabled` | sì/no | no | — | Il pulsante non è disponibile. |
| `native-type` | stringa | `button` | `button`, `submit`, `reset` | Tipo di pulsante: `button`, `submit` o `reset`, come un pulsante normale. |
| `form` | stringa | vuoto | — | ID del modulo che il pulsante invia o ripristina, anche quando il pulsante è esterno, ad esempio nel piè di pagina di una procedura guidata. Non si applica ai collegamenti. |
| `name` | stringa | vuoto | — | Nome con cui viene inviato il valore del pulsante. |
| `value` | stringa | vuoto | — | Valore inviato sotto la chiave `name`, ad esempio `next` o `skip`. In un ciclo indica la voce corrente e cambia a ogni attivazione. |
| `href` | stringa | vuoto | — | URL di accesso: il pulsante diventa un collegamento con l'aspetto di un pulsante e si apre come un collegamento normale, inclusa in una nuova scheda. Sono accettati gli indirizzi relativi, `#ancora`, `http(s)`, `mailto` e `tel`; con un altro indirizzo rimane un pulsante. Al collegamento non sono applicabili `native-type`, `expanded` e `pressed`; un collegamento non disponibile o in caricamento non ha destinazione. |
| `target` | stringa | vuoto | — | Dove si apre il collegamento, come `target` di un collegamento normale: `_blank` — in una nuova scheda. Non funziona per il pulsante. |
| `rel` | stringa | vuoto | — | Relazione del collegamento. Con `target="_blank"` senza `rel` esplicito, il componente aggiunge `noopener noreferrer`. Si applica solo ai collegamenti. |
| `shortcut` | stringa | vuoto | — | Combinazione di tasti alla fine del pulsante, mostrata con i tasti discreti del componente kbd nel colore dell’etichetta: parole separate da +, per esempio `mod+k` (⌘K su Mac, Ctrl K negli altri sistemi), `shift+mod+p` (⇧⌘P, Ctrl Shift P), `shift+/`, `/` o `escape`. `mod` è Cmd sulle piattaforme Apple e Ctrl sulle altre. È l’unico punto di ingresso: la pagina non stilizza i tasti. La combinazione viene scritta anche in `aria-keyshortcuts` del pulsante interno. L’id di un’azione registrata in `SF.shortcuts` (`block.duplicate`) mostra i tasti di quell’azione. Vuoto: nessun tasto. |
| `shortcut-listen` | sì/no | no | — | Il pulsante ascolta la propria combinazione nella pagina e viene premuto da essa come con un clic, tramite il registro unico della pagina (`SF.shortcuts`): tra due pulsanti con la stessa combinazione viene premuto solo il più recente tra quelli premibili. Una combinazione che digita un carattere non viene ascoltata mentre il focus è in un campo modificabile; l’id di un’azione viene mostrato ma non ascoltato. |
| `shrink` | stringa | `none` | `none`, `icon` | Quando il pulsante cede il posto alla barra in cui si trova: `icon` — solo l'icona, il quadrato della sua altezza in forma di `ghost`; il nome viene mantenuto (il suo testo, se `aria-label` non ne stabilisce un altro), come anche `aria-keyshortcuts` e l'indicazione del Framework con testo e tasti («Cerca ⌘K»); `none` — mai. `sf-header-site` con `collapse="auto"` richiede questo per primo, prima della navigazione, attraverso lo stato del host `data-shrunk`; per cedere il posto, al pulsante serve l'icona. |
| `expanded` | sì/no | no | — | Stato del menu o pannello controllato. `true` comunica che è aperto, `false` che è chiuso. Senza attributo lo stato non viene annunciato. |
| `pressed` | sì/no | no | — | Stato attivo del pulsante a due stati, comunicato con `aria-pressed`. Lo sfondo usa `primary-container`, l’icona si riempie e l’eventuale bordo `outline` resta visibile. `ghost` conserva l’assenza di bordo. |
| `text-pressed` | stringa | vuoto | — | Etichetta quando il pulsante è attivo, ad esempio «Nei preferiti» al posto di «Aggiungi ai preferiti». |
| `theme-cycle` | stringa | vuoto | — | Scorre i temi della pagina. Senza valore passa fra tre opzioni, iniziando dal tema opposto a quello visibile e includendo quello di sistema. Con `"light dark"` alterna chiaro e scuro. Le icone sono `contrast`, `light_mode` e `dark_mode`. I testi sono nella lingua della pagina. Ha priorità su `cycle`.  |
| `split` | sì/no | no | — | Con `menu`, divide il pulsante in azione principale e freccia per le alternative. Entrambe sono raggiungibili con Tab e condividono un bordo da 1 px. Invio, Spazio e Freccia giù sulla freccia aprono il menu sulla prima voce; Freccia su sull’ultima. Esc chiude e riporta il focus alla freccia. Sono supportati `default primary` e `outline`; altri aspetti o `danger` producono un pulsante di menu con avviso in console. Senza voci resta un pulsante normale. |
| `aria-label` | stringa | vuoto | — | Nome accessibile richiesto quando manca un’etichetta visibile. |
| `cycle` | elenco | `[]` | ad esempio `[{"value":"off","label":"disconnesso","icon":"repeat"},{"value":"all","label":"elenco completo","icon":"repeat","pressed":true},{"value":"one","label":"un brano","icon":"repeat_one","pressed":true}]` | Un pulsante con più valori (D11d): un elenco `{value, label, icon, pressed?}`, in cui il clic scorre in cerchio. `value` è il valore attuale. Nome e icona indicano il valore attuale («Velocità: 1,5×»), l'descrizione comando mostra il valore attuale e quello successivo; dopo un clic, viene annunciato il nuovo valore, poi arriva `change` con `{previous, value, item}`. Questo non è un interruttore: `pressed` e `text-pressed` accanto a esso non hanno effetto, nella console appare un solo avviso. |
| `menu` | elenco | `[]` | — | Voci di `sf-menu-context` nel formato `{id, text, icon?, caption?, shortcut?, disabled?, status?}`, inclusi separatori e intestazioni. Il pulsante apre il menu anziché emettere `press`, imposta `aria-haspopup="menu"` e `aria-expanded` e usa la freccia `expand_more` se manca `icon-end`. La scelta emette `select` con `{id, entry}`. Non è compatibile con `href` o `cycle`; questi casi producono un avviso in console. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per il pulsante. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `onClick(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `click` sull’elemento e restituisce l’elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusin` sull’elemento e restituisce l’elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusout` sull’elemento e restituisce l’elemento. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `mouseenter` sull’elemento e restituisce l’elemento. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `mouseleave` sull’elemento e restituisce l’elemento. |
| `setDisabled(nextValue?: boolean)` | oggetto | Disattiva il pulsante (`true`) o lo rende nuovamente disponibile (`false`). Restituisce il tag. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-button-press` | oggetto vuoto | Attivazione da parte dell’utente con clic, Invio, Spazio o la scorciatoia ascoltata da `shortcut-listen`. Non viene emesso durante il caricamento o se il pulsante è disabilitato. |
| `change` | `{ previous: string, value: string, item: object\|null }` | Dopo `press`, un pulsante con `cycle` o `theme-cycle` passa al valore successivo ed emette l’evento sull’host. Per il ciclo dei temi il nuovo tema è già applicato. Un normale pulsante non lo emette. |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | Una voce del menu è stata selezionata. Il menu si chiude e il focus torna al pulsante di apertura. L’evento risale nel DOM e attraversa lo shadow DOM. L’evento interno `sf-menu-context-select` resta nel componente. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-button>`, contratto `smart.button` versione `1.20.0` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | È un pulsante; è consigliata un’etichetta o `aria-label`; da tastiera: `Tab`, `Enter`, `Spazio`, `↓`, `↑`, `Esc`. |
| [Documento di visualizzazione](/it/guide/layouts/building/smart-component/#contratto-dichiarativo)  | nodo `smart.button`; proprietà — attributi dalla tabella sopra, eccetto `root-class`, `root-style`, `cycle`, `menu` |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### Per lo sviluppatore

**Attributi dei dati.** Il componente trasferisce gli attributi `data-*` dall’host al pulsante interno, che riceve focus e clic. Rimuoverli solo dal pulsante interno è temporaneo: il rendering successivo li ripristina. Per rimuoverli dall’host usa `removeHostDataAttribute`.

```js
const inner = panel.querySelector('[data-action="save"]'); // Pulsante all'interno
const tag = inner.closest('sf-button');                    // tag smart
tag.dataAttributes.action;                                 // 'save'
```

**Valore del pulsante.** La proprietà JavaScript `value` dell’host è un oggetto con le impostazioni del pulsante. Il modulo invia invece il suo attributo HTML `value`.

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — Si disconnette dalla forma
```

Altri attributi. Gli attributi non presenti nel catalogo vengono copiati sul pulsante interno: ad esempio, `title` e `aria-describedby`. Gli attributi presenti nel catalogo, `class`, `style`, `id` e `slot`, rimangono sul tag.

## Vedi anche

- [Pulsanti Icon ](/it/smart/actions/icon-buttons/)  per un'azione solo icona.
- [Segmentato controllo ](/it/smart/actions/segmented/)  per la scelta di un'opzione da pulsanti o segmenti.
- [Pulsanti basati su classi ](/it/components/actions/buttons/)  per lo stesso controllo in markup statico.
- [Spinner ](/it/smart/feedback/spinner/)  per lo stile spinner della pagina.
- [Tasti chiave ](/it/components/content/kbd/)  per i tasti di scelta rapida.
- Recette: [Selezione con carte](/it/recipes/find/choice-cards/), [Selezione con righe e azioni generali](/it/recipes/remove/bulk-actions/), [Carta di registrazione](/it/recipes/edit/record-card/), [Copia](/it/recipes/notify/copy/), [In fondo alla lista](/it/recipes/find/list-bottom/), [Finestra con modulo](/it/recipes/edit/dialog-form/), [Ordinazione](/it/recipes/edit/checkout/), [Ordinazione: colore e tema](/it/recipes/edit/brand-theme/), [Panello sopra la lista](/it/recipes/find/list-toolbar/), [Primi passi](/it/recipes/progress/onboarding-checklist/), [Primo elemento della pagina](/it/recipes/progress/first-paint/), [Primo schermo del sito e promozione](/it/recipes/decorate/hero-and-promo/), [Sezione vuota e primo azione](/it/recipes/progress/empty-state/), [Salvataggio e errori nel modulo](/it/recipes/edit/save-and-errors/), [Elenco registrazioni](/it/recipes/find/resource-list/), [Elenco notifiche](/it/recipes/notify/notifications/), [Eliminazione](/it/recipes/remove/delete/), [Filtraggi nella tendina](/it/recipes/find/filter-drawer/), [Modulo impostazioni](/it/recipes/edit/settings-form/)
