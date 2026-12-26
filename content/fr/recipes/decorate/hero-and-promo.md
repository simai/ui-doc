---
title: "Bandeau d’accueil et offre promotionnelle"
description: "Présentez votre site et son action principale dès le premier écran. Découvrez aussi comment intégrer une offre promotionnelle à la page et rendre lisible la légende d’une photo."
---

# Bandeau d’accueil et offre promotionnelle

Le bandeau d’accueil explique ce que propose le site et invite à une action précise. Prévoyez un grand titre, une idée principale, deux boutons et un motif discret en arrière-plan. À l’intérieur de la page, un seul encart suffit pour présenter une offre. Réservez ce traitement aux sites web. Les interfaces d’administration et les formulaires demandent une présentation plus sobre.

## Exemple

L’exemple reprend le bandeau d’accueil de simai.io et l’offre affichée juste en dessous. Activez le style strict pour retirer le motif et le dégradé du texte tout en conservant le titre et les boutons. La croix ferme l’encart promotionnel.

:::example {id="recipes/hero-and-promo/overview" label="Accueil simai.io" preview=sandbox log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Page d’accueil ou page de présentation d’un produit | Bandeau avec un titre de taille `.title-9` |
| Connexion, inscription ou page intérieure du site | Bandeau moins haut avec un titre de taille `.title-7` |
| Offre ponctuelle sur une page du site ou dans l’administration | Encart teinté avec une icône, un texte, un bouton d’action et une croix de fermeture |
| Légende d’une photographie | Placez la légende sous l’image. Pour la superposer à la photo, ajoutez un dégradé sombre en bas ou un fond derrière le texte. |
| Administration, tableaux et formulaires | Utilisez plutôt le composant [Alerte](/fr/smart/feedback/alert/) avec `status="info"`. |

## Variantes

### Connexion et pages intérieures

Sur les pages de connexion et les pages intérieures, réduisez la hauteur du bandeau et la taille du titre de deux crans (`.title-7`).

:::example {id="recipes/hero-and-promo/variants" label="Connexion à Larena" preview=sandbox}
:::

### Texte sur une image

Placez la légende sous l’image par défaut. Pour la superposer à la photo, assombrissez progressivement le bas de l’image. Sur une photo chargée avec une longue légende, placez un fond derrière le texte.

:::example {id="recipes/hero-and-promo/variants-2" label="Légende sous la photo et texte en surimpression" preview=sandbox}
:::

## États

:::example {id="recipes/hero-and-promo/states" label="États" preview=sandbox}
:::

## Sur téléphone

Affichez le premier exemple à la largeur d’un téléphone. Le titre `.title-9` passe automatiquement à sa taille mobile. Les boutons s’empilent et occupent toute la largeur. Dans l’encart promotionnel, l’action passe sous le texte et la croix reste dans le coin.

## Densité

Le bandeau d’accueil utilise la densité normale des sites web. L’encart peut aussi apparaître dans l’administration compacte de Larena. Le bouton et la croix y sont plus petits d’un cran, et le texte est réduit.

:::example {id="recipes/hero-and-promo/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Placez le nom du produit ou de la rubrique au-dessus du titre, par exemple « SIMAI Framework 5 » ou « Larena ».
- Exprimez un seul bénéfice dans le titre, par exemple « Un socle commun pour vos sites et interfaces d’administration ». Appliquez le dégradé à un à trois mots seulement.
- Sous le titre, développez cette idée en une phrase.
- Nommez les boutons d’après leur action ou leur destination, par exemple « Commencer » et « Documentation ».
- Limitez l’encart à une offre et à une action, par exemple « Connectez votre domaine » et « Connecter ». Donnez à la croix le libellé « Masquer l’offre ».

## Composants utilisés

| Élément | Réalisation | Réglages |
|:---|:---|:---|
| Motif de points discrets | Style de la page | Espacez les points de `--sf-space-1`. Utilisez la couleur principale au niveau d’opacité 24, ou 32 en thème sombre. Estompez le motif vers le centre et sous le texte. |
| Surtitre | Texte | Petite taille, couleur principale et graisse moyenne |
| Titre | `h1` avec un [utilitaire de taille du texte](/fr/utilities/) | `.title-9` sur la page d’accueil et les pages de présentation, `.title-7` sur les pages de connexion et les pages intérieures. La taille s’adapte sur téléphone. Utilisez `text-wrap: balance`. |
| Dégradé du texte | Style de la page | De la couleur principale au violet, au ton 50 en thème clair et 80 en thème sombre. Uniquement avec `data-sf-style="expressive"`. |
| Style du bandeau d’accueil | `data-sf-style` sur la section | `expressive` active le motif et le dégradé. `strict` les retire, comme dans l’administration. |
| Boutons | [Bouton](/fr/smart/actions/buttons/) | Bouton principal plein, bouton secondaire avec `appearance="outline"`. Espacez-les de 8 px. |
| Encart promotionnel | Surface `primary-container`, [Bouton](/fr/smart/actions/buttons/) et [Bouton de fermeture](/fr/smart/actions/close/) | Une offre, une action et une croix pour masquer l’encart |
| Texte sur une photo | [Utilitaire d’assombrissement](/fr/utilities/background/gradient/) | Utilisez `gradient-scrim` pour assombrir progressivement le bas de la photo, ou `gradient-scrim gradient-scrim-plate` pour ajouter un fond. Réglez séparément le texte en blanc. |

## Accessibilité

Navigation au clavier

1. Utilisez le `h1` de la page pour le titre du bandeau afin qu’un lecteur d’écran puisse l’atteindre par la navigation de titre en titre. Masquez le motif avec `aria-hidden`.
2. La touche Tab passe par « Commencer », « Documentation », « Connecter », puis par la fermeture de l’encart.
3. Lorsque l’utilisateur ferme l’encart, replacez le focus sur le titre.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Titre | « Un socle commun pour vos sites et interfaces d’administration, titre de niveau 1 » | `h1`. Le dégradé ne modifie pas le texte. |
| Encart | Région « Offre » | `aria-label` sur `aside` |
| Bouton de fermeture | « Masquer l’offre » | `aria-label` |
| Photo | « Forêt d’épicéas près des collines » | `role="img"` et `aria-label` |

## Bonnes pratiques

:::example {id="recipes/hero-and-promo/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- **Une seule offre par page.** Trois encarts d’affilée ressemblent à des publicités et risquent d’être tous ignorés.
- **Placez la légende sous l’image.** Ne la superposez à la photo que si nécessaire, toujours sur un fond assombri.
- **Gardez une présentation sobre dans l’administration.** Réservez les motifs et les dégradés aux sites et utilisez les composants en style strict dans l’administration.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Bandeau d’accueil et offre promotionnelle », version ui-1ed6b6c9a040.
Règles:
1. Le titre du bandeau d’accueil utilise — h1. Page d’accueil et page de présentation — class="title-9"; connexion, inscription et pages intérieures — class="title-7". text-wrap: balance.
2. Au-dessus du titre, indiquez le nom du produit. En dessous, ajoutez une phrase. Utilisez un bouton plein sf-button et un bouton secondaire appearance="outline", espacement gap-1/3; sur téléphone, empilez les boutons sur toute la largeur.
3. Style — data-sf-style="expressive" ou "strict" sur la section. Appliquez le motif de points et le dégradé sur 1–3 mots uniquement en mode expressive, avec les valeurs du système (--sf-space-1, échelle d’opacité et tons de la palette). Masquez le motif avec aria-hidden. Réservez ce style aux sites.
4. Un seul encart promotionnel par page: aside aria-label="Offre" sur bg primary-container et color on-primary-container, icône, texte et un bouton sf-button size="1/2", sf-button-close aria-label="Masquer l’offre"; après fermeture, replacez le focus sur le titre.
5. Placez la légende sous la photo. Sur la photo, appliquez class="gradient-scrim" (dégradé sombre en bas) ou "gradient-scrim gradient-scrim-plate" (fond derrière la légende). Utilisez du texte blanc.
6. Les exemples utilisent des illustrations en aplats. Pendant le chargement, réservez un espace 16:9 sur surface-container. -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">Sites et interfaces d’administration <span class="hero-accent">sur un socle commun</span></h1>
    <p class="hero-lead">Composants, thèmes et recettes pour les sites Larena, les portails et la documentation.</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="Commencer" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="Documentation" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="Offre">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">Connectez votre domaine</p><p class="m-0 text-1/2">Gratuit avec le forfait « Pro ».</p></div>
  <sf-button size="1/2" text="Connecter" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="Masquer l’offre"></sf-button-close>
</aside>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| simai.io | Accueil et pages produits |
| Sites sous Larena | Accueil, pages de présentation et connexion |
| Administration de Larena | Encart « Connectez votre domaine » |

## Points à retenir

L’exemple définit le motif de points discrets dans les styles de la page à partir des valeurs du système.

## Voir aussi

- [Bouton](/fr/smart/actions/buttons/) pour les actions principale et secondaire
- [Alerte](/fr/smart/feedback/alert/) pour remplacer l’encart dans l’administration
- [Carte](/fr/components/content/card/) pour présenter les autres offres de la rubrique
