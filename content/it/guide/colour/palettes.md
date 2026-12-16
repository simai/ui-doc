---
title: "Primitive di colore e palette"
description: "Le primitive definiscono i singoli colori delle palette utilizzate da SIMAI Framework."
---

# Primitive di colore e palette

Le primitive definiscono i singoli colori di ogni palette. Se cambi qui il colore del marchio, i ruoli e i componenti adottano automaticamente i nuovi valori.

## Palette e toni

Una **palette** raccoglie i toni di uno stesso colore, dal più chiaro al più scuro. SIMAI Framework comprende otto palette.

| Gruppo | Palette |
|:---|:---|
| Neutro | `neutral` |
| Accento | `primary`, `secondary`, `tertiary` |
| Stato | `info`, `success`, `warning` e `error` usano ciascuno una tinta della [palette statica](#colori-di-stato-nella-palette-statica) |

Tre colori di base sono privi di scala tonale: `--sf-white`, `--sf-black` e `--sf-transparent`.

La [palette statica](#palette-statica) fornisce altre sedici tinte che rimangono invariate al cambio di tema.

Ogni palette ha sedici toni: **98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5**. Il **tono** misura la luminosità percepita. Il tono 98 è quasi bianco, il 5 quasi nero. Per i toni 100 e 0 usa il bianco e il nero.

La tabella mostra i sedici toni di ciascuna palette. Passa il puntatore su un campione per leggere il nome della primitiva.

:::example {label="Palette e toni"}
```html
<div class="sf-doc-ramp-grid">
    <span></span><span class="sf-doc-ramp-tone">98</span><span class="sf-doc-ramp-tone">95</span><span class="sf-doc-ramp-tone">90</span><span class="sf-doc-ramp-tone">85</span><span class="sf-doc-ramp-tone">80</span><span class="sf-doc-ramp-tone">70</span><span class="sf-doc-ramp-tone">60</span><span class="sf-doc-ramp-tone">50</span><span class="sf-doc-ramp-tone">40</span><span class="sf-doc-ramp-tone">35</span><span class="sf-doc-ramp-tone">30</span><span class="sf-doc-ramp-tone">25</span><span class="sf-doc-ramp-tone">20</span><span class="sf-doc-ramp-tone">15</span><span class="sf-doc-ramp-tone">10</span><span class="sf-doc-ramp-tone">5</span>
    <code>neutral</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-98)" title="--sf-neutral-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-95)" title="--sf-neutral-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-90)" title="--sf-neutral-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-85)" title="--sf-neutral-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-80)" title="--sf-neutral-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-70)" title="--sf-neutral-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-60)" title="--sf-neutral-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-50)" title="--sf-neutral-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-40)" title="--sf-neutral-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-35)" title="--sf-neutral-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-30)" title="--sf-neutral-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-25)" title="--sf-neutral-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-20)" title="--sf-neutral-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-15)" title="--sf-neutral-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-10)" title="--sf-neutral-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-5)" title="--sf-neutral-5"></span>
    <code>primary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-98)" title="--sf-primary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-95)" title="--sf-primary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-90)" title="--sf-primary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-85)" title="--sf-primary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-80)" title="--sf-primary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-70)" title="--sf-primary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-60)" title="--sf-primary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-50)" title="--sf-primary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-40)" title="--sf-primary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-35)" title="--sf-primary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-30)" title="--sf-primary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-25)" title="--sf-primary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-20)" title="--sf-primary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-15)" title="--sf-primary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-10)" title="--sf-primary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-5)" title="--sf-primary-5"></span>
    <code>secondary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-98)" title="--sf-secondary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-95)" title="--sf-secondary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-90)" title="--sf-secondary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-85)" title="--sf-secondary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-80)" title="--sf-secondary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-70)" title="--sf-secondary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-60)" title="--sf-secondary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-50)" title="--sf-secondary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-40)" title="--sf-secondary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-35)" title="--sf-secondary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-30)" title="--sf-secondary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-25)" title="--sf-secondary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-20)" title="--sf-secondary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-15)" title="--sf-secondary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-10)" title="--sf-secondary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-5)" title="--sf-secondary-5"></span>
    <code>tertiary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-98)" title="--sf-tertiary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-95)" title="--sf-tertiary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-90)" title="--sf-tertiary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-85)" title="--sf-tertiary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-80)" title="--sf-tertiary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-70)" title="--sf-tertiary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-60)" title="--sf-tertiary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-50)" title="--sf-tertiary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-40)" title="--sf-tertiary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-35)" title="--sf-tertiary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-30)" title="--sf-tertiary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-25)" title="--sf-tertiary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-20)" title="--sf-tertiary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-15)" title="--sf-tertiary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-10)" title="--sf-tertiary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-5)" title="--sf-tertiary-5"></span>
    <code>info</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-98)" title="--sf-info-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-95)" title="--sf-info-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-90)" title="--sf-info-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-85)" title="--sf-info-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-80)" title="--sf-info-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-70)" title="--sf-info-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-60)" title="--sf-info-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-50)" title="--sf-info-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-40)" title="--sf-info-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-35)" title="--sf-info-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-30)" title="--sf-info-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-25)" title="--sf-info-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-20)" title="--sf-info-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-15)" title="--sf-info-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-10)" title="--sf-info-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-5)" title="--sf-info-5"></span>
    <code>success</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-98)" title="--sf-success-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-95)" title="--sf-success-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-90)" title="--sf-success-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-85)" title="--sf-success-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-80)" title="--sf-success-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-70)" title="--sf-success-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-60)" title="--sf-success-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-50)" title="--sf-success-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-40)" title="--sf-success-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-35)" title="--sf-success-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-30)" title="--sf-success-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-25)" title="--sf-success-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-20)" title="--sf-success-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-15)" title="--sf-success-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-10)" title="--sf-success-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-5)" title="--sf-success-5"></span>
    <code>warning</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-98)" title="--sf-warning-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-95)" title="--sf-warning-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-90)" title="--sf-warning-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-85)" title="--sf-warning-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-80)" title="--sf-warning-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-70)" title="--sf-warning-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-60)" title="--sf-warning-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-50)" title="--sf-warning-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-40)" title="--sf-warning-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-35)" title="--sf-warning-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-30)" title="--sf-warning-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-25)" title="--sf-warning-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-20)" title="--sf-warning-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-15)" title="--sf-warning-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-10)" title="--sf-warning-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-5)" title="--sf-warning-5"></span>
    <code>error</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-98)" title="--sf-error-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-95)" title="--sf-error-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-90)" title="--sf-error-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-85)" title="--sf-error-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-80)" title="--sf-error-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-70)" title="--sf-error-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-60)" title="--sf-error-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-50)" title="--sf-error-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-40)" title="--sf-error-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-35)" title="--sf-error-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-30)" title="--sf-error-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-25)" title="--sf-error-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-20)" title="--sf-error-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-15)" title="--sf-error-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-10)" title="--sf-error-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-5)" title="--sf-error-5"></span>
</div>
```
```css
.sf-doc-ramp-grid {
  display: grid;
  grid-template-columns: minmax(4.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}
.sf-doc-ramp-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}
.sf-doc-ramp-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}
.sf-doc-ramp-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

Alle estremità della scala il passo è di 5: per gli sfondi chiari e il testo scuro servono distinzioni più fini. Al centro, dove i colori si usano meno, il passo è di 10.

Le palette usano il modello HCT (tinta, croma e tono). A parità di tono, la luminosità percepita è la stessa in tutte le palette. Ad esempio, `--sf-primary-40` e `--sf-error-40` sono ugualmente chiari: su bianco il tono 40 offre un contrasto simile in entrambe.

Ogni palette di stato usa una [tinta statica](#colori-di-stato-nella-palette-statica). Anche se il colore del marchio diventa rosso, i messaggi informativi conservano il proprio colore e restano distinguibili da quelli di pericolo.

Per i valori delle primitive della tua versione, apri `distr/core/css/core.css` nella distribuzione. In [Tutte le variabili](/it/guide/colour/all-tokens/) trovi i ruoli e gli altri token.

## Nomi delle primitive

```text
--sf-{palette}-{tone}                 colore pieno
--sf-{palette}-{tone}--alfa-{step}  lo stesso colore con opacità {step}%
--sf-{white|black}--alfa-{step}    bianco e nero traslucidi
```

Alcuni esempi sono `--sf-primary-40`, `--sf-neutral-95`, `--sf-primary-50--alfa-12` e `--sf-black--alfa-8`.

I livelli di opacità sono percentuali intere su una [scala comune](/it/guide/colour/transparency/). Le primitive traslucide contengono il valore già calcolato, pronto per il browser. L’opacità viene arrotondata al byte più vicino: il 12% corrisponde a 31 su 255. Nei sorgenti il tono primario 50 al 12% è il colore esadecimale a otto cifre `#0073ed1f`. Il file `core.css` distribuito esprime lo stesso valore come `rgba(0,115,237,0.12157)`.

Solo i toni usati per elementi traslucidi hanno livelli di opacità. Si tratta soprattutto del tono **50** per riempimenti e livelli di stato del tema chiaro e del tono **90** per i livelli di stato del tema scuro. Una primitiva inutilizzata non supera il controllo `alpha-scale`.

## Palette statica

Oltre alle otto palette del tema, il framework offre sedici tinte fisse (decisione C17): `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown` e `gray`. Ognuna ha gli stessi sedici toni e livelli traslucidi, ad esempio `--sf-green-50` e `--sf-green-50--alfa-12`. Il colore del marchio può cambiare senza modificare queste tinte. Ogni stato ne usa una, come illustrato di seguito.

:::example {label="Tinte"}
```html
<div class="sf-doc-palette-grid">
    <span></span><span class="sf-doc-palette-tone">98</span><span class="sf-doc-palette-tone">95</span><span class="sf-doc-palette-tone">90</span><span class="sf-doc-palette-tone">85</span><span class="sf-doc-palette-tone">80</span><span class="sf-doc-palette-tone">70</span><span class="sf-doc-palette-tone">60</span><span class="sf-doc-palette-tone">50</span><span class="sf-doc-palette-tone">40</span><span class="sf-doc-palette-tone">35</span><span class="sf-doc-palette-tone">30</span><span class="sf-doc-palette-tone">25</span><span class="sf-doc-palette-tone">20</span><span class="sf-doc-palette-tone">15</span><span class="sf-doc-palette-tone">10</span><span class="sf-doc-palette-tone">5</span>
    <code>red</code><span class="sf-doc-palette-swatch" style="background: var(--sf-red-98)" title="--sf-red-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-95)" title="--sf-red-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-90)" title="--sf-red-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-85)" title="--sf-red-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-80)" title="--sf-red-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-70)" title="--sf-red-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-60)" title="--sf-red-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-50)" title="--sf-red-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-40)" title="--sf-red-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-35)" title="--sf-red-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-30)" title="--sf-red-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-25)" title="--sf-red-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-20)" title="--sf-red-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-15)" title="--sf-red-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-10)" title="--sf-red-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-5)" title="--sf-red-5"></span>
    <code>orange</code><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-98)" title="--sf-orange-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-95)" title="--sf-orange-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-90)" title="--sf-orange-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-85)" title="--sf-orange-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-80)" title="--sf-orange-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-70)" title="--sf-orange-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-60)" title="--sf-orange-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-50)" title="--sf-orange-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-40)" title="--sf-orange-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-35)" title="--sf-orange-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-30)" title="--sf-orange-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-25)" title="--sf-orange-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-20)" title="--sf-orange-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-15)" title="--sf-orange-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-10)" title="--sf-orange-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-5)" title="--sf-orange-5"></span>
    <code>amber</code><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-98)" title="--sf-amber-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-95)" title="--sf-amber-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-90)" title="--sf-amber-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-85)" title="--sf-amber-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-70)" title="--sf-amber-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-60)" title="--sf-amber-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-50)" title="--sf-amber-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-35)" title="--sf-amber-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-30)" title="--sf-amber-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-25)" title="--sf-amber-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-20)" title="--sf-amber-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-15)" title="--sf-amber-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-10)" title="--sf-amber-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-5)" title="--sf-amber-5"></span>
    <code>yellow</code><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-98)" title="--sf-yellow-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-95)" title="--sf-yellow-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-90)" title="--sf-yellow-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-85)" title="--sf-yellow-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-80)" title="--sf-yellow-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-70)" title="--sf-yellow-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-60)" title="--sf-yellow-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-50)" title="--sf-yellow-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-40)" title="--sf-yellow-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-35)" title="--sf-yellow-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-30)" title="--sf-yellow-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-25)" title="--sf-yellow-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-20)" title="--sf-yellow-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-15)" title="--sf-yellow-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-10)" title="--sf-yellow-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-5)" title="--sf-yellow-5"></span>
    <code>lime</code><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-98)" title="--sf-lime-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-95)" title="--sf-lime-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-90)" title="--sf-lime-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-85)" title="--sf-lime-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-80)" title="--sf-lime-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-70)" title="--sf-lime-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-60)" title="--sf-lime-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-50)" title="--sf-lime-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-40)" title="--sf-lime-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-35)" title="--sf-lime-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-30)" title="--sf-lime-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-25)" title="--sf-lime-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-20)" title="--sf-lime-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-15)" title="--sf-lime-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-10)" title="--sf-lime-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-5)" title="--sf-lime-5"></span>
    <code>green</code><span class="sf-doc-palette-swatch" style="background: var(--sf-green-98)" title="--sf-green-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-95)" title="--sf-green-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-90)" title="--sf-green-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-85)" title="--sf-green-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-80)" title="--sf-green-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-70)" title="--sf-green-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-60)" title="--sf-green-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-50)" title="--sf-green-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-40)" title="--sf-green-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-35)" title="--sf-green-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-30)" title="--sf-green-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-25)" title="--sf-green-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-20)" title="--sf-green-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-15)" title="--sf-green-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-10)" title="--sf-green-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-5)" title="--sf-green-5"></span>
    <code>teal</code><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-98)" title="--sf-teal-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-95)" title="--sf-teal-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-90)" title="--sf-teal-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-85)" title="--sf-teal-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-80)" title="--sf-teal-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-70)" title="--sf-teal-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-60)" title="--sf-teal-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-50)" title="--sf-teal-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-40)" title="--sf-teal-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-35)" title="--sf-teal-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-30)" title="--sf-teal-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-25)" title="--sf-teal-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-20)" title="--sf-teal-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-15)" title="--sf-teal-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-10)" title="--sf-teal-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-5)" title="--sf-teal-5"></span>
    <code>cyan</code><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-98)" title="--sf-cyan-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-95)" title="--sf-cyan-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-90)" title="--sf-cyan-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-85)" title="--sf-cyan-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-80)" title="--sf-cyan-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-70)" title="--sf-cyan-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-60)" title="--sf-cyan-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-50)" title="--sf-cyan-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-40)" title="--sf-cyan-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-35)" title="--sf-cyan-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-30)" title="--sf-cyan-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-25)" title="--sf-cyan-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-20)" title="--sf-cyan-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-15)" title="--sf-cyan-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-10)" title="--sf-cyan-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-5)" title="--sf-cyan-5"></span>
    <code>sky</code><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-98)" title="--sf-sky-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-95)" title="--sf-sky-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-90)" title="--sf-sky-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-85)" title="--sf-sky-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-80)" title="--sf-sky-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-70)" title="--sf-sky-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-60)" title="--sf-sky-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-50)" title="--sf-sky-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-40)" title="--sf-sky-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-35)" title="--sf-sky-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-30)" title="--sf-sky-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-25)" title="--sf-sky-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-20)" title="--sf-sky-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-15)" title="--sf-sky-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-10)" title="--sf-sky-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-5)" title="--sf-sky-5"></span>
    <code>blue</code><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-98)" title="--sf-blue-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-95)" title="--sf-blue-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-90)" title="--sf-blue-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-85)" title="--sf-blue-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-70)" title="--sf-blue-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-60)" title="--sf-blue-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-50)" title="--sf-blue-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-35)" title="--sf-blue-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-30)" title="--sf-blue-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-25)" title="--sf-blue-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-20)" title="--sf-blue-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-15)" title="--sf-blue-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-10)" title="--sf-blue-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-5)" title="--sf-blue-5"></span>
    <code>indigo</code><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-98)" title="--sf-indigo-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-95)" title="--sf-indigo-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-90)" title="--sf-indigo-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-85)" title="--sf-indigo-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-80)" title="--sf-indigo-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-70)" title="--sf-indigo-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-60)" title="--sf-indigo-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-50)" title="--sf-indigo-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-40)" title="--sf-indigo-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-35)" title="--sf-indigo-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-30)" title="--sf-indigo-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-25)" title="--sf-indigo-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-20)" title="--sf-indigo-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-15)" title="--sf-indigo-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-10)" title="--sf-indigo-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-5)" title="--sf-indigo-5"></span>
    <code>violet</code><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-98)" title="--sf-violet-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-95)" title="--sf-violet-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-90)" title="--sf-violet-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-85)" title="--sf-violet-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-80)" title="--sf-violet-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-70)" title="--sf-violet-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-60)" title="--sf-violet-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-50)" title="--sf-violet-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-40)" title="--sf-violet-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-35)" title="--sf-violet-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-30)" title="--sf-violet-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-25)" title="--sf-violet-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-20)" title="--sf-violet-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-15)" title="--sf-violet-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-10)" title="--sf-violet-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-5)" title="--sf-violet-5"></span>
    <code>purple</code><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-98)" title="--sf-purple-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-95)" title="--sf-purple-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-90)" title="--sf-purple-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-85)" title="--sf-purple-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-80)" title="--sf-purple-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-70)" title="--sf-purple-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-60)" title="--sf-purple-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-50)" title="--sf-purple-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-40)" title="--sf-purple-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-35)" title="--sf-purple-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-30)" title="--sf-purple-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-25)" title="--sf-purple-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-20)" title="--sf-purple-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-15)" title="--sf-purple-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-10)" title="--sf-purple-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-5)" title="--sf-purple-5"></span>
    <code>pink</code><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-98)" title="--sf-pink-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-95)" title="--sf-pink-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-90)" title="--sf-pink-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-85)" title="--sf-pink-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-80)" title="--sf-pink-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-70)" title="--sf-pink-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-60)" title="--sf-pink-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-50)" title="--sf-pink-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-40)" title="--sf-pink-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-35)" title="--sf-pink-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-30)" title="--sf-pink-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-25)" title="--sf-pink-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-20)" title="--sf-pink-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-15)" title="--sf-pink-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-10)" title="--sf-pink-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-5)" title="--sf-pink-5"></span>
    <code>brown</code><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-98)" title="--sf-brown-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-95)" title="--sf-brown-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-90)" title="--sf-brown-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-85)" title="--sf-brown-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-80)" title="--sf-brown-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-70)" title="--sf-brown-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-60)" title="--sf-brown-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-50)" title="--sf-brown-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-40)" title="--sf-brown-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-35)" title="--sf-brown-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-30)" title="--sf-brown-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-25)" title="--sf-brown-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-20)" title="--sf-brown-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-15)" title="--sf-brown-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-10)" title="--sf-brown-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-5)" title="--sf-brown-5"></span>
    <code>gray</code><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-98)" title="--sf-gray-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-95)" title="--sf-gray-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-90)" title="--sf-gray-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-85)" title="--sf-gray-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-80)" title="--sf-gray-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-70)" title="--sf-gray-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-60)" title="--sf-gray-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-50)" title="--sf-gray-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-40)" title="--sf-gray-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-35)" title="--sf-gray-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-30)" title="--sf-gray-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-25)" title="--sf-gray-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-20)" title="--sf-gray-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-15)" title="--sf-gray-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-10)" title="--sf-gray-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-5)" title="--sf-gray-5"></span>
</div>
```
```css
.sf-doc-palette-grid {
  display: grid;
  grid-template-columns: minmax(3.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}

.sf-doc-palette-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}

.sf-doc-palette-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-palette-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

### Colori di stato nella palette statica

Ogni ruolo di stato (`--sf-error`, `--sf-warning`, `--sf-success`, `--sf-info` e le relative varianti `-container` e `on-…`) deriva da una tinta statica. Ad esempio, `--sf-error-40` fa riferimento a `var(--sf-red-40)`. I ruoli di stato e di accento usano gli stessi toni. Testo e riempimenti pieni usano il tono 40 nel tema chiaro e 80 in quello scuro. Lo sfondo `-container` usa il tono 50 con opacità del 12% nel tema chiaro e del 24% in quello scuro. Cambia tema per confrontare il ruolo a sinistra con la sua tinta a destra.

:::example {label="Stati e tinte associate"}
```html
<div class="sf-doc-status-grid">
  <span class="sf-doc-status-head">Ruolo</span>
  <span class="sf-doc-status-head">Tinta</span>
  <span class="sf-doc-status-head">Ruolo, toni 40 e 80 e contenitore</span>

  <code>error</code>
  <code>red</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-error)" title="--sf-error"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-40)" title="--sf-red-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-80)" title="--sf-red-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-error-container); color: var(--sf-on-error-container)">Errore</span></span>

  <code>warning</code>
  <code>amber</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-warning)" title="--sf-warning"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-warning-container); color: var(--sf-on-warning-container)">Avviso</span></span>

  <code>success</code>
  <code>green</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-success)" title="--sf-success"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-40)" title="--sf-green-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-80)" title="--sf-green-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-success-container); color: var(--sf-on-success-container)">Successo</span></span>

  <code>info</code>
  <code>blue</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-info)" title="--sf-info"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-info-container); color: var(--sf-on-info-container)">Informazione</span></span>
