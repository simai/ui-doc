---
title: "Couches de cascade"
description: "Comprenez comment les couches de cascade du framework et les styles du projet déterminent la déclaration CSS prioritaire."
---

# Couches de cascade

Les calques Cascade établissent la priorité entre les styles de framework et de projet. Lorsque les déclarations dans les différents calques rivalisent, leur ordre de calque peut régler le résultat avant que la spécificité du sélecteur entre en jeu.

## Comment fonctionnent les couches

Le framework déclare les styles et les jetons dans ** calques en cascade nommés** avec `@layer`. Seuls `@font-face` et les unités de base de l'échelle de dimensionnement se trouvent en dehors des calques (voir [Où les jetons sont déclarés](/fr/guide/colour/design-tokens/#où-les-jetons-sont-déclarés) ). La première règle dans `core.css` établit leur ordre :

```css
@layer sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states;
```

**Pour les déclarations normales, une couche ultérieure gagne sur une couche antérieure, indépendamment de la spécificité du sélecteur.** La spécificité résout les sélecteurs concurrents dans la même couche.

Sans calques, un utilitaire et un composant pourraient rivaliser avec la spécificité du sélecteur et l'ordre de fichier. Avec les calques, le framework fixe une fois leur priorité relative.

## Contenu des couches

| Couche | Table des matières |
|:---|:---|
| `sf.reset` | Réservé pour la normalisation du style de navigateur. Actuellement vide. |
| `sf.tokens` | Variables de visualisation interne. |
| `sf.base` | Primitifs et rôles pour la couleur, la taille, l'opacité et les ombres. Styles de base pour des éléments tels que `body`, `input`, et `mark`, plus le style d'icônes. |
| `sf.paint` | Composant remplit, bordures et couleurs. |
| `sf.utilities` | Toutes les classes utilitaires. |
| `sf.components` | Géométrie et structure des composants, y compris les tailles, l’espacement intérieur et le placement des pièces. |
| `sf.overrides` | Les ajustements d'un composant font à un autre composant à l'intérieur. |
| `sf.states` | Valeurs dépendantes de l'État qui ont priorité sur ces ajustements. |

Rechercher des jetons de couleur dans `sf.base`. Le calque `sf.tokens` contient des variables de viewport.

La règle de base `body` dans `sf.base` fournit l'arrière-plan de la page ( `--sf-surface-page` ) et la couleur du texte ( `--sf-on-surface` ). Une page peut utiliser ces valeurs par défaut directement. Un [région avec un thème différent](/fr/guide/colour/themes/#une-région-avec-un-thème-différent) a besoin de sa propre couleur d'arrière-plan et de texte.

## Trois effets de l'ordre des couches

**Les utilitaires peuvent surpasser les couleurs d'un composant tout en préservant sa géométrie.** Les remplissages, bordures et couleurs de texte sont en `sf.paint`, avant `sf.utilities`. Par exemple, `sf-card bg-success-container` change le remplissage d'une carte, et `sf-button border-primary` change la couleur de bordure d'un bouton. La géométrie du composant est en `sf.components`, après `sf.utilities`, donc `p-4` ne change pas l’espacement intérieur intégré d'un bouton. Pour ajuster les couleurs ou la géométrie entre les composants, éditez des jetons partagés tels que les rôles de couleur, les primitifs de palette et les radii. Voir [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception).

Il y a deux exceptions. Premièrement, les composants peuvent définir des modificateurs avec des noms d'utilité. Par exemple, le [bouton](/fr/components/actions/buttons/) définit `.sf-button.radius-square`, `.sf-button.radius-rounded`, et `.sf-button.radius-default` dans son propre calque `sf.components`, de sorte que ces modificateurs s'appliquent. Chaque composant liste les modificateurs qu'il supporte.

Deuxièmement, `!important` inverse la priorité de la couche. Un petit groupe d'utilitaires de framework l'utilise pour recolorer une ombre dans un état spécifique. Les utilitaires de projet n'en ont pas besoin.

**Normal non stratifié CSS a priorité sur normal stratifié CSS.** Une règle de projet en dehors de `@layer` peut surpasser n'importe quelle couche de framework, y compris `sf.states`. Le même comportement rend une règle de framework non stratifié errant difficile à surpasser en utilisant des calques. Un test de contrat vérifie donc que la couleur de l'icône est déclarée à l'intérieur de `sf.base`.

**La première déclaration corrige l'ordre.** La réouverture de `@layer sf.components { … }` plus tard dans une feuille de style ajoute des règles au calque existant sans le déplacer.

## Remplacer les valeurs du framework

Déclarez des surcharges de jetons partagés dans une **catégorie de projet** dans une feuille de style chargée après `core.css`. Une nouvelle couche introduite suit toutes les couches de framework et a priorité sur les déclarations normales dans `sf.base`, quelle que soit la spécificité. Cet exemple change le rayon pour les commandes et les surfaces :

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
  }
}
```

Utiliser ces règles :

- Surpasser les rôles partagés, les primitifs ou les étapes d'échelle. Voir [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception) pour savoir comment personnaliser les composants à travers ces valeurs.
- Introduire la couche de projet après `core.css`. Une couche nommée pour la première fois avant les couches de framework a une priorité inférieure pour les déclarations normales.
- Un rôle non couché ou un surchargement primitif a également priorité sur `sf.base`. Vous pouvez déclarer un [thème du projet personnalisé](/fr/guide/colour/themes/#thèmes-propres-au-projet) sans augmenter la spécificité du sélecteur.
- Gardez les règles de projet dans votre propre calque. Les calques `sf.*` appartiennent au framework.

Les composants du paquet, y compris ceux de `pro`, utilisent les mêmes couches de framework : `sf.components`, plus `sf.overrides` et `sf.states` au besoin. Leur position dans la cascade suit les mêmes règles que les composants intégrés.

## Trouvez la règle gagnante

Le CSS publié contient les règles `@supports` nichées, `@layer` et `:where()`. Inspecter les styles calculés de l'élément dans les outils de développement du navigateur pour voir quelle déclaration s'applique dans le contexte actuel. Pour la mise en page, voir le [vérification de la mise en page des composants](/fr/guide/utilities/layout/#disposer-les-éléments-d-un-composant-dans-le-balisage).

## Voir aussi

- [Où les jetons sont déclarés](/fr/guide/colour/design-tokens/#où-les-jetons-sont-déclarés) — emplacement des jetons par couche.
- [Thèmes propres au projet](/fr/guide/colour/themes/#thèmes-propres-au-projet) — rôles et primitifs dans le projet CSS.
- [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception) — réglage de l'aspect du composant.
- [Couleurs](/fr/guide/utilities/values/#couleurs) — utilitaires couleur.
- [Vérifications](/fr/guide/colour/themes/#vérifications) — le contrat `core-layer-order`.
