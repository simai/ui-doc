---
title: "Eventi del puntatore"
description: "Consente a clic e tocchi di raggiungere gli elementi sottostanti oppure ripristina la risposta al puntatore."
---

# Eventi del puntatore

Le classi `pointer-events-none` e `pointer-events-auto` impostano `pointer-events`. L’elemento lascia passare clic, passaggi del puntatore e tocchi a ciò che sta sotto oppure li riceve direttamente. Usale per i livelli decorativi sovrapposti a pulsanti e collegamenti.

## Esempio

Ogni pulsante è coperto da un livello semitrasparente. Passa il puntatore sui pulsanti: `pointer-events-none` lascia arrivare l’evento al pulsante, `pointer-events-auto` lo intercetta.

:::example {id="utilities/forms/pointer-events" label="Livello sopra un pulsante"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Perché collegamenti e pulsanti continuino a funzionare sotto un livello decorativo, come una sfumatura, un riflesso o un bordo, lascia passare gli eventi del puntatore:

```html
<div class="relative">
  <a href="/catalog/">Catalogo</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` si eredita. Per consentire a un elemento interno di ricevere nuovamente gli eventi, assegnagli `pointer-events-auto`.

Il nome della classe riprende la proprietà CSS: `pointer-events-*`. I vecchi nomi `pointer-event-none` e `pointer-event-auto` funzionano fino al 2027-01-01.

## Limitazioni

- La classe consente ancora di raggiungere l’elemento con Tab e attivarlo con Invio. Per disabilitare un pulsante usa l’attributo `disabled`, per un blocco usa `inert`.
- Su un elemento con `pointer-events-none` non hanno effetto né le classi `hover:` né il cursore definito con `cursor-*`.
- Le classi di questa famiglia non hanno prefissi per la larghezza dello schermo o per gli stati.

## Vedi anche

- [Aspetto del cursore](/it/utilities/interactivity/cursor/)
- [Gesti tattili](/it/utilities/interactivity/touch-action/)
- [Opacità](/it/utilities/filters/opacity/)