</div>
```
```css
.sf-doc-status-grid {
  display: grid;
  grid-template-columns: max-content max-content minmax(0, 1fr);
  gap: var(--sf-space-1\/2) var(--sf-space-1);
  align-items: center;
}

.sf-doc-status-head,
.sf-doc-status-note {
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-status-note {
  display: block;
  max-inline-size: var(--sf-e4);
}

.sf-doc-status-tones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sf-space-1\/4);
}

.sf-doc-status-swatch {
  inline-size: var(--sf-space-3);
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}

.sf-doc-status-chip {
  margin-inline-start: var(--sf-space-1\/2);
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
}
```
:::

Il primo campione di ogni riga mostra il ruolo. I due successivi mostrano i toni 40 e 80 della tinta. Il ruolo coincide con il secondo campione nel tema chiaro e con il terzo nel tema scuro. Il ruolo informativo usa `blue`.

Usa una tinta per nome quando un componente richiede un colore specifico. La classe `sf-hue-{name}` accetta qualsiasi tinta statica e anche `primary`, `secondary` e `tertiary`. Imposta `--sf-hue`, `--sf-on-hue`, `--sf-hue-container` (incluse le varianti `-hover` e `-active`), `--sf-on-hue-container`, `--sf-on-hue-container-graphic` e `--sf-hue-outline` per entrambi i temi. Le iniziali degli [avatar](/it/smart/content/avatar/) usano questi ruoli. Cambia tema per vedere come variano i toni dei campioni.

:::example {label="Ruoli delle tinte"}
```html
<div class="sf-doc-hue-grid">
    <span class="sf-hue-red sf-doc-hue-chip">red</span>
    <span class="sf-hue-orange sf-doc-hue-chip">orange</span>
    <span class="sf-hue-amber sf-doc-hue-chip">amber</span>
    <span class="sf-hue-yellow sf-doc-hue-chip">yellow</span>
    <span class="sf-hue-lime sf-doc-hue-chip">lime</span>
    <span class="sf-hue-green sf-doc-hue-chip">green</span>
    <span class="sf-hue-teal sf-doc-hue-chip">teal</span>
    <span class="sf-hue-cyan sf-doc-hue-chip">cyan</span>
    <span class="sf-hue-sky sf-doc-hue-chip">sky</span>
    <span class="sf-hue-blue sf-doc-hue-chip">blue</span>
    <span class="sf-hue-indigo sf-doc-hue-chip">indigo</span>
    <span class="sf-hue-violet sf-doc-hue-chip">violet</span>
    <span class="sf-hue-purple sf-doc-hue-chip">purple</span>
    <span class="sf-hue-pink sf-doc-hue-chip">pink</span>
    <span class="sf-hue-brown sf-doc-hue-chip">brown</span>
    <span class="sf-hue-gray sf-doc-hue-chip">gray</span>
