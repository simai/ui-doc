---
title: "Standard dei file di lingua"
description: "Crea un pacchetto di lingua per i componenti, registra una singola traduzione e individua i messaggi mancanti per cui viene usato l’inglese."
---

# Standard dei file di lingua

Un file di lingua raccoglie le traduzioni dei messaggi dei componenti. Può fornirlo il team del prodotto, chi mantiene il framework o uno sviluppatore indipendente, senza modificare i componenti. Vediamo il formato, l’ordine di ricerca dei messaggi e come registrare una lingua o sostituire una sola stringa.

Per la scelta della lingua tramite il markup vedi [Lingua dell’interfaccia](/it/guide/size-and-type/language/).

## In breve

- **L’inglese è integrato.** Ogni build include i messaggi inglesi, disponibili senza richieste di rete e usati come riserva.
- **Ogni distribuzione ha un pacchetto per lingua.** Il framework, il pacchetto `pro` e un prodotto personalizzato possono fornire ciascuno il proprio. I messaggi appartengono ai singoli componenti, che possono avere dizionari distinti.
- **I pacchetti possono essere parziali.** Per le traduzioni mancanti viene usato l’inglese. Il controllo della copertura elenca le chiavi mancanti.
- **Basta una chiamata per registrare un’intera lingua o un singolo messaggio.** Il progetto usa lo stesso meccanismo del framework.

## Esempio

L’esempio registra da un file i messaggi tedeschi. Il pacchetto omette intenzionalmente il messaggio di paginazione «di 12», che resta quindi in inglese. Seleziona la casella per cambiare soltanto il nome accessibile del pulsante che porta alla pagina successiva.

:::example {id="guide/language-file" label="Pacchetto di lingua personalizzato"}
:::

```js
SF.language.registerAll(pack.lang, pack.words);                       // file completo
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'}); // un solo messaggio
```

Passa l’oggetto `words` del pacchetto direttamente a `registerAll(code, words)`. I messaggi sono raggruppati per componente e poi per chiave. Le registrazioni si uniscono alle voci esistenti, quindi per sostituire un solo messaggio basta indicare quello.

## Formato del file

Un file di lingua è un documento JSON nel formato `simai.language-pack`:

```json
{
  "schema": "simai.language-pack",
  "schema_version": 1,
  "delivery": "my-shop",
  "lang": "de",
  "name": "Deutsch",
  "dir": "ltr",
  "status": "draft",
  "review": "Bozza in attesa di revisione da parte di una persona madrelingua.",
  "words": {
    "sf-pagination": {
      "next-label": "Nächste Seite",
      "page-label": "Seite",
      "title-page": "Seite {page}",
      "shown": "{shown} von {total} angezeigt"
    },
    "sf-empty-state": {
      "nothing-found-title": "Nichts gefunden"
    }
  }
}
```

| Campo | Obbligatorio | Significato |
|:---|:---|:---|
| `schema` | Sì | Sempre `simai.language-pack`. |
| `schema_version` | Sì | `1`. I componenti ignorano le versioni sconosciute. |
| `lang` | Sì | Codice della lingua in minuscolo, ad esempio `de`, `es` o `pt-br`. La ricerca prova il pacchetto regionale prima di quello della lingua di base. |
| `words` | Sì | Messaggi raggruppati prima per componente, poi per chiave. |
| `delivery` | No | Distribuzione che fornisce i messaggi: `framework` (predefinita), `pro`, `chart` o il nome del tuo prodotto. Le altre distribuzioni hanno precedenza sul framework. |
| `name` | No | Nome della lingua nella lingua stessa, ad esempio `Deutsch` o `Español`. |
| `dir` | No | Direzione di scrittura: `ltr` (predefinita) o `rtl`. |
| `status` | No | Usa `draft` finché una persona madrelingua non ha revisionato l’intero file, poi `reviewed`. |
| `review` | No | Nome di chi ha revisionato il file oppure indicazioni su ciò che resta da revisionare. |
| `coverage` | No | Numero di messaggi della distribuzione tradotti dal pacchetto. Lo scrive la build. |

