---
title: "Proprietà abbreviata flex"
description: "Controlla espansione, contrazione e dimensione iniziale degli elementi flex con una sola classe."
---

# Proprietà abbreviata flex

Le classi `flex-*` impostano la proprietà abbreviata `flex`, che controlla insieme espansione, contrazione e dimensione iniziale di un elemento flex. Per le combinazioni più comuni sostituiscono le classi separate `grow`, `shrink` e `basis-*`.

## Esempio

### Espansione

I tre elementi usano la stessa classe e contengono testi di lunghezze diverse. Con `flex-1` hanno la stessa larghezza. Con `flex-auto` l’elemento con più testo resta più largo. Con `flex-initial` ciascuno mantiene la propria dimensione e parte dello spazio resta libera.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto e flex-initial"}
:::

### Contrazione

Insieme gli elementi superano la larghezza del contenitore. Un elemento con `flex-none` o `flex-content` conserva la larghezza del testo. Un elemento con `flex-initial` si restringe e il testo va a capo.

:::example {id="utilities/flex/flexibility-none" label="flex-none, flex-content e flex-initial in un contenitore stretto"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:flex-1`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

| Classe | Si espande | Si restringe | Dimensione iniziale |
| :--- | :--- | :--- | :--- |
| `flex-1` | Sì | Sì | Zero: gli elementi si dividono equamente lo spazio |
| `flex-auto` | Sì | Sì | Dimensione propria |
| `flex-content` | Sì | No | Dimensione propria |
| `flex-initial` | No | Sì | Dimensione propria |
| `flex-none` | No | No | Dimensione propria |

`flex-initial` ripristina il comportamento predefinito dell’elemento flex. Usala per ripristinarlo a un altro breakpoint.

### Colonne della stessa larghezza

```html
<div class="flex gap-2">
  <div class="flex-1">Colonna</div>
  <div class="flex-1">Colonna con testo lungo</div>
  <div class="flex-1">Colonna</div>
</div>
```

### Barra laterale e contenuto principale

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">Pannello a larghezza fissa</aside>
  <main class="flex-1 min-w-0">Area principale</main>
</div>
```

## Limiti

- Queste classi si applicano solo ai figli diretti di un contenitore flex.
- `flex-1` non permette all’elemento di diventare più stretto della parola o dell’immagine più larga che contiene. Per consentirlo, aggiungi `min-w-0`.
- In questa pagina `flex` è il valore di una proprietà sull’elemento. La classe `flex` che crea un contenitore flex è descritta in [Visualizzazione](/it/utilities/layout/display/).

## Vedi anche

- [Espansione degli elementi flex](/it/utilities/flex/flex-grow/)
- [Contrazione degli elementi flex](/it/utilities/flex/flex-shrink/)
- [Dimensione iniziale degli elementi flex](/it/utilities/flex/flex-basis/)
- [Visualizzazione](/it/utilities/layout/display/)