</div>
```
```css
.sf-doc-hue-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sf-space-1\/2);
}

.sf-doc-hue-chip {
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
  background: var(--sf-hue-container);
  color: var(--sf-on-hue-container);
}
```
:::

## Le primitive sono indipendenti dal tema

Una primitiva identifica un colore. `--sf-primary-40` ha lo stesso valore in entrambi i temi. I [ruoli di colore](/it/guide/colour/colour-roles/) scelgono il tono per ciascun tema. L’accento primario usa il tono 40 nel tema chiaro e 80 in quello scuro.

Usare direttamente una primitiva negli stili dell’interfaccia è quasi sempre un errore. Un elemento con colore `--sf-primary-40` rimarrà blu scuro su uno sfondo quasi nero nel tema scuro.

## Toni, opacità e ruoli

I ruoli attingono a tre fonti.

- I **sedici toni** di ciascuna palette, insieme al bianco e al nero, forniscono i colori del testo, delle linee e dei riempimenti pieni.
- **Undici [livelli di opacità](/it/guide/colour/transparency/)** in tre famiglie coprono gli stati al passaggio del puntatore, di selezione e di pressione, gli sfondi e le linee. I livelli di stato usano 4, 8 e 12%, i riempimenti 12–32% e i tratti 48, 64 e 80%.
- La **[palette statica](#palette-statica)** fornisce tinte indipendenti dal tema.

Non occorrono altri toni. La palette neutra riprende la tinta del tema, `gray` è un grigio puro e `brown` una tinta calda e tenue.

### Toni per ruolo

| Ruolo | Tema chiaro | Tema scuro |
|:---|:---|:---|
| Pagina `--sf-surface-page` | Bianco | `neutral-5` |
| Area `--sf-surface-area` | `neutral-98` | `neutral-10` |
| Scheda, superficie rialzata, sovrapposta e annidata | Bianco, con ombre diverse per livello | Rispettivamente `neutral-15`, `neutral-20`, `neutral-25` e `neutral-30` |
| Superficie inversa `--sf-surface-inverse` | `neutral-20` | `neutral-90` |
| Testo principale `--sf-on-surface` | `neutral-10` | `neutral-90` |
| Testo secondario `--sf-on-surface-variant` | `neutral-40` | `neutral-60` per impostazione predefinita, 70 sulle superfici rialzate e sovrapposte, 80 su quelle annidate |
| Testo e riempimenti pieni di accento e di stato | Tono 40 | Tono 80 |
| Accento al passaggio del puntatore e alla pressione | Toni 35 e 30 | Toni 85 e 90 |
| Testo su accento `--sf-on-primary` | Bianco | `primary-20` |
| Contenitore di accento `--sf-primary-container` | `primary-50` al 12% | `primary-50` al 24% |
| Testo su contenitore di accento `--sf-on-primary-container` | `primary-10` | `primary-90` |
| Passaggio del puntatore, selezione e pressione | `neutral-50` al 4, 8 e 12% | `neutral-90` al 4, 8 e 12% |
| Contorno `--sf-outline` | `neutral-50` all’80% | `neutral-90` al 48% |
| Contorno tenue `--sf-outline-variant` | `neutral-50` al 24% | `neutral-90` al 24% |

Sullo sfondo principale il testo ha un rapporto di contrasto di 17,2:1 nel tema chiaro e 14,7:1 in quello scuro. Il testo di accento raggiunge rispettivamente circa 6,5:1 e 11:1.

### Sfondi traslucidi e stati

Contenitori e stati al passaggio del puntatore, di selezione e di pressione usano colori traslucidi. Su bianco, `neutral-50` al 4, 8, 12, 16 e 20% produce luminosità di 98, 96, 94, 92 e 91. Sulla pagina scura, `neutral-90` all’8, 12, 16 e 20% produce 13, 17, 21 e 25.

Uno strato traslucido si fonde con la superficie sottostante e distingue lo stesso stato su una scheda bianca, su un pannello scuro o su un’intestazione colorata.

### Quando usare un colore pieno

- Il **testo** usa toni pieni. Fa eccezione il testo disabilitato, che usa `--sf-on-surface-disabled` ed è esente dai requisiti di contrasto.
- **Quando sotto un elemento scorre del contenuto**, sovrapponi lo strato traslucido al colore pieno della superficie locale, `--sf-surface-place`. È il caso di una colonna fissa, dell’anello attorno a un avatar o a un badge e di un elemento sopra un’immagine. Ogni superficie opaca dichiara il proprio colore, riutilizzabile da badge, avatar, caselle di controllo, interruttori e cursori. Vedi [Abbinare i ritagli alla superficie](/it/guide/colour/surfaces/#superficie-sotto-un-ritaglio).

## Sostituire una palette

Il [campo del colore del marchio](/it/smart/forms/color/#colore-del-marchio) genera le palette del tema da un unico colore. L’evento `change` restituisce in `detail.css` una sola regola CSS da aggiungere al foglio di stile del progetto. L’algoritmo è descritto in [Generare palette da un colore](#generare-palette-da-un-colore).

Per impostare manualmente una palette, ridefinisci i suoi toni nel [livello del progetto](/it/guide/colour/cascade-layers/#come-sovrascrivere-i-valori). I ruoli fanno riferimento alle primitive tramite `var()` ed entrambi i temi recepiscono i nuovi valori.

```css
@layer project {
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }
}
```

L’esempio mostra due dei toni da sostituire.

I ruoli `primary` rimandano alle primitive elencate di seguito in `core.css`. I componenti usano questi ruoli, quindi una modifica alle primitive si propaga a tutti i componenti interessati.

| Tipo | Primitive |
|:---|:---|
| Toni | `--sf-primary-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| Livelli di opacità per il tono 50 | `--sf-primary-50--alfa-4`, `-8`, `-12`, `-16`, `-20`, `-24`, `-28`, `-32` |
| Livelli di opacità per il tono 90 | `--sf-primary-90--alfa-4`, `-8`, `-12`, `-24` |

