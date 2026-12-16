---
title: "Copiare testo"
description: "SF.copyText scrive testo negli appunti con un metodo alternativo quando il browser non rende disponibile la Clipboard API."
---

# Copiare testo

`SF.copyText` copia negli appunti un testo, ad esempio una chiave, un link o un numero d’ordine. Se il browser limita la Clipboard API per il contesto non sicuro, il frame incorporato o un criterio di autorizzazione, la funzione prova un metodo alternativo. Il risultato indica come è avvenuta la copia o perché è fallita. Usano questa funzione il [pulsante di copia](/it/smart/actions/copy-button/) e il componente [Appunti](/it/components/actions/clipboard/) basato sulle classi.

## Sintassi

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' oppure 'legacy'
} catch (error) {
  // Seleziona il testo e suggerisci di premere Ctrl+C.
}
```

| Parametro | Funzione |
|:---|:---|
| `text` | Testo da copiare negli appunti. |
| `{document}` | Documento in cui eseguire la copia. Per un elemento di un’altra finestra usa `element.ownerDocument`. |

La Promise si risolve con `'native'` (Clipboard API) o `'legacy'` (copia tramite un campo nascosto rimosso subito dopo).

## Disponibilità

Nel core, appena eseguito `core.js`, senza ulteriori attese.

## Esempio

Il pulsante copia il numero della fattura. Il registro indica il metodo utilizzato. Incolla il numero nel campo sottostante per controllare il risultato.

:::example {id="guide/functions/copy-text" label="Copiare testo" preview=sandbox log_console=true}
:::

## Casi particolari

- Se entrambi i metodi falliscono, la Promise viene rifiutata con il messaggio `copy_unsupported`. Se la copia è vietata, può ricevere un errore del browser (`NotAllowedError`, `SecurityError`). Seleziona il testo e suggerisci di premere Ctrl+C, come fa il pulsante di copia.
- Il browser autorizza la copia in risposta a un’azione dell’utente. Chiama la funzione nel gestore del clic.
- `SF.Clipboard`, con l’iniziale maiuscola, identifica lo script del componente basato sulle classi.

## Feedback per un pulsante personalizzato

Con `SF.copyFeedback` puoi riprodurre il feedback del pulsante di copia su un controllo personalizzato. La funzione copia, gestisce lo stato e fornisce i testi. Il tuo controllo li visualizza. Per un pulsante ordinario basta l’attributo `data-sf-copy` o `data-sf-copy-target` ([Pulsante di copia](/it/smart/actions/copy-button/#aggiungere-la-copia-a-un-pulsante-esistente)).

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending, success, error e, dopo due secondi, di nuovo idle
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} oppure {outcome: 'refused', reason}
});
```

Se il browser nega la copia, `run()` seleziona il testo sorgente e invia a `onPhase` il messaggio «Testo selezionato: premi Ctrl+C» (⌘C su Mac). Durante una copia, un’altra chiamata a `run()` restituisce `{outcome: 'refused', reason: 'busy'}`.

## Vedi anche

- [Pulsante di copia](/it/smart/actions/copy-button/) — controllo pronto all’uso con conferma «Copiato».
- [Copiare il codice in linea](/it/guide/functions/actions/code-copy/) — copiare con un clic il codice in un paragrafo.
