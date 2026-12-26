---
title: "HTML da fonti esterne"
description: "SF.sanitizeHtml e SF.safeHref inseriscono HTML da risposte del server, messaggi o assistenti eliminando script, gestori di eventi e collegamenti pericolosi."
---

# HTML da fonti esterne

Per inserire HTML proveniente dall’esterno, ad esempio una risposta del server, un messaggio utente o la risposta di un assistente IA, usa `SF.sanitizeHtml`. Conserva paragrafi, elenchi, enfasi, codice, tabelle e collegamenti sicuri. Rimuove script, gestori di eventi, stili ed elementi che possono caricare o eseguire codice esterno. `SF.safeHref` verifica se conservare l’indirizzo di un link.

## Sintassi

```js
element.replaceChildren(SF.sanitizeHtml(html));                // DocumentFragment
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});            // restringe ulteriormente l’elenco
SF.sanitizeHtml(html, {codeLanguage: true});                    // mantiene language-* su <code>
SF.safeHref('https://example.com/a');                           // indirizzo oppure null
```

| Parametro | Funzione |
|:---|:---|
| `html` | Stringa HTML. Una stringa vuota o un valore di altro tipo produce un frammento vuoto. |
| `elements` | Elenco più restrittivo degli elementi ammessi. Non può autorizzare un elemento vietato. |
| `codeLanguage` | Con `true`, conserva su `<code>` una classe `language-*` per l’evidenziazione della sintassi. Disattivato per impostazione predefinita. |
| `document` | Documento in cui creare il frammento. Per impostazione predefinita è il documento della pagina. |

`SF.sanitizeHtml` restituisce un `DocumentFragment` da inserire tramite `append` o `replaceChildren`. `SF.safeHref(url)` restituisce l’indirizzo se usa `http:`, `https:` o `mailto:`, oppure un percorso dalla radice del sito (`/docs/a`). Negli altri casi restituisce `null`.

## Contenuto conservato

- **Elementi ammessi:** `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **Eliminati insieme al contenuto:** `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button` e gli altri elementi il cui contenuto non è testo destinato al lettore.
- **Elementi rimossi conservando i figli:** gli altri elementi, ad esempio `div`, `span`, `h1` e `b`, sono sostituiti dal proprio testo e dai nodi figli.
- **Attributi:** rimangono solo `href` sui link se accettato da `SF.safeHref`, e `colspan`, `rowspan`, `scope` sulle celle di tabella. I link rimasti si aprono in una nuova scheda con `rel="noopener noreferrer nofollow"`.

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

Il campo contiene HTML con uno script, un gestore di eventi, un’immagine e un link `javascript:`. Il pulsante pulisce il contenuto e inserisce il risultato sotto il campo. Il registro mostra il frammento ottenuto.

:::example {id="guide/functions/sanitize-html" label="HTML da fonti esterne" preview=sandbox log_console=true}
:::

## Casi particolari

- Durante l’analisi la stringa viene letta in un `<template>`. Script, caricamenti e gestori non si attivano, neppure temporaneamente durante la pulizia.
- Se `SF.safeHref` rifiuta un indirizzo, rimane solo il testo del link. Percorsi come `//host` e `/\host` vengono rifiutati perché puntano fuori dal sito.
- Il markup fidato del sito non richiede questa pulizia. Usala per i contenuti ricevuti dall’esterno.

## Vedi anche

- [Caricare una parte della pagina da un URL](/it/smart/content/include/) — inserire markup proprio del sito.
- [Creare un elemento](/it/guide/functions/loading/create/) — impostare il contenuto da script.
