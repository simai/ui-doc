---
title: "Contenuto"
description: "Attiva o rimuove gli pseudo-elementi ::before e ::after assegnando un contenuto vuoto o nessun contenuto."
---

# Contenuto

Le classi impostano `content` sugli pseudo-elementi `::before` e `::after`. Usa `*-none` per rimuovere uno pseudo-elemento decorativo e `*-empty` per attivarne uno il cui aspetto dipende soltanto da sfondo, bordo o dimensioni.

## Esempio

Gli stili `demo-badge` e `demo-dot` disegnano lo pseudo-elemento `::before`. `before-none` rimuove l’etichetta «Nuovo», mentre `before-empty` fa apparire il punto. Senza la proprietà `content` lo pseudo-elemento non viene creato.

:::example {id="utilities/typography/content" label="before-none e before-empty"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Lo pseudo-elemento appare solo se ha una proprietà `content`. Un contenuto vuoto `''` lo crea senza testo, lasciando agli stili il compito di definirne l’aspetto:

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">Online</span>
```

`before-none` e `after-none` rimuovono uno pseudo-elemento aggiunto dallo stile del componente o del progetto, senza modificare quello stile.

## Limitazioni

- Le classi impostano soltanto `content`. Dimensioni, colore e posizione dipendono dai tuoi stili.
- Gli screen reader possono leggere il testo di `content`. Inserisci nel markup il testo che comunica informazioni e riserva gli pseudo-elementi alla decorazione.
- Una regola che imposta `content` fuori dai livelli della cascata prevale su queste classi, che appartengono al livello delle utilità.

## Vedi anche

- [Livelli della cascata](/it/guide/colour/cascade-layers/)
