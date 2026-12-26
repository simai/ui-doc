---
title: "Durata dell’animazione"
description: "Imposta la durata dell’animazione di comparsa con uno dei tre token temporali del tema: breve, normale o lunga."
---

# Durata dell’animazione

Le classi `animation-duration-*` impostano la durata dell’animazione CSS usando uno dei tre token temporali. Abbinale a [`animation`](/it/utilities/animation/animation-type/) per rendere la comparsa più rapida o più lenta del normale.

## Esempio

La stessa animazione di ingresso da sinistra si ripete con tre durate diverse. L’etichetta indica la classe della durata. Tutti gli esempi usano anche `animation`, `animation-from-left` e `infinite`.

:::example {id="utilities/animation/animation-duration" label="Tre durate dell’animazione"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## Utilizzo

### Scegliere la durata

| Classe | Token | Valore |
| :--- | :--- | :--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0,1 s |
| `animation-duration-normal` | `--sf-duration-normal` | 0,3 s |
| `animation-duration-slow` | `--sf-duration-slow` | 0,5 s |

`animation` ha già durata `--sf-duration-normal`. Usa `animation-duration-normal` soltanto per ripristinare la durata normale se è stata modificata a monte. Una durata breve è adatta a tooltip e icone. Per i blocchi grandi che percorrono distanze maggiori scegli una durata più lunga.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  Blocco grande
</div>
```

### Durata per l’intero progetto

Le classi leggono i token temporali. Per accelerare o rallentare insieme animazioni e transizioni, modifica i token nel tema del progetto.

## Limiti

- Queste classi modificano solo le animazioni CSS (`animation-duration`). Per gli effetti al passaggio del puntatore o al focus usa le classi di [durata della transizione](/it/utilities/animation/animation-transition-duration/).
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Tipo di animazione](/it/utilities/animation/animation-type/)
- [Durata della transizione](/it/utilities/animation/animation-transition-duration/)
