---
title: "Lingua dell’interfaccia"
description: "Come scegliere la lingua dei messaggi, delle etichette predefinite e dei nomi accessibili tramite il markup della pagina e l’API delle lingue."
---

# Lingua dell’interfaccia

I componenti del framework forniscono nomi accessibili per i pulsanti, etichette predefinite, suggerimenti da tastiera e messaggi. Vediamo come scelgono la lingua di questi testi.

## Regola

Per i propri testi i componenti usano la **lingua della pagina** se esiste una traduzione, altrimenti usano **l’inglese**.

Tutti i componenti determinano la lingua nello stesso ordine:

> `lang` più vicino sotto `<html>` → lingua selezionata con `SF.language.use()` → `lang` del documento → inglese.

La ricerca del `lang` più vicino risale oltre i confini dello shadow DOM fino agli elementi che contengono il componente. Una regione con un proprio `lang` usa quella lingua. Altrove la scelta esplicita prevale sulla lingua del documento. Se mancano entrambe, il componente usa l’inglese. Questa regola comune mantiene coerenti i componenti della pagina.

```html
<html lang="ru">
  …
  <sf-tag closable text="Q3.pdf"></sf-tag>
  <!-- il pulsante di rimozione usa la traduzione russa di «Remove» -->
</html>
```

Il valore predefinito di `kind` per `sf-tag` è `checkbox`. L’attributo `closable` aggiunge un pulsante per la rimozione.

Per impostare la lingua di una sola regione, usa un attributo sulla regione stessa:

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- il campo e i nomi dei paesi sono in inglese -->
</section>
```

## Ordine di ricerca dei messaggi

Per ogni messaggio il componente usa la prima corrispondenza disponibile:

1. Un attributo del componente. Un’etichetta fornita esplicitamente appare esattamente come è stata scritta, in qualunque lingua.
2. Un messaggio del progetto registrato per la lingua selezionata (vedi [Registrare e selezionare una lingua](#registrare-e-selezionare-una-lingua)).
3. Un messaggio del pacchetto del framework per quella lingua oppure, per l’inglese, il messaggio integrato nel componente. Vedi [Standard dei file di lingua](/it/guide/size-and-type/language-file/).
4. Per una variante regionale ripeti i passaggi 2 e 3 per la lingua di base, ad esempio `pt` per `pt-BR`.
5. Ripeti i passaggi 2 e 3 per l’inglese.
6. Mostra la chiave stessa, in modo da rendere visibile il messaggio mancante.

Se manca una traduzione del progetto, l’inglese costituisce quindi la lingua di riserva.

## Registrare e selezionare una lingua

Aggiungi nel codice del progetto le traduzioni mancanti:

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // sceglie esplicitamente la lingua di tutta la pagina
SF.language.use(null);   // annulla la scelta esplicita e torna a usare l’attributo lang
```

- `SF.language.register(component, code, words)` aggiunge messaggi per un componente. `registerAll(code, byComponent)` li aggiunge per più componenti. Le nuove voci si uniscono a quelle esistenti. Passa `null` come `words` per rimuovere le voci registrate per quel componente e quella lingua. Usa le chiavi del file di lingua del componente, ad esempio `show-more-text` o `pages-label`. Vedi [Componenti e chiavi](/it/guide/size-and-type/language-file/#componenti-e-chiavi).
- `SF.language.use(code)` cambia lingua senza ricaricare la pagina. I componenti smart vengono disegnati di nuovo e il nucleo aggiorna `lang` su `<html>` affinché browser, tecnologie assistive e stili `:lang()` usino la stessa lingua. Il primo rendering usa il markup originale. Il codice scelto, compresa la regione, controlla anche la formattazione. Ad esempio, il calendario `sf-input-date` usa `Intl` per i nomi dei mesi e dei giorni della settimana. La regione può cambiare le cifre: a seconda dei dati del browser, `ar` può mostrare l’anno con cifre latine mentre `ar-EG` usa cifre arabo-indiane. Per un codice di lingua senza regione, `Intl` determina le impostazioni regionali predefinite, ad esempio `en-US` per `en`. Un attributo `locale` del componente ha la precedenza.
- `SF.language.use(null)` annulla la scelta esplicita, ripristina il `lang` originale del documento e ridisegna i componenti usando il `lang` applicabile più vicino.
- `SF.language.current(node)` restituisce la lingua attiva con la regione, ad esempio `ru-ru`. Senza argomento restituisce la lingua del documento. `known(component)` elenca le lingue registrate dal progetto per un componente. `components()` elenca i componenti con messaggi registrati. `onChange(listener)` consente di osservare i cambiamenti di lingua e dei messaggi e restituisce una funzione per annullare la sottoscrizione.
- `SF.language.forget()` rimuove tutti i messaggi registrati e annulla la scelta esplicita della lingua.

Gli elementi del progetto possono applicare le stesse regole. `SF.pageLanguage(node)` restituisce la lingua del nodo senza la regione. `SF.pageText(dictionary, key, node, component?)` cerca un messaggio in un dizionario come `{ en: { key: '…' }, ru: { key: '…' } }`. Se manca una voce, prova la lingua di base, poi l’inglese e infine la chiave. Per i messaggi registrati con `SF.language`, `pageText` identifica il componente dal nome del tag del nodo. Per indicarlo esplicitamente, passa il quarto argomento facoltativo `component`.

Un selettore di lingua richiama `SF.language.use()` per scegliere la lingua e aggiornare il `lang` del documento. Imposta separatamente `dir` per la direzione di scrittura:

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // messaggi, formati e attributo lang del documento
  document.documentElement.dir = direction;   // direzione di scrittura
}

