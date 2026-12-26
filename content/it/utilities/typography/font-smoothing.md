---
title: "Antialiasing dei caratteri"
description: "Sceglie l’antialiasing dei caratteri su macOS: in scala di grigi oppure secondo le impostazioni di sistema."
---

# Antialiasing dei caratteri

Queste classi controllano l’antialiasing nei browser su macOS. Usa `antialiased` per il testo chiaro su sfondo scuro. L’antialiasing in scala di grigi fa apparire il tratto più sottile e definito.

## Esempio

Stesso testo chiaro su sfondo scuro. La differenza si vede nei browser su macOS. Su altri sistemi i due esempi sono uguali.

:::example {id="utilities/typography/font-smoothing" label="antialiased e smoothing"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

`antialiased` attiva l’antialiasing in scala di grigi, `smoothing` ripristina il metodo scelto dal browser. La proprietà si eredita: applica la classe a un contenitore, per esempio un pannello scuro.

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## Limitazioni

- Le proprietà `-webkit-font-smoothing` e `-moz-osx-font-smoothing` hanno effetto soltanto su macOS. In Windows, Linux, iOS e Android queste classi non modificano il risultato.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Peso del carattere](/it/utilities/typography/font-weight/)
