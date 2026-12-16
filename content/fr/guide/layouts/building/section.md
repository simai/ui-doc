---
title: "Section"
description: "Regroupez les contenus liés avec layout.section, par exemple une introduction, les avantages d’une offre, les résultats du catalogue ou les coordonnées."
---

# Section

Utilisez `layout.section` pour les éléments qui partagent un sujet ou un but, tels qu'une introduction, des avantages, des résultats de catalogue ou des coordonnées. La section suivante contient un titre et précise les options de présentation :

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "À propos"}]}}
  ]}
}
```

Le champ `presentation` accepte uniquement les options déclarées dans le manifeste de type. Une section supporte les préréglages `surface` et `contrast` et les modifications `contained` et `spacious`. La validation rejette d'autres valeurs. Le render intégré omet ces paramètres de présentation à partir de son balisage. Voir [Types intégrés](/fr/guide/layouts/introduction/levels/#types-intégrés). Un document ne peut pas fournir des classes CSS arbitraires.

Par défaut, une section est munie d'un espacement intérieur haut et bas et garde le texte loin des bords de la page. Le render applique les utilitaires SIMAI Framework selon le type par défaut : `normal` largeur et `padding_y: 8`. L'exemple ci-dessus produit ce markup :

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">À propos de nous</h1>
    </div>
  </div>
</section>
```

- `frame` centre le conteneur de la page et fournit ses marges latérales.
- `content` contient les blocs de la section. Une colonne `flex flex-col` avec `gap-y-3` les place de manière uniforme, 24 px à part sur le bureau et 16 px sur les téléphones. Définissez `gap` pour personnaliser l'espacement par point d'arrêt. Définissez `columns` transforme le contenu en une grille et utilise `gap` de la grille pour l'espacement.
- Un conteneur à l'intérieur de la section reçoit `container-flush` pour éviter un second ensemble de marges latérales. Sur un téléphone, son texte a la même largeur disponible que le texte de la section.

Les valeurs de documents surpassent ces valeurs par défaut. Par exemple, une section avec `"props": {"width": "full", "padding_y": 4}` se transforme en `<section class="p-y-4" data-sf-composition-id="intro">` sans les pièces `frame` et `content`.

La section stocke ses nœuds enfants en ordre. Le projet traite le chargement des données et les actions. Dans l'exemple [Catalogue de produits](/fr/guide/layouts/examples/catalog/), le titre, l'introduction et les colonnes partagent une section. Modifier le JSON pour voir le résultat immédiatement.
