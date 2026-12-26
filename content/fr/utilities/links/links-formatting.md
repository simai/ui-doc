---
title: "Liens"
description: "Comment les couleurs Core se lient dans le texte du corps, comment hériter la couleur du texte environnant et comment styler un soulènement."
---

# Liens

Core utilise le rôle de couleur de lien pour les liens dans le texte du corps et change leur couleur au survol, sur presse et après une visite. Utilisez les classes `link-*` pour hériter la couleur du texte environnant ou un style de souligné.

## Exemple

### Couleur par défaut

Un lien sans classe et un lien avec une classe `link-…` utilisent tous deux le rôle de couleur de lien. Passez sur chaque lien et appuyez sur pour voir les états.

:::example {id="utilities/links/links-formatting" label="Liens avec et sans un lien-... classe"}
:::

### Couleur du texte environnant

La classe apparaît sous chaque exemple. Passez sur les liens. `link-inherit` utilise la couleur du texte environnant uniquement au repos. `link-inherit-link` utilise également sur le survol.

:::example {id="utilities/links/links-inherit" label="link-inherit et link-inherit-link"}
:::

### Style de soulignement

Utilisez `underline` ou `hover:underline` pour afficher un soulignement. Utilisez `link-dotted` ou `link-dashed` pour dessiner la ligne.

:::example {id="utilities/links/links-underline" label="link-dotted et link-dashed"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | même au repos et en plan | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` au repos et au survol | — |

Chaque classe s'applique au lien lui-même ou aux liens à l'intérieur de l'élément qui porte la classe.

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

## Utilisation

### Couleur par défaut

Core applique le rôle de couleur de lien à trois types de liens :

- un lien sans attribut `class`
- un lien avec un nom de classe contenant `link-`, tel que `link-dotted`
- un lien précédé d'un élément frère avec une telle classe

| État | Couleur de texte et de soulignement |
| :--- | :--- |
| en repos | `--sf-link` |
| planer | `--sf-link-hover` |
| Active | `--sf-link-active` |
| visité | `--sf-link-visited` |

Voir [Lien](/fr/guide/colour/colour-roles/#rôles-des-couleurs-utilitaires) pour les valeurs de rôle dans les thèmes clairs et sombres. Le soulignement se trouve `--sf-a3` en dessous du texte.

Core définit des couleurs de repos, actives et visitées pour tous les liens sauf les boutons `sf-button`. Un lien avec d'autres classes prend sa couleur de repos de son composant.

Un utilitaire de couleur sur le lien lui-même (`color-on-surface` ou une autre classe `color-*`) surpasse ces couleurs d'état parce que le calque utilitaire suit le calque de base Core. Donnez au lien un autre signe de hover, comme un soulignement. Voir [Calques de cascade](/fr/guide/colour/cascade-layers/).

La troisième règle maintient des liens adjacents de la même couleur. Dans `<a class="link-dotted" href="/a">First</a> · <a class="font-bold" href="/b">Second</a>`, le deuxième lien prend la couleur du lien parce que le lien précédent a une classe `link-`, même si sa propre classe ne définit pas de couleur.

Un lien à l'intérieur d'un élément avec la classe `disabled` utilise la couleur du texte environnant et le curseur par défaut.

### Couleur du texte environnant

Un lien dans un bloc coloré, comme une alerte ou une légende sur un fond coloré, devrait correspondre au texte environnant.

- `link-inherit` utilise la couleur du texte environnant au repos. Sur le plan et appuyez, le lien utilise les rôles `--sf-link-hover` et `--sf-link-active` comme un signal interactif.
- `link-inherit-link` utilise la couleur du texte environnant au repos, sur le survol et sur la presse. Gardez un soulignement comme un signal visuel.

```html
<p class="color-error">Impossible de sauver. <a href="/help" class="link-inherit">En savoir plus</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">Termes</a>
</div>
```

### Soulignement

Les liens n'ont pas de souligné par défaut. Utilisez le [classes de décoration de texte](/fr/utilities/text-formatting/text-decoration/) pour en ajouter une. `underline` montre toujours la ligne. `hover:underline` montre au survol. La ligne suit la couleur de la liaison dans chaque état.

`link-dotted` et `link-dashed` font le style d'une ligne existante. Joignez-les avec `underline` ou `hover:underline` pour voir l'effet.

```html
<a href="/docs" class="underline link-dotted">Documentation</a>
<a href="/faq" class="hover:underline link-dashed">Questions</a>
```

`link-underline-none` supprime les points forts du lien et des liens à l'intérieur du bloc, tant au repos que sur le survol.

## Limites

- Ajout de `underline` ou `hover:underline` donne un lien une classe. Pour garder la couleur du lien, coupler avec une classe `link-…` comme `link-dotted`. Les classes `link-*` n'ont pas d'option solide de soulignement. Pour donner des liens sans classe dans un article un souligne solide, style dans votre projet CSS.
- Au repos, un lien visité avec `link-inherit` ou `link-inherit-link` utilise `--sf-link-visited`.
- Les classes `link-*` appartiennent au calque de base Core. Utilitaires, composants et projet CSS peuvent les remplacer. Par exemple, `link-underline-none` ne peut pas supprimer `underline` sur le même lien.
- Ces classes n'ont pas de préfixes d'état ou de largeur d'écran.
- Les lecteurs identifient le texte souligné comme un lien. Si un lien n’est pas souligné, donnez-lui une couleur distinctive.

## Voir aussi

- [Mise en forme du texte](/fr/utilities/text-formatting/text-decoration/)
- [Style des traits de décoration](/fr/utilities/text-formatting/text-decoration-style/)
- [Lien](/fr/guide/colour/colour-roles/#rôles-des-couleurs-utilitaires)
- [Lien](/fr/components/navigation/link/)
