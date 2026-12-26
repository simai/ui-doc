---
title: "Sens de l’écriture"
description: "Utilisez les propriétés logiques et adaptez les contrôles aux écritures de gauche à droite et de droite à gauche."
---

# Sens de l’écriture

SIMAI Framework supporte l'écriture de gauche à droite (LTR) et de droite à gauche (RTL). Utilisez le positionnement de direction-conscient afin que la même disposition fonctionne dans les deux directions.

## Début et fin de ligne

Dans une écriture de droite à gauche, les espacements, les icônes, les menus et la navigation peuvent changer de sens avec le texte. Le framework désigne les côtés qui suivent le sens de l’écriture par **début de ligne (`start`)** et **fin de ligne (`end`)**. En RTL, la ligne commence à droite.

Définissez l'attribut `dir` sur le document ou un conteneur. Les composants lisent la direction de CSS et du DOM. Les données restent dans son ordre original.

```html
<div dir="rtl" class="p-inline-start-4">La ligne commence à droite</div>
```

### Exemple

Les deux panneaux appliquent le même espacement intérieur au début de la ligne. Comparez la position de l'étiquette dans chaque direction d'écriture :

:::example {id="guide/directions" label="Le même espacement intérieur en ligne"}
:::

Gardez à l'esprit ces comportements :

- **Paramètre `dir` séparé de `lang`.** Une page arabe ou hébreu a besoin des deux attributs, par exemple `<html lang="ar" dir="rtl">`. Core définit `dir` sur `<html>` uniquement lorsqu'il manque, en utilisant la direction CSS calculée. La page fournit `lang`.
- **Les composants inversent leurs propres flèches**, notamment dans la pagination, les menus et le fil d’Ariane. **Les icônes fournies par le projet** restent telles quelles, y compris `icon-start` et `icon-end` sur un bouton ou les icônes ajoutées dans le balisage. Choisissez une icône adaptée au RTL ou retournez-la en CSS, par exemple avec `[dir="rtl"] .project-next .sf-icon { transform: scaleX(-1); }`. La police d’icônes n’inverse aucun glyphe, y compris `arrow_*`, `chevron_*` ou `keyboard_arrow_*`.
- **Changer `dir` à l'heure d'exécution.** Les règles utilisant `[dir="rtl"]` et `:dir()` s'appliquent immédiatement. Les composants qui calculent les positions dans JavaScript, tels que les calendriers et les popovers, lisent la direction la prochaine fois qu'ils s'ouvrent.
- **Panneaux montés ailleurs dans le DOM.** La liste de `sf-dropdown`, le calendrier de `sf-input-date`, les panneaux latéraux et les infobulles reprennent le sens du composant ou de son déclencheur. Ils lisent `dir` sur l’ancêtre le plus proche et se rabattent sur `html`. Il suffit donc de définir `dir` sur le conteneur, même si le panneau est monté sous `body`.

## Règles

- Utiliser **propriétés logiques** pour l’espacement et le positionnement en ligne: `padding-inline-start`, `margin-inline-end`, et `inset-inline-start`. Les utilitaires d'espacement horizontal utilisent des côtés logiques: `p-inline-start-N`, `p-inline-end-N`, `p-x-N`, et `m-inline-start-N`. Ils n'ont pas de variantes physiques `left` ou `right`.
- Les côtés verticaux (`top` et `bottom`) restent les mêmes dans LTR et RTL.
- Les coordonnées de l'affichage, les positions de glissement, la géométrie du curseur et les calculs de la bibliothèque de tiers utilisent toujours des coordonnées physiques.
- Un `translateX` dépendant de la direction nécessite une valeur RTL explicite. Changer la propriété de positionnement seul est insuffisant.
- La construction ajoute un repli physique avant chaque propriété logique pour les navigateurs plus anciens. La déclaration logique a priorité dans les navigateurs qui la supportent.

## Noms des paramètres des composants

Les boutons et badges utilisent `icon-start` et `icon-end`, les champs utilisent `icon-start` et `text-end`, et les tiroirs utilisent `inline-start` et `inline-end`. Voir la page de référence de chaque composant pour les détails.

- Testez également une page LTR normalement dans RTL, ce qui permet de repérer plus facilement le positionnement physique involontaire.

## Voir aussi

- [Types de valeur](/fr/guide/size-and-type/scales/#types-de-valeur) — valeurs de direction et d'alignement.
- [Noms d'utilité](/fr/guide/utilities/naming/) et [Valeurs](/fr/guide/utilities/values/) — syntaxe logique d'utilité.
- [Composantes](/fr/components/) et [Composants intelligents](/fr/smart/) — paramètres latéraux pour les composants individuels.
- [Langue de l’interface](/fr/guide/size-and-type/language/) — définir le langage de page indépendamment de la direction.
