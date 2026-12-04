---
title: "Pulsanti con icona"
description: "Avvia un’azione con un pulsante compatto dotato di una sola icona e di un nome accessibile."
---

# Pulsanti con icona

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

Un pulsante con icona avvia un’azione come modificare, condividere, chiudere o aprire un menu. Usalo nelle barre degli strumenti e nelle righe di una tabella quando manca spazio per il testo e l’icona è riconoscibile. In caso di dubbio, scegli un [pulsante con etichetta](/it/smart/actions/buttons/).

Le [classi dei pulsanti con icona](/it/components/actions/icon-buttons/) offrono lo stesso aspetto senza JavaScript.

## Esempio

:::example {id="smart-components/icon-buttons/overview" label="Pulsanti con icona affiancati"}
:::

Al pulsante servono un'icona e un nome:

```html
<sf-button-icon icon="edit" aria-label="Modifica"></sf-button-icon>
```

L’icona è decorativa. Assegna il nome del pulsante con `aria-label`; se lo modifichi dopo il rendering il nome accessibile si aggiorna subito.

## Quando usarlo

- **L’icona è comprensibile da sola.** Una matita, un cestino, una croce o tre puntini sono segni comuni. Se l’utente deve indovinare il significato, scegli un [pulsante con etichetta](/it/smart/actions/buttons/).
- **Spazio limitato.** Per esempio nella barra degli strumenti, in una riga della tabella o nell’intestazione di una scheda.
- **Azione ripetuta.** In una colonna di azioni si può individuare rapidamente la stessa icona in ogni riga.
- **Nome specifico.** Indica l’azione e l’oggetto, per esempio «Elimina riga».

## Aspetto

