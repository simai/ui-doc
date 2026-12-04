---
title: "Larghezza minima"
description: "Imposta come larghezza minima quella del padre o del contenuto, oppure rimuovi la larghezza minima automatica in un layout flex."
---

# Larghezza minima

Le classi di larghezza minima impostano `min-width`. L’elemento può superare il valore specificato. Una scelta comune è `min-w-0`: permette a un elemento flex di restringersi, così che il testo lungo possa essere troncato con i puntini di sospensione.

## Esempi

### Troncare il testo in una riga flex

Per impostazione predefinita un elemento flex non può diventare più stretto del suo contenuto. Un nome di file lungo rimane visibile per intero e spinge l’etichetta oltre il bordo. Con `min-w-0` l’elemento si restringe e il testo viene troncato con i puntini di sospensione.

:::example {id="utilities/sizes/min-width" label="min-w-0 in una riga flex"}
:::

### Larghezze del contenuto e del padre

Il contorno tratteggiato indica il padre. Tutti gli esempi usano `w-0`, quindi la larghezza dipende dal minimo impostato. `min-w-min` si adatta alla parola più lunga. `min-w-max` si adatta all’intera riga anche quando supera la larghezza del padre. `min-w-fit` si adatta alla riga fino alla larghezza del padre. `min-w-full` usa la larghezza del padre.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit e min-w-full"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

[Condizioni](/it/guide/utilities/conditions/): prefissi del viewport: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessun prefisso di stato. Esempio: `sm:min-w-min`.

Gli elenchi di classi e variabili provengono dal CSS della versione e vengono aggiornati a ogni rilascio.

## Variabili

Queste classi usano i token del tema. Modificare un token influisce su tutte le classi, i componenti e le regole del tema che lo usano. Impostalo nel tema del progetto. Vedi [Tutti i token](/it/guide/colour/all-tokens/) for the full list.

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## Utilizzo

### Scelta del valore

- Usa `min-w-0` per un elemento flex o grid il cui testo deve poter andare a capo o essere troncato.
- Usare `min-w-max` per un pulsante o un'etichetta il cui testo dovrebbe rimanere su una riga.
- Usa `min-w-full` per un elemento che deve essere largo almeno quanto il padre, ad esempio una tabella dentro un contenitore scorrevole.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">Un nome di file molto lungo.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### Minimi responsive

Il prefisso di breakpoint applica la classe dalla larghezza indicata in poi.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## Limiti

- Questa famiglia non prevede i passi della scala delle dimensioni. Usa le [classi di larghezza](/it/utilities/sizes/width/) per impostare una larghezza specifica.
- La larghezza minima prevale sulla larghezza e la larghezza massima.
- `min-w-max` e `min-w-full` possono rendere un elemento più ampio del suo padre, causando lo scorrimento orizzontale su schermi stretti.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Larghezza](/it/utilities/sizes/width/)
- [Larghezza massima](/it/utilities/sizes/max-width/)
- [Altezza minima](/it/utilities/sizes/min-height/)
- [Testo in eccesso](/it/utilities/typography/text-overflow/)
- [Flessibilità](/it/utilities/flex/flexibility/)