switchLanguage('ar', 'rtl');
```

A differenza del tema (`sf-theme`), il framework non salva la lingua in un cookie o nella memoria del browser. Per ricordarla, salvala nel progetto e ripristinala prima dell’esecuzione di `core.js`. Uno script in linea può impostare `lang` e `dir` su `<html>` perché il primo rendering usi già la lingua salvata.

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

Salva la scelta del selettore nello stesso formato con `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))`. Dopo il ripristino richiama `SF.language.use()` se il calendario o la formattazione numerica richiedono una variante regionale. L’API è disponibile appena termina l’esecuzione di `core.js`.

Nell’[ordine di ricerca dei messaggi](#ordine-di-ricerca-dei-messaggi) un attributo esplicito ha la precedenza. Quando cambi lingua, aggiorna anche i valori `aria-label` e gli altri attributi di etichetta forniti dal progetto.

### Esempio di selettore di lingua

Il [selettore di lingua](/it/smart/navigation/language/) (`sf-language`) offre un pulsante con il codice della lingua attiva e un menu con i nomi nelle rispettive lingue, un URL per lingua, un indicatore delle pagine non tradotte e il salvataggio della scelta. Richiama `SF.language.use()` e imposta `dir` per le lingue scritte da destra a sinistra. L’esempio realizza manualmente questi passaggi.

Prova le tre lingue. Per l’arabo l’esempio registra i messaggi di paginazione e dei tag e imposta `dir="rtl"`. I messaggi privi di traduzione restano in inglese. L’ultima riga indica la lingua attiva e il nome accessibile del pulsante che rimuove il tag.

:::example {id="guide/language-switch" label="Cambiare la lingua dell’interfaccia"}
:::

Osserva il comportamento:

- **Il nucleo fornisce `SF.language`, `SF.pageLanguage` e `SF.pageText`.** Sono disponibili appena termina l’esecuzione di `core.js`, anche senza elementi smart. Vedi [Eventi del Loader](/it/guide/connection/loader/#eventi-del-loader). Registrare i messaggi dopo il primo rendering aggiorna comunque i componenti.
- **Tutti gli elementi smart rispondono ai cambiamenti di lingua**, compresi quelli del progetto che estendono `SF.smart.SfBaseElement`. La classe base li iscrive a `SF.language.onChange`.
- **I componenti osservano `lang`.** Richiamando `use()` si imposta l’attributo su `<html>`. Modificando `lang` nel documento o in una regione, i componenti interessati vengono ridisegnati senza ricaricare la pagina. Il `lang` di una regione prevale sulla scelta esplicita per la pagina. Sia `SF.pageLanguage()` sia `SF.pageText()` rispettano la scelta.
- **Imposta separatamente la direzione di scrittura** con `dir`. Vedi [Inizio e fine della riga](/it/guide/size-and-type/directions/#inizio-e-fine-della-riga).
- **Verifica la chiave nel dizionario oltre al nome dell’attributo.** Il pulsante di rimozione di `sf-tag` usa l’attributo `close-label`, ma la chiave è `remove`. Una chiave sconosciuta non ha effetto: il componente segue il [normale ordine di ricerca](#ordine-di-ricerca-dei-messaggi).

**Chiavi dei dizionari dei componenti.** Registra i messaggi con il nome del tag. La [finestra modale basata su classi](/it/components/overlays-media/modal/) condivide il dizionario `sf-modal` con `<sf-modal>`, quindi basta una registrazione per entrambi.

| Componente | Chiave | Messaggio integrato (`en`) | Significato del messaggio del pacchetto russo |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | Chiudi il messaggio |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | Percorso di navigazione |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | Mostra le voci nascoste del percorso |
| `sf-drawer` | `close-label` | Close drawer | Chiudi il pannello |
| `sf-drawer` | `handle-label` | Resize the panel | Modifica l’altezza del pannello |
| `sf-drawer` | `back-label` | Back | Indietro |
| `sf-file-preview` | `aria-label` | File | File |
| `sf-file-preview` | `error-text` | Not uploaded | Caricamento non riuscito |
| `sf-file-preview` | `retry-text` | Retry | Riprova |
| `sf-file-preview` | `delete-text` | Delete | Elimina |
| `sf-file-preview` | `viewer-previous` | Previous file | File precedente |
| `sf-file-preview` | `viewer-next` | Next file | File successivo |
| `sf-modal` | `close` | Close | Chiudi |
| `sf-modal` | `loading` | Loading… | Caricamento… |
| `sf-modal` | `minimize` | Minimize | Riduci a icona |
| `sf-modal` | `title` | Dialog | Finestra |
| `sf-pagination` | `aria-label` | Result pages | Pagine dei risultati |
| `sf-pagination` | `next-label` | Next page | Pagina successiva |
| `sf-pagination` | `pages-label` | Pages: | Pagine: |
| `sf-pagination` | `previous-label` | Previous page | Pagina precedente |
| `sf-pagination` | `show-more-text` | Show more | Mostra altro |
| `sf-pagination` | `total-label` | Total: | Totale: |
| `sf-spinner` | `label` | Loading… | Caricamento… |
| `sf-tag` | `remove` | Remove | Elimina |
| `sf-toast` | `close-label` | Close message | Chiudi il messaggio |

La tabella mostra alcuni messaggi. Tutte le chiavi si trovano nella sezione `runtime` del file `lang/en.json` inglese del componente. Vedi [Componenti e chiavi](/it/guide/size-and-type/language-file/#componenti-e-chiavi).

Questo esempio aggiunge messaggi arabi ai tag e alla paginazione:

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## Compiti del progetto

Il framework traduce i messaggi forniti dai componenti. Al progetto spettano:

- I dati, inclusi nomi dei record, titoli delle sezioni ed etichette delle opzioni.
- I formati di numeri e date forniti dall’applicazione. I componenti che mostrano valori propri gestiscono la formattazione da soli. Ad esempio, `sf-input-date` usa cifre latine e la propria maschera `format` (come `DD.MM.YYYY`) per la data e ricava da `Intl` i nomi localizzati di mesi e giorni.
- Le forme plurali dei messaggi specifici del progetto.

## Regole per i nuovi componenti

- Leggi i messaggi tramite `pageText`. Fornisci il messaggio inglese nella voce `en` del dizionario.
- Dai precedenza agli attributi di etichetta espliciti, ad esempio con `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`. Se la proprietà ha `'Remove'` come valore predefinito, il componente non distingue un attributo mancante da un’etichetta inglese fornita esplicitamente e può mostrare l’inglese anche in un’altra lingua. Usa come valore predefinito una stringa vuota.
- Rispetta la lingua della pagina. Se la pagina non ne indica una, usa l’inglese senza consultare le preferenze linguistiche del browser.
- Per date e numeri applica le stesse regole linguistiche, tenendo conto della regione e della scelta esplicita con `SF.language.use()`.

## Vedi anche

- [Direzione del testo](/it/guide/size-and-type/directions/) per adattare il layout alla direzione di scrittura.
- [Standard dei file di lingua](/it/guide/size-and-type/language-file/) per il formato dei pacchetti personalizzati.
- [Componenti smart](/it/smart/) per il comportamento linguistico di ogni componente.