Come per i [pulsanti con etichetta](/it/smart/actions/buttons/#aspetto), puoi impostare separatamente stile, colore, dimensioni e forma.

### Stile

`appearance` • valore predefinito `default` • [riferimento](#attributi)

Lo stile comunica il rilievo dell’azione rispetto alle altre.

:::example {id="smart-components/icon-buttons/appearance" label="Tipi" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `default` | Azione principale della barra. |
| `tonal` | Azione importante ma secondaria. |
| `outline` | Azione secondaria accanto a quella primaria. |
| `ghost` | Senza sfondo o bordo a riposo. Adatto a una riga della tabella, all’intestazione di una finestra o a un’azione accanto al testo. |
| `plain` | Cambia solo il colore dell’icona. Usalo per un’azione dentro un altro controllo, un aiuto o il pulsante di copia in un blocco di codice. |
| `toggle` | Pulsante di selezione discreto. Lo stato attivo ha uno sfondo tenue e un bordo sottile; l’icona resta a contorno. |

### Colore e stato

`scheme`, `status` • valore predefinito `scheme="primary"` • [riferimento](#attributi)

Il colore distingue l'azione evidenziata dall'azione neutra, mentre lo stato segnala il pericolo.

:::example {id="smart-components/icon-buttons/scheme" label="Colori" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `primary` | Azione principale |
| `on-surface` | azioni neutre nella riga e nel pannello |
| `on-surface-variant` | Azione discreta accanto a un campo o nell’intestazione di un pannello. Con default assume lo stesso aspetto di on-surface. |

Usa `status="danger"` per un’azione distruttiva o irreversibile. Il pulsante assume il colore di errore e conserva il comportamento consueto.

### Icona

`icon`, `filled`, `kind` • valore predefinito `icon="add"` • [riferimento](#attributi)

L’icona identifica l’azione. Un’icona piena può indicare uno stato attivo; per la chiusura è disponibile un componente dedicato.

:::example {id="smart-components/icon-buttons/content" label="Icone" preview=inline}
:::

| Attributo | Cosa offre |
| :--- | :--- |
| `icon` | nome icona Material Symbols |
| `filled` | Versione piena dell’icona, per esempio per un preferito selezionato. |

Per usare un’immagine personalizzata, inserisci un elemento figlio con `slot="icon"`.

Per chiudere usa il componente [`<sf-button-close>`](/it/smart/actions/close/).

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Scegli la misura in base agli altri controlli e allo spazio disponibile nella riga.

:::example {id="smart-components/icon-buttons/sizes" label="Dimensioni" preview=inline}
:::

| Valore | Quando usarlo |
| :--- | :--- |
| `1/3` | Spazi molto stretti, come una cella della tabella. |
| `1/2` | Barre degli strumenti e moduli compatti. |
| `1` | Moduli, finestre di dialogo e pannelli. |
| `2` | azione evidente sulla pagina |
| `3` | Azione principale dello schermo vuoto |

A parità di misura, il pulsante con icona ha la stessa altezza di un campo o di un pulsante con testo.

### Arrotondamento

`radius` • [riferimento](#attributi)

Il bordo arrotondato adatta il pulsante alla forma degli elementi vicini.

:::example {id="smart-components/icon-buttons/radius" label="Arrotondamento" preview=inline}
:::

`square` elimina l’arrotondamento, `rounded` rende il pulsante circolare. Senza attributo viene usato il raggio comune ai controlli.

### Gruppo di pulsanti

`segment` • [riferimento](#attributi)

Affianca le azioni correlate in un gruppo. Le parti appaiono unite, ma ogni pulsante esegue la propria azione.

:::example {id="smart-components/icon-buttons/segments" label="Gruppo di pulsanti con icona"}
:::

Per i valori di `segment` e le regole di accessibilità vedi [Gruppo di pulsanti](/it/smart/actions/buttons/#gruppo-di-pulsanti). Per una scelta esclusiva, come l’allineamento del testo, usa il [controllo segmentato](/it/smart/actions/segmented/).

### Contatore e indicatore a punto

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` • [riferimento](#attributi)

Il contatore indica quanti elementi nuovi ci sono. Un punto segnala una novità senza mostrarne il numero.

:::example {id="smart-components/icon-buttons/badge" label="Contatore e indicatore a punto" preview=inline}
:::

| Attributo | Cosa offre |
| :--- | :--- |
| `badge-count` | numero maggiore di `0`; `0` o vuoto nasconde il contatore |
| `badge-dot` | Segnala novità con un punto senza numero. |
| `badge-cap` | Limite, di default `99`: un numero maggiore del limite viene mostrato come `99+` |
| `badge-label` | le tue parole al posto di "non letti": forme attraverso `\| Personalizza il testo letto. Separa le forme con `\|` e usa `{count}` per il numero. |

Il contatore segue la misura del pulsante. Con `1/3` e `1/2` viene rappresentato da un punto:

:::example {id="smart-components/icon-buttons/badge-sizes" label="Contatore per le dimensioni" preview=inline}
:::

Il nome accessibile contiene sempre il numero esatto, per esempio «Notifiche, 3 non lette». Vedi [Badge ancorato a un elemento](/it/components/feedback/badges/#badge-ancorato-a-un-elemento).

## Stati

Il componente gestisce passaggio del puntatore, pressione e focus. Per gli altri stati usa gli attributi seguenti.

### Stato disabilitato

`disabled` • [riferimento](#attributi)

Un pulsante non disponibile indica che l'azione non può essere eseguita in questo momento.

:::example {id="smart-components/icon-buttons/state-disabled" label="Pulsanti disabilitati" preview=inline}
:::

Il pulsante disabilitato non riceve clic né focus con Tab. Se serve, spiega il motivo accanto al controllo.

### Caricamento

`loading` • [riferimento](#attributi)

Durante l’operazione un indicatore di caricamento sostituisce l’icona e impedisce una seconda attivazione.

:::example {id="smart-components/icon-buttons/loading" label="Caricamento per dimensioni" preview=inline}
:::

L’[indicatore di caricamento](/it/smart/feedback/spinner/) ha lo stesso ingombro dell’icona. Il pulsante mantiene così le dimensioni e il nome accessibile.

### Attivato o disattivato

`pressed`, `label-pressed` • [riferimento](#attributi)

Un pulsante di selezione attiva o disattiva una funzione, per esempio il grassetto o l’aggiunta ai preferiti.

:::example {id="smart-components/icon-buttons/toggle" label="Interruttori" preview=sandbox log_console=true log_open=false}
:::

`pressed` indica lo stato attivo e `pressed="false"` quello inattivo. In assenza dell’attributo il pulsante è un comando semplice. L’applicazione aggiorna lo stato dopo il clic.

Per un gruppo che controlla la vista o i pannelli usa `appearance="toggle"`. Nello stato attivo lo sfondo è tenue nel colore primario e il bordo interno misura 1 px. L’icona resta a contorno: anche il bordo distingue i due stati.

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="Elenco"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="Schede"></sf-button-icon>
```

Se il nome del pulsante indica lo stato, imposta `label-pressed`: «Aggiungi ai preferiti» diventa «Rimuovi dai preferiti» mentre il pulsante è attivo. L'aspetto del pulsante premuto rimane, mentre il lettore di schermo legge il nuovo nome al posto di «premuto».

```html
<sf-button-icon pressed="false" icon="star" aria-label="Aggiungi ai preferiti" label-pressed="Rimuovi dai preferiti"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Scorrere più valori

`cycle`, `theme-cycle`, `value` • [riferimento](#attributi)

Un pulsante può scorrere più valori, per esempio le modalità di ripetizione o i temi della pagina. Ogni clic seleziona il valore successivo e dopo l’ultimo si torna al primo. Il registro dell’esempio mostra l’evento `change`.

:::example {id="smart-components/icon-buttons/cycle" label="Pulsanti ciclici" preview=sandbox log_console=true log_open=false}
:::

Il sito di documentazione impone il tema dell’esempio. Per questo il pulsante del tema qui non cambia tema e non emette `change`. Nella tua pagina, a ogni clic passa al tema successivo.

Fornisci a `cycle` una lista di `{value, label, icon, pressed?}` e indica in `value` il valore corrente. Nome e icona descrivono il valore attivo; il suggerimento indica anche il successivo. In questo caso il componente costruisce il nome accessibile. Al clic emette `change` con `{previous, value, item}`.

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"Ripetizione disattivata","icon":"repeat"},{"value":"one","label":"Ripeti una traccia","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` offre un selettore del tema già configurato, come nei [pulsanti con etichetta](/it/smart/actions/buttons/#ciclo-di-valori). In presenza di `cycle`, gli attributi pressed e label-pressed non controllano il ciclo.

## Uso da codice

Puoi creare e configurare il pulsante da JavaScript e registrare normali gestori di eventi.

### Attivazione

`native-type` • valore predefinito `button` • [riferimento](#attributi)

Il pulsante emette il normale evento `click`. Con `native-type="submit"` invia il modulo come un pulsante di invio nativo.

:::example {id="smart-components/icon-buttons/press" label="Clic e invio del modulo" preview=sandbox log_console=true log_open=false}
:::

`onClick(handler)` registra un gestore per `click` e restituisce l’elemento.

### Proprietà e metodi

| Proprietà o metodo | Cosa offre |
| :--- | :--- |
| `loading`, `disabled`, `pressed` | Stati: `true` o `false` |
| `setDisabled(true)` | Disattiva il pulsante e restituisce l'elemento |
| `dataAttributes` | attributi `data-*`, registrati sul tag |

Vedi i [metodi](#metodi) per le altre operazioni.

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: 'Cancella la riga',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## Accessibilità

Assegna a ogni pulsante un nome accessibile con `aria-label`. L’icona è nascosta al lettore di schermo. Indica l’azione e, quando serve, l’oggetto: per esempio «Elimina riga».

Tab porta il focus sul pulsante nativo interno. Invio o la barra spaziatrice lo attivano. L’anello di focus compare durante la navigazione da tastiera. Per spostare il focus da codice:

```js
document.querySelector('sf-button-icon').focus();
```

Quando il nome del pulsante rimane costante, `aria-pressed` comunica lo stato del selettore al lettore di schermo.

Il nome compare in un suggerimento SIMAI Framework dopo 0,5 secondi con il puntatore fermo, subito al focus da tastiera o dopo una pressione prolungata su touch. Escape lo nasconde. Usa `tooltip` per personalizzarlo o `tooltip="off"` per disattivarlo, per esempio se il nome è già visibile accanto al pulsante.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `kind` | stringa | `icon` | `icon`, `close` | Funzione del pulsante: `icon` — azione normale, `close` — chiudi. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Dimensione dell'icona e livello dell'elemento sulla scala: `1` di default. Accanto al valore nella riga di testo, assegna il livello della riga (`size="1/2"` accanto al testo `1/2`: 32, icona 20; `1` accanto al testo `1`: 40, icona 24); in riga di pulsanti o nel campo ne prende le dimensioni; la densità lo modifica insieme alla riga (C103). |
| `height` | stringa | `default` | `low`, `default`, `high`, `highest` | Altezza del controllo, come per `sf-button`. `size` imposta l’icona e la scala interna, mentre `height` seleziona l’altezza tra `low`, `default`, `high` e `highest`, ossia il livello normale della dimensione e i livelli adiacenti della scala delle altezze. Il pulsante resta quadrato: lo stesso passo si applica ai quattro lati. Su desktop: 1/3 — 24/28/32/40, 1/2 — 28/32/40/48, 1 — 32/40/48/56, 2 — 40/48/56/68, 3 — 48/56/68/80. Su telefono: 1/3 — 20/24/28/36, 1/2 — 24/28/36/44, 1 — 28/36/44/52, 2 — 36/44/52/64, 3 — 44/52/64/76. In un’area compatta (`data-sf-density`) i livelli scendono di un gradino. `kind="close"` usa le stesse altezze. Un valore non previsto equivale a `default`. |
| `appearance` | stringa | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | Aspetto del pulsante con icona, dall’enfasi maggiore: `default` (pieno), `tonal`, `outline`, `ghost` (senza sfondo né bordo fino al passaggio del puntatore o al focus da tastiera) e `plain`. Quest’ultimo non ha mai sfondo né bordo: cambia soltanto il colore dell’icona, `on-surface-variant` a riposo, `on-surface` al passaggio del puntatore e `primary` alla pressione. È adatto all’icona interna a un altro elemento, ad esempio un’azione del campo, un segno di aiuto accanto al titolo o il comando di copia in un blocco di codice. Il pulsante `plain` è neutro con qualsiasi schema e stato. `toggle` è un pulsante di attivazione discreto per una barra di controlli, ad esempio per cambiare vista o mostrare un pannello. Lo sfondo comunica lo stato. Da disattivato usa `ghost` neutro, senza riempimento, con icona `on-surface-icon` e, al passaggio del puntatore, il livello di superficie del contenitore. Da attivo (`pressed`) usa uno sfondo tenue `primary-container` e un bordo interno `primary` di 1 px. L’icona rimane a contorno. L’aspetto è neutro con qualsiasi schema e stato. `link` è il nome precedente di `ghost`. `surface` è stato ritirato e viene visualizzato come `tonal` con schema `on-surface`. Per un’azione pericolosa usa `default`, `outline` o `ghost`. Fino al 2027-01-01, `tonal` e `surface` con stato `danger` vengono visualizzati come `outline`, con un solo avviso nella console. |
| `scheme` | stringa | `primary` | `primary`, `on-surface`, `on-surface-variant` | Colore del pulsante (C15): `primary` — principale, `on-surface` — neutro, colore del testo, `on-surface-variant` — neutro sottile: intestazione della finestra, riga della tabella, pulizia del campo; al passaggio del mouse il simbolo si scurisce fino a `on-surface`. Pulsante riempito con `on-surface-variant` viene disegnato come con `on-surface`: su fondo scuro il contrasto è più basso. `secondary` è stato rimosso e viene disegnato come `on-surface-variant`. Cosa indica l'azione è `status`; lo stato specificato lì ha priorità rispetto al colore. |
| `status` | stringa | vuoto | vuoto, `danger` | Con danger usa il rosso di errore per azioni che eliminano, scartano o sono irreversibili. Il comportamento resta quello del pulsante principale. error è un nome precedente. |
| `segment` | stringa | vuoto | vuoto, `start`, `middle`, `end` | Posizione del pulsante all'interno di un gruppo di pulsanti; il gruppo lo stabilisce da solo. |
| `icon` | stringa | `add` | — | Icona del pulsante per nome, ad esempio `edit`. |
| `filled` | sì/no | no | — | Icona riempita invece che a contorno. |
| `radius` | stringa | vuoto | vuoto, `default`, `square`, `rounded` | Arrotondamento dei bordi: `square` — retti, `rounded` — completamente arrotondati. |
| `loading` | sì/no | no | — | Caricamento in corso: al posto dell'icona appare un indicatore, il pulsante non può essere premuto. |
| `disabled` | sì/no | no | — | Il pulsante non è disponibile. |
| `native-type` | stringa | `button` | `button`, `submit`, `reset` | Cosa fa il pulsante nel modulo: `button` — nulla, `submit` — invia, `reset` — ripristina. |
| `href` | stringa | vuoto | — | Con href il controllo diventa un link `<a>` con l’aspetto del pulsante, per esempio per scaricare un file dalla riga di una tabella. Accetta un URL relativo o uno schema consentito. |
| `target` | stringa | vuoto | — | Dove si apre il collegamento, come `target` di un collegamento normale: `_blank` — in una nuova scheda. Non funziona per il pulsante. |
| `rel` | stringa | vuoto | — | Relazione del link, come rel su un elemento a. Per target="_blank", in assenza di rel si applica noopener noreferrer. Non si applica ai pulsanti. |
| `download` | stringa | vuoto | — | Con href permette al link di scaricare il file. Il valore specifica il nome del file; l’attributo vuoto usa il nome fornito dal server. |
| `badge-count` | stringa | vuoto | — | Numero nel badge. Con 0 o senza valore è nascosto; oltre badge-cap mostra la soglia con +. Nome accessibile e suggerimento indicano il numero effettivo. Alle misure 1/3 e 1/2 compare un punto. |
| `badge-dot` | sì/no | no | — | Segnala novità con un punto. Se è presente un conteggio, continua a rappresentarlo come punto. badge-label personalizza il testo accessibile. |
| `badge-cap` | numero intero | `99` | da 1 in su | Il valore massimo sul segnalino; se superiore, viene indicato con un segno più, ad esempio «99+». |
| `badge-label` | stringa | vuoto | — | Testo accessibile del badge. Per il punto fornisci una frase completa; per il numero separa le forme con `\|`, per esempio `{count} nuovo messaggio\|{count} nuovi messaggi`. |
| `pressed` | sì/no | no | — | Indica se il pulsante di attivazione è attivo. Il pulsante nativo espone `aria-pressed` e assume l’aspetto premuto, con riempimento `primary-container` e il relativo colore. Rimane il bordo del selettore `outline` (riempimento e bordo, mentre `ghost` è senza bordo) e l’icona diventa piena. Per l’attivazione, `outline` o `ghost` usano lo schema neutro. Un pulsante pieno (`default`) di qualsiasi schema assume il livello di pressione del proprio schema, con il proprio colore e l’icona piena. La variante `toggle`, quando attiva, usa `primary-container` e il bordo interno sottile `primary` di 1 px, mantenendo l’icona a contorno. Le altre varianti conservano il loro aspetto con `aria-pressed`. In questo caso la console segnala una volta che il pulsante non è un selettore. Per una scelta esclusiva fra più valori usa sf-segmented. `pressed="false"` indica lo stato disattivato. Se l’attributo manca, il pulsante non commuta e non annuncia uno stato di attivazione. |
| `label-pressed` | stringa | vuoto | — | Nome accessibile quando il pulsante è attivo, per esempio «Rimuovi dai preferiti» al posto di «Aggiungi ai preferiti». Il cambio di nome comunica lo stato. |
| `tooltip` | stringa | vuoto | — | Il pulsante con icona presenta il proprio nome in un suggerimento del Framework (C160 (1)). Compare dopo 0,5 s con il puntatore fermo, subito al focus da tastiera e con una pressione prolungata al tocco. Si apre sotto il pulsante o sopra se è vicino al bordo inferiore della finestra. Escape o l’attivazione del pulsante lo nascondono. Il testo è il nome (`aria-label`, il nome del selettore attivo oppure il valore corrente e il successivo di un ciclo). Se la pagina imposta `title` sull’host, viene usato quel testo e il browser non mostra un secondo suggerimento. Il suggerimento viene creato al primo passaggio del puntatore, focus o tocco prolungato. Se la pagina associa un proprio suggerimento con `data-tooltip`, il pulsante lo conserva. `"off"` disabilita il suggerimento, ad esempio per un pulsante con il nome visibile accanto o che apre già una spiegazione (il «?» di sf-help-mark). |
| `theme-cycle` | stringa | vuoto | — | Selettore del tema. Con attributo vuoto alterna tre valori: il tema opposto a quello visibile, l’altro e quello di sistema (D11d). Con "light dark" alterna solo chiaro e scuro. Usa le icone contrast, light_mode e dark_mode e testi nella lingua della pagina. Ha la precedenza su cycle. |
| `value` | stringa | vuoto | — | Valore attuale del ciclo. Un clic seleziona il seguente. Leggi l’attributo o l’evento change; la proprietà value restituisce l’oggetto delle impostazioni. |
| `aria-label` | stringa | vuoto | — | Nome per il lettore di schermo. |
| `button-attributes` | oggetto | — | — | Attributi per il pulsante nel proprio template; il visualizzatore integrato non li utilizza. |
| `cycle` | elenco | `[]` | Per esempio `[{"value":"off","label":"Ripetizione disattivata","icon":"repeat"},{"value":"one","label":"Ripeti una traccia","icon":"repeat_one","pressed":true}]` | Elenco di valori che scorrono ciclicamente (D11d). Nome e icona indicano il valore corrente; il suggerimento descrive anche quello successivo. Al clic cambia valore ed emette change con previous, value e item. Con cycle, pressed e label-pressed non si applicano. |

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
| `setButtonAttributes(attributes?: object)` | oggetto | Definisce gli attributi per il pulsante nel proprio modello di progetto; il visualizzatore integrato non li utilizza. Restituisce il tag. |
| `onClick(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `click` per l'elemento. Restituisce l'elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusin` per l'elemento. Restituisce l'elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `focusout` per l'elemento. Restituisce l'elemento. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `mouseenter` per l'elemento. Restituisce l'elemento. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per `mouseleave` per l'elemento. Restituisce l'elemento. |
| `setDisabled(nextValue?: boolean)` | oggetto | Disattiva il pulsante (`true`) o lo rende nuovamente disponibile (`false`). Restituisce il tag. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `{ previous: string, value: string, item: object\|null }` | Emesso dal pulsante con cycle o theme-cycle dopo press quando un clic cambia il valore. Con theme-cycle il tema è già applicato. Un pulsante senza ciclo non emette questo evento. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-button-icon>`, contratto `smart.button-icon` versione `1.14.2` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Pulsante con nome accessibile. Tab porta il focus sul pulsante. Invio e la barra spaziatrice lo attivano. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-icon` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-icon` |

### Per lo sviluppatore

**Attributi data.** Gli attributi `data-*` passano dal componente al pulsante interno, che riceve focus e clic. Un selettore `[data-…]` trova il pulsante; con `closest('sf-button-icon')` risali all’elemento Smart. Per rimuovere un attributo usa `removeHostDataAttribute`: una modifica sul solo pulsante interno può essere sovrascritta al rendering successivo.

```js
const inner = menu.querySelector('[data-search-toggle]'); // Pulsante all'interno
const tag = inner.closest('sf-button-icon');              // tag smart
tag.dataAttributes.searchToggle;                          // valore dell'attributo
```

`focus()` e `blur()` vengono trasmessi al pulsante all'interno.

## Vedi anche

- [Pulsanti con etichetta](/it/smart/actions/buttons/) — comandi con testo visibile.
- [Pulsante di chiusura](/it/smart/actions/close/) — chiusura di finestre, pannelli e messaggi.
- [Pulsanti con icona realizzati con classi](/it/components/actions/icon-buttons/) — versione statica.
- Ricette: [«Struttura del pannello di amministrazione»](/it/recipes/navigate/admin-frame/), [«Scheda di un record»](/it/recipes/edit/record-card/), [«Copia»](/it/recipes/notify/copy/), [«Elenco delle notifiche»](/it/recipes/notify/notifications/), [«Eliminazione»](/it/recipes/remove/delete/), [«Intestazione del sito»](/it/recipes/navigate/site-header/)
