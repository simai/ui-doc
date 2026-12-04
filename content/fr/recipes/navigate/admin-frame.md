---
title: "Structure de l’interface d’administration"
description: "Construisez une interface d’administration avec un menu latéral, un en-tête de page et une navigation adaptée aux petits écrans."
---

# Structure de l’interface d’administration

Le menu latéral à gauche permet de passer d’une rubrique à l’autre. Au-dessus du titre de la page, le fil d’Ariane indique la position actuelle. L’application utilise la densité compacte. Sur téléphone, un bouton remplace la colonne et ouvre le menu dans un panneau du même côté.

## Exemple

Cet exemple présente l’administration d’une boutique Larena. Cliquez sur une rubrique dans le menu pour l’activer et changer le titre de la page. Dépliez « Catalogue » pour afficher ses sous-rubriques. Réduisez la largeur de l’exemple : sur téléphone, un bouton remplace la colonne de navigation.

:::example {id="recipes/admin-frame/overview" label="Administration de la boutique" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Application structurée en rubriques : administration d’un site, SIMAI Pro ou espace personnel | Cette recette |
| Site web, boutique ou documentation | Utilisez la recette « En-tête du site » pour disposer les rubriques dans la barre du haut |
| Groupes et entrées côte à côte sur deux colonnes | Cette variante n’est pas disponible ; utilisez une colonne avec deux niveaux |

## États

Le cadre reste en place dans tous les états. Le menu reste utilisable et seul le contenu de la page change.

:::example {id="recipes/admin-frame/states" label="États du cadre de navigation" preview=sandbox}
:::

## Sur téléphone

Ouvrez le premier exemple à la largeur d’un téléphone. À gauche, le bouton du menu remplace la colonne. Il ouvre le même menu dans un panneau à gauche. Sélectionnez une rubrique pour fermer le panneau. Le fil d’Ariane tient sur une ligne et se réduit à « … › parent ».

## Densité

Les interfaces d’administration utilisent la densité compacte : les lignes du menu et les boutons mesurent 32 px de haut, le texte 14 px. Vous pouvez choisir la densité normale si le produit le prévoit, par exemple pour l’espace personnel d’un site. Dans les deux cas, la colonne du menu mesure 16 rem.

:::example {id="recipes/admin-frame/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Nommez les rubriques avec des noms communs : « Pages », « Commandes », « Sauvegardes ».
- Regroupez les rubriques selon leur fonction, par exemple « Site » et « Gestion ».
- Limitez le fil d’Ariane aux pages parentes. La page actuelle est déjà indiquée par le titre.
- Nommez le bouton principal d’après son action, par exemple « Créer une page ».
- Précisez ce qui reste disponible en cas d’erreur : « Le serveur n’a pas répondu. Les autres rubriques restent accessibles. »

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Colonne de navigation | [Menu](/fr/smart/navigation/menu/) | `appearance="navigation"` ; groupes `{group: true, label, items}` ; icônes au premier niveau uniquement ; rubrique active avec `current` ; recherche avec `search` |
| Largeur de la colonne | Règle du style de page | `16rem` pour les deux densités ; sous 60 rem, utilisez un bouton de menu et un panneau |
| Fil d’Ariane | [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/) | `slot="path"`, `current="none"` avec les pages parentes uniquement |
| Titre, nombre d’enregistrements et action | [En-tête de page](/fr/smart/composite/page-header/) | `heading`, `count` et bouton principal dans le slot `actions` |
| Liste vide et erreur | [État vide](/fr/smart/feedback/empty-state/) | `kind="no-data"`, `kind="error"` |
| Bouton du menu et panneau | [Bouton à icône](/fr/smart/actions/icon-buttons/), [Panneau latéral](/fr/smart/overlays/drawer/) | `aria-controls` contient l’identifiant du panneau ; utilisez `placement="inline-start"` et `controlled` |
| Densité | `data-sf-density="compact"` | dans toute l’application |

## Accessibilité

Navigation au clavier

1. La touche Tab atteint d’abord les entrées du menu. Le lecteur d’écran annonce celle qui correspond à la page actuelle.
2. Sur le bouton « Catalogue », appuyez sur Entrée ou sur Espace pour ouvrir la rubrique. Parcourez ensuite ses liens avec Tab.
3. La navigation se poursuit dans le fil d’Ariane, l’en-tête de page, le bouton « Créer une page », puis le contenu.
4. Sur téléphone, le bouton du menu annonce l’état ouvert ou fermé du panneau. Tant qu’il est ouvert, le focus y reste. Échap ferme le panneau et ramène le focus sur le bouton.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Menu | Zone de navigation « Rubriques d’administration » | `label` sur le menu |
| Compteur de la rubrique Commandes | « Commandes, 12 » | Champ `count` de l’entrée |
| Bouton du menu | « Rubriques, réduit » | `aria-label`, `aria-controls` |
| Panneau | Boîte de dialogue « boutique.example » | `heading` sur le panneau latéral |

## Bonnes pratiques

:::example {id="recipes/admin-frame/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- **Signalez la rubrique active par un fond et un libellé en gras.** L’utilisateur peut ainsi se situer immédiatement.
- **Gardez le cadre de la page stable.** Affichez les états de chargement et d’erreur dans la zone de contenu. Le menu et l’en-tête restent en place.
- **Ouvrez le panneau du même côté que le bouton du menu.** L’utilisateur garde le regard et la main du même côté de l’écran.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Structure de l’interface d’administration », version ui-1ed6b6c9a040.
Règles:
1. Toute l’application — data-sf-density="compact".
2. À gauche, une colonne 16rem c sf-menu appearance="navigation": groupes {group: true, label, items}, icônes au premier niveau uniquement et deux niveaux de navigation, current — rubrique active ; en présence de nombreuses rubriques — search.
3. Au-dessus du titre sf-header-page — sf-breadcrumbs slot="path" current="none": pages parentes uniquement. Nombre d’enregistrements — count, action principale — sf-button slot="actions".
4. Sous 60rem masquez la colonne: sf-button-icon icon="menu" aria-label="Rubriques" aria-controls="<id Panneaux>" et sf-drawer placement="inline-start" controlled avec le même menu ; sélectionner une rubrique ferme le panneau.
5. Liste vide et erreur — sf-empty-state dans le contenu ; le menu et l’en-tête restent en place. Premier affichage — sf-skeleton Correspond aux dimensions de la rangée.. -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="Rubriques d’administration">
    <sf-menu appearance="navigation" label="Rubriques d’administration" current="pages" items='[{"group":true,"label":"Site","items":[{"id":"pages","label":"Pages","href":"/admin/pages","icon":"description"},{"id":"orders","label":"Commandes","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="Pages" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"Site","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="Créer une page."></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="boutique.example">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Administration de Larena | toutes les rubriques du site et de la boutique |
| SIMAI Pro | Demande complète |
| Portail simai.io | Zone de compte (densité régulière) |

## Points à retenir

Sur téléphone, le bouton de fermeture du tiroir est situé dans son coin lointain. Pour un menu groupé qui met en évidence la section actuelle avec un remplissage, définissez `appearance="navigation"` comme dans l’exemple.

## Voir aussi

- [Menu](/fr/smart/navigation/menu/) pour les groupes, les niveaux et la recherche
- [En-tête de page](/fr/smart/composite/page-header/) pour le fil d’Ariane, les comptes et les actions
- [Panneau latéral](/fr/smart/overlays/drawer/) pour le menu du téléphone
