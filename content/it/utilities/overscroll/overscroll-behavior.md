---
title: "Comportamento ai limiti dello scorrimento"
description: "Impedisce che lo scorrimento di un’area interna si propaghi alla pagina o al contenitore esterno quando raggiunge il bordo."
---

# Comportamento ai limiti dello scorrimento

Le classi `scroll-over-*` impostano `overscroll-behavior`, che controlla cosa succede quando l’utente continua a scorrere dopo aver raggiunto il bordo. Usale su finestre modali, pannelli laterali, chat e menu a discesa per evitare di spostare la pagina sottostante.

## Esempio

Scorri il riquadro interno fino in fondo con la rotella o con un dito e continua il gesto. Con `scroll-over-auto` lo scorrimento passa al contenitore esterno. Con `contain` o `none` si ferma. Il pulsante porta subito il riquadro interno in fondo. I contatori mostrano la posizione delle due aree.

:::example {id="utilities/overscroll/overscroll-behavior" label="Propagazione dello scorrimento"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Scegliere il valore

| Classe | Comportamento al bordo |
| :--- | :--- |
| `scroll-over-auto` | Lo scorrimento passa al contenitore esterno: è il comportamento predefinito del browser. |
| `scroll-over-contain` | Lo scorrimento resta nell’area. Si conservano gli effetti al bordo, come rimbalzo o bagliore. |
| `scroll-over-none` | Lo scorrimento resta nell’area, senza effetti al bordo. |

In genere basta `scroll-over-contain`: la pagina sotto la finestra resta ferma e l’utente conserva il consueto riscontro al bordo.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- Contenuto del pannello -->
</div>
```

### Un solo asse

Le classi `scroll-over-x-*` e `scroll-over-y-*` limitano il comportamento a un solo asse. Per esempio, in un elenco orizzontale puoi fermare la propagazione laterale conservando lo scorrimento verticale della pagina:

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- Schede dell’elenco -->
</div>
```

Applicato alla radice, `scroll-over-none` disattiva il gesto «trascina per aggiornare» nei browser mobili.

## Limiti

- La classe ha effetto solo su elementi scorrevoli. Senza `overflow-auto` o `overflow-scroll` lo scorrimento non può raggiungere un limite.
- La proprietà non impedisce lo scorrimento da script né i salti alle ancore.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Scorrimento fluido](/it/utilities/overscroll/overscroll-behavior-smooth/)
- [Contenuto in eccesso](/it/utilities/layout/overflow/)
