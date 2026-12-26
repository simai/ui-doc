---
title: "Instantanés et mise en cache"
description: "Chaque construction lit un instantané cohérent des entrées et renvoie les dépendances nécessaires à la mise en cache."
---

# Instantanés et mise en cache

Chaque compilation commence par un instantané d'entrée. Il retourne une liste de dépendances que le produit peut utiliser pour maintenir son cache.

## Snapshot d'entrée

Avant de construire, le produit vérifie les permissions et fournit un instantané **entrée** (`simai.composition.inputs`). Chaque entrée comprend le type d'entrée, sa valeur, son empreinte et sa provenance: portée du site, propriétaire, nom et révision.

Le framework vérifie le type, le schéma, la portée et la provenance et réévalue l'empreinte. Une empreinte correspondante confirme que la valeur est arrivée inchangée. **Le produit vérifie l'authenticité de la source et autorise l'accès.**

Les règles suivantes maintiennent le snapshot cohérent :

- L'instantané reste fixe pour toute la compilation, de sorte qu'une page ne peut pas mélanger un ancien modèle avec un contenu plus récent.
- Chaque entrée est lue une fois. Les références suivantes réutilisent la même valeur.
- **Le déni d'accès produit une erreur `access_denied`.** Une valeur par défaut peut remplir une entrée manquante, mais ne peut masquer un déni d'accès ou une source corrompue.

Le framework obtient la portée du site (`scope`) du contexte de confiance du produit. La recette ne peut pas le définir.

## Liste et cache des dépendances

En plus du Document, la compilation renvoie une **dependance list** (`simai.composition.dependencies`) pour le cachement. Elle enregistre uniquement ce qui a contribué au résultat :

- Les modèles et les fragments sont lus, avec leurs révisions et leurs empreintes.
- Les entrées utilisées, y compris si chaque valeur a été fournie ou prise d'une valeur par défaut.
- L'empreinte du document résolu.
- Les empreintes de l'exécution pour le contrat, le registre de type et le render.

Pour un article à en-tête compact, le résultat dépend du modèle de l’article, du fragment `header.compact`, du réglage `headerMode` et du texte. La liste exclut `header.expanded` : modifier ce fragment ne change pas la page. Si la construction consulte plusieurs fois la même entrée, elle réutilise la valeur déjà lue.

Voici une partie de la liste des dépendances pour l'en-tête compact :

```json
{
  "references": [
    {"kind": "template", "ref": "article", "revision": "r1"},
    {"kind": "fragment", "ref": "header.compact", "revision": "r1"}
  ],
  "inputs": [
    {"name": "headerMode", "resolution": "provided"},
    {"name": "body", "resolution": "provided"}
  ]
}
```

Les résultats attendus dans le [jeu d’essai JSON](/fr/demos/guide/composition-recipe/header-switch.json) comprennent la liste complète et ses empreintes.

Lorsqu'une entrée manquante est fournie par défaut, la liste des dépendances identifie toujours la source manquante ****. Cela permet au produit de détecter quand cette source devient disponible.

Inclure les empreintes et les empreintes d'exécution dans la clé cache du produit. Le framework rapporte les dépendances. Le produit décide où stocker les résultats cache, combien de temps pour les conserver et quand les rendre actifs.
