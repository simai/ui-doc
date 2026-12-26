---
title: "Couleurs primitives et palettes"
description: "Découvrez les couleurs primitives des palettes, leurs tons et leur utilisation dans SIMAI Framework."
---

# Couleurs primitives et palettes

Les primitifs de couleur définissent les couleurs individuelles dans chaque palette. Changez la couleur de la marque à ce niveau et les rôles et les composants prennent automatiquement les nouvelles valeurs.

## Palettes et tons

Un **palette** contient des tons d'une couleur, du plus clair au plus sombre. SIMAI Framework a huit palettes.

| Groupe | Palettes |
|:---|:---|
| Neutre | `neutral` |
| Accent | `primary`, `secondary`, `tertiary` |
| État | `info`, `success`, `warning`, `error` utilisent chacun une teinte de la [palette statique](#couleurs-d-état-dans-la-palette-statique) |

Trois couleurs de base n'ont pas d'échelle de ton: `--sf-white`, `--sf-black` et `--sf-transparent`.

Le [palette statique](#palette-statique) fournit encore seize teintes qui restent les mêmes dans les différents thèmes.

Chaque palette a seize tons: **98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5**. **Tone** mesure la légèreté. Ton 98 est presque blanc et ton 5 est presque noir. Utilisez blanc et noir pour les tons 100 et 0.

Le graphique montre les seize tons de chaque palette. Passez sur une montre pour voir le nom primitif.

:::example {label="Palettes et tons"}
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

L'échelle utilise des étapes plus petites de 5 près des extrémités, où les fonds de lumière et le texte sombre ont besoin de distinctions plus fines. Au milieu, où les couleurs voient moins d'utilisation, l'étape est 10.

Les palettes utilisent le modèle HCT (hue, chroma, ton). Un ton donné a la même légèreté perçue sur les palettes . Par exemple , `--sf-primary-40` et `--sf-error-40` sont également légers , donc ton 40 sur blanc donne un contraste comparable dans l'une ou l'autre palette .

Chaque palette d'état utilise un [teinte statique](#couleurs-d-état-dans-la-palette-statique). Si la couleur de la marque change en rouge, les messages d'information gardent leur propre couleur et restent visuellement distincts des messages de danger.

Pour trouver des valeurs primitives pour votre version, ouvrez `distr/core/css/core.css` dans la distribution. [Toutes les variables](/fr/guide/colour/all-tokens/) liste les rôles et autres jetons.

## Nommage des primitives

```text
--sf-{palette}-{tone}                 couleur opaque
--sf-{palette}-{tone}--alfa-{step}  même couleur avec une opacité de {step} %
--sf-{white|black}--alfa-{step}    blanc et noir translucides
```

Les exemples incluent `--sf-primary-40`, `--sf-neutral-95`, `--sf-primary-50--alfa-12` et `--sf-black--alfa-8`.

Les étapes d'opacité sont des pourcentages entiers sur un [échelle partagée](/fr/guide/colour/transparency/). Les primitifs translucides stockent la valeur calculée pour que le navigateur puisse l'utiliser directement. Chaque opacité arronde au octet le plus proche: 12 % est 31 sur 255. Dans la source de framework, le ton primaire 50 à 12 % d'opacité est la couleur hexagonale à huit chiffres `#0073ed1f`. Le `core.css` distribué exprime la même couleur que `rgba(0,115,237,0.12157)`.

Seuls les tons utilisés dans les éléments translucides ont une échelle d’opacité. Il s’agit principalement du ton **50** pour les fonds et les calques d’état du thème clair, et du ton **90** pour ceux du thème sombre. Une primitive inutilisée fait échouer la vérification du contrat `alpha-scale`.

## Palette statique

À côté des huit palettes thématiques, le cadre fournit seize teintes fixes (décision C17): `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, et `gray`. Chacun utilise les mêmes seize tonalités et supporte des étapes translucides, telles que `--sf-green-50` et `--sf-green-50--alfa-12`. Changer la couleur de la marque laisse ces teintes intactes. Chaque état utilise l'une d'entre elles, comme montré ci-dessous.

:::example {label="Huiles"}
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

### Couleurs d'état dans la palette statique

Chaque rôle de statut (`--sf-error`, `--sf-warning`, `--sf-success`, `--sf-info`, et leurs variantes `-container` et `on-…` ) tire d'une teinte statique. Par exemple, `--sf-error-40` références `var(--sf-red-40)`. Statut et accent rôles utilisent les mêmes tons. Texte et remplissages solides utilisent le ton 40 dans le thème de lumière et 80 dans le thème de foncé. Le fond `-container` utilise le ton 50 à 12 % opacité dans le thème de lumière et 24 % dans le thème de foncé.

:::example {label="Statuts et teintes"}
```html
<div class="sf-doc-status-grid">
  <span class="sf-doc-status-head">Rôle</span>
  <span class="sf-doc-status-head">Teinte</span>
  <span class="sf-doc-status-head">Rôle, tonalités 40 et 80 et conteneur</span>

  <code>error</code>
  <code>red</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-error)" title="--sf-error"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-40)" title="--sf-red-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-80)" title="--sf-red-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-error-container); color: var(--sf-on-error-container)">Erreur</span></span>

  <code>warning</code>
  <code>amber</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-warning)" title="--sf-warning"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-warning-container); color: var(--sf-on-warning-container)">Avertissement</span></span>

  <code>success</code>
  <code>green</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-success)" title="--sf-success"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-40)" title="--sf-green-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-80)" title="--sf-green-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-success-container); color: var(--sf-on-success-container)">Succès</span></span>

  <code>info</code>
  <code>blue</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-info)" title="--sf-info"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-info-container); color: var(--sf-on-info-container)">Informations</span></span>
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

