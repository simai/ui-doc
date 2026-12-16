---
title: "Proprietà della transizione"
description: "Applica una transizione a colori, ombre, trasformazioni o dimensioni con la durata e la curva del tema."
---

# Proprietà della transizione

Le classi `transition-*` scelgono quali proprietà cambiano gradualmente e impostano durata e curva in base al tema. Usale per le variazioni di colore, ombra, trasformazione o dimensione al passaggio del puntatore, al focus o al cambio di classe.

## Esempio

### Gruppi di proprietà

Passa il puntatore sugli esempi. In tutti cambiano colore del testo, bordo, ombra e scala. L’etichetta indica la classe: solo le proprietà che comprende cambiano gradualmente, le altre cambiano subito.

:::example {id="utilities/animation/animation-transition-property" label="Proprietà interessate dalla transizione"}
:::

### Dimensioni

Passa il puntatore sulla barra o raggiungila con Tab: crescono sia la larghezza sia l’altezza. Solo la dimensione indicata nella classe cambia gradualmente.

:::example {id="utilities/animation/animation-transition-property-size" label="Transizione della larghezza e dell’altezza"}
:::

### Larghezza dello schermo

Con un prefisso di breakpoint, la classe si applica dalla larghezza indicata in su. Ridimensiona la finestra: su schermi stretti il colore cambia subito, dal breakpoint `md` cambia gradualmente.

:::example {id="utilities/animation/animation-transition-property-responsive" label="Transizione in base alla larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:transition-none`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## Utilizzo

### Scegliere il gruppo

Tranne `transition-none`, tutte le classi impostano la durata `--sf-duration-normal` (0,3 s) e la curva `--sf-ease-move`.

| Classe | Proprietà che cambiano gradualmente |
| :--- | :--- |
| `transition` | Colori, opacità, ombre, trasformazioni e filtri |
| `transition-colors` | Colore di testo, sfondo, bordo, sottolineatura, riempimento e tratto |
| `transition-opacity` | Opacità |
| `transition-shadow` | Ombra |
| `transition-transform` | Trasformazione |
| `transition-all` | Tutte le proprietà |
| `transition-none` | Nessuna proprietà: disattiva la transizione |

Un gruppo mirato richiede meno lavoro al browser rispetto a `transition-all` e cambia gradualmente solo le proprietà previste.

```html
<button type="button" class="transition-colors hover:color-primary">Pulsante</button>
<div class="transition hover:shadow-overlay hover:scale-105">Scheda</div>
```

### Dimensioni e flex

| Classe | Proprietà che cambiano gradualmente |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | Larghezza, altezza o entrambe |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | Limiti `max-*` |
| `transition-flex`, `transition-flex-basis` | `flex` e `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

`transition-layout` è adatta ai pannelli che passano da una larghezza fissa a `flex-1`.

### Modificare la durata

La classe usa i token per la durata e la curva. Per modificare la transizione di un solo blocco, ridefinisci il token sul blocco:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limiti

- Le classi `duration-*` e `ease-*` impostano le stesse proprietà di `transition-*` con la stessa specificità. Il risultato dipende dall’ordine dei fogli di stile. Su un elemento con `transition-*`, modifica la durata e la curva attraverso i token.
- Per interpolare gradualmente una proprietà servono valori numerici a entrambe le estremità. I passaggi da o verso `auto`, `fit-content` e `max-content` sono immediati.
- Le classi non tengono conto della preferenza di sistema per la riduzione del movimento (`prefers-reduced-motion`).
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Durata della transizione](/it/utilities/animation/animation-transition-duration/)
- [Funzione temporale della transizione](/it/utilities/animation/animation-transition-timing-function/)
- [Ritardo della transizione](/it/utilities/animation/animation-transition-delay/)
- [Ridimensionamento](/it/utilities/transform/transform-scale/)
