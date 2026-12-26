---
title: "Page"
description: "Utilisez layout.page à la racine d’un document qui représente un écran complet ou une page autonome."
---

# Page

`layout.page` est le type de racine de page d'un document d'interface. Chaque document a exactement une racine. Utilisez une page pour un contenu en plein écran ou autonome publié à sa propre URL. Pour un fragment qui va à l'intérieur d'une page existante, utilisez une section ou un [bloc](/fr/guide/layouts/building/block/).

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

La valeur `ui-layout` de `profile` identifie le document comme une interface. Le tableau `default` contient les éléments en ordre d'affichage. Une page intégrée se traduit par `<main>`. Si la page hôte contient déjà un `<main>`, utilisez une section comme racine de document.

La page intégrée a un seul emplacement, `default`. Un modèle de recette peut déclarer des points d'insertion tels que `header` et `main`. La construction place leur contenu dans le emplacement `default` comme enfants ordinaires dans l'ordre spécifié.
