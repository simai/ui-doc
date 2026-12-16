---
title: "En-tête de site"
description: "Réunissez le logo, les rubriques, la recherche, le choix de la langue et le thème dans un en-tête adapté à la largeur de l’écran."
---

# En-tête de site

Placez le logo, les rubriques et les outils sur une ligne pour que le visiteur puisse se situer et passer d’une partie du site à l’autre. Prévoyez la recherche, le choix de la langue et du thème, et le panier dans une boutique. Sur petit écran, déplacez les rubriques dans un menu.

## Exemple

Essayez l’en-tête du magasin de la pompe. La flèche à côté du catalogue ouvre ses sous-sections. Utilisez le bouton de recherche ou -K / Ctrl+K pour rechercher une pompe. Activez la recherche non disponible et ouvrez la recherche pour voir l’erreur dans la boîte de dialogue. Le reste de l’en-tête reste utilisable.

:::example {id="recipes/site-header/overview" label="Boutique « Aquabur »" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Un site Web, un magasin, un site de documentation ou un portail | Cette recette |
| Une application divisée en sections, comme une interface d’administration ou une zone de compte | Utilisez la recette de coquille d’application Admin pour une barre latérale à gauche. |
| Plus de sept sections de haut niveau | Définir `overflow="more"` dans le menu. Les éléments qui ne correspondent pas se déplacent sous Plus, mais la section contenant la page actuelle reste dans la ligne. |
| Site monolingue | Omettez le sélecteur de langue |
| Site sans boutique | Sans panier : recherche, langue et thème |

## États

:::example {id="recipes/site-header/states" label="États de l’en-tête" preview=sandbox}
:::

Une erreur de recherche s’affiche dans la fenêtre de recherche. Pour la reproduire dans le premier exemple, activez « Recherche indisponible », puis ouvrez la recherche. L’en-tête reste utilisable.

## Sur téléphone

Ramenez l’exemple à la largeur d’un téléphone. Les rubriques et le choix de la langue passent dans le menu ; la barre affiche la recherche, le thème, le panier et le bouton ☰. Sur tablette et ordinateur, la langue reste entre la recherche et le thème, suivis du panier. Le sélecteur est un bouton avec menu (`mode="menu"`). Dans l’en-tête, placez-le dans le slot `tools` avec les classes `hidden sm:inline-flex`. Dans le menu, ajoutez un second sélecteur dans le slot `actions` avec la classe `sm:hidden`. Par défaut, le bouton du menu se trouve à gauche ; dans une boutique, il vient en dernier à droite, après le panier. Le panneau s’ouvre de ce côté et le bouton de fermeture remplace celui du menu.

:::example {id="recipes/site-header/phone" label="Bouton du menu à gauche et à droite" preview=sandbox}
:::

## Densité

Les sites utilisent normalement la densité standard. Pour un en-tête étroit de catalogue ou de documentation, appliquez la densité compacte à son conteneur.

:::example {id="recipes/site-header/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Reprenez le titre des pages pour nommer les rubriques : « Catalogue », « Livraison », « Contact ».
- Le champ de recherche précise les éléments recherchés : « Rechercher une pompe, un filtre ou un article ».
- Donnez aux boutons sans texte un nom accessible, par exemple « Recherche » ou « Panier ». Précisez la signification du compteur : « articles dans le panier ».
- En cas d’erreur, précisez que seule la recherche est indisponible : « Recherche indisponible. Réessayez plus tard. »

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| En-tête | [En-tête de site](/fr/smart/composite/site-header/) | Slots `brand`, `nav` et `tools` ; `menu-placement="inline-end"` pour une boutique |
| Logo | Lien | `slot="brand"`, renvoie à l’accueil |
| Rubriques | [Menu](/fr/smart/navigation/menu/) | `orientation="horizontal"` `appearance="navigation"` ; le bouton fléché ouvre le panneau des sous-rubriques ; `current` pour la rubrique active |
| Outils | [Bouton à icône](/fr/smart/actions/icon-buttons/), [Langue](/fr/smart/navigation/language/) | Dans le slot `tools`, placez dans l’ordre la recherche, la langue, le thème et le panier. Le bouton du menu vient en dernier. Utilisez `gap-1/3` pour l’espacement. |
| Langue sur téléphone | [Langue](/fr/smart/navigation/language/) | Dans le slot `actions`, la classe `sm:hidden` déplace la langue dans le menu ☰ avec les rubriques. Dans la barre, utilisez les classes `hidden sm:inline-flex`. |
| Thème | [Bouton à icône](/fr/smart/actions/icon-buttons/) | `theme-cycle` : un seul bouton passe successivement au thème opposé, à l’autre thème, puis au thème du système |
| Recherche | [Recherche](/fr/smart/composite/search/) | Fenêtre `sf-search`, données fournies par `provider` ; raccourci ⌘K ou Ctrl+K |

## Accessibilité

Navigation au clavier

1. Tab passe successivement par le logo, les rubriques, la recherche, la langue, le thème et le panier. Sur téléphone, la langue se trouve dans le menu ☰. Une rubrique avec des sous-rubriques comporte un lien et un bouton fléché distinct.
2. Sur le bouton fléché d’une rubrique, Entrée ou Espace ouvre le panneau. Échap le referme et ramène le focus sur ce bouton.
3. ⌘K ou Ctrl+K ouvre la recherche où que se trouve le focus. Un premier appui sur Échap efface la saisie ; un deuxième ferme la fenêtre.
4. Sur téléphone, le bouton du menu annonce si le panneau est ouvert. Le focus reste dans le panneau jusqu’à ce que le bouton de fermeture le ramène sur le bouton du menu.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Rubrique courante | « Catalogue, page actuelle » | `current` sur le menu |
| Panier | « Panier, 2 articles dans le panier » | `aria-label` et `badge-label` |
| Thème | « Thème clair. Activer le thème sombre. » | `theme-cycle` |
| Langue | « Langue du site : français » | `label` sur le sélecteur de langue |
| Fenêtre de recherche | Boîte de dialogue « Rechercher dans la boutique » | `label` sur la recherche |

## Bonnes pratiques

:::example {id="recipes/site-header/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- **Utilisez un seul bouton pour le thème.** Le bouton passe d’un thème à l’autre et annonce l’effet du prochain appui.
- **Placez le panier à l’extrémité de la barre.** Faites suivre la recherche par les préférences du site, puis par le panier, l’action principale d’une boutique. Sur téléphone, le bouton du menu vient après le panier.
- **Faites du logo un lien vers l’accueil.** Il est alors inutile d’ajouter une entrée « Accueil » au menu.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « En-tête du site », version ui-1ed6b6c9a040.
Règles:
1. En-tête — sf-header-site; ajoutez un lien vers l’accueil sur le logo dans slot="brand".
2. Rubriques — sf-menu orientation="horizontal" appearance="navigation", current pour la rubrique active ; au-delà de sept rubriques — overflow="more".
3. Placez les outils dans slot="tools", dans l’ordre suivant : recherche · langue · thème · panier ; en l’absence de boutique, recherche · langue · thème. Espacement gap-1/3.
4. Thème — sf-button-icon theme-cycle (un seul bouton). Langue — sf-language mode="menu"; à omettre si le site est monolingue.
5. Sur téléphone, déplacez le choix de la langue dans le menu ☰: à slot="tools" placez-le dans un conteneur class="hidden sm:inline-flex", un second sf-language — à slot="actions" c class="sm:hidden". Sur tablette et ordinateur, gardez le choix de la langue dans la barre.
6. Sur téléphone, le bouton du menu se trouve par défaut à gauche ; pour une boutique menu-placement="inline-end" — à droite, après le panier.
7. Sur les boutons sans texte aria-label; sur le compteur du panier badge-label.
8. Recherche — sf-search c provider; les erreurs de recherche s’affichent dans la fenêtre de recherche ; l’en-tête reste utilisable. -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">Aquabur</a>
  <sf-menu label="Rubriques de la boutique" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"Catalogue","href":"/catalog/"},{"id":"delivery","label":"Livraison","href":"/delivery/"},{"id":"contacts","label":"Contacts","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="Recherche"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="fr en" mode="menu" label="Langue du site"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="Panier" badge-count="2" badge-label="articles dans le panier"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="fr en" mode="menu" label="Langue du site"></sf-language></div>
</sf-header-site>
<sf-search label="Rechercher dans la boutique" placeholder="Rechercher une pompe, un filtre ou un article"></sf-search>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| simai.io et sites SIMAI | En-tête de toutes les pages |
| Sites et boutiques Larena | En-tête du thème du site |
| Docara | En-tête de la documentation (bouton du menu à gauche) |
| ui-effects | En-tête du catalogue d’effets |

## Bouton de sélection de la langue

Le sélecteur de langue associe une icône au code de la langue et à une flèche, par exemple « FR ▾ ». Sur téléphone, il passe dans le menu ☰ pour laisser la recherche, le thème et le panier dans l’en-tête.

## Voir aussi

- [En-tête de site](/fr/smart/composite/site-header/) pour les réglages de l’en-tête
- [Menu](/fr/smart/navigation/menu/) pour les rubriques et sous-rubriques
- [Recherche](/fr/smart/composite/search/) pour la fenêtre de recherche et ses données
