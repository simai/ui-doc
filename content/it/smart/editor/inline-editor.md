---
title: "Editor in linea"
description: "Permette di modificare titoli e paragrafi direttamente nella pagina e restituisce una struttura dati nel formato content."
---

# Editor in linea

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

L’editor permette di modificare titoli e paragrafi (`content.heading` e `content.paragraph`) direttamente nella pagina. Supporta le funzioni del modello content: grassetto, corsivo, codice, collegamenti e componenti incorporati (`badge`, `kbd`, `icon`, `button`). Il modello non prevede elenchi. Le modifiche vengono restituite nel formato content.

## Esempio

:::example {id="smart-components/inline-editor/overview" label="Modifica delle condizioni"}
:::

## Markup

L’elemento non ha un’interfaccia propria. Inserisci `<sf-editor-inline>` nella pagina e il loader di SIMAI Framework caricherà il codice dell’editor quando serve.

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">Consegna in città — <strong>gratis</strong>.</p>
```

Nessun attributo è obbligatorio. È la chiamata dal codice a indicare il contenuto da modificare. Avvia la modifica con `SF.Composition.startInlineEdit(element, options)` o con il metodo `edit({element, options})` dell’elemento. Attendi `customElements.whenDefined('sf-editor-inline')` prima di chiamarli, altrimenti l’errore è `inline_editor_not_loaded`. Se l’elemento è già in modifica, una seconda chiamata genera `inline_edit_active`.

## Comportamento

### Parametri di modifica

- `content` contiene il modello content corrente. Se lo ometti, l’editor legge il testo dell’elemento.
- `nodeId` è l’identificatore `id` del nodo Document riportato negli eventi.
- `label` assegna al campo di modifica un nome accessibile, ad esempio «Paragrafo».
- `marks` elenca i formati consentiti tra `strong`, `em`, `code` e `strike`.
- Imposta `links` su `false` per disattivare i collegamenti.
- `messages` personalizza le etichette della barra di formattazione.
- `toolbar` determina quando mostrare la barra di formattazione. Con `'selection'` (impostazione predefinita), compare sopra il testo solo durante una selezione. Con `'session'` rimane sopra l’elemento per tutta la modifica. Sui telefoni con larghezza inferiore a `md`, entrambe le opzioni mantengono una fila di icone sopra la tastiera virtuale per tutta la sessione.
- `enter` determina l’effetto di `Enter`. Con `'save'` (impostazione predefinita) salva la modifica. Con `'new-block'`, pensato per gli editor a blocchi, salva il testo prima del cursore e invia quello successivo in `next` nell’evento `sf-editor-inline-change`. L’applicazione può usarlo per creare il blocco successivo. `Shift+Enter` inserisce un’interruzione di riga. In entrambi i casi, uscire dal campo salva la modifica.

La barra contiene pulsanti con icona di dimensione `1/2`, distanziati di 4. Un separatore divide i comandi di formattazione dal comando per i collegamenti. Le azioni che non entrano nello spazio disponibile passano al menu ⋯ «Altro».

La chiamata restituisce `{element, commit, cancel, value}`. I metodi `commit()` e `cancel()` terminano la modifica da codice. `value()` restituisce il modello corrente.

Nell’esempio il titolo ammette solo il corsivo (`marks: ['em']`) e disattiva i collegamenti (`links: false`). `Ctrl+B` e il comando per inserire un collegamento non hanno effetto. Il registro mostra gli eventi di modifica.

:::example {id="smart-components/inline-editor/options" label="Titolo con solo corsivo" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### Eventi

L’elemento in modifica emette gli eventi, che risalgono fino a `document`.

- `sf-editor-inline-input` invia `{id, content}` dopo ogni modifica.
- `sf-editor-inline-change` invia `{id, content}` con `Enter` o all’uscita dal campo. Con `enter: 'new-block'`, premere `Enter` restituisce `{id, content, next}`.
- `sf-editor-inline-cancel` invia `{id}` quando premi `Escape` e ripristina l’HTML originale dell’elemento.

Salva il risultato di `commit` usando il contratto di revisione dell’applicazione, convalida il Document e rigenera la pagina.

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: 'Paragrafo',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

Il registro dell’esempio precedente mostra questi eventi.

### Componenti incorporati

Nel testo un componente incorporato occupa una sola posizione del cursore. Non puoi modificarne l’interno, applicargli formattazione o inserirlo in un collegamento. Le frecce lo superano con una pressione, `Backspace` e `Delete` lo eliminano per intero e una selezione può includerlo. Copia e incolla nell’editor per conservare il componente. Anche `<kbd>`, `<sf-badge>`, `<sf-icon>` e `<sf-button>`, se incollati con gli attributi dichiarati, diventano componenti. Se l’editor non riconosce una voce, la conserva e mostra un segnaposto durante la modifica. Per i componenti e le impostazioni consentiti, consulta [Componenti incorporati](/it/guide/layouts/content-and-data/structured-text/#componenti-in-linea).

Elimina il tasto `Ctrl+S` premendo `Backspace` una volta oppure copia l’icona e incollala alla fine del paragrafo. L’editor mantiene il componente originale.

:::example {id="smart-components/inline-editor/components" label="Un tasto e un’icona nel paragrafo" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### Sicurezza

- L’editor accetta collegamenti relativi, ancore e indirizzi con i protocolli `http`, `https`, `mailto` e `tel`. Rifiuta gli altri indirizzi.
- Quando incolli da Word o da una pagina web, l’editor mantiene solo i formati previsti dal modello content e ammessi da `marks`.
- Gli eventi trasportano il modello dati. In questo modo nel Document arriva soltanto il contenuto convalidato dal modello.

## Accessibilità

- Durante la modifica l’elemento diventa un campo `role="textbox"`, con un bordo visibile e il nome accessibile fornito da `label`. Specifica `label` nella lingua della pagina.
- `Ctrl+B`, `Ctrl+I` e `Ctrl+E` (`Cmd` su Mac) attivano o disattivano grassetto, corsivo e codice. `Ctrl+K` apre il campo per l’indirizzo del collegamento.
- `Ctrl+Z` annulla una modifica. `Ctrl+Shift+Z` e `Ctrl+Y` la ripristinano.
- Ogni pulsante della barra di formattazione ha `aria-pressed` e un suggerimento con la scorciatoia da tastiera.
- La barra di formattazione occupa una sola posizione nella sequenza di `Tab`. `Tab` riporta il focus all’ultimo pulsante usato. `←` e `→` si spostano tra i pulsanti nella direzione di scrittura, ricominciando dal primo dopo l’ultimo. `Home` e `End` raggiungono le estremità. Nella barra, `Escape` riporta il focus al testo. Il campo dell’indirizzo e i pulsanti della finestra del collegamento mantengono il comportamento abituale.
- `Enter` salva. Con `enter: 'new-block'` salva il testo prima del cursore e restituisce il resto in `next`. `Escape` annulla, mentre l’uscita dal campo salva. La composizione tramite IME prosegue senza interruzioni.
- La barra usa le etichette della lingua della pagina. Le traduzioni integrate sono il russo e l’inglese.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `edit(args: object)` | oggetto | Avvia la modifica dell’elemento nell’area di lavoro (`SF.Composition.startInlineEdit`). Accetta `content`, `nodeId`, `label`, `marks`, `links`, `messages`, `toolbar` e `enter`. Per la barra, `selection` la mostra solo sopra il testo selezionato (impostazione predefinita) e `session` la mantiene sopra l’elemento per tutta la modifica. Per Invio, `save` salva (impostazione predefinita), mentre `new-block` salva il testo prima del cursore e restituisce il resto in `next` affinché l’editor crei un nuovo blocco. Sul telefono le icone restano sopra la tastiera virtuale per tutta la modifica. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | L’elemento emette l’evento ogni volta che il testo cambia durante la modifica. |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | L’elemento emette il contenuto da salvare quando premi Invio o esci dal campo. Con `enter: 'new-block'`, Invio salva il testo prima del cursore e `detail` include anche `next` con il testo successivo, da usare nel nuovo blocco dell’host. |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | Quando annulli con Esc, l’elemento emette l’evento e ripristina il proprio HTML originale. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-editor-inline>`, contratto `smart.editor-inline`, versione `1.13.1` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il componente assegna il proprio nome accessibile e non dichiara un ruolo specifico per il lettore di schermo. Comandi da tastiera disponibili: `Ctrl/Cmd+B`, `Ctrl/Cmd+I`, `Ctrl/Cmd+E`, `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, `Enter`, `Shift+Enter`, `Esc`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/editor-inline` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-editor-inline` |

## Vedi anche

- [Livello di modifica della composizione](/it/smart/editor/composition-overlay/) per selezionare il nodo di cui modificare il testo.
- [Modifica del testo in linea](/it/guide/layouts/editor/inline-text/) per avviare la modifica dall’editor di pagine e salvare il risultato.
