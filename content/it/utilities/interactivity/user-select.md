---
title: "Selezione del testo"
description: "Impedisce la selezione del testo, seleziona un intero blocco con un clic o ripristina la selezione normale."
---

# Selezione del testo

Le classi `select-*` impostano `user-select`, che controlla se e come si può selezionare il testo. Usale per evitare selezioni accidentali su pulsanti ed elementi trascinabili o per agevolare la copia di codici e numeri con un clic.

## Esempio

Prova a selezionare il testo con il mouse in ogni blocco. Un clic sul blocco `select-all` lo seleziona per intero. Nel terzo blocco si può selezionare soltanto il numero d’ordine, che usa `select-text`.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Selezione |
| :--- | :--- |
| `select-none` | Disabilitata |
| `select-text` | Consentita, anche dentro un blocco con `select-none` |
| `select-all` | Un clic seleziona tutto il contenuto dell’elemento |
| `select-contain` | Una selezione iniziata all’interno rimane entro i confini dell’elemento |
| `select-auto` | Segue le impostazioni del browser e del genitore |

Comando da copiare:

```html
<code class="select-all">npm install simai-framework</code>
```

Scheda cliccabile con numero selezionabile:

```html
<div class="select-none cursor-pointer">
  Ordine <span class="select-text">4815-1623</span>
</div>
```

## Limitazioni

- `select-none` non protegge il testo dalla copia perché il contenuto rimane nel codice della pagina. Lascia selezionabile il normale testo di lettura.
- Alcuni browser non supportano `select-contain`.
- Le classi di questa famiglia non hanno prefissi per la larghezza dello schermo o per gli stati.

## Vedi anche

- [Aspetto del cursore](/it/utilities/interactivity/cursor/)