La première montre dans chaque rangée montre le rôle. Les deux suivantes montrent des tonalités 40 et 80 de sa teinte. Le rôle correspond à la deuxième montre dans le thème clair et la troisième dans le thème sombre. Le rôle information utilise `blue`.

Utiliser une teinte nommée lorsqu'un composant a besoin d'une couleur spécifique. La classe `sf-hue-{name}` accepte toute teinte statique ainsi que `primary`, `secondary`, et `tertiary`. Il définit `--sf-hue`, `--sf-on-hue`, `--sf-hue-container` (y compris `-hover` et `-active` ), `--sf-on-hue-container`, `--sf-on-hue-container-graphic` et `--sf-hue-outline` pour les deux thèmes. Les initiales [Avatar](/fr/smart/content/avatar/) utilisent ces rôles.

:::example {label="Rôles teintés"}
```html
<div class="sf-doc-hue-grid">
    <span class="sf-hue-red sf-doc-hue-chip">rouge</span>
    <span class="sf-hue-orange sf-doc-hue-chip">orange</span>
    <span class="sf-hue-amber sf-doc-hue-chip">ambre</span>
    <span class="sf-hue-yellow sf-doc-hue-chip">jaune</span>
    <span class="sf-hue-lime sf-doc-hue-chip">chaux</span>
    <span class="sf-hue-green sf-doc-hue-chip">vert</span>
    <span class="sf-hue-teal sf-doc-hue-chip">l'eau</span>
    <span class="sf-hue-cyan sf-doc-hue-chip">cyan</span>
    <span class="sf-hue-sky sf-doc-hue-chip">ciel</span>
    <span class="sf-hue-blue sf-doc-hue-chip">bleu</span>
    <span class="sf-hue-indigo sf-doc-hue-chip">L'indicatif est le suivant:</span>
    <span class="sf-hue-violet sf-doc-hue-chip">violet</span>
    <span class="sf-hue-purple sf-doc-hue-chip">violet</span>
    <span class="sf-hue-pink sf-doc-hue-chip">rose</span>
    <span class="sf-hue-brown sf-doc-hue-chip">brun</span>
    <span class="sf-hue-gray sf-doc-hue-chip">gris</span>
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

## Les primitives sont indépendantes du thème

Un primitif identifie une couleur. `--sf-primary-40` a la même valeur dans les deux thèmes. [Rôles des couleurs](/fr/guide/colour/colour-roles/) sélectionner le ton pour chaque thème. L'accent primaire utilise le ton 40 dans le thème de lumière et le ton 80 dans le thème sombre.

Utiliser un primitif directement dans les styles d'interface utilisateur est presque toujours une erreur. Un élément de style `--sf-primary-40` reste bleu foncé contre un fond presque noir dans le thème sombre.

## Tons, opacité et rôles

Les rôles s'appuient sur trois sources :

- Les **seize tons** de chaque palette, plus blanc et noir, fournissent des couleurs de texte, des lignes et des remplissages solides.
- **Eleven [opacité des étapes](/fr/guide/colour/transparency/) ** dans trois familles fournit hover, la sélection, et les états pressés, fonds et lignes. Les couches d'état utilisent 4, 8 et 12 %, les remplissages utilisent 12 à 32 %, et les traits utilisent 48, 64 et 80 %.
- Le ** [palette statique](#palette-statique) ** fournit des teintes qui restent les mêmes dans les différents thèmes.

La palette neutre prend la teinte du thème, `gray` fournit un gris pur, et `brown` fournit une teinte chaude et muette.

### Tons par rôle

| Rôle | Thème clair | Thème sombre |
|:---|:---|:---|
| Page `--sf-surface-page` | Blanc | `neutral-5` |
| Zone `--sf-surface-area` | `neutral-98` | `neutral-10` |
| Carte, en hauteur, flottante, nichée | Blanc, avec des ombres pour distinguer les niveaux | `neutral-15`, `neutral-20`, `neutral-25`, `neutral-30`, respectivement |
| Surface inverse `--sf-surface-inverse` | `neutral-20` | `neutral-90` |
| Texte primaire `--sf-on-surface` | `neutral-10` | `neutral-90` |
| Texte secondaire `--sf-on-surface-variant` | `neutral-40` | `neutral-60` par défaut, 70 sur surfaces élevées et flottantes, 80 sur surfaces nichées |
| Texte de l ' accent et de l ' état et remplissage solide | Ton 40 | Ton 80 |
| Accent hover et états pressés | Tons 35 et 30 | Tons 85 et 90 |
| Texte sur un accent `--sf-on-primary` | Blanc | `primary-20` |
| Conteneur d ' accent `--sf-primary-container` | `primary-50` à 12 % | `primary-50` à 24 % |
| Texte sur un contenant d'accent `--sf-on-primary-container` | `primary-10` | `primary-90` |
| Hover, sélection, presser | `neutral-50` à 4, 8 et 12 % | `neutral-90` à 4, 8 et 12 % |
| Aperçu `--sf-outline` | `neutral-50` à 80 % | `neutral-90` à 48 % |
| Contour subtil `--sf-outline-variant` | `neutral-50` à 24 % | `neutral-90` à 24 % |

Sur le fond principal, le texte primaire a un rapport de contraste de 17,2:1 dans le thème lumineux et 14,7:1 dans le thème obscur. Le texte accent atteint 6,5:1 et 11:1 respectivement.

### Couleurs translucides et états

Sur le blanc, `neutral-50` à 4, 8, 12, 16 et 20 % d'opacité produit des valeurs de légèreté de 98, 96, 94, 92 et 91. Sur la surface sombre de la page, `neutral-90` à 8, 12, 16 et 20 % produit 13, 17, 21 et 25.

Une couche translucide se mélange avec la surface sous elle. La même couche peut distinguer un état sur une carte blanche, un panneau sombre, ou un en-tête coloré.

### Quand utiliser une couleur opaque

- **Text** utilise des tons solides. Le texte désactivé est l'exception. Il utilise `--sf-on-surface-disabled` et est exempté des exigences de contraste.
- **Lorsque le contenu se déplace sous un élément**, placez la couche translucide sur la couleur de surface locale solide, `--sf-surface-place`. Des exemples incluent une colonne de table collante, un anneau autour d'un avatar ou badge, et un élément sur une image. Chaque surface opaque déclare sa propre couleur, que les badges, avatars, cases à cocher, interrupteurs et curseurs peuvent réutiliser. Voir [Adapter les découpes à leur surface](/fr/guide/colour/surfaces/#adapter-les-découpes-à-leur-surface).

## Remplacer une palette

Le [champ de couleur de la marque](/fr/smart/forms/color/#couleur-de-la-marque) génère des palettes de thèmes à partir d'une couleur. L'événement `change` retourne une seule règle CSS dans `detail.css`. Ajoutez-le à votre feuille de style de projet. Voir [Générer des palettes à partir d'une couleur](#générer-des-palettes-à-partir-d-une-couleur) pour l'algorithme.

Pour configurer une palette manuellement, surpassez ses tons dans le [calque projet](/fr/guide/colour/cascade-layers/#remplacer-les-valeurs-du-framework). Rôles de référence primitifs à travers `var()`, donc les deux thèmes prennent les nouvelles valeurs :

```css
@layer project {
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }
}
```

Cet exemple montre deux des tonalités que vous devez remplacer.

Les rôles `primary` font référence aux primitifs suivants dans `core.css`. Les composants utilisent ces rôles, donc changer les primitifs met à jour chaque composant qui les consomme.

| Type | Primitifs |
|:---|:---|
| Tons | `--sf-primary-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| Étapes d'opacité pour le ton 50 | `--sf-primary-50--alfa-4`, `-8`, `-12`, `-16`, `-20`, `-24`, `-28`, `-32` |
| Étapes d'opacité pour le ton 90 | `--sf-primary-90--alfa-4`, `-8`, `-12`, `-24` |

