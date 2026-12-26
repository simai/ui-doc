---
title: "Liste des enregistrements"
description: "Réunissez les enregistrements d’un même type sur une page avec recherche, choix de vue et indication de l’état de la liste."
---

# Liste des enregistrements

Une des pages les plus courantes de l’administration rassemble tous les enregistrements d’un type : des sites, des commandes ou des utilisateurs. L’utilisateur peut y rechercher un élément, filtrer la liste, ouvrir une fiche ou créer un enregistrement.

## Exemple

Rechercher « blog » ou sélectionner « Avec problèmes ». Une recherche sans correspondances affiche un état vide et un bouton Afficher tout. Cliquez sur une ligne pour l’ouvrir ou utilisez son menu « ⋯ ».

:::example {id="recipes/resource-list/overview" label="Sites" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## Quand l’utiliser

- Il y a plus d’enregistrements d’un type que de s’adapter à l’écran, et les utilisateurs doivent trouver et ouvrir un enregistrement particulier.
- Chaque enregistrement a un nom et une deuxième ligne courte, comme le domaine et le type, l’auteur et la date, ou le montant et le client.

Utilisez un [Vue en tableau](/fr/sets/view/table/) pour comparer les enregistrements entre les colonnes, par exemple les montants, les dates et les cessionnaires. Pour trois à cinq enregistrements sans recherche, utilisez un [Liste](/fr/smart/content/list/) à l’intérieur d’une carte sans en-tête de page.

## États

Si aucun enregistrement n’existe, affichez un état vide avec une action Créer. Si une recherche n’a pas de correspondance, identifiez la requête et offrez d’afficher tous les enregistrements. Pendant le chargement, réservez l’espace de ligne avec des squelettes. Si le chargement échoue, affichez une erreur avec le bouton « Réessayer ».

:::example {id="recipes/resource-list/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur téléphone, l’en-tête conserve le compte et un bouton Créer une icône. La recherche remplit la ligne et le sélecteur prend la largeur entière au-dessous. Lister les lignes garde leur disposition. Ouvrez l’exemple plein écran et sélectionnez une largeur de téléphone.

:::example {id="recipes/resource-list/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Les écrans Admin utilisent une densité compacte. Mettez `data-sf-density="compact"` sur la racine de l’écran pour réduire les champs, les sélecteurs, les boutons et les lignes d’une taille.

:::example {id="recipes/resource-list/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Direction, chemin et nombre | [En-tête de page](/fr/smart/composite/page-header/) | `heading` et `count`. Mettre [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/) dans la fente `path`. |
| Action primaire | [Bouton](/fr/smart/actions/buttons/) | Dans la fente `actions`, utilisez la variante par défaut remplie de primaire une fois sur l’écran. |
| Action secondaire | [Bouton](/fr/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| Recherche | [Champ de texte](/fr/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Filtre | [Sélecteur segmenté](/fr/smart/actions/segmented/) | Utilisez la piste avec une sélection surlignée et deux ou trois options courtes avec `count`. Gardez-les sur une ligne sur les téléphones. |
| Lignes | [Liste](/fr/smart/content/list/) | Fournissez `text`, `supporting` et `icon` du script, avec `badge` uniquement pour les enregistrements avec des problèmes. Utilisez `actions` pour le menu de ligne. |
| Aucun résultat trouvé | [État vide](/fr/smart/feedback/empty-state/) | Utilisez la fente `empty` de la liste avec `kind="nothing-found"` et une Afficher toute l’action. |

Définissez `data-sf-density="compact"` sur la racine de l’écran d’administration pour réduire toutes les parties ensemble d’une taille (voir [Densité](/fr/guide/size-and-type/density/)).

## Accessibilité

- Nommer le champ « Sites de recherche » et annoncer les résultats, par exemple « 3 sites trouvés ».
- Le sélecteur de tous / avec problèmes est un groupe de toggles navigables avec ← et →.
- Une ligne a un `Tab` stop. `Enter` ouvre l’enregistrement. Son menu «  - » est un bouton séparé nommé « Actions sur site ».
- Indiquez la question dans le texte du badge, comme « Certificat » ou « Pas de sauvegarde », donc la couleur n’est qu’un repère de support.
- Parcours au clavier : fil d’Ariane, exportation, création du site, recherche, sélecteur, puis lignes de la liste.

## Bonnes pratiques

:::example {id="recipes/resource-list/do-dont" label="Bonnes pratiques"}
:::

- Une seule action « Créer » est présente : un bouton principal de couleur unifiée ; les boutons « Exporter » et « Importer » sont entourés d’une bordure. Deux boutons de couleur unifiée sont placés côte à côte, et l’action principale est perdue.
- L’insigne n’apparaît que lorsqu’il y a un problème. Lorsqu’il n’y a pas de problème, et que l’enregistrement est parfait, l’insigne n’est pas présent. L’insigne apparaît sur les lignes où l’état n’est pas valide, ou lorsque le certificat n’est pas disponible. Un « Fonctionne » vert indique un bruit, sans problème.
- La ligne s’ouvre automatiquement. Cliquer sur la ligne ouvre l’enregistrement ; il n’y a pas de boutons « Ouvrir » sur la ligne. Les actions se trouvent dans le menu «⋯», où l’on peut également trouver des options dangereuses.

## Exemple à copier pour une IA

Copier le bloc complet pour les règles de marquage et de montage de l’écran.

```html
<!-- Recette SIMAI Framework « Liste des enregistrements », version ui-1ed6b6c9a040.
Règles
1. Appliquez data-sf-density="compact" à la racine de l’écran d’administration.
2. Utilisez sf-header-page avec le type d’enregistrements dans heading et leur nombre dans count. Placez sf-breadcrumbs dans slot="path".
3. Dans slot="actions", utilisez un bouton plein par défaut pour l’action principale. Pour les autres, appliquez appearance="outline" scheme="on-surface".
4. Utilisez sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" avec un aria-label. Proposez deux ou trois filtres courts dans sf-segmented avec count, sur une seule ligne même sur téléphone.
5. Dans sf-list, mettez le nom dans text et une ligne telle que « domaine · type » dans supporting. Réservez badge {text, tone} aux enregistrements qui demandent une intervention ; un ou deux mots suffisent.
6. L’action sf-list-open sur une ligne ouvre l’enregistrement. Omettez le bouton « Ouvrir » et placez les autres actions dans list.actions.
7. En l’absence de résultats, utilisez sf-empty-state slot="empty" kind="nothing-found" avec une action pour réafficher tous les enregistrements.
8. Demandez confirmation avant la suppression. Voir la recette « Suppression ». -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="Sites" count="9">
    <sf-breadcrumbs slot="path" aria-label="Chemin de la page" items='[{"label":"Hébergement.","href":"/hosting/"},{"label":"Sites"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="Export"></sf-button>
    <sf-button slot="actions" icon-start="add" text="Créer un site web."></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Nom ou domaine" aria-label="Recherche sur les sites."></sf-input>
    <sf-segmented aria-label="Quels sites montrer ?" value="all" items='[{"value":"all","label":"Tous","count":9},{"value":"problems","label":"Avec des problèmes.","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="Sites">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Modifiez la requête ou affichez tous les sites.."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'Ouvrir le site.', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: 'Le magasin « Nord Vents »»', supporting: 'vent-du-nord.example · Boutique', icon: 'storefront'},
    {id: 's3', text: 'Blog de voyage', supporting: 'carnet-de-voyage.example · Blog', icon: 'article', badge: {text: 'Certificat', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## Voir aussi

- [Fiche détaillée](/fr/recipes/edit/record-card/) — la destination ouverte par une ligne
- [Liste vide](/fr/recipes/progress/empty-state/) — le premier écran avant l’existence des enregistrements
- [Filtres dans un panneau latéral](/fr/recipes/find/filter-drawer/) — combiner plusieurs critères
- [Suppression](/fr/recipes/remove/delete/)
