---
title: "Funzione temporale della transizione"
description: "Imposta il ritmo della transizione: costante, in accelerazione, in decelerazione o entrambe."
---

# Funzione temporale della transizione

Le classi `ease-*` impostano `transition-timing-function`, la curva che distribuisce la variazione nel tempo. Usale per ottenere un avvio graduale, un arresto graduale o una velocità costante.

## Esempio

Passa il puntatore sulla pista o raggiungila con Tab. Ogni punto si muove per 0,5 s (`duration-slow`). L’etichetta indica la classe della curva.

:::example {id="utilities/animation/animation-transition-timing-function" label="Quattro curve di transizione"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## Utilizzo

### Scegliere la curva

| Classe | Quando usarla |
| :--- | :--- |
| `ease-linear` | Variazione uniforme, per esempio per un indicatore di avanzamento o una rotazione |
| `ease-in` | Uscita dell’elemento: accelera senza rallentare alla fine |
| `ease-out` | Ingresso dell’elemento: parte subito e rallenta alla fine |
| `ease-in-out` | Spostamento nell’interfaccia: avvio e arresto graduali |

```html
<div class="duration-normal ease-out hover:shadow-overlay">Scheda</div>
```

### Curve del tema

Le classi `transition-*` e la classe `animation` usano direttamente le curve del tema `--sf-ease-move` e `--sf-animation`. Per il CSS del progetto sono disponibili anche `--sf-ease-enter` per l’ingresso e `--sf-ease-exit` per l’uscita, senza classi dedicate.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## Limiti

- `ease-*` e le classi `transition-*` impostano la stessa proprietà con la stessa specificità e non vanno applicate allo stesso elemento.
- La curva si applica solo alle transizioni. Non modifica l’animazione CSS della classe `animation`.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Durata della transizione](/it/utilities/animation/animation-transition-duration/)
- [Ritardo della transizione](/it/utilities/animation/animation-transition-delay/)
- [Proprietà della transizione](/it/utilities/animation/animation-transition-property/)
