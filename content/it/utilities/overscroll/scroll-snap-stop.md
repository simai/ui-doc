---
title: "Arresto sui punti di aggancio"
description: "Impedisce a un gesto rapido di saltare gli elementi. L’elenco si ferma su ciascuno in sequenza."
---

# Arresto sui punti di aggancio

Le classi `snap-always` e `snap-normal` impostano `scroll-snap-stop`, che determina se un gesto rapido può oltrepassare un punto di aggancio. Usa `snap-always` per le sequenze guidate e le diapositive quando non si deve saltare un passaggio.

## Esempio

Scorri gli elenchi con un gesto rapido sul touchpad o sullo schermo. Ogni scheda occupa tutta la larghezza disponibile. Con `snap-normal` puoi superare più schede, con `snap-always` ti fermi sulla successiva.

:::example {id="utilities/overscroll/scroll-snap-stop" label="Salto consentito o arresto obbligatorio"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scelta

| Classe | Scorrimento rapido |
| :--- | :--- |
| `snap-normal` | Può oltrepassare un elemento (comportamento predefinito) |
| `snap-always` | Si ferma su ogni elemento |

Applica la classe agli elementi insieme alla classe di allineamento:

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">Passaggio 1</section>
  <section class="snap-start snap-always shrink-none w-full">Passaggio 2</section>
</div>
```

## Limiti

- Le classi agiscono solo su elementi con un allineamento di aggancio, dentro un contenitore con un tipo di aggancio.
- Con la rotella del mouse lo scorrimento procede per incrementi e di solito non salta gli elementi. La differenza si nota sul touchpad o sullo schermo tattile.
- `snap-always` obbliga ad avanzare un elemento alla volta anche negli elenchi lunghi. Per un catalogo o una galleria lascia `snap-normal`.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Tipo di aggancio allo scorrimento](/it/utilities/overscroll/scroll-snap-type/)
- [Allineamento dei punti di aggancio](/it/utilities/overscroll/scroll-snap-align/)