Les rôles `info` utilisent moins de étapes.

| Type | Primitifs |
|:---|:---|
| Tons | `--sf-info-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| Étapes d'opacité pour le ton 50 | `--sf-info-50--alfa-12`, `-16`, `-20`, `-24`, `-28`, `-32` |

La palette `info` n'a pas de `--sf-info-50--alfa-4`, `-8`, ou de ton translucide 90 étapes.

La palette déclare également `-5`, `-15`, `-25`, `-70`, `-95`, et `-98`. Les rôles ne font pas référence à eux, mais vous pouvez les remplacer pour l'intégralité.

### Générer des palettes à partir d'une couleur

SIMAI Framework utilise le modèle de couleur HCT de `material-color-utilities` de Google . Chaque palette a une teinte et une chrome, avec seize tons allant de la légèreté de 98 à 5. Le constructeur de thème et les fonctions `SF.ThemePalette` utilisent la teinte et la chrome de base de la couleur comme suit :

| Palette | Teinte | Chrome |
|:---|:---|:---|
| `primary` | Tonalité d'entrée | Chrome d'entrée |
| `secondary` | Tonalité d'entrée | 20 |
| `tertiary` | Couleur d'entrée + 60 | 40 |
| `neutral` | Tonalité d'entrée | 5 |
| `error` | 25 | 85 |
| `warning` | 60 | 60 |
| `success` | 145 | 65 |
| `info` | 265.1 | 58.6 |

Les palettes d'état `error`, `warning`, `success`, et `info` utilisent les teintes fixes statiques `red`, `amber`, `green`, et `blue`, respectivement . La couleur choisie change uniquement `primary`, `secondary`, `tertiary`, et `neutral`. Les coordonnées HCT de `#005bbe` fournissent la teinte et la chroma pour `blue` et `info` : teinte 265.1 et chroma 58.5, arrondis jusqu'à 58.6 ton 40 est exactement `#005bbe`. Les messages d'information restent donc bleus avec n'importe quelle couleur de marque. Pour `primary`, le générateur soulève la chroma de `#005bbe` à 85. Les deux palettes correspondent au ton 40 et divers à d'autres tons.

