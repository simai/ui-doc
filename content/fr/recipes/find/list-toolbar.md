---
title: "Barre d’outils d’une liste"
description: "Placez la recherche, les filtres, le choix des colonnes et les vues enregistrées dans une barre d’outils commune au-dessus du tableau."
---

# Barre d’outils d’une liste

Regroupez au-dessus d’une longue liste les outils qui servent à retrouver un enregistrement ou à changer son affichage : recherche, filtres, colonnes et vues enregistrées. Gardez l’action de création à l’extrémité de la barre.

## Exemple

Recherchez « pu-erh », ouvrez des filtres ou des colonnes, ou sélectionnez une vue sauvegardée à partir du bouton « Tous les produits ». Utilisez le commutateur au-dessus de l’exemple pour voir d’autres états de la barre d’outils et de la table.

:::example {id="recipes/list-toolbar/overview" label="Produits" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

L’exemple utilise la table Pro [Vue en tableau](/fr/sets/view/table/) avec sa barre d’outils intégrée désactivée (`toolbar="false"`). La page fournit la barre d’outils au-dessus.

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Les utilisateurs cherchent plus d’enregistrements que de s’adapter à l’écran | Recherche et filtres |
| Les utilisateurs retournent aux sélections enregistrées | Enregistré les vues dans un bouton de menu après les contrôles du filtre et de la colonne |
| Les utilisateurs créent deux ou trois types d’enregistrements, avec un choix fréquent | Un bouton « Ajouter ... » avec un menu |
| Jusqu’à vingt enregistrements | Recherchez seul. Omettre les contrôles de filtre et de colonne. |
| Recherche dans l’ensemble du produit | Rechercher dans l’en-tête |
| Lignes sélectionnées | Remplacer la barre d’outils par une barre de sélection (voir [Sélection de lignes et actions groupées](/fr/recipes/remove/bulk-actions/)). |

## États

:::example {id="recipes/list-toolbar/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, n’afficher que la mise en page de la liste. La recherche prend une ligne complète. Filtre, colonnes, et Ajouter deviennent boutons d’icônes, et leurs panneaux s’ouvrent dans les tiroirs inférieurs. Ouvrez l’exemple plein écran et sélectionnez une largeur de téléphone.

:::example {id="recipes/list-toolbar/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Les listes Admin utilisent une densité compacte. Définissez `data-sf-density="compact"` sur la racine de l’écran pour réduire d’une étape le champ de recherche, les boutons et les espaces de barre d’outils.

:::example {id="recipes/list-toolbar/density" label="Densité" preview=sandbox}
:::

## Libellés

- **Conseil de recherche** – sur quoi l’utilisateur recherche : « Trouver par nom ou référence ».
- Le bouton principal : il permet de créer : « Ajouter un article » ; dans le menu : « Ajouter une section », « Importer à partir d’un fichier ».
- **Apparence sauvegardée** – sous le nom de la personne : « Mes brouillons », « En stock ».
- « Recherche vide : ce qui n’a pas été trouvé et ce qu’il faut faire : « Rien n’a été trouvé. Supprimez le filtre ».

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Recherche avec un champ rempli | [Champ de texte](/fr/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| Filtre avec « Appliquer (N) » et « Réinitialiser » | [Réglages](/fr/smart/navigation/settings/) | `look="panel"` et `apply="button"`. Son propre bouton ouvre le panneau. |
| Colonnes : sélectionnez, réarrangez, épinglez et recherchez. Les modifications s’appliquent immédiatement. | [Réglages](/fr/smart/navigation/settings/) | `look="panel"`, `search`, et un élément avec `type: 'fields'` |
| Vues sauvegardées après filtres et colonnes | [Bouton](/fr/smart/actions/buttons/) | Utilisez `menu`, avec la vue sélectionnée dans `text` et « Enregistrer comme vue... » dernier. |
| Tableau ou liste | [Sélecteur segmenté](/fr/smart/actions/segmented/) | Change le `layout` de la table. Sauvegardez le choix dans la vue. |
| Ajouter un produit avec un menu | [Bouton](/fr/smart/actions/buttons/) | Utilisez `split` avec `menu` pour des actions moins fréquentes. |
| Tableau | [Vue en tableau](/fr/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| Espacement | Page | 8 px entre les boutons (`gap-1/3`) et 16 px entre les groupes (`gap-1`) |

## Accessibilité

- Nommez le champ « Rechercher des produits » et annoncez le résultat, comme « 12 produits trouvés ».
- Le bouton « Ajouter un produit » a deux arrêts d’onglet : l’action et sa flèche de menu. La flèche annonce qu’elle ouvre un menu.
- Le sélecteur de mise en page est un groupe de toggles navigables avec ← et →.
- Boutons ouvrir les panneaux. Esc ferme un panneau et restaure la mise au point à son bouton.
- Ordre des claviers: recherche → filtre → colonnes → vues sauvegardées → mise en page de la liste → Ajouter → flèche de menu → tableau.

## Bonnes pratiques

- Une seule grosse bouton sur le panneau. Les autres sont encadrées ; une création rare, disponible dans le menu principal.
- Les catégories – par leur nom. Le bouton affiche le nom de la catégorie actuelle, et non « Catégories ».
- Les boutons d’un même groupe — 8, les groupes — 16. Recherche, paramètres de liste et création : trois groupes.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Barre d’outils d’une liste », version ui-1ed6b6c9a040.
Règles
1. Placez successivement la recherche (sf-input appearance="filled" icon-start="search"), les filtres (sf-settings look="panel" apply="button"), les colonnes (sf-settings look="panel" search, entrées de type fields), les vues enregistrées (sf-button avec menu et nom de la vue active), le mode d’affichage (sf-segmented), puis « Ajouter… » (sf-button split avec menu).
2. Utilisez gap-1/3 (8 px) dans un groupe de boutons et gap-1 (16 px) entre groupes. Alignez l’action de création à l’extrémité.
3. Avec des filtres actifs, affichez « Filtres · N » et « Réinitialiser ».
4. Pour le tableau Pro, appliquez sf-view-table toolbar="false" : la page fournit sa propre barre d’outils.
5. Sur téléphone, limitez l’affichage à la liste. Présentez les filtres, les colonnes et l’ajout par des icônes qui ouvrent des panneaux par le bas. -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="Trouver par nom ou numéro d’article." aria-label="Recherche de produits"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="Filtre"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtre"></sf-button></sf-settings>
    <sf-settings look="panel" search label="Colonnes et affichage de la liste."><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="Colonnes et affichage de la liste."></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="Tous les produits"
      menu='[{"id":"all","text":"Tous les produits"},{"id":"drafts","text":"Mes brouillons."},{"kind":"separator"},{"id":"save","text":"Enregistrer comme sauvegarde…"}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="Affichage de la liste" value="table" items='[{"value":"table","label":"Tableau"},{"value":"list","label":"Liste"}]'></sf-segmented>
    <sf-button text="Ajouter un produit" icon-start="add" split
      menu='[{"id":"section","text":"Ajouter une rubrique"},{"id":"import","text":"Importer un fichier"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## Cas d’utilisation

- Larena admin listes d’enregistrement pour les produits, les nouvelles, et les pages.
- Tableaux SIMAI Pro.

## Points à retenir

Le menu action ligne utilise une densité compacte même dans une table de densité régulière. La recette désactive la barre d’outils de vue des données intégrée, qui fournit ses propres recherches et paramètres.

## Voir aussi

- [Sélection de lignes et actions groupées](/fr/recipes/remove/bulk-actions/)
- [Liste des enregistrements](/fr/recipes/find/resource-list/), [Filtres dans un panneau latéral](/fr/recipes/find/filter-drawer/)
- [Réglages](/fr/smart/navigation/settings/), [Vue en tableau](/fr/sets/view/table/)
