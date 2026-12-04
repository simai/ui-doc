---
title: "Copiare il codice in linea"
description: "SF.codeCopy permette di copiare il codice in un paragrafo con un clic o da tastiera e mostra accanto la conferma «Copiato»."
---

# Copiare il codice in linea

Spesso occorre copiare nel proprio codice un nome di evento, un comando o un indirizzo citato in un paragrafo. All’interno di un contenitore con l’attributo `data-sf-code-copy`, ogni `<code>` in linea diventa un pulsante: un clic o il tasto Invio ne copiano il testo e fanno apparire per un istante «Copiato». Anche questa documentazione funziona così. Usa `SF.codeCopy` per copiare il codice da script o sapere se è copiabile.

## Sintassi

```html
<article data-sf-code-copy>
  <p>L’evento <code>sf-button-press</code> viene emesso dopo la pressione.</p>
</article>
```

```js
await SF.codeCopy.copy(code);     // true se la copia è riuscita
SF.codeCopy.isCopyable(code);      // questo <code> è copiabile con un clic?
SF.codeCopy.refresh(root);         // aggiorna la marcatura del codice dentro root
```

| Membro | Funzione |
|:---|:---|
| `copy(code)` | Copia il testo di un `<code>` e lo conferma accanto all’elemento con i testi del pulsante di copia. La Promise restituisce `true` se l’operazione riesce. Se il browser la nega, restituisce `false`, seleziona il testo e indica i tasti da premere. |
| `isCopyable(code)` | Indica se un clic su questo `<code>` ne copia il contenuto. |
| `refresh(root)` | Aggiorna la marcatura del codice in `root` e la rimuove dagli elementi che non devono più essere copiabili. Il sistema rileva automaticamente anche i contenitori aggiunti o modificati. |

## Disponibilità

Nel core, appena eseguito `core.js`. La marcatura viene applicata al termine dell’analisi del documento.

## Esempio

Fai clic sul codice nel paragrafo oppure raggiungilo con Tab e premi Invio. Il pulsante aggiunge un paragrafo con altro codice copiabile. Il registro mostra il risultato di `isCopyable`.

:::example {id="guide/functions/code-copy" label="Copiare il codice in linea" preview=sandbox log_console=true}
:::

## Casi particolari

- Si copia solo il codice in linea. Restano invariati i blocchi `<pre>`, il codice dentro `kbd`, `samp` o un pulsante e gli elementi `<code>` con una propria classe `sf-`.
- Applica `data-sf-code-copy="false"` a una parte del contenitore per disattivare la copia in quel punto.
- Il rilascio del puntatore al termine della selezione del testo non attiva la copia.
- «Copiato» proviene dal dizionario del pulsante di copia (`sf-button-copy`). Le traduzioni registrate per quel componente con `SF.language.register` vengono usate anche qui.

## Vedi anche

- [Copiare testo](/it/guide/functions/actions/copy-text/) — la funzione che esegue la copia.
- [Tipografia](/it/guide/size-and-type/typography/) — aspetto del codice in linea.