Le générateur interprète la couleur de framework `#005bbe` comme couleur 265 et chroma 85, reproduisant les primitifs distribués. Lorsque la couleur d'entrée atteint la chrome maximale son teinte permet à sa légèreté, comme cela peut se produire avec les couleurs de marque sombre ou lumière, le générateur utilise une chrome de palette d'au moins 85. Sinon, il utilise la chrome de la couleur d'entrée. Pour spécifier la teinte et la chrome directement, utiliser les champs de réglage fin du générateur ou `themeFromHct({hue, chroma})`.

Le générateur écrit également les étapes d'opacité que le noyau tire de chaque ton ( `--sf-<palette>-<tone>--alfa-<step>`, listé dans `SF.ThemePalette.THEME_ALPHA` ). Cela permet à `*-container` remplit et sauve et les fonds de sélection suivent la nouvelle couleur . En utilisant la couleur framework reproduit également chaque étape d'opacité distribuée .

### Construire une palette

Vous pouvez utiliser un autre outil HCT, tel que `TonalPalette` de `@material/material-color-utilities`. Par exemple, `TonalPalette.fromHueAndChroma(hue, chroma).tone(40)` retourne ton 40.

1. Obtenez la teinte et la chrome de la couleur de la marque.
2. Générer des tonalités 98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, et 5. Le ton HCT est la légèreté dans le nom primitif.
3. Pour chaque étape d'opacité utilisée par un rôle, ajoutez l'octet d'opacité à la valeur hexagonale du ton. Calculez `round(step × 255 / 100)` et convertissez-le en hexagonale. Pour le ton 50 ( `#0073ed` ), 12 % donne `#0073ed1f` (31 est `1f` en hexagonale) et 4 % donne `#0073ed0a`.
4. Vérifiez le contraste des paires de rôles ci-dessous.

