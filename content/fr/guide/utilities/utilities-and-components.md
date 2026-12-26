---
title: "Utilitaires et composants"
description: "Choisissez entre utilitaires, réglages du composant et CSS du projet pour disposer et mettre en forme les éléments."
---

# Utilitaires et composants

Cette page explique comment les utilitaires interagissent avec les styles de composants et résume les règles pour l'examen du balisage.

## Rôle respectif des utilitaires et des composants

Les utilitaires et les composants se complètent. Le choix dépend de la propriété à modifier, de la fréquence à laquelle le même balisage revient et des interactions attendues.

### Géométrie et couleur du composant dans la cascade

Le framework déclare ses couches de cascade dans cet ordre : `sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states`. La géométrie des composants appartient à `sf.components`. Cette couche vient après `sf.utilities` et l’emporte, quelle que soit la spécificité du sélecteur. Les fonds, les bordures et les couleurs des composants appartiennent à `sf.paint`, placée avant les utilitaires. Voir [Couches de cascade](/fr/guide/colour/cascade-layers/).

**Un utilitaire de couleur peut recolorer un composant. Pour les dimensions, les règles du composant priment.** Ainsi, `sf-card bg-success-container` donne un fond vert à la carte. Si `sf-button` définit déjà l’espacement intérieur du bouton, lui ajouter `p-4` reste sans effet. Modifiez plutôt ses réglages (`size`, `appearance`, `scheme`) ou les variables communes. Augmenter la spécificité du sélecteur ne changera pas l’ordre des couches. Voir [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception).

Dans `sf-button`, un libellé portant `sr-only` reste visuellement masqué : sa déclaration `position: absolute !important` l’emporte sur la déclaration ordinaire `position: relative` dans `.sf-button > *`. Le libellé continue de nommer le bouton pour les lecteurs d’écran. Si le bouton ne contient aucun texte, donnez-lui un nom accessible avec `aria-label`.

Utilisez des utilitaires pour les propriétés que le composant laisse à la page : marges, largeur, placement dans la grille ou visibilité selon la largeur de la fenêtre.

```html
<button type="submit" class="sf-button sf-button--default sf-button--primary sf-button--size-1 m-top-2 w-full md:w-fit">
  <span class="sf-button-text-container">Envoyer</span>
</button>
```

### Quand créer un composant ?

Utiliser les utilitaires lorsque :

- Il faut disposer les éléments, régler leurs espacements ou les aligner.
- Un style se produit une ou deux fois et n'a pas de balisage récurrent.
- Un bloc existant doit s'adapter à un emplacement particulier.

Utiliser un composant lorsque :

- Le même balisage et les mêmes classes se reproduisent tout au long du projet. Chaque copie nécessiterait une modification séparée lorsque la conception change.
- L'élément a des variantes telles que `size`, `appearance`, ou `status` qui doivent changer ensemble.
- Il faut gérer un état ou une transition que les utilitaires ne peuvent pas exprimer : par exemple, appliquer le survol uniquement sur grand écran, modifier une partie selon l’état de son parent ou animer l’ouverture d’un panneau.
- L’élément nécessite des interactions. Utilisez alors un [composant intelligent](/fr/guide/smart-components/).

Si la même chaîne de dix utilitaires se trouve en trois endroits, envisager d'extraire un composant.

### CSS propre au projet

Si un utilitaire ne permet pas d’exprimer la valeur voulue, écrivez une règle CSS dans le projet en réutilisant les mêmes variables. Cherchez d’abord une variable sémantique appropriée, puis une valeur primitive de l’échelle telle que `--sf-c2` ; à défaut, créez une variable du projet qui renvoie à une variable du système. Évitez les valeurs arbitraires en pixels. Voir [Ordre de préférence](/fr/guide/size-and-type/scales/#ordre-de-préférence).

Placez la règle dans la couche de cascade du projet (voir [Redéfinir les valeurs du framework](/fr/guide/colour/cascade-layers/#remplacer-les-valeurs-du-framework)). Pour personnaliser un composant du framework, privilégiez les variables communes au lieu de superposer des règles à ses classes. Voir [Modification de la conception](/fr/guide/colour/themes/#modification-de-la-conception).

**Voir aussi:** [Couches de cascade](/fr/guide/colour/cascade-layers/), [Paramètres des composants](/fr/guide/components/settings/), [Composants et utilitaires du projet](/fr/guide/components/examples-and-project/), et [Composants intelligents](/fr/guide/smart-components/).

## Règles de relecture du balisage

Utiliser ces règles lors de l'examen du balisage :

1. Chaque utilitaire règle une propriété. Combinez les classes pour mettre l’élément en forme.
2. Les noms d’utilitaires n'ont pas de préfixe. Les classes de composants utilisent `sf-`.
3. Lisez le nom de gauche à droite : condition, limite, propriété, paramètre, valeur. Un signe moins précède toute la classe.
4. Pour les marges et les espacements, utilisez les niveaux `0`, `1/4`, `1/3`, `1/2` et `1` à `8`. Réservez les valeurs absolues `a0` à `i9` aux dimensions fixes.
5. Choisissez des rôles de couleur pour les éléments d'interface utilisateur. Utilisez la palette pour la décoration.
6. Utiliser les côtés logiques et l'alignement: `inline-start`, `inline-end`, `start` et `end`.
7. Commencez par des styles inconditionnels, puis ajoutez des changements pour des écrans plus larges. Utilisez des points d'arrêt pour changer de structure. L'échelle de taille manipule le dimensionnement adaptatif.
8. Utiliser `focus-visible:` pour les indicateurs de focus. L'état `focus:` correspond également au focus du pointeur.
9. Lorsqu'un bloc apparaît dans des régions de largeurs différentes, utilisez `cq-*` pour l'adapter à son conteneur.
10. Disposez les éléments internes des composants dans le balisage. Précisez le conteneur flex, le sens de la colonne et l’alignement lorsque c’est nécessaire.
11. Un utilitaire de couleur peut recolorer un composant. Utilisez les paramètres de composant et les variables de thème pour modifier la géométrie du composant.
12. Recherchez les noms de classe dans la référence avant de les utiliser.

## Voir aussi

- Les utilitaires donnent accès dans le balisage aux variables et aux échelles décrites dans [Variables, couleurs et thèmes](/fr/guide/colour/) et [Dimensions, espacement, typographie et formes](/fr/guide/size-and-type/). Pour les valeurs sous-jacentes, consultez [Variables du système de design](/fr/guide/colour/design-tokens/), [Étapes proportionnelles](/fr/guide/size-and-type/scales/#niveaux-proportionnels) et [Échelle d'espacement](/fr/guide/size-and-type/spacing/#échelle-d-espacement).
- Pour Loader, la distribution et les plans de ressources figés, voir [Comment fonctionne Loader](/fr/guide/connection/loader/).
- Pour les classes de composants, les modificateurs et les paramètres, voir [Anatomie des composants](/fr/guide/components/what-is/#anatomie-racine-éléments-internes-modificateurs-et-états) et [Paramètres des composants](/fr/guide/components/settings/).
- Les utilitaires de mise en page servent de base aux [Dispositions et composition](/fr/guide/layouts/).
- Pour les contrôles de mise en page et les règles de qualité, voir [Principes de qualité du framework](/fr/guide/standards/quality-principles/) et [Comment le framework vérifie ses composants](/fr/guide/standards/framework-checks/).
