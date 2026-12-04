---
title: "Modèles, insertions et variantes"
description: "Une recette assemble une page à partir de modèles et de fragments réutilisables. Les réglages déterminent les variantes à employer."
---

# Modèles, insertions et variantes

Une recette assemble une page à partir de modèles et de fragments réutilisables. Les paramètres déterminent les variantes à inclure. Les règles suivantes régissent les points d'insertion, la sélection de branches et les références.

## Terminologie des recettes

Une recette (`simai.composition.recipe`) utilise cinq concepts.

| Durée | Signification |
|:---|:---|
| ** Template** (`template`) | Structure partagée pour une page ou une section, avec paramètres et points d'insertion nommés |
| **Fragment** (`fragment`) | Partie réutilisable ** sans paramètres** ou points d'insertion |
| **Point d'insertion** (`insertSlot`) | Emplacement dans un modèle où l'appelant peut fournir du contenu |
| **Sélection** (`select`) | Choix d'une seule branche selon un réglage |
| **Introduction** (`input`) | Valeur externe déclarée, comme un paramètre, un paramètre de site ou un contenu |

Si une partie réutilisable accepte des paramètres ou des enfants, définissez-le comme un modèle, quel que soit le nom de la bibliothèque. Le passage de paramètres à une référence de fragment est une erreur. Ceci donne à chaque source un formulaire à valider.

## Entrées de recettes

Chaque entrée dans un arbre de recettes a un `id` et exactement l'une des suivantes:

- `node` décrit un nœud ordinaire dans le Document résultant.
- `ref` renvoie à un modèle ou à un fragment.
- `select` choisit une branche.

Dans la fente d'un nœud, vous pouvez également utiliser `insertSlot` pour un modèle [point d'insertion](#terminologie-des-recettes). Il ne peut pas être la racine d'une recette.

Chaque valeur à l'intérieur d'un nœud comporte un enveloppeur : `literal` pour JSON utilisé comme écrit, `input` pour une entrée de recette déclarée, ou `parameter` pour un paramètre de l'appel de modèle de jointation le plus proche. Le constructeur ne coordonne ni n'évalue les expressions.

## Exemple : un article avec deux en-têtes

Le modèle d'article déclare les points d'insertion `header` et `main`. La recette passe un choix entre un en-tête compact et élargi à `header`, et le texte de l'article à `main` :

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

Avec `headerMode = expanded`, le Document contient une page, une section avec le titre élargi et une ligne supplémentaire de texte d'en-tête, et un paragraphe avec le corps de l'article. Avec `compact`, la ligne supplémentaire est absente. Le Document contient **seulement la branche sélectionnée**.

Le [jeu d’essai JSON](/fr/demos/guide/composition-recipe/header-switch.json) comprend la recette complète, les enregistrements source et la sortie prévue pour les deux modes. Essayez le [article avec deux en-têtes](/fr/guide/layouts/introduction/recipe-document-html/#exemple-un-article-avec-deux-en-têtes) pour voir son fonctionnement.

## Règles d'insertion

- Fourniture d'un emplacement ** remplace** le contenu par défaut du modèle.
- Omettre une fente **utilise** le contenu par défaut.
- En passant un tableau vide (`[]`) **clears** le point d'insertion.
- Fournir un emplacement que le modèle n'utilise jamais est une erreur. Cela empêche la construction de jeter silencieusement le contenu de l'auteur.
- Le constructeur vérifie les contraintes de fente après l'expansion et les vérifie à nouveau par rapport au manifeste de type final.

## Règles de sélection

- Une valeur de sélection doit être une chaîne d'un ensemble prédéfini. Une recette ne peut pas contenir les conditions JavaScript.
- Si l'entrée est manquante, le constructeur utilise sa valeur par défaut si disponible, puis revient à la branche explicite `missingCase`.
- Une valeur inconnue, un refus d'accès ou une erreur de source échoue à la construction.
- **Le constructeur vérifie la syntaxe de chaque branche et lit les sources uniquement pour la branche sélectionnée.** L'édition d'un en-tête inutilisé ne déclenche donc pas la reconstruction d'une page.

## Références et références épinglées qui suivent la publication

Chaque référence de modèle ou de fragment spécifie un propriétaire, un nom et une politique :

- `pinned` (recommandé) sélectionne la révision exacte dans `revision`. Un défaut de concordance produit `revision_mismatch`.
- `follow-published` suit la révision publiée par l'intermédiaire de `pointer`. Choisir cette politique ajoute explicitement une entrée séparée à la liste des dépendances.

Le champ `policy` est requis. La validation rejette une référence qui l'omet.

Une référence qui se revient, directement ou indirectement, produit `reference_cycle` avec la chaîne complète d'appels.

## Identifiants stables

Chaque noeud Document reçoit un ID dérivé de son chemin de construction. L'ID se compose de `n-` et d'un hachage SHA-256 de l'ID Recette et de la séquence de noeud, de référence, de sélection, de fente et d'étapes d'insertion.

- Réordination des frères et sœurs **préserve** leurs ID.
- Déplacement d'un nœud vers un autre endroit **change** son ID.
- La révision de la source est exclue de l'ID, donc la mise à jour d'un modèle préserve les références à ses nœuds.

## Utilisation d'une recette comme contenu de page

Une recette peut fournir le contenu d'une page de documentation ordinaire. Dans Docara, le fichier Markdown de la page ne nécessite que le titre et le chemin vers la description JSON :

```markdown
---
title: Product catalog
composition_recipe: composition/catalog/descriptor.json
---
```

Au moment de la compilation, Docara rend HTML avec le module de composition à partir de la distribution de frameworks épinglée. Il ajoute ensuite la shell de documentation, y compris le menu, le thème, la recherche et la navigation. La compilation peut être exécutée directement à partir de la distribution.

## Voir aussi

- [Étapes de construction](/fr/guide/layouts/introduction/document-flow/) suit la construction de Recette à HTML.
- [Entrées et sources de données](/fr/guide/layouts/content-and-data/data-sources/) décrit les entrées de recettes.
- [Instantanés et mise en cache](/fr/guide/layouts/content-and-data/snapshots-and-cache/) couvre la liste des dépendances.
- [Diagnostic](/fr/guide/layouts/reference/diagnostics/) explique le diagnostic de construction.
