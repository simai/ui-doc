---
title: "Spessore del divisore"
description: "Disegna linee tra gli elementi adiacenti di un elenco o di una fila e ne imposta lo spessore."
---

# Spessore del divisore

Applica `divider-y-{n}` e `divider-x-{n}` al contenitore per separare gli elementi figli adiacenti. `divider-y-*` separa gli elementi di una colonna e `divider-x-*` quelli di una fila. Usale in elenchi, menu e gruppi di pulsanti per evitare di assegnare un bordo a ogni voce.

## Esempio

### Tra gli elementi di una colonna

L’etichetta sotto ogni elenco indica la classe di spessore sul contenitore. Il colore è definito da `divider-outline`.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### Tra gli elementi di una fila

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### Ordine inverso

Se l’ordine del contenitore è invertito (`flex-col-reverse`), le linee restano sul lato sbagliato e compare un tratto sopra la prima voce. `divider-y-reverse` sposta le linee sul lato opposto delle voci.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## Utilizzo

### Scala

| Classe | Spessore con `1rem = 16px` |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### Posizione della linea

La linea è un bordo di ogni elemento figlio visibile tranne il primo. Con `divider-y-*` si trova sul lato superiore e con `divider-x-*` all’inizio della riga. Vengono saltati gli elementi nascosti con l’attributo `hidden`. Con `divider-y-reverse` e `divider-x-reverse` il bordo passa sotto l’elemento o alla fine della riga.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Profilo</li>
  <li class="p-y-2">Notifiche</li>
  <li class="p-y-2">Sicurezza</li>
</ul>
```

### Colore e stile

Senza una classe colore, la linea eredita il colore del testo. Usa le classi di [colore del divisore](/it/utilities/divider/divider-color/) e di [stile del divisore](/it/utilities/divider/divider-style/) per modificarne l’aspetto.

Ogni classe ha un alias con `divide-` al posto di `divider-`: `divide-y-1` equivale a `divider-y-1`. Nel markup usa `divider-`.

### Classi divider e divider-none del core

Queste due classi attivano o disattivano i divisori senza richiedere classi separate per spessore e colore. Come le classi della scala, vanno applicate al contenitore e agiscono su tutti i figli visibili successivi al primo.

| Classe | CSS per le voci successive alla prima |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` disegna un bordo di un pixel del colore del contorno della superficie. `divider-none` azzera lo spessore dei bordi delle voci e rimuove i divisori. Nessuna delle due classi prevede prefissi di breakpoint o di stato.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">Profilo</li>
  <li class="p-y-2">Notifiche</li>
</ul>
```

## Limiti

- Nella distribuzione, `divider-y-0` e `divider-x-0` disegnano una linea con lo spessore medio del browser (circa 3 px): il valore senza unità non è valido come spessore del bordo. Per rimuovere le linee usa `divider-none`.
- La classe `divider` del core disegna un bordo di 1 px su tutti i lati di ciascuna voce dopo la prima. Per separare soltanto voci adiacenti, usa `divider-y-1` o `divider-x-1` con una classe colore.
- La linea occupa spazio nella voce e contribuisce alle sue dimensioni.
- Questa famiglia non prevede prefissi di breakpoint o di stato.

## Vedi anche

- [Colore del divisore](/it/utilities/divider/divider-color/)
- [Stile del divisore](/it/utilities/divider/divider-style/)
- [Opacità del divisore](/it/utilities/divider/divider-opacity/)
- [Spessore del bordo](/it/utilities/border/border-width/)
