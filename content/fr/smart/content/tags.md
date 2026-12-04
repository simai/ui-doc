---
title: "Étiquettes"
description: "Présente une étiquette courte pour une catégorie, un filtre, une valeur sélectionnée ou un statut. Elle peut être sélectionnable ou amovible."
---

# Étiquettes

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Une étiquette désigne une catégorie, une valeur sélectionnée, un filtre ou un statut. Elle peut être statique, être activée au clic ou proposer un bouton de retrait distinct. Pour un simple indicateur près d’un élément, utilisez [Badges](/fr/smart/feedback/badges/).

Pour la version en HTML statique sans JavaScript, consultez [Étiquettes](/fr/components/content/tags/). L’élément utilise les classes de ce composant.

## Exemple

:::example {id="smart-components/tags/overview" label="Filtres" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## Balisage

Fournissez le texte de l’étiquette.

```html
<sf-tag text="Design"></sf-tag>
```

`text` est le libellé visible. Utilisez les slots `leading`, `text`, `count`, `avatar` et `close` pour remplacer chaque partie par votre balisage. Les éléments décoratifs doivent rester hors de l’ordre de `Tab`. Le slot `close` doit contenir un seul bouton natif avec un nom accessible.

## Variantes

### Contenu

`kind`, `count`, `icon` • [référence](#attributs)

`kind` détermine le contenu et le comportement de l’étiquette.

- `default` (par défaut) affiche le libellé et un compteur facultatif `count`. Sans configuration, `<sf-tag>` est une étiquette simple, comme son équivalent en classes CSS.
- `checkbox` crée un bouton de sélection avec une coche. Activez cette variante explicitement.
- `icon` affiche l’icône `icon` avant le libellé.
- `color` ajoute un point coloré. `color-class` contient la classe utilitaire de couleur de fond.
- `avatar` affiche la photo `avatar-image-url` ou les initiales `avatar-text`.

:::example {id="smart-components/tags/kinds" label="Cinq variantes kind"}
:::

### Statut

`status` • [référence](#attributs)

`status` attribue une signification issue du vocabulaire commun : `info`, `success`, `warning` ou `error`. Par défaut, l’étiquette est neutre.

:::example {id="smart-components/tags/status" label="Statut"}
:::

### Style

`appearance` • valeur par défaut : `default` • [référence](#attributs)

`appearance` règle l’aspect d’une étiquette neutre sur différents fonds. `default` et `surface` utilisent un fond léger et une bordure, tandis que `ghost` n’affiche un fond qu’au survol. Pour une étiquette de statut, la couleur porte déjà le sens.

:::example {id="smart-components/tags/appearance" label="Styles default, surface et ghost"}
:::

### Taille

`size` • valeur par défaut : `1/2` • [référence](#attributs)

`size` accepte les paliers `1/3`, `1/2`, `1`, `2` et `3` (par défaut `1/2`). Le bouton de retrait garde une cible de 24 × 24 px sans augmenter la hauteur de la ligne. L’icône de la croix grandit avec l’étiquette.

:::example {id="smart-components/tags/sizes" label="Tailles de 1/3 au 3"}
:::

### Densité

`spacing` • valeur par défaut : `normal` • [référence](#attributs)

`spacing` (`compact`, `normal`, `comfortable`, `spacious`) règle les marges intérieures verticales selon la même échelle que les boutons.

:::example {id="smart-components/tags/spacing" label="Quatre états spacing"}
:::

### Compteur et retrait

`count`, `closable`, `icon` • [référence](#attributs)

`count` affiche un nombre après le libellé de la variante `default`. `closable` ajoute un bouton de retrait distinct. Les variantes `icon`, `color` et `avatar` en comportent un par défaut ; `closable="false"` le masque. Pour `checkbox` et `default`, ajoutez `closable` afin de l’afficher.

:::example {id="smart-components/tags/count-close" label="Compteur et retrait"}
:::

### Dans une phrase

`inline`, `line` • [référence](#attributs)

`inline` supprime les marges intérieures verticales pour aligner l’étiquette sur un autre contrôle. Dans une cellule de tableau, définissez `line` (`1/2`, `1`, `2`) : l’étiquette descend d’un palier et tient dans la hauteur d’une ligne de texte.

:::example {id="smart-components/tags/inline" label="Dans une phrase"}
:::

## États

### Sélection

`active`, `kind` • [référence](#attributs)

`active` définit l’état sélectionné de la variante `kind="checkbox"`.

:::example {id="smart-components/tags/state-active" label="Étiquette de filtre sans active et avec active"}
:::

### Indisponible

`disabled` • [référence](#attributs)

`disabled` désactive le clic, la sélection et le retrait, y compris leurs événements.

:::example {id="smart-components/tags/state-disabled" label="Étiquettes désactivées"}
:::

## Comportement

### Sélection

La variante `kind="checkbox"` est un bouton à bascule. Un clic modifie `active` et émet l’événement `change`, qui remonte dans le DOM. `event.detail.active` indique le nouvel état et `event.target` désigne l’étiquette.

:::example {id="smart-components/tags/filter" label="Filtrer les articles" preview=sandbox log="change" log_open=false}
:::

### Retrait

Le bouton de retrait émet `sf-tag-close`, qui remonte dans le DOM. `event.detail` est vide et `event.target` désigne l’étiquette. L’application retire l’étiquette après avoir accepté la demande.

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

Dans la deuxième rangée de [exemple](#exemple), la croix retire l’étiquette et le focus passe au bouton de l’étiquette la plus proche.

En JavaScript, `onToggle()` bascule la sélection et `onClose()` émet la demande de retrait.

### Étiquette qui ouvre un autre contrôle

`interactive` transforme le libellé en bouton et conserve le retrait comme commande distincte, sauf pour `checkbox`. C’est le fonctionnement d’un filtre : le libellé ouvre le menu de condition et la croix retire le filtre. Écoutez `click` pour le libellé et `sf-tag-close` pour la croix.

## Accessibilité

- Une étiquette statique est du texte et ne reçoit pas le focus. Seuls les boutons natifs participent à l’ordre de `Tab` : bouton à bascule, libellé interactif et bouton de retrait.
- Le bouton de sélection indique son état avec `aria-pressed`. Son libellé visible fournit le nom accessible. `aria-label` peut le préciser si ce texte est abrégé.
- Pour distinguer les commandes au lecteur d’écran, donnez à chacune un nom précis comme « Retirer Kazan ». `close-label` permet de le personnaliser. À défaut, le composant reprend le nom de l’étiquette, s’il en a un.
- `Enter` et la barre d’espace activent le bouton qui a le focus. Son indicateur de focus reste visible au clavier sans changer les dimensions de l’étiquette.
- Après un retrait, placez le focus sur une étiquette voisine ou sur le champ de sélection des valeurs.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `kind` | chaîne de caractères | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | Contenu de l’étiquette : libellé seul (`default`, comme son équivalent en classes CSS, C280), coche pour un filtre sélectionnable, icône, couleur ou avatar. L’ancienne valeur `quantity` est encore admise comme alias de `default`. Jusqu’au 1er janvier 2027, une étiquette sans `kind` que la page traite comme un bouton à bascule (via `change` ou une sélection dans sf-tag-group) conserve ce comportement et est signalée dans `SF.deprecations`. |
| `status` | chaîne de caractères | vide | vide, `info`, `success`, `warning`, `error` | Signification du statut pour une étiquette interactive ou amovible (interactive ou closable). Elle utilise la teinte du badge correspondant. Sur une étiquette statique, le statut produit directement un badge tonal. Laissez la valeur vide pour une étiquette neutre. |
| `appearance` | chaîne de caractères | `default` | `default`, `outline`, `ghost`, `surface` | Apparence d’une étiquette neutre, indépendante de kind : outline ajoute un fond léger et une bordure fine, ghost n’affiche de fond qu’au survol. surface reste un alias de outline jusqu’au 1er janvier 2027. Les étiquettes de statut utilisent leur couleur sémantique. |
| `size` | chaîne de caractères | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | Taille du texte et des marges intérieures. |
| `line` | chaîne de caractères | vide | vide, `1/2`, `1`, `2` | Aligne l’étiquette sur une ligne de texte de cette taille en la réduisant d’un palier. Utile dans une cellule de tableau. Prioritaire sur `size` et `inline`. |
| `height` | chaîne de caractères | `default` | `low`, `default`, `high`, `highest` | Hauteur selon la même échelle que sf-button. low, default, high et highest correspondent au palier standard et aux hauteurs voisines. Utilise la classe sf-tag--height-&lt;height&gt;, sauf pour default. Une valeur inconnue utilise default. |
| `inline` | oui/non | non | — | Aligne l’étiquette sur le texte d’un autre champ, sans marges verticales. Le bouton de retrait suit la hauteur de ligne, réglable avec `--sf-tag--line`. |
| `text` | chaîne de caractères | vide | — | Texte visible de l’étiquette. |
| `href` | chaîne de caractères | vide | — | URL de destination. L’étiquette devient un lien natif unique, sans coche ni croix. Le texte se souligne au survol (C145 (6)). Les URL relatives sont conservées. Les schémas admis sont `http`, `https`, `mailto` et `tel`. |
| `key` | chaîne de caractères | vide | — | Identifiant dans sf-tag-group (pour `selected` et `selected-ids`). À défaut, le composant utilise le texte. |
| `count` | chaîne de caractères | vide | — | Texte du compteur après le libellé, par exemple 3 ou 99+. |
| `icon` | chaîne de caractères | vide | — | Nom de l’icône décorative de SIMAI Framework. |
| `color-class` | chaîne de caractères | vide | — | Classe de fond pour la couleur du marqueur, par exemple `bg-primary`. |
| `color` | chaîne de caractères | vide | — | Couleur fournie par les données pour `kind` `color`. Donnez une teinte nommée de la palette statique (`red`, `teal`, `violet`…) ou un code hexadécimal qui sera ramené à la teinte la plus proche. Le point précédant le texte suit l’échelle des points (8 px pour `1/2` par défaut). L’étiquette conserve son aspect neutre (C145 (7)). |
| `avatar-image-url` | chaîne de caractères | vide | — | URL de l’avatar. Le texte visible reste son libellé accessible. |
| `avatar-text` | chaîne de caractères | vide | — | Initiales à afficher en l’absence de photo. |
| `avatar-status` | chaîne de caractères | vide | — | État de présence de l’avatar disponible pour les modèles personnalisés. Le modèle intégré ne l’affiche pas. |
| `disabled` | oui/non | non | — | Désactive la sélection et le retrait. |
| `closable` | oui/non | non | — | Sans attribut, les variantes icon, color et avatar sont amovibles, contrairement à checkbox et default. Avec l’attribut, toutes les variantes peuvent être retirées. |
| `interactive` | oui/non | non | — | Transforme le libellé en bouton distinct du retrait, par exemple pour ouvrir le menu d’un filtre. Sans effet sur les étiquettes à coche. En l’absence de `kind`, une étiquette interactive ne bascule jamais, même dans une sélection `sf-tag-group` ou avec un gestionnaire `change`. |
| `close-label` | chaîne de caractères | — | — | Nom accessible de l’action de retrait. Par défaut, le dictionnaire `sf-input-lookup` associe le verbe localisé au nom de l’étiquette, par exemple « Retirer Moscou » (chaîne `remove-named`). Sans texte ni `aria-label`, seul le verbe est annoncé. |
| `active` | oui/non | non | — | Indique que le filtre est sélectionné. L’étiquette inverse cet état et le signale par `change`. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible facultatif pour préciser le libellé d’une étiquette sélectionnable. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires de l’élément. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `onToggle()` | — | Bascule une étiquette à coche active et émet le nouvel état. |
| `onClose()` | — | Émet une demande de retrait pour une étiquette amovible et active. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ active: boolean }` | L’état sélectionné de l’étiquette à coche a changé. |
| `sf-tag-close` | objet vide | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-tag>`, contrat `smart.tag`, version `1.13.2` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Déjà utilisé dans des produits, il peut encore évoluer dans les prochaines versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Fournissez un libellé ou `aria-label`. Au clavier : `Tab`, `Enter` et `Espace`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag` |

## Voir aussi

- [Étiquettes](/fr/components/content/tags/) — étiquettes avec les classes CSS.
- [Badges](/fr/smart/feedback/badges/) — indicateur non interactif de statut ou de nombre.
- Recettes : [« Filtres dans un volet »](/fr/recipes/find/filter-drawer/)
