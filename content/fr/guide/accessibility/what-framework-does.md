---
title: "Ce que fournit SIMAI Framework"
description: "Fonctions intégrées pour le focus, le clavier, les rôles, le grossissement du texte, les animations, le contraste et les langues."
---

# Ce que fournit SIMAI Framework

Les sites qui utilisent SIMAI Framework bénéficient des fonctions suivantes sans configuration supplémentaire. Le framework vérifie ces comportements à chaque version.

| Fonction | Comportement |
|:---|:---|
| Grossissement du texte | Les dimensions du texte et des éléments sont exprimées en `rem`. L’interface s’adapte à la taille de texte du navigateur et au zoom sans tronquer le contenu. |
| Focus visible | Tout élément accessible par tabulation reçoit un contour `:focus-visible` utilisant `--sf-focus` dans les deux thèmes. |
| Navigation au clavier | Les composants intelligents gèrent Tab, Entrée, Espace, Échap et les flèches dans les listes et les menus. Consultez les [commandes par composant](/fr/guide/accessibility/components/). |
| Rôles et noms | Les composants définissent leur rôle, leur nom et leurs états (`aria-expanded`, `aria-pressed`, `aria-current`). Ils annoncent les changements dans une zone `role="status"`. |
| Thèmes de contraste du système | Lorsque `forced-colors: active` est actif, par exemple avec un thème de contraste Windows, les composants conservent leurs formes, bordures et indicateurs de focus avec les couleurs du système. |
| Réduction des animations | La préférence `prefers-reduced-motion` et le réglage d’arrêt des animations désactivent les animations, le défilement automatique et les effets. |
| Contraste renforcé | Avec `prefers-contrast: more`, les bordures discrètes et les textes secondaires prennent la couleur normale du texte. |
| Réduction de la transparence | Avec `prefers-reduced-transparency`, les effets de verre et de flou sont remplacés par des aplats opaques. |
| Thème sombre | Chaque couleur dispose d’une paire `light-dark()`. Le thème suit le système ou le choix de l’utilisateur et préserve le contraste dans les deux modes. |
| Langue | Les composants déterminent la langue des textes à partir de l’attribut `lang` le plus proche. Le registre comprend onze langues et accepte des traductions personnalisées. |
| Écriture de droite à gauche | Les propriétés logiques définissent les côtés et les espacements. La disposition s’inverse avec `dir="rtl"`. |
| Lien d’évitement | Core insère un lien permettant d’aller directement au contenu au début de `<body>` si la page possède une région principale et n’a pas déjà son propre lien. |
| Réglages d’affichage | `SF.displaySettings` et le [panneau de réglages](/fr/guide/accessibility/display-settings/) proposent un texte agrandi jusqu’à 200 %, cinq palettes, ainsi que des réglages d’espacement, d’images et d’animations. Les préférences restent dans le navigateur. |

## Ce qui relève de l’auteur du site

L’auteur connaît le sens du contenu. Organisez les titres dans un ordre logique, décrivez les images, nommez clairement les liens et expliquez les erreurs. Vérifiez le contraste des couleurs personnalisées et le retour à la ligne des éléments au zoom. Consultez la [liste de vérification](/fr/guide/accessibility/author-checklist/).

## Voir aussi

- [Surfaces et accessibilité](/fr/guide/components/surfaces-and-accessibility/) explique le rôle des bordures, de la hauteur et de la couleur des icônes.
- [Contraste](/fr/guide/colour/contrast/) donne les seuils pour le texte et les bordures.