I ruoli `info` usano meno livelli.

| Tipo | Primitive |
|:---|:---|
| Toni | `--sf-info-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| Livelli di opacità per il tono 50 | `--sf-info-50--alfa-12`, `-16`, `-20`, `-24`, `-28`, `-32` |

La palette `info` non contiene `--sf-info-50--alfa-4`, `-8` né livelli traslucidi per il tono 90.

La palette dichiara anche `-5`, `-15`, `-25`, `-70`, `-95` e `-98`. I ruoli non vi fanno riferimento, ma puoi sostituirli per completezza.

### Generare palette da un colore

SIMAI Framework usa il modello HCT di `material-color-utilities` di Google. Ogni palette ha una tinta e un croma con sedici toni di luminosità da 98 a 5. Il generatore di temi e le funzioni `SF.ThemePalette` usano la tinta e il croma di partenza come segue.

| Palette | Tinta | Croma |
|:---|:---|:---|
| `primary` | Tinta di partenza | Croma di partenza |
| `secondary` | Tinta di partenza | 20 |
| `tertiary` | Tinta di partenza + 60 | 40 |
| `neutral` | Tinta di partenza | 5 |
| `error` | 25 | 85 |
| `warning` | 60 | 60 |
| `success` | 145 | 65 |
| `info` | 265,1 | 58,6 |

Le palette di stato `error`, `warning`, `success` e `info` usano rispettivamente le tinte fisse `red`, `amber`, `green` e `blue`. Il colore scelto cambia solo `primary`, `secondary`, `tertiary` e `neutral`. Le coordinate HCT di `#005bbe` determinano tinta e croma per `blue` e `info`: tinta 265,1 e croma 58,5, arrotondato a 58,6 perché il tono 40 corrisponda esattamente a `#005bbe`. I messaggi informativi rimangono quindi blu qualunque sia il colore del marchio. Per `primary` il generatore porta a 85 il croma di `#005bbe`. Le due palette coincidono al tono 40 e divergono agli altri toni.

