---
title: "Balisage et modèles"
description: "Utilisez le modèle par défaut comme balisage du composant, exprimez son état en HTML et hydratez dans le navigateur le balisage produit par le serveur."
---

# Balisage et modèles

La norme des composants Smart décrit des modèles HTML qui utilisent les classes SIMAI Framework et sont compilés à la construction. Les composants distribués aujourd’hui produisent leur balisage en JavaScript (`js/templates/`) et fournissent un instantané de leur vue initiale. Voir [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/). Cette page présente la syntaxe des modèles, la représentation de l’état visible dans le balisage et le rendu du HTML initial côté serveur.

## Le modèle par défaut définit le balisage

Le modèle `default` définit un balisage de composant utilisant des classes SIMAI Framework CSS. Ces classes fournissent un vocabulaire visuel partagé, de sorte qu'un nouveau composant Smart peut les utiliser directement sans d'abord créer un composant basé sur la classe de son propre.

## Modèle de syntaxe

| Syntaxe | Comportement |
|:---|:---|
| `{{name}}` | Insère le texte ou une partie d'une valeur d'attribut. |
| `:attr="name"` | Définit un attribut à partir d'une valeur. Une valeur de `false`, `null`, ou une chaîne vide supprime l'attribut. Pour `checked`, `value`, et `disabled`, il définit également la propriété. |
| `@event="action"` | Lance une action depuis `behaviour.js`. |
| `if="name"` | Inclut l'élément seulement lorsque la valeur est véridique. |
| `each="item in name" key="item.id"` | Répéte un élément pour chaque enregistrement. Un `key` est nécessaire. |
| `<x-include name="…">` | Comprend un fragment de modèle fourni par un trait partagé. |

- Un nom de modèle désigne un réglage, une valeur ou une valeur calculée de `behaviour.js`. Les modèles supportent `!name` et `a || b`. Mettre une logique plus complexe dans une valeur calculée.
- Un bloc `each` peut contenir un autre `each` sur une liste différente, comme `each="column in columns"`.
- À l'intérieur d'un élément répété, `{{row.x}}`, `:attr="row.x"`, et `@event="action(row)"` peuvent accéder à l'enregistrement. Utilisez `{{row.@current}}` pour lire son état par enregistrement.
- Un champ texte reçoit des mises à jour uniquement sur `:value` alors qu'il n'est pas concentré. Cela maintient le soin en place comme les types d'utilisateurs.
- Les composants existants peuvent utiliser des modèles Lit en JavaScript pendant la transition.

**Templates compiler en lit.** La norme définit la syntaxe d'auteur indépendamment du moteur de rendu. La compilation convertit chaque modèle en un modèle lit. La litt manipule les mises à jour, la répétition claquée, les événements et écrit aux attributs et propriétés. Une future compilation pourrait cibler un autre moteur sans modification des manifestes ou des modèles. La norme n'a pas de moteur de rendu propre.

L'exemple suivant illustre la syntaxe du modèle. L'instantané plus tard sur cette page montre le markup expédié avec `sf-switch`.

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## L'État est visible dans le balisage

Le balisage détermine lui-même comment un état ressemble. Les styles peuvent correspondre à `:checked`, `[disabled]`, `[aria-*]`, ou les attributs et classes écrits par le modèle. L'apparence correcte doit être disponible avant un script exécutoire.

- Déclarez **états visibles** en dehors des valeurs publiques du composant comme attributs hôtes. Exemples : atteindre une limite de portée, afficher une valeur héréditaire et faire glisser un élément sur un élément :

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

  Ces états n'émettent pas `change`.
- Si un composant change d'apparence en fonction d'un tel état, réfléchissez-le sur l'hôte et déclarez-le dans `host-states`. La validation rejette une classe d'état ajoutée par un script.
- Stylez le contour de mise en place avec `:focus-visible`.

## Marquage statique

