---
title: "Barre de progression"
description: "Affichez la part accomplie d’une opération sur une barre continue de 0 à 100 %."
---

# Barre de progression

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.8]{variant=outline scheme=on-surface size=1/2}

La barre suit une opération dont on connaît la part accomplie, comme un transfert, un import ou une vérification. Si cette part est inconnue, utilisez [Indicateur de chargement](/fr/smart/feedback/spinner/) ; pour afficher des paliers, utilisez [Échelle de progression](/fr/smart/feedback/progress-scale/).

Le composant utilise les classes décrites dans [Barre de progression](/fr/components/feedback/progress-bar/). Ces classes conviennent aussi pour du balisage statique sans JavaScript.

## Exemple

:::example {id="smart-components/progress-bar/overview" label="Transfert et fin de l’opération"}
:::

## Balisage

Donnez à la barre une valeur et un nom accessible.

```html
<sf-progress-bar label="Envoi de fichiers" value="40"></sf-progress-bar>
```

`value` indique le pourcentage accompli, entre `0` et `100`. Les valeurs hors limites sont ramenées à la borne la plus proche. `label` nomme l’opération et `value-text` décrit la valeur en toutes lettres.

## Variantes

### État

`status` • vide par défaut • [référence](#attributs)

Sans `status`, la barre utilise la couleur principale du thème. `status` exprime l’état : `neutral` est gris comme le point d’état et le badge, et les autres valeurs sont `info`, `success`, `warning` et `error`. Une erreur ou la fin du traitement doit être signalée par l’application. Pour une quantité mesurée, `warning-at` et `error-at` définissent des seuils de changement de couleur ; voir [Quantité mesurée](#quantité-mesurée).

:::example {id="smart-components/progress-bar/status" label="États de la barre"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle l’épaisseur : 4 px pour `1/3` et `1/2`, 8 px pour `1` (par défaut) et `2`, et 12 px pour `3`. Les extrémités sont arrondies. L’épaisseur reste identique sur téléphone.

:::example {id="smart-components/progress-bar/sizes" label="Épaisseur de la barre"}
:::

### Position de la valeur

`text-position` • valeur par défaut : `none` • [référence](#attributs)

`text-position` détermine où afficher la valeur. Avec `top`, le libellé et la valeur encadrent une ligne au-dessus de la barre. Avec `inline-end`, la valeur figure au bout de la barre. `none` (par défaut) la masque.

:::example {id="smart-components/progress-bar/text-position" label="Valeur à côté de la barre"}
:::

### Quantité mesurée

`meter`, `warning-at`, `error-at` • [référence](#attributs)

`meter` indique une quantité dans des limites connues, par exemple la part d’un disque ou d’un quota utilisée. L’aspect reste identique mais le lecteur d’écran annonce une mesure. Les seuils `warning-at` et `error-at`, exprimés en pourcentage, changent automatiquement la couleur : par exemple un avertissement à 80 % et une erreur à 95 %. Si `status` est également défini, l’état le plus grave l’emporte.

:::example {id="smart-components/progress-bar/meter" label="Espace occupé"}
:::

## États

### Quantité de travail inconnue

`indeterminate` • [référence](#attributs)

Avec `indeterminate`, un segment se déplace le long de la piste sans annoncer de pourcentage. Dès que la quantité de travail est connue, retirez cet attribut : la même barre affiche alors la valeur fournie.

:::example {id="smart-components/progress-bar/indeterminate" label="Quantité de travail inconnue"}
:::

### Pause

`paused` • [référence](#attributs)

`paused` signale que l’opération est suspendue. La barre prend la couleur d’avertissement et le lecteur d’écran annonce, par exemple, « 35 %, en pause ».

:::example {id="smart-components/progress-bar/states" label="Pause"}
:::

## Comportement

### Mise à jour par script

Modifiez `value` à mesure que l’opération avance. Le composant actualise la barre et `aria-valuenow` sans recréer son contenu. Si vous connaissez la quantité effectuée et le total, appelez `chunk({done, total})` : la barre exprime `done` sur `total` en pourcentage (`total` vaut 100 par défaut). Lisez la valeur courante dans `value`.

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', 'Fichiers transférés');
});
```

Le transfert simulé fournit `progress` et `load`, transmis à la barre par `chunk()`.

:::example {id="smart-components/progress-bar/upload" label="Progression du transfert" preview=sandbox}
:::

## Accessibilité

- Avec `meter`, la barre a le rôle `role="meter"` : le lecteur d’écran annonce une quantité mesurée.
- La barre porte le rôle `role="progressbar"`, les limites `aria-valuemin="0"` et `aria-valuemax="100"` et la valeur courante `aria-valuenow`. Donnez-lui un nom accessible avec `label` pour identifier l’opération. Sans nom, seul le nombre sera lu.
- `value-text` remplace le nombre par des mots, par exemple « 3 fichiers transférés sur 5 » ou « Vérification terminée ».
- La barre ne reçoit pas le focus et le lecteur d’écran n’annonce pas chaque changement. Signalez la fin ou l’échec avec un message distinct portant `role="status"` ou [Alerte](/fr/smart/feedback/alert/).
- Attribuez `aria-busy="true"` à la région en attente du résultat jusqu’à la fin de l’opération.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | nombre | `0` | de 0 à 100 ; motif `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | chaîne de caractères | `none` | `none`, `top`, `inline-end` | Position du pourcentage : top place le libellé et la valeur au-dessus de la barre ; inline-end place le nombre au bout de la barre ; none le masque. Les anciens noms bottom et right sont reconnus comme top et inline-end jusqu’au 1ᵉʳ janvier 2027. |
| `status` | chaîne de caractères | vide | vide, `neutral`, `info`, `success`, `warning`, `error` | État de la valeur. Sans réglage, la barre prend la couleur principale du thème. neutral est gris comme sf-dot et sf-badge ; info, success, warning et error utilisent leurs couleurs sémantiques. L’ancien nom primary équivaut au réglage par défaut. Si warning-at ou error-at est défini, l’état le plus grave entre l’état explicite et le seuil atteint l’emporte. |
| `warning-at` | nombre | — | de 0 à 100 | Seuil d’avertissement en pourcentage. Par exemple, un disque occupé à 83 % dépasse `warning-at="80"`. Sans attribut, aucun seuil ne s’applique. |
| `error-at` | nombre | — | de 0 à 100 | Seuil d’erreur en pourcentage. S’il y a deux seuils, placez celui-ci au-dessus de `warning-at`. Sans attribut, aucun seuil ne s’applique. |
| `indeterminate` | oui/non | non | — | Travail en cours, quantité inconnue : un segment parcourt la piste sans valeur numérique (`aria-valuenow` est absent). Retirez l’attribut dès que le total est connu pour afficher la progression sur la même barre. Avec la réduction des animations, le segment reste fixe. |
| `paused` | oui/non | non | — | L’opération est suspendue. La barre indique un avertissement, sauf si un état ou un seuil indique une erreur. Sans `value-text` explicite, le lecteur d’écran annonce par exemple « 35 %, en pause » (C34). Activez cet état lorsque l’opération est réellement interrompue. |
| `meter` | oui/non | non | — | Indique une quantité bornée, telle qu’un quota ou l’espace disque utilisé, avec le rôle meter au lieu de progressbar. Une mesure a toujours une valeur et ne peut donc pas être indéterminée. L’aspect de la barre reste le même. |
| `inline` | oui/non | non | — | Affiche un compteur en fin de ligne, de cellule ou de réglage (C203, 15 novembre 2026). La piste mesure 64 px de large, réglables avec `--sf-progress-bar-track-size`, et 4 px d’épaisseur indépendamment de la taille, de la densité et de l’écran. La valeur précède la piste, reste visible (« 72 % ») et prend la couleur de l’état au seuil. `text-position` est sans effet. Utilisez cette présentation avec `meter`. Les barres pleine largeur suivent C131. |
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
| `getProgress()` | nombre | Renvoie la valeur numérique de l’attribut value, ou 0 en son absence, sans la borner. |
| `setProgress(nextValue: number\|string)` | Objet | Définit value ; null et undefined suppriment l’attribut. |
| `setTextPosition(nextValue: string)` | Objet | Définit text-position ; null et undefined suppriment l’attribut. |

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-progress-bar>`, contrat `smart.progress-bar`, version `1.5.8` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une barre de progression. Donnez-lui un libellé ou un `aria-label`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-bar` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-bar` |

## Voir aussi

- [Barre de progression](/fr/components/feedback/progress-bar/) pour construire une barre avec des classes.
- [Échelle de progression](/fr/smart/feedback/progress-scale/) pour suivre la progression en dix paliers.
- [Indicateur de chargement](/fr/smart/feedback/spinner/) pour une attente sans proportion connue.
- Recettes : [« Premiers pas »](/fr/recipes/progress/onboarding-checklist/)
