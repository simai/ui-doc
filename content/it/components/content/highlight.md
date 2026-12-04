---
title: "Evidenziazione del codice"
description: "Evidenzia la sintassi del codice e aggiunge una barra con il nome del linguaggio e un pulsante per copiare il codice."
profile: reference
---

# Evidenziazione del codice

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

Il componente evidenzia la sintassi nei blocchi `pre code` e aggiunge una superficie con una barra che mostra il nome del linguaggio e il pulsante di copia. Usalo per esempi di codice nella documentazione e nelle interfacce per sviluppatori. Per un identificatore breve all’interno di una frase usa il normale elemento `code`.

## Esempio

:::example {id="components/highlight/overview" label="Blocco con sintassi evidenziata"}
:::

## Markup

Il markup minimo contiene `<pre><code data-lang="html">` e il codice da visualizzare. Lo script crea il contenitore `sf-highlight sf-code-surface`, la barra degli strumenti e l’area di scorrimento.

- Specifica il linguaggio con `data-lang` o con una classe `language-*` su `code`. Sono supportati questi identificatori: `xml` (lo stesso che `html`), `css`, `scss`, `javascript` (`js`), `typescript` (`ts`), `json`, `bash` (`sh`, `shell`), `php`, `python`, `sql`, `yaml` (`yml`), `markdown` (`md`), `blade`, `dotenv` (`env`), `1c` e `plaintext` (`text`).
- Lo script rimuove gli spazi e le righe vuote all’inizio e alla fine del codice.
- Esegui l’escape del codice all’interno di `code`. Scrivi `&lt;` al posto di `<`.
- Le righe lunghe scorrono orizzontalmente. L’utente può attivare il ritorno a capo mediante il pulsante nella barra. Il codice mantiene la direzione da sinistra a destra anche nelle pagine con scrittura da destra a sinistra.

## Varianti

### Pannello

Con `data-chrome` su `code` o sul contenitore puoi scegliere la barra sopra il codice. `auto` (predefinito) mostra il linguaggio e il pulsante di copia. `none` mostra soltanto il codice ed è utile per brevi frammenti nel testo. Con `static` la pagina gestisce sia la barra sia l’area di scorrimento. Il Framework non applica scorrimento né focus al blocco `static`. Per consentire la lettura di righe lunghe da tastiera, imposta `tabindex="0"` e abilita lo scorrimento, come nell’esempio.

:::example {id="components/highlight/chrome" label="Blocco con pannello e senza pannello"}
:::

### Nome del file

Imposta `data-title` su `code`, su `pre` o sul contenitore per mostrare il nome del file nella barra. L’evidenziazione continua a usare `data-lang`. Nel blocco terminale (`sf-highlight--terminal`) il nome sostituisce l’etichetta e l’icona rimane visibile.

:::example {id="components/highlight/title" label="Nome del file nel pannello"}
:::

### A capo per le righe lunghe

Il pulsante accanto a «Copia» alterna lo scorrimento orizzontale predefinito e il ritorno a capo delle righe lunghe. Non occorre aggiungere un altro controllo alla pagina.

Con `data-wrap="true"` sul contenitore, le righe vanno subito a capo. Usa `data-wrap-control="none"` per nascondere il pulsante dove il ritorno a capo è inappropriato. Il pulsante comunica il suo stato con `aria-pressed`. Puoi personalizzarne il nome con `data-wrap-label`.

:::example {id="components/highlight/wrap" label="A capo per le righe lunghe"}
:::

### Numeri di riga

Applica `data-lines` a `code` per mostrare i numeri di riga in una colonna separata accanto al codice. `data-lines="false"` nasconde la numerazione. La prima riga è normalmente la numero uno. Imposta `data-start` se il frammento inizia più avanti nel file originale. Selezione e copia includono soltanto il codice.

:::example {id="components/highlight/line-numbers" label="Numeri di riga"}
:::

### Linguaggio

Il componente evidenzia il codice secondo la grammatica del linguaggio. Per un linguaggio sconosciuto o non specificato mostra testo semplice. La barra visualizza comunque il nome indicato in `data-lang`. L’attributo `data-highlight-state` sul contenitore assume `ready` o `unsupported`.

:::example {id="components/highlight/fallback" label="Linguaggio riconosciuto e linguaggio sconosciuto"}
:::

## Accessibilità

- Il pulsante di copia ottiene il nome «Copia il codice» nella lingua della pagina, mentre il risultato viene letto dalla zona nascosta di stato. I propri valori vengono impostati su `data-copy-label` e `data-copy-success` su `code` o sull'interfaccia.
- L’area di scorrimento riceve il focus da tastiera, così puoi leggere le righe lunghe con i tasti freccia.
- I numeri delle righe sono nascosti dai sistemi ausiliari: il codice viene letto senza di essi.
- Il codice deve rimanere comprensibile anche senza i colori dell’evidenziazione.
- In modalità a contrasto elevato, la superficie ottiene un bordo del colore del testo del sistema.

## JavaScript

Lo script evidenzia i blocchi `pre code` al caricamento della pagina e i blocchi aggiunti in seguito. L'oggetto `SF.Highlight` fornisce due funzioni:

- `SF.Highlight.highlight(code)` — evidenzia un elemento `code` se non è ancora evidenziato; restituisce una promessa con `true`.
- `SF.Highlight.refresh(target, source)` — evidenzia nuovamente tutti i blocchi all'interno di `target`; se viene fornita una stringa `source`, diventa il nuovo testo del codice. Restituisce una promessa con una lista di blocchi.

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

Il componente non emette eventi. Il motore di illuminazione è disponibile come `window.hljs`; il componente lo registra con il nome `hljs`, e `SF.Loader.ready('hljs', callback)` chiama la funzione quando è registrato. `SF.Loader` appare sull'evento `sf-loader-init` su `window`.

## Classi

**`sf-highlight`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-highlight` |
| Parti | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| Modificatori | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-code-surface` |
| Parti | `sf-code-surface__scroll` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-code-surface`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-highlight-radius` | Raggio degli angoli del blocco di codice. Un contenitore, come il fumetto di un messaggio, può usare lo stesso raggio dei propri angoli. | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | Colore di sfondo della barra e del codice. | `var(--sf-surface-container)` |
| `--sf-highlight-color` | Colore del testo per i frammenti di codice senza un colore sintattico specifico. | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | Colore del contorno del blocco e della linea sotto la barra. | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | Spessore del contorno del blocco e della linea sotto la barra. | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## Vedi anche

- [Copia negli appunti ](/it/components/actions/clipboard/) 
- [Documento ](/it/components/content/doc/) 
- Ricette: [Copia](/it/recipes/notify/copy/)