Il generatore interpreta il colore del framework `#005bbe` come tinta 265 e croma 85, riproducendo le primitive distribuite. Quando il colore di partenza raggiunge il croma massimo consentito dalla sua tinta a quella luminosità, come può accadere con colori di marchio scuri o chiari, usa un croma di palette di almeno 85. Altrimenti usa quello del colore iniziale. Per specificare direttamente tinta e croma, usa i campi di regolazione fine del generatore o `themeFromHct({hue, chroma})`.

Il generatore produce anche i livelli di opacità che il nucleo deriva da ciascun tono (`--sf-<palette>-<tone>--alfa-<step>`, elencati in `SF.ThemePalette.THEME_ALPHA`). I riempimenti `*-container` e gli sfondi al passaggio del puntatore e alla selezione seguono così il nuovo colore. Con il colore del framework si riproducono anche tutti i livelli di opacità distribuiti.

### Creare una palette

Puoi usare un altro strumento HCT, ad esempio `TonalPalette` di `@material/material-color-utilities`. Per ottenere il tono 40 usa `TonalPalette.fromHueAndChroma(hue, chroma).tone(40)`.

1. Ricava la tinta e il croma del colore del marchio.
2. Genera i toni 98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10 e 5. Il tono HCT è la luminosità indicata nel nome della primitiva.
3. Per ciascun livello di opacità usato da un ruolo, aggiungi il byte dell’opacità al valore esadecimale del tono. Calcola `round(step × 255 / 100)` e converti il risultato in esadecimale. Per il tono 50 (`#0073ed`), il 12% dà `#0073ed1f` (31 corrisponde a `1f` in esadecimale) e il 4% dà `#0073ed0a`.
4. Controlla il contrasto delle coppie di ruoli riportate di seguito.

