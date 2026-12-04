---
title: "Bouton d’action flottant"
description: "Mettez en avant l’action principale d’un écran avec un bouton circulaire à icône."
profile: reference
---

# Bouton d’action flottant

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

Utilisez un bouton d'action flottante (FAB) pour une action fréquente la plus importante de l'écran, comme créer un enregistrement ou composer un message. Pour d'autres actions non marquées, utilisez un [bouton icône](/fr/components/actions/icon-buttons/).

## Exemple

:::example {id="components/fab/overview" label="Bouton d’action flottant"}
:::

## Balisage

L'exemple utilise un `<button type="button">` natif avec la classe de bloc `sf-fab`, l'apparence et les classes de schéma de couleur (`sf-fab--default sf-fab--primary`) et une classe de taille (`sf-fab--size-1`). Placez une icône à l'intérieur en utilisant `<i class="sf-icon" aria-hidden="true">`.

- Donnez au bouton non marqué un `aria-label` qui nomme son action.
- Utiliser les utilitaires de mise en page pour placer au-dessus du contenu, y compris le positionnement et les décalages de bord `fixed`. La classe `sf-fab` contrôle uniquement l'apparence.
- Utilisez au maximum un bouton d'action flottante par écran.

## Variantes

### Apparence et jeu de couleurs

Associez une classe d’apparence à une classe de palette. La feuille de style prend en charge quatre combinaisons. `default primary` donne un fond accentué qui signale l’action principale. `default on-surface` produit un bouton très contrasté, sombre dans le thème clair et clair dans le thème sombre. Pour un fond plus discret qui laisse le contenu au premier plan, utilisez `tonal primary` ou `tonal on-surface`.

:::example {id="components/fab/variants" label="Apparence et jeu de couleurs"}
:::

### Taille

Tailles `1`, `2` et `3` échelle le espacement intérieur et l'icône ensemble. Taille `1` convient à la plupart des écrans. Utilisez `2` et `3` pour les interfaces tactiles plus grandes.

:::example {id="components/fab/sizes" label="Tailles des boutons d'action flottants"}
:::

## États

Le bouton réagit automatiquement au survol et à l’appui. Les boutons d’action flottants à fond plein ne gardent pas leur état enfoncé. Ni la classe `active` ni `aria-pressed` ne changent leur aspect et le Framework signale ce cas dans la console. Pour une bascule, utilisez [bouton](/fr/components/actions/buttons/) ou [bouton icône](/fr/components/actions/icon-buttons/) avec le style `outline` ou `ghost`.

### Désactivé

L'attribut natif `disabled` donne à chaque variante un remplissage gris et empêche le focus et l'activation. La classe `disabled` supprime uniquement les effets de hover et de pression.

:::example {id="components/fab/state-disabled" label="Désactivé"}
:::

### Focus

Lorsque le bouton reçoit le focus par tabulation, un contour `:focus-visible` apparaît. Un clic de souris ne l’affiche pas. L’exemple utilise la classe `focus-visible`, à laquelle la feuille de style applique le même traitement qu’à `:focus-visible`.

:::example {id="components/fab/state-focus" label="Boutons d’action flottants avec le focus"}
:::

## Accessibilité

- Indiquez l’action avec `aria-label`, par exemple « Créer une tâche » pour une icône en forme de plus.
- Marquez l'icône décorative avec `aria-hidden="true"`.
- Laissez la place au bord de la page afin qu'un bouton fixe ne couvre pas le texte ou les champs.
- L'ordre d'onglet suit le balisage. Placez le bouton près du contenu que son action affecte.

## JavaScript

Le balisage `sf-fab` fonctionne sans JavaScript. Pour le retour en haut, le composant enregistre la classe `Fab`. Elle crée un bouton fixe dans l’angle inférieur de fin de ligne qui apparaît après plus de 200 px de défilement et ramène la page en haut à l’activation. Le retour se fait sans animation si l’utilisateur préfère réduire les mouvements. Les options sont `icon` (par défaut, la flèche vers le haut `arrow_upward`), `size`, `type` et `scheme`. Les attributs de `attrs` sont appliqués au bouton. En l’absence de `aria-label`, son nom accessible correspond à « Retour en haut » dans la langue de la page. Le composant n’émet aucun événement.

`SF.Loader` devient disponible lorsque `window` émet `sf-loader-init`. Une fois la classe enregistrée, `SF.Loader.ready('Fab', callback)` la transmet à la fonction de rappel. Faites défiler le texte de l’exemple pour afficher le bouton dans l’angle inférieur. L’onglet JavaScript contient le code. Sa première partie est propre au cadre de démonstration, qui utilise un bloc de texte défilant à la place de la page.

:::example {id="components/fab/back-to-top" label="Bouton de retour en haut"}
:::

## Classes

| Catégorie | Classes |
|:---|:---|
| Bloc | `sf-fab` |
| Modificateurs | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| Tailles | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-fab`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-fab--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab.sf-fab--default.sf-fab--primary` définit `var(--sf-primary)`. | `background-color` |
| `--sf-fab--box-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab:not(:disabled):not(.disabled).focus-visible` définit `none`. | `box-shadow` |
| `--sf-fab--focus-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab.sf-fab--default.sf-fab--primary` définit `var(--sf-on-primary)`. | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab:not(:disabled):not(.disabled).focus-visible` définit `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)`. | `box-shadow` |
| `--sf-fab--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab--size-1` définit `var(--sf-ui-1--space-y-tightness-default)`. | `padding-bottom` |
| `--sf-fab--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab--size-1` définit `var(--sf-ui-1--space-y-tightness-default)`. | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab--size-1` définit `var(--sf-ui-1--space-y-tightness-default)`. | `padding-inline-start` |
| `--sf-fab--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-fab--size-1` définit `var(--sf-ui-1--space-y-tightness-default)`. | `padding-top` |

## Voir aussi

- [Boutons à icône](/fr/components/actions/icon-buttons/)
