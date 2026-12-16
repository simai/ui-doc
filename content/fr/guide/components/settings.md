---
title: "Réglages et tailles"
description: "Les réglages communs aux composants déterminent leur apparence, leur état sémantique, leur contenu, leur taille et leur jeu de couleurs."
---

# Réglages et tailles

Cette page décrit les réglages communs d’apparence, d’état, de contenu et de jeu de couleurs, puis l’échelle de tailles utilisée par tous les composants.

## Réglages communs aux composants

Un réglage contrôle un aspect d'un composant. Les sections suivantes énumèrent les noms et valeurs canoniques de ces paramètres.

### Effet de chaque réglage

Un composant peut avoir plusieurs paramètres indépendants. Les composants standards les expriment par des classes de modification. Les composants intelligents utilisent les mêmes noms de paramètres que les attributs sur l'élément.

| Nom | Ce qu'il contrôle | Exemple |
|:---|:---|:---|
| `appearance` | Comment l'élément est dessiné | `sf-button--outline`, `sf-input--filled` |
| `status` | Ce que l'élément communique | `sf-alert--error`, `sf-badge--success` |
| `kind` | Ce que l'élément contient ou représente | Valeurs telles que `icon`, `avatar`, `checkbox`, et `file` |
| `size` | Une étape sur l'échelle de taille partagée | `sf-button--size-1`, `sf-input--size-2` |
| `scheme` | Quelle famille de couleurs sémantiques à utiliser | `sf-button--primary`, `sf-button--on-surface` |

Les valeurs communes comprennent:

- `appearance` : Les boutons supportent `default`, `tonal`, `outline` et `ghost`. Les champs supportent `bordered` et `filled`.
- `status` : Les messages partagent les valeurs `neutral`, `info`, `success`, `warning`, et `error`. Les boutons, les boutons d'icônes et les éléments de menu ont un statut, `danger`, pour une action destructrice.
- `scheme` : `primary`, `secondary`, `on-surface` et `on-surface-variant`.
- `size` : Un pas sur la [échelle de taille partagée](#une-échelle-de-tailles-commune-aux-composants).

Les paramètres peuvent fonctionner ensemble. Par exemple, une balise peut contenir une case à cocher ( `kind`), indiquer le succès ( `status`), et utiliser une apparence fantôme ( `appearance`).

### Jeu de couleurs et état sémantique

`scheme` sélectionne une famille de **colores**. Chaque aspect est disponible dans chaque schéma. Par exemple, `outline primary` et `outline on-surface` donnent un bouton la même apparence de contour dans différentes couleurs.

`status` spécifie **ce que l'élément communique**. Un bouton supporte uniquement `status="danger"`, qui marque une action destructrice. Un bouton prend un modificateur de couleur, donc lorsqu'un statut est défini, il a priorité sur le schéma :

```html
<!-- Supprimer: bouton défini pour une action destructrice -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">Supprimer</span>
</button>
```

### Noms canoniques et compatibilité

Dans le balisage, utilisez les noms et valeurs canoniques répertoriés sous [Effet de chaque réglage](#effet-de-chaque-réglage). Pour plus de détails sur la façon dont le Framework gère et retire les noms précédents, voir [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/).

Une ancienne valeur ou un ancien nom de réglage reste utilisable durant sa période de compatibilité. Si les deux noms sont présents sur l’élément, le nom canonique l’emporte. Consultez [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/) ou les tableaux de la fiche du composant pour retrouver les anciens noms.

**Choisir un réglage.** Partez de ce que vous souhaitez changer : `appearance` pour l’apparence, `status` pour signaler une erreur et `kind` pour le contenu. Si le composant propose encore seulement `type`, consultez ses valeurs admises pour savoir à laquelle de ces fonctions il correspond.

### Comportement, attributs HTML et réglages propres au composant

- `mode` contrôle **comportement**. Par exemple, une boîte de dialogue peut se charger immédiatement ou sur demande, et une liste peut sélectionner ou ajouter des balises.
- L'attribut `type` natif sur `<input>` et `<button>` appartient à HTML.
- Certains composants prennent aussi en charge `height` et `radius`. Modifier `height` ajuste l’espacement intérieur vertical et donc la hauteur du contrôle, sans changer son niveau de taille. Les boutons intelligents utilisent l’attribut `height`. Les boutons à classes utilisent `sf-button--height-low`, `sf-button--height-high` ou `sf-button--height-highest`. Aucune classe n’est nécessaire pour la hauteur par défaut. Voir [Hauteur](/fr/guide/size-and-type/size-ladder/#hauteur).

**Voir aussi:** [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/) pour la compatibilité et les mises à jour, [Hauteur](/fr/guide/size-and-type/size-ladder/#hauteur), [Une échelle de tailles commune aux composants](#une-échelle-de-tailles-commune-aux-composants) et [Un composant et son équivalent intelligent](/fr/guide/components/smart-twin/).

## Une échelle de tailles commune aux composants

Tous les composants suivent l’[même échelle de taille](/fr/guide/size-and-type/size-ladder/) : ceux de même niveau s’alignent sans ajustement. Chaque composant expose les niveaux qui lui sont utiles, sous les noms communs. Le niveau détermine la hauteur de ligne, la hauteur du contrôle, la taille de l’icône et l’écart entre l’image et son libellé.

**Un champ et un bouton avec le même `size` ont la même hauteur.** Un champ de taille `1` s'aligne avec un bouton de taille `1` sans ajustement.

**Les champs de formulaires sont disponibles en trois tailles : `1/2`, `1`, et `2`.** Les boutons et autres composants prennent en charge plus d'étapes. Chaque page de référence des composants énumère ses tailles supportées.

La [standard de géométrie](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques) dimensionne les éléments internes d’après la hauteur de ligne de leur niveau. Ajustez l’espacement intérieur si un élément manque de place. La bordure est comprise dans la hauteur : deux boutons de même taille restent aussi hauts l’un que l’autre, avec ou sans bordure. Les éléments liés partagent le même axe de départ du contenu, par exemple un champ et sa liste ouverte ou un contrôle et son libellé. Les formules figurent dans [Les composants utilisent la même étape](/fr/guide/size-and-type/size-ladder/#un-même-niveau-pour-plusieurs-composants) et [Axes de contrôle et d'alignement partagé](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs). Les tests mesurent chaque règle en largeurs mobile et bureau sans marge de tolérance.

**Voir aussi :** [Échelle des tailles](/fr/guide/size-and-type/size-ladder/), [Normes et contrôles géométriques](/fr/guide/size-and-type/geometry/#normes-et-contrôles-géométriques), et [Apparence et taille d’un champ](/fr/guide/components/form-fields/#apparence-et-taille-d-un-champ).
