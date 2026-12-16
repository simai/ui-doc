---
title: "Contesto di sovrapposizione"
description: "Crea un contesto di sovrapposizione in cui i colori si fondono indipendentemente dallo sfondo esterno."
---

# Contesto di sovrapposizione

`isolate` imposta `isolation: isolate` e crea un contesto di sovrapposizione. I discendenti fondono i propri colori e si ordinano lungo l’asse `z` all’interno di quel contesto. Abbinalo a [`mix-blend-*`](/it/utilities/filters/mix-blend-mode/) per limitare la fusione a un gruppo o per rendere i valori `z-index` dei discendenti indipendenti dagli altri livelli della pagina.

## Esempio

Entrambi gli esempi presentano un blocco `mix-blend-multiply` in un gruppo con sfondo colorato. Le etichette indicano la classe assegnata al gruppo. Senza un contesto di sovrapposizione separato, il blocco si fonde con lo sfondo esterno. Con `isolate` la fusione resta all’interno del gruppo.

:::example {id="utilities/layout/isolation" label="isolation-auto e isolate"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

[Condizioni](/it/guide/utilities/conditions/): larghezza del viewport — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessuno. Esempio: `sm:isolate`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Limitare la fusione dei colori

Applicare `isolate` ai livelli di miscelazione più vicini genitore comune. I livelli si miscelano tra loro mentre lo sfondo dietro il gruppo mantiene il suo colore originale.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">Miscela solo all'interno del gruppo</div>
  </div>
</div>
```

### Limitare l’ambito di z-index

All’interno di un elemento con `isolate`, i valori [`z-index`](/it/utilities/layout/z-index/) dei discendenti si confrontano solo tra loro. Un livello dentro una scheda isolata rimane sotto un’intestazione posizionata sopra la scheda, anche se il livello ha un valore `z-index` superiore.

### Ripristinare il comportamento predefinito

`isolation-auto` ripristina il valore predefinito. Ad esempio, utilizzalo ai breakpoint selezionati:

```html
<div class="isolate md:isolation-auto"></div>
```

## Limiti

- Anche altre proprietà creano contesti di sovrapposizione, tra cui `opacity` inferiore a 1, `transform`, `filter` e `position` abbinata a `z-index`. Su questi elementi `isolation-auto` mantiene il contesto esistente.
- `auto` è un alias per `isolation-auto`. Preferire `isolation-auto` per rendere la proprietà colpita chiara.
- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Modalità miscelazione](/it/utilities/filters/mix-blend-mode/)
- [Posizione sull’asse Z](/it/utilities/layout/z-index/)