### Contrasto in una palette personalizzata

I numeri dei toni associati ai ruoli sono fissi. Per ogni coppia i toni sostitutivi devono soddisfare gli stessi requisiti di contrasto dei toni predefiniti. La tabella usa `primary` come esempio di palette di accento.

| Coppia | Tema | Contrasto minimo |
|:---|:---|:---|
| Bianco (`--sf-on-primary`) sul tono 40 (`--sf-primary`) | Chiaro | 4,5:1 |
| Tono 40 (testo di accento) su bianco (`--sf-surface-page`) | Chiaro | 4,5:1 |
| Tono 20 (`--sf-on-primary`) sul tono 80 (`--sf-primary`) | Scuro | 4,5:1 |
| Tono 80 (testo di accento) su `--sf-neutral-5` (`--sf-surface-page`) | Scuro | 4,5:1 |
| Tono 50 (anello di focus o bordo colorato) su bianco | Chiaro | 3:1 |

La distribuzione predefinita usa i seguenti valori per le coppie indicate.

| Primitiva | Valore |
|:---|:---|
| `--sf-white` (superficie del tema chiaro) | `#ffffff` |
| `--sf-neutral-5` (superficie del tema scuro) | `#0f1115` |
| `--sf-primary-20` | `#002f67` |
| `--sf-primary-40` | `#005bbe` |
| `--sf-primary-50` | `#0073ed` |
| `--sf-primary-80` | `#acc7ff` |

