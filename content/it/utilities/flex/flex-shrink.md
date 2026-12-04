---
title: "Contrazione degli elementi flex"
description: "Stabilisci se un elemento flex può restringersi quando lo spazio è insufficiente."
---

# Contrazione degli elementi flex

Le classi `shrink` e `shrink-none` impostano `flex-shrink`, che stabilisce se l’elemento può restringersi al di sotto della sua dimensione iniziale quando lo spazio è insufficiente. Usa `shrink-none` per icone, avatar, pulsanti e altri elementi che devono mantenere le proprie dimensioni.

## Esempio

### shrink e shrink-none

I tre elementi hanno ciascuno larghezza `w-f0` e insieme superano quella del contenitore. Con `shrink` si restringono tutti e tre in ugual misura. Un elemento con `shrink-none` conserva la propria larghezza e lascia restringere quelli adiacenti.

:::example {id="utilities/flex/flex-shrink" label="shrink e shrink-none"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:shrink`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- `shrink` consente all’elemento di restringersi. È il comportamento predefinito degli elementi flex. Usa la classe per ripristinarlo a un altro breakpoint.
- `shrink-none` impedisce all’elemento di restringersi al di sotto della dimensione iniziale.

### Icona accanto a un testo lungo

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">Un nome utente lungo che va a capo</span>
</div>
```

## Limiti

- Per impostazione predefinita un elemento flex non può diventare più stretto della parola o dell’immagine più larga che contiene. Aggiungi `min-w-0` per consentirgli di restringersi oltre la larghezza del contenuto. In `flex-col` usa `min-h-0`.
- Questa classe si applica solo ai figli diretti di un contenitore flex.

## Vedi anche

- [Espansione degli elementi flex](/it/utilities/flex/flex-grow/)
- [Proprietà abbreviata flex](/it/utilities/flex/flexibility/)
- [Dimensione iniziale degli elementi flex](/it/utilities/flex/flex-basis/)
