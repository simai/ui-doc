---
title: "Filtres dans un panneau latéral"
description: "Regroupez les filtres dans un panneau latéral, présentez les critères actifs et permettez de les appliquer ou de les effacer."
---

# Filtres dans un panneau latéral

Pour combiner plusieurs critères, comme le statut, le mode de livraison ou le prix, placez les filtres dans un panneau latéral. La liste reste visible à côté. Après application, des étiquettes au-dessus des résultats indiquent les critères actifs et permettent de les retirer.

## Exemple

Sélectionnez Filtres, choisissez Payé et Courier, ou entrez un prix maximum. Le bouton panneau met à jour son nombre de commandes. Afficher applique les filtres et ferme le panneau. Utilisez les balises au-dessus de la liste pour effacer les filtres individuellement.

:::example {id="recipes/filter-drawer/overview" label="Commandes" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## Quand l’utiliser

- Les utilisateurs combinent trois critères ou plus.
- La liste est longue et les utilisateurs changent de filtres de temps à autre.

Pour un critère avec deux à cinq valeurs, utilisez un [Sélecteur segmenté](/fr/smart/actions/segmented/) au-dessus de la liste, comme dans [Liste de notes](/fr/recipes/find/resource-list/). Utilisez une vue sauvegardée dans [Vue en tableau](/fr/sets/view/table/) pour une combinaison de filtres que les utilisateurs sauvegardent et réutiliser.

## États

Les filtres appliqués restent visibles lorsque le tiroir se ferme : le bouton « Filtres · 2, » et chaque condition a une étiquette amovible. Si aucun élément ne correspond, affichez un état vide avec un bouton « Remettre les filtres ». Le bouton appliqué est occupé pendant que la liste est mise à jour.

:::example {id="recipes/filter-drawer/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, afficher Filtres comme une icône à côté de la recherche. Ouvrez le tiroir du bas à pleine largeur et placez les balises de filtre appliquées sous la recherche. Ouvrez l’exemple plein écran et sélectionnez une largeur de téléphone.

:::example {id="recipes/filter-drawer/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Les filtres Admin utilisent une densité compacte. `data-sf-density="compact"` réduit les boîtes à cocher, les commutateurs et les boutons d’une taille.

:::example {id="recipes/filter-drawer/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Recherche | [Champ de texte](/fr/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Bouton filtre | [Bouton](/fr/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, `icon-start="filter_list"`, `data-drawer="toggle"`. Point `aria-controls` au `id` du panneau. |
| Panneau | [Panneau latéral](/fr/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="Filtres"` |
| Valeurs multiples par critère | [Case à cocher](/fr/smart/forms/checkbox/) | À l’intérieur d’un `fieldset` avec un `legend` |
| Une valeur par critère | [Boutons radio](/fr/smart/forms/radio/) | Dans un `fieldset` avec « Any » comme première option |
| Gamme de prix | [Curseur de plage](/fr/smart/forms/range-slider/) | Définissez `field` et `label="Prix, €"` dans un bloc `measure-narrow`. Les champs minimum et maximum partagent la largeur également sous la piste, y compris dans le panneau de téléphone pleine largeur. Mettez l’unité dans l’étiquette et définissez `lower-label` et `upper-label`. |
| Mesures prises par les groupes spéciaux | [Bouton](/fr/smart/actions/buttons/) | « Afficher les commandes N » utilise la variante par défaut et les mises à jour après chaque choix. La réinitialisation utilise `appearance="ghost"` et `scheme="on-surface"`. |
| Filtres appliqués | [Étiquettes](/fr/smart/content/tags/) | `kind="default"` et `closable`, avec le nom de la condition dans `close-label`. Suivre avec Effacer tout en utilisant `appearance="ghost"` et `size="1/2"`. |
| Pas de correspondance | [État vide](/fr/smart/feedback/empty-state/) | Dans la fente `empty` de la liste, utilisez `kind="nothing-found"` et une action « Reset filters ». |

## Accessibilité

- Le bouton Filtres identifie son tiroir par `aria-controls` et indique le nombre de conditions actives : « Filtres, 2 sélectionnés. »
- Le tiroir est une boîte de dialogue nommée « Filters ». `Escape` la ferme et retourne la mise au point au bouton.
- Conditions de groupe dans un `fieldset` avec un `legend`.
- Nommez les deux poignées de prix et les deux entrées: « Prix minimum » et « Prix maximum. »
- Donnez à chaque bouton supprimer un nom comme « Supprimer : Payé ». Annoncez le nombre de commandes correspondantes après avoir appliqué les filtres.

## Bonnes pratiques

:::example {id="recipes/filter-drawer/do-dont" label="Bonnes pratiques"}
:::

- La sélection est visible. Les filtres actuellement en vigueur sont indiqués par des étiquettes au-dessus de la liste. Sans ces étiquettes, l’utilisateur ne comprend pas pourquoi il y a peu d’éléments.
- Le bouton calcule à l’avance. « Afficher 3 commandes » indique ce qui se passera après le clic, et « Aucune commande » indique qu’il n’y a pas besoin de cliquer. « Appliquer » ouvre un tableau vide sans raison.
- Les réponses ne sont pas égales. « Afficher » est principal, « Supprimer » est secondaire.
- La barre ne masque pas la liste. La barre n’est pas modale (`modal="false"`) : la liste est visible à côté, et non derrière un écran.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Filtres dans un panneau latéral », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-drawer modal="false" placement="inline-end" size="1/2" heading="Filtres". Ouvrez-le avec sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" aria-controls="<identifiant-du-panneau>".
2. Pour un choix multiple, placez des sf-checkbox dans un fieldset avec legend. Pour un choix unique, utilisez des sf-radio et placez « Tous » en premier.
3. À la fin du panneau, affichez « Afficher N enregistrements » avec l’apparence par défaut. Recalculez N après chaque choix. Pour zéro, affichez « Aucun enregistrement ». Proposez « Réinitialiser » avec appearance="ghost" scheme="on-surface". Évitez le libellé générique « Appliquer ».
4. Au-dessus de la liste, représentez les filtres actifs avec sf-tag kind="default" closable, chacun doté d’un close-label distinct. Ajoutez « Tout effacer » avec sf-button appearance="ghost" scheme="on-surface" size="1/2". Masquez cette ligne sans filtre actif.
5. En l’absence de résultat, utilisez sf-empty-state slot="empty" kind="nothing-found" avec l’action « Réinitialiser les filtres ».
6. Le panneau peut déplacer son contenu. Recherchez les champs au moment de traiter les événements et placez les écouteurs sur document.
7. Utilisez sf-slider-range field label="Prix, €" lower-label="Prix minimum" upper-label="Prix maximum". Donnez class="measure-narrow" au conteneur pour placer les deux champs sous la piste, même sur un téléphone. Mettez l’unité dans le libellé, sans suffix. Représentez la plage retenue par une étiquette comme « jusqu’à 5 000 € ». -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Numéro de client ou acheteur." aria-label="Recherche dans les commandes"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtres" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="Filtres appliqués">
    <sf-tag kind="default" closable text="Payée" close-label="Supprimer le filtre « Paié  »"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Abandonner tout."></sf-button>
  </div>
  <sf-list id="orders" label="Commandes">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Étant donné ces filtres de commande, il n’y a pas de résultats.."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="Filtres">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">État</legend>
        <sf-checkbox name="status" value="new" label="Nouveau"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="Payée" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Livraison</legend>
        <sf-radio name="delivery" value="any" label="Toutes" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="Par transporteur"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="Prix, €" min="0" max="20000" step="500" value="0,20000" field lower-label="Prix minimum" upper-label="Prix maximum" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="Montrer 3 Commandé"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="Réinitialiser"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## Voir aussi

- [Liste des enregistrements](/fr/recipes/find/resource-list/) — filtre sur un critère
- [Première action dans une rubrique vide](/fr/recipes/progress/empty-state/)
