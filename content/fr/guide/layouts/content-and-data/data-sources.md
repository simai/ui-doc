---
title: "Entrées et sources de données"
description: "La recette déclare ses entrées et leurs liaisons aux sources. L’application récupère les données dans sa base ou via son API."
---

# Entrées et sources de données

Une recette déclare les entrées dont elle a besoin. Dans le document résolu, un nœud peut conserver une reliure qui identifie d'où proviennent ses données.

## Inputs de recettes

Une recette **déclare** les entrées et les sorties de base de données et d'API d'accès au produit. Il existe trois types d'entrées :

- `parameter` est une valeur simple sans source externe.
- `setting` est un site, une section ou une page.
- `content` fournit du contenu.

Chaque entrée déclare un schéma de valeur. Paramètres et contenu déclarent également `expectedOrigin` avec le propriétaire attendu, le nom et, au besoin, la révision.

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

La valeur par défaut d'une entrée doit être littérale.

Utilisez les entrées pour le texte, les cartes ou les paramètres fournis par une base de données, une API de projet ou un CMS. Le projet vérifie l'accès et passe le framework d'un [instantané d'entrée](/fr/guide/layouts/content-and-data/snapshots-and-cache/#snapshot-d-entrée) fiable. Gardez des jetons, des URL SQL, des URL privées et des requêtes hors de la recette.

## Lien avec la source

Un noeud avec contenu externe stocke un **binding** dans `bindings`. Dans la recette, écrivez le formulaire `{input, target}`. Dans le document résolu, il s'élargit dans un enregistrement de provenance complet :

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

La liaison identifie l'ensemble de données derrière le nœud : son `owner`, son nom (`ref`), le champ du noeud (`target`), et la révision. Une liaison ne charge ni données ni ne permet l'accès. La fonction `normalize()` collecte les liaisons du Document dans une liste de dépendances.

Le projet fournit une valeur seulement après vérification de l'accès. Le framework vérifie sa portée, sa provenance, sa révision et ses empreintes. Le refus d'accès échoue à la construction sans produire un document partiel.