**Ce que produit la compilation.** La compilation ouvre chaque exemple de chaque composant dans un navigateur et enregistre le HTML rendu comme un instantané. Commettre l'instantané aux côtés des sources et l'expédier avec le composant. Voir [Snapshots de la durée de construction](/fr/guide/smart-components/first-paint/#snapshots-de-la-durée-de-construction).

| Fichier | Sommaire |
|:---|:---|
| `static/<template>/<example>.html` | Marquage rendu pour l'exemple |
| `static/<template>/<example>.skeleton.html` | Squelette pour un exemple dont le composant reçoit ses données ultérieurement |
| `static/sheets.json` | Feuilles de style requises par le balisage (Core , composant, icônes, familles d'utilitaires) et si `<html>` a besoin d'une classe de thème |

Par exemple, le commutateur nécessite dix feuilles de style en plus de `core.css`, plus `theme-light` ou `theme-dark` sur `<html>`.

**D'où vient le HTML.** Le balisage statique fournit le premier rendu du composant. Les serveurs Larena et Bitrix, les pages Docara statiques et la documentation des composants basés sur la classe peuvent émettre le snapshot ou rendre le modèle eux-mêmes en utilisant les paramètres marqués comme sûrs pour le rendu du serveur.

** Quels modèles prennent en charge le rendu statique?** Chaque nom dans le modèle doit faire référence à l'un des suivants :

- Un réglage.
- Une valeur par défaut.
- Une valeur calculée déclarée comme une fonction pure des paramètres, par exemple `"computed": {"state-classes": {"from": ["checked", "disabled"]}}`. Exprimez le calcul une fois dans la syntaxe du modèle, ou implémentez-le dans le code JavaScript et le code du serveur.

Fournissez les listes et les objets dans un bloc JSON sur l’hôte au moyen de `<script type="application/json" data-sf-settings>`. L’élément le lit avant son premier rendu. Pour une information disponible uniquement dans le navigateur, comme les dimensions, le focus ou les données d’un port, utilisez `skeleton.html` comme solution de repli statique. Ses dimensions extérieures doivent correspondre à celles du composant chargé. Voir [Premier affichage et chargement différé](/fr/guide/smart-components/first-paint/).

## Hydratation dans le navigateur

Quand un élément vivant prend le contrôle du balisage statique, il :

1. **Adopte ou remplace** les enfants statiques marqués par `data-sf-static` sur sa première rendu, dans un seul cadre. Une seule copie apparaît.
2. **Produit le même DOM** pour les mêmes paramètres.
3. **Lit ses valeurs initiales à partir des attributs hôtes.** Les différences dans les enfants statiques ne peuvent pas inverser l'état du composant.
4. **Soumet la même valeur de forme** que le balisage statique.

La base d'éléments intelligents partagés implémente l'hydratation. Une partie rendue à l'intérieur d'un parent rendu par le serveur revendique son propre balisage, évitant une seconde copie. Core maintient la page visible lorsqu'elle contient un balisage statique ou des squelettes. Seuls les éléments non définis manquants peuvent être cachés.

Voici le snapshot pour le `sf-switch` expédié ( exemple `reference`, `static/default/reference.html`). Le serveur émet ce fichier directement :

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

Le rendu statique repose sur l'état étant visible dans le balisage. Si le style dépendait d'un script, un commutateur qui était allumé pourrait initialement apparaître off.

## Reproduire les courriels

Les feuilles de style SIMAI Framework utilisent `@layer`, `var()`, `:has()`, et `light-dark()`. Les clients de courriel décapent ces fonctionnalités ainsi que les formulaires. Pour présenter un composant d'affichage dans un email, une étape de construction distincte produit un modèle dédié avec des styles en ligne.

## Voir aussi

- [Présentation](/fr/guide/smart-components/look/) explique quand utiliser un autre modèle ou modifier un paramètre.
- [Entrées: Lignes et nœuds](/fr/guide/smart-components/entries/) décrit l'état par enregistrement tel que `row.@current`.
- [Vérifications](/fr/guide/smart-components/quality/) couvre les contrôles de balisage et d'hydratation statiques.