### Contraste dans une palette personnalisée

Les rôles utilisent des nombres de tons fixes. Chaque ton de remplacement doit satisfaire aux mêmes exigences de contraste que la valeur par défaut pour chaque appariement. Le tableau utilise `primary` comme exemple de palette d'accents.

| Paire | Thème | Contraste minimal |
|:---|:---|:---|
| Blanc ( `--sf-on-primary` ) sur ton 40 ( `--sf-primary` ) | Clair | 4,5:1 |
| Tone 40 (texte intensif) sur blanc ( `--sf-surface-page` ) | Clair | 4,5:1 |
| Tone 20 ( `--sf-on-primary` ) sur ton 80 ( `--sf-primary` ) | Noir | 4,5:1 |
| Tone 80 (texte positif) sur `--sf-neutral-5` ( `--sf-surface-page` ) | Noir | 4,5:1 |
| Ton 50 (anneau de focalisation ou bordure colorée) sur blanc | Clair | 3:1 |

La distribution par défaut utilise ces valeurs pour les paires ci-dessus :

| Primitifs | Valeur |
|:---|:---|
| `--sf-white` (surface thématique lumineuse) | `#ffffff` |
| `--sf-neutral-5` (surface du thème sombre) | `#0f1115` |
| `--sf-primary-20` | `#002f67` |
| `--sf-primary-40` | `#005bbe` |
| `--sf-primary-50` | `#0073ed` |
| `--sf-primary-80` | `#acc7ff` |

Dans la palette par défaut, blanc sur ton 40 donne environ 6,5:1, ton 20 sur ton 80 donne environ 7,7:1, et ton 80 sur `--sf-neutral-5` donne environ 11:1. Si une paire tombe à court, ajuster le ton de palette : ton foncé 40 ou ton clair 80. Le rôle peut garder sa définition. Voir [Contraste](/fr/guide/colour/contrast/) pour les seuils.

Les contrats de contraste, y compris `control-boundary` et `elevation-text`, sont des tests dans la source de framework. La distribution les omet. Utilisez un contrôleur de contraste WCAG pour tester les mêmes paires dans votre palette de projet.

### Règles de remplacement

- Surpasser **tout ton** qu'un rôle utilise dans la palette, ainsi que ses étapes d'opacité. Tout rôle omis conserve ses couleurs d'origine.
- Générez la palette entière avec HCT pour maintenir l'échelle de tons cohérente.
- Les primitifs `--sf-info-*` font référence à des tonalités statiques. Remplacer `primary` par `info`, `secondary`, et `tertiary` inchangé. Pour que la couleur d'information suive la marque, surpassez aussi `info`.

## Voir aussi

- [Rôles des couleurs](/fr/guide/colour/colour-roles/) explique quels rôles de référence primitifs.
- [Opacité](/fr/guide/colour/transparency/) décrit l'échelle d'opacité.
- [Contraste](/fr/guide/colour/contrast/) énumère les seuils de contraste.
- [Thèmes propres au projet](/fr/guide/colour/themes/#thèmes-propres-au-projet) montre comment utiliser les rôles et les primitifs dans le projet CSS.
