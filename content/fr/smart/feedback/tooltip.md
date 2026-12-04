---
title: "Infobulle"
description: "Affichez une infobulle avec un texte bref, une précision et une flèche. Le composant qui l’emploie en contrôle l’affichage."
---

# Infobulle

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

Une infobulle indique, près d’un élément, la valeur d’un curseur, le sens d’un chiffre ou un raccourci clavier. C’est le composant qui l’emploie, par exemple un [curseur de plage](/fr/smart/forms/range-slider/), qui détecte le survol, positionne la bulle et la rend visible.

Pour ouvrir une infobulle au survol ou à la prise de focus d’un bouton ou d’un champ, utilisez les [classes d’infobulle](/fr/components/overlays-media/tooltip/).

## Exemple

:::example {id="smart-components/tooltip/overview" label="Infobulles"}
:::

## Balisage

Renseignez le texte à afficher dans la bulle.

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="Enregistrer les modifications"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text` fournit le texte principal et `supporting-text` une précision ou un raccourci clavier. Une ou deux phrases courtes suffisent. Pour fournir du balisage, utilisez les slots `text` et `supporting-text` à la place des chaînes correspondantes. Le slot `content` remplace tout le contenu et `tail` remplace la flèche.

## Variantes

### Apparence

`appearance` • par défaut `dark` • [référence](#attributs)

La surface sombre et contrastée de `dark` se distingue sur tout fond. La surface claire de `light`, sans bordure, convient à un fond coloré ou assombri, mais se confond avec un fond clair.

:::example {id="smart-components/tooltip/appearance" label="Surfaces claire et sombre"}
:::

Quelle que soit la taille du déclencheur, la bulle utilise un texte de 12 px sur une ligne de 16 px et une marge intérieure de 4 × 8 px. L’ancien réglage `size` n’a plus d’effet visuel. Jusqu’au 1ᵉʳ janvier 2027, les valeurs autres que `1/3` sont signalées dans `SF.deprecations`.

### Position de la flèche

`arrow` • par défaut `none` • [référence](#attributs)

La flèche pointe vers le déclencheur. Placez-la en bas avec `bottom-center`, `bottom-inline-start` ou `bottom-inline-end`, ou en haut avec `top-center`. Les positions latérales `inline-start` et `inline-end` suivent le sens d’écriture. La valeur `none` masque la flèche.

:::example {id="smart-components/tooltip/arrow" label="Positions de la flèche"}
:::

## Comportement

### Associer la bulle à un déclencheur

Le déclencheur gère le survol et le focus. Sur un [bouton à icône](/fr/smart/actions/icon-buttons/#attributs), l’attribut `tooltip` suffit pour afficher son nom dans une infobulle. Sur un autre déclencheur, utilisez les classes décrites dans [Infobulle](/fr/components/overlays-media/tooltip/) et associez la bulle avec `data-tooltip` et `aria-describedby`.

## Accessibilité

- L’infobulle complète le nom accessible. Sur un bouton à icône, `aria-label` donne le nom et `aria-describedby` indique où trouver la description.
- Le composant qui affiche la bulle établit cette relation. Donnez à la bulle le rôle `role="tooltip"` et référencez son `id` dans l’attribut `aria-describedby` du déclencheur.
- La bulle ne reçoit pas le focus. Pour des liens, des boutons ou des champs, utilisez un [panneau contextuel](/fr/smart/overlays/popover/) ou une boîte de dialogue.
- Le déclencheur n’a besoin ni de `aria-expanded` ni de `aria-haspopup`.
- La flèche décorative est masquée aux lecteurs d’écran.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Effet |
|:---|:---|:---|:---|:---|
| `appearance` | chaîne | `dark` | `light`, `dark` | Surface sombre inversée ou surface claire en relief. |
| `size` | chaîne | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | Réglage historique sans effet visuel. Le texte reste en 12/16 et les marges intérieures en 4 × 8 px. Toute valeur autre que `1/3` est signalée dans `SF.deprecations` jusqu’au 1ᵉʳ janvier 2027 (C160, point 3). |
| `arrow` | chaîne | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | Position logique de la flèche. |
| `text` | chaîne | vide | — | Texte principal de la bulle. |
| `supporting-text` | chaîne | vide | — | Précision facultative. |
| `shortcut` | chaîne | vide | — | Raccourci clavier du bouton, par exemple `mod+b` ou `shift+/`. Les touches apparaissent en retrait après le libellé. |

#### Communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Effet |
|:---|:---|:---|:---|:---|
| `template` | chaîne | `default` | — | Nom du modèle. |
| `root-class` | chaîne | vide | — | Classes CSS supplémentaires du panneau. |
| `root-style` | chaîne | vide | — | Styles de l’élément rendu, par exemple `max-width: 20rem`. |

Les attributs correspondent à des propriétés en camelCase sur l’élément. Par exemple, `icon-start` correspond à `iconStart`. La propriété de `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Le composant n’émet aucun événement spécifique. Les événements hérités sont décrits dans [Interface de base](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-tooltip>`, contrat `smart.tooltip`, version `1.5.5` |
| Distribution | Version du Framework `ui-da57c86bfa12` |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Publié et utilisé dans des produits. |
| Avant le chargement du code | Aucun squelette. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Infobulle dont le composant déclencheur fournit le nom. La touche Échap ferme une infobulle ouverte en laissant le focus sur le déclencheur. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tooltip` |
| Règle de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tooltip` |

## Voir aussi

- [Infobulle](/fr/components/overlays-media/tooltip/) pour gérer le survol et le focus avec les classes CSS.
- [Panneau contextuel](/fr/smart/overlays/popover/) pour afficher du contenu interactif.
