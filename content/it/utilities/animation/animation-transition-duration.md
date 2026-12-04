---
title: "Durata della transizione"
description: "Imposta una durata breve, normale o lunga per il passaggio graduale da uno stato all’altro dell’elemento."
---

# Durata della transizione

Le classi `duration-*` impostano `transition-duration` con uno dei tre token temporali. Usale quando conta la velocità con cui cambia l’aspetto dell’elemento al passaggio del puntatore, al focus o al cambio di classe.

## Esempio

Passa il puntatore sulle piste o raggiungile con Tab. Il punto percorre sempre la stessa distanza e varia solo la durata. L’etichetta indica la classe applicata al punto.

:::example {id="utilities/animation/animation-transition-duration" label="Tre durate della transizione"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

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
| `duration-fast` | `--sf-duration-fast` | 0,1 s |
| `duration-normal` | `--sf-duration-normal` | 0,3 s |
| `duration-slow` | `--sf-duration-slow` | 0,5 s |

Una durata breve si presta al riscontro immediato del puntatore o della pressione. Quella normale si adatta ai cambi di colore e ombra, quella lunga agli spostamenti più ampi.

### Combinare durata, curva e ritardo

Senza la classe `transition-*` la transizione interessa tutte le proprietà (il valore predefinito di `transition-property` è `all`). Per aggiungere curva e ritardo usa `ease-*` e `delay-*`:

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">Collegamento</a>
```

### Durata delle classi transition-*

Le classi della [proprietà di transizione](/it/utilities/animation/animation-transition-property/) impostano già la durata tramite il token `--sf-duration-normal`. Per modificarla, ridefinisci il token sull’elemento o su un suo antenato:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limiti

- `duration-*` e le classi `transition-*` impostano la stessa proprietà con la stessa specificità. Prevale l’ordine dei fogli di stile. Evita di applicarle insieme allo stesso elemento e usa il token come nell’esempio.
- Le classi non tengono conto della preferenza di sistema per la riduzione del movimento (`prefers-reduced-motion`).
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Proprietà della transizione](/it/utilities/animation/animation-transition-property/)
- [Funzione temporale della transizione](/it/utilities/animation/animation-transition-timing-function/)
- [Ritardo della transizione](/it/utilities/animation/animation-transition-delay/)
- [Durata dell’animazione](/it/utilities/animation/animation-duration/)
