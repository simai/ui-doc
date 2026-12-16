---
title: "Che cos'è un'utilità"
description: "Le classi di utilità permettono di definire l'aspetto e la disposizione degli elementi senza scrivere CSS personalizzato."
---

# Che cos'è un'utilità

Le utilità sono lo strumento principale per disporre e formattare gli elementi senza scrivere CSS personalizzato. Questa pagina spiega che cosa sono e come usarle nel progetto.

## Definizione

Un'**utilità** è una classe CSS che imposta una proprietà dell'elemento, ad esempio la spaziatura, la larghezza, il colore di sfondo o la direzione di un contenitore flex. Ogni classe corrisponde a una scelta.

```html
<div class="p-2 bg-surface-container radius-2">…</div>
```

L'esempio combina tre utilità: `p-2` per lo spazio interno, `bg-surface-container` per lo sfondo e `radius-2` per gli angoli arrotondati. Bastano le classi nel markup.

### Esempio

Puoi combinare le utilità anche per disporre gli elementi. Nell'esempio seguente le classi su un solo contenitore flex controllano il ritorno a capo, la distanza tra gli elementi, lo spazio interno, lo sfondo e gli angoli.

:::example {id="guide/utility-panel" label="Spaziatura e disposizione"}
:::

I **modificatori dei componenti** sono classi come `sf-menu--horizontal`: selezionano una variante del componente. Per i dettagli consulta [Anatomia di un componente: radice, parti, modificatori e stati](/it/guide/components/what-is/#anatomia-radice-parti-modificatori-e-stati).

## Perché usare le utilità

- **Composizione nel markup.** Per definire l'aspetto di un elemento combini classi esistenti. Non serve inventare un nome, aprire un foglio di stile o mantenere una regola dedicata.
- **Valori del sistema.** Ogni utilità usa un token: `p-2` corrisponde a `var(--sf-space-2)`, `bg-primary` a `var(--sf-primary)`. Eviti così numeri arbitrari nel markup. Cambiando tema o scala aggiorni tutti gli elementi che li usano.
- **Comportamento responsivo leggibile.** Una condizione davanti al nome della classe, come `md:flex-row`, descrive il comportamento a una diversa larghezza dello schermo accanto allo stile di base.
- **Caricamento su richiesta.** Il Loader individua le classi nella pagina e carica solo i moduli necessari. Consulta [Come vengono caricate le utilità](/it/guide/utilities/loading/).

## Utilità senza prefisso

Le classi dei componenti del Framework iniziano con il prefisso tecnico `sf-`, ad esempio `sf-button` e `sf-menu`. **Le utilità non hanno prefisso**: `flex`, `p-2`, `hidden`, `container`. Usandone spesso decine nella stessa pagina, i nomi brevi rendono il markup più compatto.

Nomi comuni come `hidden`, `container`, `table` e `content` possono però coincidere con classi del progetto o di un'altra libreria. Se il progetto ha già una classe `.container`, questa entrerà in conflitto con l'utilità omonima. Controlla le sovrapposizioni quando integri il Framework in codice esistente.

**Vedi anche:** [Anatomia di un componente: radice, parti, modificatori e stati](/it/guide/components/what-is/#anatomia-radice-parti-modificatori-e-stati) per i modificatori e [Come vengono caricate le utilità](/it/guide/utilities/loading/) per il caricamento dei moduli.
