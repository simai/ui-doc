---
title: "Maschera di input"
description: "SF.Mask applica una maschera a un campo telefono, codice o importo e consente anche di formattare un valore senza creare un campo."
---

# Maschera di input

Una maschera guida la digitazione: aggiunge al telefono il prefisso e gli spazi, al codice i separatori e all’importo il separatore delle migliaia. I campi del Framework usano l’attributo `data-mask-pattern`. Con `SF.Mask` puoi applicare una maschera da script a un campo del progetto o creato successivamente, oppure formattare un valore senza un campo.

## Sintassi

```js
const phone = await SF.Mask.create(input, {mask: '+{39} 000 000 0000', lazy: false});
phone.unmaskedValue;   // '393201234567'
phone.destroy();

await SF.Mask.pipe('3201234567', '+{39} 000 000 0000');       // '+39 320 123 4567'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: '.', scale: 2, padFractionalZeros: true}); // '1.234,50'
```

| Membro | Funzione |
|:---|:---|
| `create(target, options)` | Applica una maschera al campo indicato da un elemento o da un selettore. La Promise si risolve con la maschera o con `null` se mancano il campo o le opzioni. |
| `pipe(value, mask)` | Restituisce una Promise con la stringa formattata senza creare un campo. `mask` è una stringa modello o un oggetto di opzioni. |
| `destroy(instance)` | Rimuove la maschera, come `instance.destroy()`. |
| `load()` | Restituisce una Promise con la funzione che crea la maschera. `create` la chiama automaticamente. |

Nel modello `0` indica una cifra, `a` una lettera e `*` qualsiasi carattere. `{…}` include una parte fissa nel valore, ad esempio `+{39}`. La barra inversa `\` rende letterale il carattere successivo. Gli altri caratteri sono visualizzati ma esclusi dal valore.

| Opzione | Funzione |
|:---|:---|
| `mask` | Modello testuale, `Number` per un numero, un’espressione regolare o una funzione. |
| `lazy` | Con `false` mostra subito il modello completo con i segnaposto. Per impostazione predefinita le posizioni compaiono durante la digitazione. |
| `placeholderChar` | Carattere segnaposto, predefinito `_`. |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | Per i numeri: separatore decimale (virgola), separatore delle migliaia, numero di decimali (2), completamento con zeri, limiti e segno negativo. |

La maschera espone `value` (testo del campo), `unmaskedValue` (caratteri inseriti e parti fisse) e `typedValue` (numero per la maschera numerica). Tutti e tre sono scrivibili. `updateValue()` rilegge il campo e `destroy()` rimuove la maschera.

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

Lo script applica una maschera telefonica e una numerica a due campi. A ogni modifica il registro mostra il valore senza maschera.

:::example {id="guide/functions/mask" label="Maschera di input" preview=sandbox log_console=true}
:::

## Casi particolari

- La convalida numerica avviene quando l’utente lascia il campo: allora si applicano `min`, `max` e `scale`. Durante la digitazione valori intermedi come `12,` e `-` rimangono invariati.
- Un carattere non ammesso nella posizione corrente passa alla posizione successiva che lo accetta.

## Vedi anche

- [Campi di testo](/it/components/forms/inputs/) — maschera con l’attributo `data-mask-pattern`.
- [Date, numeri e dimensioni](/it/guide/functions/text/format/) — formattare un numero nella lingua della pagina.
