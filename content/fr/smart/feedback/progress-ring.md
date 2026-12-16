---
title: "Anneau de progression"
description: "Affichez la part accomplie dans un anneau de la taille d’un contrôle, dans une barre d’outils, sur une ligne ou autour d’un avatar."
---

# Anneau de progression

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

L’anneau affiche une valeur de 0 à 100 dans un espace compact, par exemple dans un panneau latéral ou autour d’un avatar. Pour une tâche longue dans le corps de la page, utilisez [Barre de progression](/fr/smart/feedback/progress-bar/). Si vous savez seulement que le travail est en cours, utilisez [Indicateur de chargement](/fr/smart/feedback/spinner/).

Le composant utilise les classes décrites dans [Anneau de progression](/fr/components/feedback/progress-ring/). Ces classes conviennent aussi pour du balisage statique sans JavaScript.

## Exemple

:::example {id="smart-components/progress-ring/overview" label="Envoi de fichiers"}
:::

## Balisage

Une seule balise suffit : `<sf-progress-ring>` avec `label` et `value`. La page fournit la valeur et le nom accessible.

```html
<sf-progress-ring label="Envoi de fichiers" value="62"></sf-progress-ring>
```

- `value` représente un pourcentage entre 0 et 100. Toute valeur hors limites est ramenée à la borne la plus proche.
- `label` donne un nom accessible à l’opération. À défaut, fournissez `aria-label` sur la balise.
- `value-text` décrit la valeur en mots (« 3 fichiers sur 5 »). Le lecteur d’écran lit ce texte à la place du pourcentage.
- `show-text` affiche le pourcentage au centre à partir de la taille `2`. À la taille `1` ou en dessous, une infobulle sombre indique la valeur au survol ; le lecteur d’écran continue de la lire via `aria-valuenow` et `aria-valuetext`. Une valeur de quatre caractères (« 100% ») utilise la taille de texte inférieure. À la taille `2`, dans une zone compacte sur grand écran, elle passe aussi dans l’infobulle.
- Le slot `content` occupe le centre à la place du pourcentage. Un trait et un espace de 2 px chacun séparent l’image du bord. Un avatar de la taille immédiatement inférieure remplit le centre (`size="1/2"` dans un anneau `1` ou `size="1"` dans un anneau `2`).

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` suit l’échelle commune : `1/2`, `1` (par défaut) et `2`. À taille égale, l’anneau occupe la même place qu’un bouton à icône ou un avatar et s’aligne avec eux.

:::example {id="smart-components/progress-ring/sizes" label="Trois tailles"}
:::

### État

`status` • valeur par défaut : `neutral` • [référence](#attributs)

`status` indique l’état : `neutral` (par défaut), `info`, `success`, `warning` ou `error`. L’application définit la signification d’un seuil, par exemple un avertissement à 80 %, et indique `status`.

:::example {id="smart-components/progress-ring/statuses" label="Les cinq états"}
:::

### Compteur et mesure

`meter` • [référence](#attributs)

`meter` indique une quantité dans des limites connues, comme un quota consommé. Le rôle devient `meter` au lieu de `progressbar`.

:::example {id="smart-components/progress-ring/meter" label="Quota et avatar au centre"}
:::

## États

### Valeur inconnue

`indeterminate` • [référence](#attributs)

Avec `indeterminate`, un arc tourne pour indiquer que le travail est en cours. Aucun pourcentage n’est annoncé.

:::example {id="smart-components/progress-ring/indeterminate" label="Préparation de durée inconnue"}
:::

## Comportement

### Mettre à jour la valeur par script

Modifiez `value` pendant l’opération : l’anneau actualise le remplissage et `aria-valuenow`. L’action `chunk({done, total})` permet d’indiquer une part accomplie : `value` exprime `done` sur `total` en pourcentage (`total` vaut par défaut
100) et renvoie `applied` ou `refused`.

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', 'Fichiers transférés');
```

:::example {id="smart-components/progress-ring/upload" label="Transfert fichier par fichier" preview=sandbox}
:::

### Anneau autour d’une image

Autour d’un avatar, l’anneau laisse l’image en place et porte le rôle et la valeur. Le contenu du slot est à côté de l’élément qui porte le rôle : l’image garde son propre nom. Dans un bouton, donnez à ce bouton un nom qui inclut la valeur.

```html
<button type="button" class="account" aria-label="Anne Kim, utilisation de 62 % du quota">
  <sf-progress-ring value="62" meter label="Utilisation">
    <sf-avatar slot="content" size="1/2" text="AK"></sf-avatar>
  </sf-progress-ring>
</button>
```

### Sans JavaScript

Pour une valeur fixe, utilisez le balisage à base de classes, également utilisé par le composant avant le démarrage du script. Le bloc `sf-progress-ring` reçoit une taille `sf-progress-ring--size-*`, un état `sf-progress-ring--success`, `--warning`, `--error` ou `--info` et un pourcentage de 0 à 100 dans la variable `--sf-progress-ring--value`. Il contient `sf-progress-ring-indicator` avec le rôle `progressbar` et la valeur accessible. Le texte facultatif `sf-progress-ring-content` est masqué aux lecteurs d’écran. `sf-progress-ring--indeterminate` indique une attente de durée inconnue.

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="Envoi de fichiers"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

