---
title: "Variante del carattere (maiuscoletto)"
description: "Visualizza le minuscole in maiuscoletto, con la forma delle maiuscole ma in dimensioni ridotte."
---

# Variante del carattere (maiuscoletto)

La classe `small-caps` visualizza le minuscole in maiuscoletto, ossia come maiuscole alte quanto le minuscole. Usala per sigle nel testo, etichette e titoli nella tipografia editoriale. `small-caps-none` disattiva il maiuscoletto.

## Esempio

`small-caps-none` ripristina le normali minuscole all’interno di un testo in maiuscoletto.

:::example {id="utilities/typography/font-variant" label="small-caps e small-caps-none"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

```html
<p>Il documento è stato approvato dall’<span class="small-caps">inps</span> e dal ministero.</p>
```

Se il carattere non dispone del maiuscoletto, il browser riduce le maiuscole. Il tratto può apparire più sottile del resto del testo.

## Limitazioni

- Oltre al maiuscoletto, `small-caps-none` disattiva la crenatura (`font-feature-settings: "kern" off`). Le coppie di lettere non ricevono correzioni della spaziatura.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Formattazione del testo](/it/utilities/text-formatting/text-formatting-text/)
- [Varianti delle cifre](/it/utilities/typography/font-variant-numeric/)
