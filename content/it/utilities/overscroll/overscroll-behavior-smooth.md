---
title: "Scorrimento fluido"
description: "Attiva o disattiva lo scorrimento fluido per i collegamenti a un’ancora e per lo scorrimento avviato da uno script."
---

# Scorrimento fluido

Le classi `scroll-smooth` e `scroll-auto` impostano `scroll-behavior`. Controllano se, quando si segue un’ancora o si esegue uno script, il browser raggiunge la posizione gradualmente o subito. Gli stili base del Framework attivano già lo scorrimento fluido sugli elementi. In genere serve quindi `scroll-auto` per disattivarlo.

## Esempio

Premi «Scendi al 75%» in entrambe le aree. Lo script le porta alla stessa posizione e il contatore misura la durata dello scorrimento.

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="Scorrimento immediato e fluido"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Quando disattivare lo scorrimento fluido

Lo scorrimento fluido aiuta a orientarsi dopo aver seguito un collegamento dall’indice. Preferisci invece lo scorrimento immediato quando uno script deve posizionare spesso il contenuto, per esempio in una chat ancorata all’ultimo messaggio, in un log o in una tabella lunga con salto a una riga.

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- Lo script mantiene la conversazione in fondo -->
</div>
```

### Intera pagina

Per controllare lo scorrimento verso le ancore di tutta la pagina, applica la classe all’elemento radice:

```html
<html class="scroll-auto">
```

`scroll-smooth` ripristina lo scorrimento fluido dove era stato disattivato.

## Limiti

- La classe non modifica la risposta alla rotella, ai tasti o ai gesti. Questo comportamento dipende dal browser e dal sistema operativo.
- Uno script che specifica `behavior` in `scrollTo` o `scrollIntoView` sceglie direttamente la modalità di scorrimento e ha la precedenza sulla classe.
- Lo scorrimento fluido non si disattiva automaticamente per chi preferisce ridurre il movimento (`prefers-reduced-motion`). Per questi utenti imposta `scroll-behavior: auto` negli stili del progetto con la media query `prefers-reduced-motion: reduce`.
- Questa famiglia non prevede prefissi per breakpoint o stati.

## Vedi anche

- [Comportamento ai limiti dello scorrimento](/it/utilities/overscroll/overscroll-behavior/)
- [Margine di scorrimento](/it/utilities/overscroll/scroll-margin/)
