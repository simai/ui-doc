---
title: "Échelle de progression"
description: "Affichez une progression sur une échelle de dix segments pour un pourcentage ou de deux à dix segments pour un niveau."
---

# Échelle de progression

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

L’échelle représente la part accomplie par dix segments, ou un niveau de deux à dix segments avec `steps`. Elle convient quand des paliers sont plus utiles qu’un pourcentage précis : profil à compléter, étapes de préparation, espace occupé. Pour suivre un transfert en continu, utilisez [Barre de progression](/fr/smart/feedback/progress-bar/).

Le composant utilise les classes décrites dans [Échelle de progression](/fr/components/feedback/progress-scale/). Ces classes conviennent aussi pour du balisage statique sans JavaScript.

## Exemple

:::example {id="smart-components/progress-scale/overview" label="Profil et espace disque"}
:::

## Balisage

Donnez à l’échelle une valeur et un nom accessible.

```html
<sf-progress-scale label="Remplissage du profil" value="40"></sf-progress-scale>
```

`value` est un pourcentage entre `0` et `100`. Les valeurs hors limites sont ramenées à la borne la plus proche. Seules les dizaines entières allument un segment : à `41`, quatre segments sur dix sont remplis ; le cinquième s’allume à `50`. Le libellé et `aria-valuenow` conservent la valeur exacte.

## Variantes

### Libellé de la valeur

`show-text` • [référence](#attributs)

`show-text` affiche le pourcentage par défaut. `show-text="false"` laisse uniquement l’échelle.

:::example {id="smart-components/progress-scale/show-text" label="Avec ou sans valeur visible"}
:::

### État

`status` • [référence](#attributs)

`status` indique l’état : `neutral` (gris), `info`, `success`, `warning` ou `error`. Sans état explicite, les segments prennent la couleur principale du thème. Les seuils `warning-at` et `error-at`, en pourcentage, déclenchent un avertissement ou une erreur. Par exemple, `warning-at="80"` signale un avertissement sur un disque occupé à 83 %. L’application définit le seuil et le composant le compare à la valeur.

:::example {id="smart-components/progress-scale/status" label="États de l’échelle"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` accepte les tailles `1/3`, `1/2`, `1`, `2` et `3`.

:::example {id="smart-components/progress-scale/sizes" label="Tailles de l’échelle"}
:::

### Dans une ligne de texte

`line` • [référence](#attributs)

Dans une cellule ou une rangée de champs, utilisez `line` (`1/2`, `1` ou `2`). L’échelle et sa valeur tiennent alors sur une ligne de texte du champ correspondant.

:::example {id="smart-components/progress-scale/line" label="Dans une ligne de texte"}
:::

### Niveau

`steps` • [référence](#attributs)

`steps` définit deux à dix paliers et affiche un niveau. Avec `steps="5"` et `value="80"`, quatre segments sont remplis et la valeur visible comme la valeur annoncée est « 4 sur 5 ». Le nombre de paliers est arrondi à l’entier inférieur. `value-text` remplace le nombre par un libellé, par exemple « Bon » pour la robustesse d’un mot de passe.

:::example {id="smart-components/progress-scale/level" label="Niveau sur cinq segments"}
:::

## Comportement

### Mise à jour par script

Modifiez `value` pour actualiser l’échelle sans la recréer. Lisez la valeur courante dans `value`.

:::example {id="smart-components/progress-scale/steps" label="Étapes du profil" preview=sandbox}
:::

## Accessibilité

- L’échelle porte le rôle `role="progressbar"`, avec des valeurs de `0` à `100`. Définissez `label` pour nommer ce qui est mesuré.
- `value-text` exprime la valeur en mots quand le pourcentage seul ne suffit pas, par exemple « 90 % occupés, 2 Go disponibles ».
- Accompagnez la couleur d’un texte explicite dans `value-text` ou à côté de l’échelle pour signaler un avertissement.
- L’échelle ne reçoit pas le focus et n’annonce pas automatiquement les changements. Pour signaler une étape importante, comme la fin du traitement, utilisez un message distinct portant `role="status"`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | chaîne de caractères | vide | vide, `1/2`, `1`, `2` | Ajuste l’échelle à la hauteur d’une ligne de texte de cette taille pour ne pas agrandir la cellule ou la rangée de champs. |
| `value` | nombre | `0` | de 0 à 100 ; motif `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | nombre | — | de 2 à 10 | Nombre de segments du niveau (C185, point 5), de 2 à 10. Un segment ne se remplit qu’une fois son seuil atteint : 80 % remplit quatre segments sur cinq. Sans ce réglage, dix segments représentent un pourcentage affiché sous la piste. Avec le réglage, « 4 sur 5 » ou le texte de `value-text` figure en fin de ligne ; `aria-valuemax` et `aria-valuenow` expriment alors des paliers. |
| `show-text` | oui/non | oui | — | — |
| `status` | chaîne de caractères | vide | vide, `neutral`, `info`, `success`, `warning`, `error` | État transmis par l’échelle. Sans réglage, elle utilise la couleur principale du thème. neutral est gris comme sf-dot et sf-badge ; info, success, warning et error prennent leurs couleurs sémantiques. L’ancien nom primary équivaut au réglage par défaut. Si warning-at ou error-at est défini, l’état le plus grave entre l’état explicite et le seuil atteint l’emporte. |
| `warning-at` | nombre | — | de 0 à 100 | Seuil en pourcentage: à partir de cette valeur, le composant devient un avertissement (le disque est rempli à 83% pour l’auto-détection à 80). Le seuil fixe la page, le composant ne fait que comparer. Pas de seuil fixé. |
| `error-at` | nombre | — | de 0 à 100 | Seuil en pourcentage: à partir de cette valeur, le composant devient une erreur (le disque est rempli à 83% pour error-at 80). Le seuil fixe la page, le composant ne fait que comparer. Pas de seuil fixé. Si vous êtes tous les deux en mission, il est plus grand que le warning-at. |
| `meter` | oui/non | non | — | Indique une quantité bornée, telle qu’un quota ou l’espace disque utilisé, avec le rôle meter au lieu de progressbar. Une mesure a toujours une valeur et ne peut donc pas être indéterminée. L’aspect de la barre reste le même. |
| `label` | chaîne de caractères | vide | — | — |
| `value-text` | chaîne de caractères | vide | — | — |
| `aria-label` | chaîne de caractères | vide | — | — |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `chunk(args: object)` | Objet | Met à jour la progression par quantité accomplie et total. |
| `getProgress()` | nombre | Renvoie la valeur numérique bornée entre 0 et 100 ; une valeur non numérique est interprétée comme 0. |
| `setProgress(nextValue: number\|string)` | Objet | Définit value ; null et undefined suppriment l’attribut. |

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-progress-scale>`, contrat `smart.progress-scale`, version `1.5.1` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une barre de progression. Donnez-lui un libellé ou un `aria-label`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## Voir aussi

- [Échelle de progression](/fr/components/feedback/progress-scale/) pour réaliser une échelle avec des classes.
- [Barre de progression](/fr/smart/feedback/progress-bar/) pour afficher une barre continue.
