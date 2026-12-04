---
title: "Emplacements et ordre des éléments"
description: "Les emplacements déterminent où insérer les nœuds enfants et dans quel ordre les afficher."
---

# Emplacements et ordre des éléments

Les fentes précisent où un nœud peut accepter des enfants et dans quel ordre ils apparaissent. Le même mécanisme vous permet d'organiser une page dans des régions nommées.

## Qu'est-ce qu'une fente ?

Un **slot** est un emplacement nommé dans un nœud qui peut contenir des nœuds enfants. Le manifeste de type déclare les emplacements disponibles. Lors de l'écriture d'un document, recherchez les noms des emplacements dans le manifeste. Le HTML rendu ne les définit pas.

L'exemple suivant crée deux colonnes, chacune contenant un paragraphe :

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Filtres"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Produits"}]}}
  ]}
}
```

Un simple conteneur a généralement besoin de `default`. Le type `layout.columns` utilise le slot `columns`, où chaque enfant représente une colonne. Pour placer plusieurs nœuds dans une colonne, groupez-les dans un `layout.section`. Voir [Types intégrés](/fr/guide/layouts/introduction/levels/#types-intégrés).

## Ordre

**L'ordre du tableau de fente est l'ordre d'affichage.** Il n'y a pas de champ de tri séparé. La même séquence détermine l'ordre DOM, l'ordre de lecture et l'ordre de navigation clavier.

## Règles relatives aux créneaux horaires

Le manifeste décrit chaque fente avec ces paramètres :

- `min` et `max` précisent combien d'enfants il accepte.
- `types` liste les types autorisés. Par exemple, `layout.regions` accepte uniquement `layout.region`.
- `categories` énumère les catégories de type autorisées: `layout`, `content`, `component`, et `smart`.

Un type `leaf` n'a pas de fentes. Les en-têtes et les paragraphes sont des feuilles et ne peuvent pas contenir de nœuds enfants. Un type `composite` déclare des fentes.

La validation rapporte les codes suivants:

| Code | Cause |
|:---|:---|
| `slot_unknown` | Le manifeste n'a pas de fente avec ce nom. |
| `slot_cardinality` | Le nombre d'enfants est en dehors de la plage autorisée. |
| `slot_required` | Un emplacement requis est manquant. |
| `slot_child_type_forbidden` | Le fenteur n'accepte pas ce type d'enfant. |
| `slot_child_category_forbidden` | Le slot n'accepte pas la catégorie de cet enfant. |
| `leaf_slots_forbidden` | Un noeud de feuille a des fentes. |

## Régions de la page

Utilisez `layout.regions` et `layout.region` pour les zones de page persistantes comme un en-tête, le contenu principal, la barre latérale et le pied de page.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "Voir aussi"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

Les paramètres suivants déterminent le fonctionnement des régions :

- **L'auteur choisit le nom de région.** Les noms comme `header`, `main`, et `aside` sont des exemples. **Le `landmark` définit la sémantique.** Le render mape `banner` à `<header>`, `navigation` à `<nav>`, `main` à `<main>`, `complementary` à `<aside>`, `contentinfo` à `<footer>`, `region` à `<section>`, et `none` à `<div>`.
- **Utilisez `placement` pour positionner la région.** Dans un conteneur assez large, `start`, `center`, et `end` assis côte à côte. Une région `block` s'étend sur toute la rangée. Les colonnes suivent la direction logique et miroir dans les mises en page de droite à gauche.
- **Une région peut limiter son contenu.** Utilisez `accepts` pour les catégories autorisées et `min_items` et `max_items` pour le nombre d'articles.
- **La validation contrôle l’accessibilité.** Un document admet au plus une zone principale. Les repères de même type doivent porter des libellés distincts. Les repères `banner`, `main` et `contentinfo` ne sont autorisés qu’en dehors de `layout.page` et des autres repères. Une zone déclarée avec `landmark: "region"` exige un `label`.

`SF.Composition.describeRegions()` renvoie une empreinte du sous-arbre de chaque région. Un produit peut utiliser cette empreinte pour reconstruire ce qui dépend d'une région changée.

## Voir aussi

- [Types intégrés](/fr/guide/layouts/introduction/levels/#types-intégrés) liste les types intégrés et leurs fentes.
- [Règles d'insertion](/fr/guide/layouts/building/recipe-templates-and-variants/#règles-d-insertion) explique comment remplir les points d'insertion du modèle.
- [Où trouver la spécification](/fr/guide/layouts/reference/specification/) couvre le paquet Composition Regions.
