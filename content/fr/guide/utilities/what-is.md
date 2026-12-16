---
title: "Qu’est-ce qu’un utilitaire ?"
description: "Mettez en forme et disposez les éléments sans écrire de CSS propre au projet."
---

# Qu’est-ce qu’un utilitaire ?

Les utilitaires servent à mettre en forme et à disposer les éléments directement dans le balisage, sans écrire de CSS propre au projet. Cette page explique leur rôle et quand les utiliser.

## Définition

Un **utilitaire** est une classe CSS qui règle une propriété d’un élément : son espacement intérieur, sa largeur, sa couleur de fond ou encore la direction d’un conteneur flex.

```html
<div class="p-2 bg-surface-container radius-2">…</div>
```

Cet élément combine trois utilitaires. `p-2` règle l’espacement intérieur, `bg-surface-container` applique la couleur de fond et `radius-2` arrondit les angles. Les trois choix apparaissent dans le balisage.

### Exemple

Les utilitaires définissent aussi la disposition des enfants. Ici, les classes d’un seul élément créent un conteneur flex avec retour à la ligne et règlent l’écart entre les éléments, l’espacement intérieur, le fond et les angles.

:::example {id="guide/utility-panel" label="Espacement et disposition"}
:::

Les **modificateurs de composants** ont un autre rôle. Une classe telle que `sf-menu--horizontal` sélectionne une variante d’un composant précis. Voir [Anatomie des composants](/fr/guide/components/what-is/#anatomie-racine-éléments-internes-modificateurs-et-états).

## Pourquoi utiliser des utilitaires ?

- **Décrire l’apparence dans le balisage.** Combinez les classes existantes sans inventer de nom, ouvrir une feuille de style ou entretenir une règle CSS supplémentaire.
- **Réutiliser les valeurs du système de design.** Les utilitaires lisent les variables du framework. Par exemple, `p-2` utilise `var(--sf-space-2)` et `bg-primary` utilise `var(--sf-primary)`. Vous évitez les valeurs arbitraires dans le balisage ; modifier le thème ou l’échelle met à jour tous les éléments concernés.
- **Décrire l’adaptation à l’écran à côté du style de base.** Une condition telle que `md:flex-row` indique directement comment la disposition change lorsque l’écran s’élargit.
- **Charger uniquement ce qui sert.** Loader lit les classes présentes sur la page et charge les modules correspondants. Voir [Chargement des utilitaires](/fr/guide/utilities/loading/).

## Des classes sans préfixe

Les classes de composants portent le préfixe `sf-`, comme `sf-button` et `sf-menu`. Les utilitaires tels que `flex`, `p-2`, `hidden` et `container` n’en ont pas. Le balisage reste ainsi concis, même sur une page utilisant des dizaines d’utilitaires.

Des noms courants tels que `hidden`, `container`, `table` ou `content` peuvent déjà être utilisés par votre projet ou une bibliothèque tierce. Par exemple, une règle `.container` existante entre en conflit avec l’utilitaire du même nom. Recherchez ces collisions lorsque vous ajoutez le framework à un projet existant.

**Voir aussi :** [Anatomie des composants](/fr/guide/components/what-is/#anatomie-racine-éléments-internes-modificateurs-et-états) pour les modificateurs de composants et [Chargement des utilitaires](/fr/guide/utilities/loading/) pour le chargement de modules.