Questi sono gli unici campi di primo livello. Per date, mesi, formati numerici e regole del plurale vedi [Numeri e date](#numeri-e-date).

### Componenti e chiavi

Dentro `words` usa il nome con cui il componente registra i messaggi. Per i componenti smart è il tag, ad esempio `sf-pagination` o `sf-input-date`. Per i componenti basati su classi è il nome documentato, ad esempio `sf-modal` o `sf-toast`. Le chiavi corrispondono a quelle con trattini nella sezione `runtime` del file `lang/en.json` inglese del componente, ad esempio `next-label` e `nothing-found-title`.

- Una chiave assente nel sorgente inglese indica un errore nel pacchetto.
- È consentito omettere una traduzione. Il componente mostrerà il messaggio inglese.
- Le voci relative a Studio e alla documentazione, come `title`, `events` e `settings`, non fanno parte del pacchetto di esecuzione.

### Segnaposto e punteggiatura

Un messaggio semplice è una stringa. Il componente sostituisce i segnaposto tra parentesi graffe:

- `{n}` è un numero formattato con cifre e separatori della lingua della pagina.
- `{name}`, `{count}`, `{page}`, `{total}` e gli altri segnaposto ricevono il testo fornito dal componente.

Mantieni esattamente i segnaposto del messaggio originale. Puoi cambiarne l’ordine secondo le esigenze della lingua: “Loading {name}” diventa “{name} wird geladen” in tedesco. Rispetta le convenzioni locali per virgolette, separatori decimali e spazi prima di `%`.

### Forme plurali

Per i messaggi che dipendono da una quantità, fornisci un oggetto con una forma per ciascuna categoria restituita da `Intl.PluralRules` per quella lingua. Includi sempre `other`.

| Lingua | Categorie | Esempio |
|:---|:---|:---|
| Inglese `en`, tedesco `de` | `one`, `other` | `{"one": "{n} Ergebnis", "other": "{n} Ergebnisse"}` |
| Spagnolo `es`, francese `fr`, italiano `it`, portoghese `pt-BR` | `one`, `many`, `other` | `{"one": "{n} resultado", "many": "{n} de resultados", "other": "{n} resultados"}`. In questo esempio la forma `many` si applica ai multipli esatti di un milione. |
| Polacco `pl` | `one`, `few`, `many`, `other` | `{"one": "{n} wynik", "few": "{n} wyniki", "many": "{n} wyników", "other": "{n} wyniku"}` |
| Arabo `ar` | `zero`, `one`, `two`, `few`, `many`, `other` | |
| Cinese `zh-Hans`, giapponese `ja`, coreano `ko` | `other` | `{"other": "{n} 个结果"}` |

Per conoscere le categorie di una lingua, chiedile al browser con `new Intl.PluralRules('de').resolvedOptions().pluralCategories`.

### Numeri e date

I pacchetti non contengono dati di formattazione. I componenti usano `Intl` nella lingua della pagina per numeri, date, nomi dei mesi e dei giorni, tempi relativi come «5 minuti fa» e nomi di lingue e paesi. Il messaggio riceve date e orari già formattati, ad esempio `"saved": "Projekt um {time} gespeichert"`.

I dati locali variano tra browser. Se mancano quelli necessari, il mese potrebbe apparire come `M01`. Verifica le date nei browser del tuo pubblico.

## Ordine di ricerca dei messaggi

Su una pagina con `de` il componente usa il primo messaggio disponibile:

1. Un attributo fornito sull’istanza, ad esempio `next-label="…"`.
2. Una traduzione del prodotto registrata con un pacchetto o una sostituzione individuale.
3. Una traduzione del pacchetto di lingua del framework.
4. Un messaggio integrato del componente per la lingua scelta. È integrato soltanto l’inglese.
5. Per una variante regionale come `de-AT` ripeti la ricerca nella lingua di base (`de`).
6. Usa l’inglese come riserva. Il controllo della copertura indica la traduzione come mancante.
7. Mostra la chiave stessa per rendere evidente il messaggio mancante.

## Come la pagina carica il pacchetto di lingua

Core carica automaticamente i messaggi quando è disponibile un pacchetto del framework per la lingua della pagina. Recupera i messaggi del nucleo da `core/lang/<code>/core.json` e i file delle famiglie di componenti presenti da `core/lang/<code>/<family>.json`. L’indice è `core/lang/index.json`. Per una regione con un proprio `[lang]`, il caricamento comincia alla prima richiesta di un messaggio da parte di un componente. Una pagina in inglese non richiede file di lingua.

| Chiamata o impostazione | Azione |
|:---|:---|
| `SF.language.load(code)` | Carica insieme tutte le parti della lingua. |
| `SF.language.addPack(code, url)` | Registra il pacchetto di un prodotto da un unico file. |
| `SF_BOOT_CONFIG.languages = {code: url}` | Configura il pacchetto del prodotto prima dell’avvio di Core. |

### Caricare il pacchetto completo prima di Core

```html
<html lang="ru">
<head>
  <script src="/assets/simai/distr/core/lang/ru.js"></script>
  <script src="/assets/simai/distr/core/js/core.min.js"></script>
  <link rel="stylesheet" href="/assets/simai/distr/core/css/core.css">
</head>
```

Il file `core/lang/ru.js` incluso nella distribuzione è uno script ordinario che contiene il pacchetto completo. Caricalo prima di Core per registrare tutti i messaggi prima del rendering di qualsiasi componente. La prima visualizzazione userà la lingua scelta senza altre richieste di rete. Lo script funziona offline, da una pagina aperta direttamente dal disco o in una build monofile con il suo contenuto nello stesso `<script>` prima di Core. Puoi caricarlo anche dopo Core: si avrà un solo aggiornamento.

Se ometti questo script, Core carica le parti necessarie su richiesta, come per le altre lingue dotate di pacchetto.

### Attendere la lingua della pagina

Durante il caricamento dei file di lingua, il Loader precarica in parallelo gli script dei componenti che gestisce e ne rimanda l’esecuzione. L’attesa massima predefinita è di 800 ms. Allo scadere, i componenti vengono visualizzati in inglese e si aggiornano all’arrivo dei messaggi. Lo stesso comportamento vale per i pacchetti del framework e per quelli del prodotto configurati tramite `SF_BOOT_CONFIG.languages`.

```html
<script>window.SF_BOOT_CONFIG = {languageWait: 400};</script>  <!-- millisecondi; 0 disattiva l’attesa -->
```

Un pacchetto registrato da `ru.js` prima di Core non richiede attesa.

## Registrare una lingua con una chiamata

Se il file di lingua è già in memoria, incluso nel codice del prodotto o fornito dal server, registralo come segue:

```js
import de from './lang/de.json';
SF.language.registerAll(de.lang, de.words);
```

Imposta `delivery` nel pacchetto sul nome del prodotto perché i suoi messaggi abbiano precedenza su quelli del framework nella stessa lingua.

## Sostituire un messaggio

```js
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'});
SF.language.register('sf-pagination', 'de', null);   // elimina le voci personalizzate di questo componente
```

La stessa API consente di sostituire i messaggi integrati. Per cambiare una sola istanza, imposta un attributo su di essa, ad esempio `<sf-pagination next-label="Weiter">`.

## Messaggi mancanti

Se nel pacchetto manca una chiave, il componente usa l’inglese. Puoi quindi distribuire pacchetti parziali senza compromettere il funzionamento della pagina.

## Indicazioni per la traduzione

Scrivi per chi usa ogni giorno software nella lingua di destinazione.

- **Forma di cortesia.** Scegli la forma adatta per rivolgerti a una persona sconosciuta, ad esempio il tedesco `Sie` (`Wählen Sie eine Datei`), il francese `vous` o la forma cortese giapponese.
- **Formulazioni dirette.** Per i pulsanti usa verbi brevi e naturali, come gli infiniti tedeschi `Schließen` e `Speichern`. Un messaggio di errore deve indicare come procedere.
- **Termini familiari.** Segui la terminologia dei sistemi operativi e dei servizi più diffusi nella lingua scelta.
- **Ordine delle parole e numeri.** Colloca ogni segnaposto nel punto corretto della frase. Rispetta le convenzioni locali per gli ordinali e la numerazione delle pagine, ad esempio `3. Schritt` e `Seite {page}`.
- **Messaggi completi.** Una frase costruita da frammenti può essere impossibile da tradurre. Se il componente concatena una parola e un numero o un nome, modificalo affinché usi un messaggio unico con un segnaposto.
- **Stato della revisione.** Usa `"status": "draft"` per le traduzioni automatiche o ancora da revisionare. Solo una persona madrelingua che abbia letto ogni messaggio può impostare `reviewed` e identificarsi in `review`.

## Vedi anche

- [Lingua dell’interfaccia](/it/guide/size-and-type/language/) descrive come i componenti scelgono una lingua e quali messaggi forniscono.
- [Direzione del testo](/it/guide/size-and-type/directions/) illustra la scrittura da destra a sinistra.
