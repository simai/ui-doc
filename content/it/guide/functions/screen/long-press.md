---
title: "Pressione prolungata"
description: "SF.longPress uniforma la pressione prolungata su elenchi, schede e bacheche: 500 ms, annullamento allo scorrimento e gestione del menu del browser e del clic successivo."
---

# Pressione prolungata

`SF.longPress` rileva quando un dito resta premuto su un elemento per 500 ms e richiama la tua funzione. È lo stesso gesto usato in elenchi, schede e bacheche del Framework e segue le regole degli [schermi tattili](/it/guide/size-and-type/touch-screens/#pressione-prolungata).

## Sintassi

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // rilascio dopo una pressione prolungata
  openCard(card);
});

watch.stop();                      // interrompe l’osservazione
```

| Membro | Funzione |
|:---|:---|
| `ms` | `500`: durata della pressione in millisecondi. |
| `watch(target, {accepts, press, ms})` | Chiama `press(event)` se il tocco primario su `target` dura `ms` millisecondi e `accepts(event)` ha accettato il `pointerdown` iniziale. Per impostazione predefinita `accepts` accetta tutto e `ms` vale 500. Restituisce `{swallowed(), stop()}`. |
| `swallowed()` | Restituisce `true` una sola volta per il clic emesso dal browser dopo il gesto completato. Evita che il rilascio attivi anche il normale clic. |
| `stop()` | Rimuove tutti i gestori. |

## Comportamento

- Funziona solo sul tocco primario del dito (`pointerType` uguale a `touch`). Mouse e penna non lo attivano.
- Se il browser interpreta il tocco come scorrimento, `pointercancel` annulla la pressione senza chiamare `press`.
- Durante la pressione non si apre il menu contestuale del browser.
- Il comportamento dipende da `press`. Su una superficie a selezione multipla seleziona l’elemento e attiva la modalità di selezione. Altrove apre il menu «⋯» dell’elemento. Fornisci sempre un’alternativa visibile, il pulsante «Seleziona» o «⋯».

## Disponibilità

Nel core, appena eseguito `core.js`. Prima di `core.runtime` 1.69.0 l’oggetto non è presente. Verifica `window.SF?.longPress`.

## Esempio

Su un telefono, oppure con l’emulazione touch degli strumenti di sviluppo, tieni premuta la scheda: il registro mostrerà il gesto. Un tocco breve apre la scheda. Il rilascio dopo una pressione prolungata non genera un secondo comando.

:::example {id="guide/functions/long-press" label="Pressione prolungata su una scheda" preview=sandbox log_console=true}
:::

## Vedi anche

- [Schermi tattili](/it/guide/size-and-type/touch-screens/) — gesti e alternative visibili.
- [Dispositivo, layout e puntatore](/it/guide/functions/screen/device/) — `SF.device`.