Nella palette predefinita il bianco sul tono 40 dà circa 6,5:1, il tono 20 sul tono 80 circa 7,7:1 e il tono 80 su `--sf-neutral-5` circa 11:1. Se una coppia non raggiunge la soglia, modifica il tono della palette: scurisci il tono 40 o schiarisci il tono 80. La definizione del ruolo può restare invariata. Per le soglie vedi [Contrasto](/it/guide/colour/contrast/).

I contratti di contrasto, tra cui `control-boundary` e `elevation-text`, sono test inclusi nei sorgenti del framework. La distribuzione non li include. Per verificare le stesse coppie nella palette del progetto, usa uno strumento di verifica del contrasto WCAG.

### Regole di sostituzione

- Ridefinisci **ogni** tono della palette usato da un ruolo, compresi i suoi livelli di opacità. I ruoli che utilizzano valori omessi conservano i colori originali.
- Genera l’intera palette con HCT per mantenere coerente la scala tonale.
- Le palette sono indipendenti. Le primitive `--sf-info-*` fanno riferimento ai toni delle tinte statiche. Sostituire `primary` lascia invariati `info`, `secondary` e `tertiary`. Per adeguare al marchio anche il colore informativo, ridefinisci `info`.

## Vedi anche

- [Ruoli di colore](/it/guide/colour/colour-roles/) indica quali ruoli fanno riferimento alle primitive.
- [Opacità](/it/guide/colour/transparency/) descrive la scala di opacità.
- [Contrasto](/it/guide/colour/contrast/) elenca le soglie di contrasto.
- [Temi personalizzati del progetto](/it/guide/colour/themes/#tema-personalizzato-del-progetto) mostra come usare ruoli e primitive nel CSS del progetto.