Dans la version à base de classes, mettez à jour vous-même la variable et `aria-valuenow`. Pour une valeur qui change, utilisez `<sf-progress-ring>`.

:::example {id="smart-components/progress-ring/static" label="Anneau réalisé avec des classes"}
:::

### Apparence

Variables publiques : `--sf-progress-ring-size`, `--sf-progress-ring-line-width` (2 px), `--sf-progress-ring-gap` (2 px), `--sf-progress-ring-fill-color`, `--sf-progress-ring-track-color` et `--sf-progress-ring-color` pour la couleur du pourcentage. Le trait et l’espace acceptent 0. Le remplissage passe progressivement d’une valeur à l’autre. Avec la réduction des animations, cette transition est désactivée et l’arc d’attente reste fixe.

## Accessibilité

- L’anneau porte le rôle `progressbar` ou, avec `meter`, le rôle `meter`. Il expose `aria-valuemin="0"`, `aria-valuemax="100"` et la valeur courante `aria-valuenow`. Avec `indeterminate`, la valeur est absente.
- `label` donne un nom accessible à l’opération. `value-text` est annoncé à la place du pourcentage.
- L’anneau ne prend pas le focus et ne traite aucune touche. Dans un bouton, le bouton fournit le nom accessible.
- Le lecteur d’écran n’annonce pas chaque changement de valeur. Signalez la fin ou une erreur dans un message distinct avec `role="status"` ou [Notification](/fr/smart/feedback/alert/).

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | La taille correspond au cadre de sf-avatar de même taille. Pour les tailles 1/4 à 3, les diamètres sont respectivement 16, 24, 32, 40, 48 et 56 px sur grand écran ; 16, 20, 28, 36, 44 et 52 px sur téléphone ; 16, 20, 24, 32, 40 et 48 px en zone compacte. L’anneau peut remplacer un avatar de même taille ou en entourer un de taille inférieure à partir de 1/3 sur grand écran et de 1/2 sur téléphone ou en zone compacte. Dans ces deux cas, la taille 1/3 mesure 20 px, dont 12 px au centre. La taille 1/4 mesure toujours 16 px et n’a pas d’avatar plus petit. La taille 3 sert aussi à l’état vide d’une page. Le pourcentage s’affiche à partir de la taille 1. |
| `value` | nombre | `0` | de 0 à 100 ; motif `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | Pourcentage de 0 à 100. Toute valeur hors limites est ramenée à la borne la plus proche. |
| `status` | chaîne de caractères | vide | vide, `neutral`, `info`, `success`, `warning`, `error` | État de la valeur. Par défaut, l’anneau prend la couleur principale du thème ; neutral est gris comme sf-dot et sf-badge. info, success, warning et error prennent leurs couleurs sémantiques. L’ancien nom primary équivaut au réglage par défaut. Avec warning-at ou error-at, l’état le plus grave entre l’état explicite et le seuil atteint l’emporte. |
| `warning-at` | nombre | — | de 0 à 100 | Seuil d’avertissement en pourcentage. Avec warning-at à 80, un disque occupé à 83 % est en avertissement. L’application fixe le seuil ; sans attribut, aucun seuil ne s’applique. |
| `error-at` | nombre | — | de 0 à 100 | Seuil d’erreur en pourcentage. Avec error-at à 80, un disque occupé à 83 % est en erreur. Sans attribut, aucun seuil ne s’applique. Si les deux seuils sont définis, placez error-at au-dessus de warning-at. |
| `indeterminate` | oui/non | non | — | Valeur inconnue : un arc tourne et le nombre est masqué. |
| `meter` | oui/non | non | — | Indique une quantité bornée (quota consommé, par exemple) avec le rôle `meter` au lieu de `progressbar`. |
| `show-text` | oui/non | non | — | Affiche le pourcentage au centre à partir de la taille `2` ; jusqu’à `1`, il figure dans une infobulle. Aux tailles `2` et `3`, une valeur de quatre caractères (« 100% ») prend la taille de texte inférieure. À la taille `2`, en zone compacte sur grand écran, elle passe dans l’infobulle, comme en dessous de `1`. Le contenu du slot, s’il est fourni, remplace le nombre. |
| `label` | chaîne de caractères | vide | — | Nom accessible ; en son absence, donnez à l’anneau un `aria-label` sur la balise. |
| `value-text` | chaîne de caractères | vide | — | Valeur en mots, par exemple « 3 fichiers sur 5 », annoncée à la place du pourcentage. |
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
| `chunk(args: object)` | Objet | Indique la part accomplie (`chunk {done, total}`). `value` exprime `done` sur `total` en pourcentage ; `total` vaut 100 par défaut. Accepte `chunk({done, total})` ou `chunk(done, total)`. |

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-progress-ring>`, contrat `smart.progress-ring`, version `1.8.1` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une jauge. Donnez-lui un libellé ou un `aria-label`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-ring` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-ring` |

## Voir aussi

- [Barre de progression](/fr/smart/feedback/progress-bar/) pour une opération longue dans le corps de la page.
- [Échelle de progression](/fr/smart/feedback/progress-scale/) pour afficher des paliers.
- [Indicateur de chargement](/fr/smart/feedback/spinner/) si la part est inconnue et que la place manque pour l’anneau.
- Recettes : [Transfert de fichiers avec progression](/fr/recipes/progress/file-upload-progress/)
