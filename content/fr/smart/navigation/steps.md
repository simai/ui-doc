---
title: "Étapes"
description: "Affiche la progression d’un parcours ordonné et distingue les étapes terminées, en cours et en erreur."
---

# Étapes

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

Les étapes représentent un parcours à suivre dans l’ordre, comme une commande, le raccordement d’un domaine ou un assistant de configuration. Une coche signale les étapes terminées, l’étape courante est mise en évidence et les suivantes restent en attente. Utilisez [Suivi d’une opération](/fr/smart/feedback/progress-run/) pour représenter un traitement serveur et une liste pour des tâches réalisables dans n’importe quel ordre.

Pour le balisage statique, consultez [Étapes](/fr/components/navigation/step/). Le composant Smart construit le même balisage à partir des données.

## Exemple

:::example {id="smart-components/steps/overview" label="Résultat" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## Balisage

Fournissez les étapes dans un tableau JSON et indiquez l’index de l’étape courante.

```html
<sf-steps aria-label="Étapes de la commande" current="2"
  items='[{"label": "Panier"}, {"label": "Livraison"}, {"label": "Paiement"}, {"label": "Confirmation"}]'></sf-steps>
```

Chaque étape est un objet `{label, text?, state?, disabled?}`. Le champ `label` est son libellé ; `text` fournit une seconde ligne pour une date, une heure, la mention « facultatif » ou la cause d’une erreur. `current` est l’index de l’étape courante, à partir de zéro. Les étapes précédentes sont terminées, les suivantes restent à venir. Une valeur de `current` égale au nombre d’étapes termine le parcours. Fournissez la liste par attribut, par la propriété `items` ou par un bloc JSON produit côté serveur.

Une ligne relie les étapes. Elle utilise la couleur principale jusqu’à l’étape courante et devient fine et grise au-delà.

## Variantes

### Disposition

`layout` • valeur par défaut : `auto` • [référence](#attributs)

- `row` présente les étapes en ligne, avec les libellés sous les repères ;
- `column` dispose les étapes en colonne avec leur libellé et une seconde ligne `text` ;
- `count` affiche « Étape 2 sur 4 · Livraison » au-dessus d’une barre de progression, pour une carte étroite ou un téléphone ;
- `auto` (par défaut) utilise une ligne si elle tient dans la largeur disponible, sinon une colonne. En dessous de 20 rem, le compteur prend le relais.

:::example {id="smart-components/steps/layout" label="Ligne, colonne et compteur"}
:::

### Repère

`marker` • valeur par défaut : `number` • [référence](#attributs)

`marker="number"` (par défaut) affiche le numéro de l’étape, une coche une fois l’étape terminée et un point d’exclamation en cas d’erreur. `marker="dot"` utilise un point dans une carte dense ou pour un suivi simplifié. Les repères terminés sont pleins, le repère courant est plein et entouré d’un anneau, les repères à venir sont vides.

:::example {id="smart-components/steps/marker" label="Numéros et points"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` vaut `1` par défaut ou `1/2` pour une carte ou un panneau dense. Le repère mesure la hauteur d’une ligne de texte de la taille choisie : 24 ou 20 pixels.

:::example {id="smart-components/steps/sizes" label="Deux tailles"}
:::

## États

### Position de l’étape

`current` • valeur par défaut : `0` • [référence](#attributs)

Sans état explicite, la position détermine l’état : terminé avant l’étape courante, en cours à cette position et à venir après celle-ci.

:::example {id="smart-components/steps/current" label="Première étape et parcours terminé"}
:::

### État explicite d’une étape

`items` • [référence](#attributs)

`state` permet de déroger à l’état déduit de la position. `done` marque une étape terminée, `skipped` une étape ignorée, `running` une étape en cours d’exécution et `error` une erreur. `ahead` conserve une étape antérieure parmi les étapes à venir. Indiquez la cause d’une erreur dans la seconde ligne `text`.

:::example {id="smart-components/steps/error" label="Étapes en erreur, ignorée et en cours d’exécution"}
:::

### Indisponible

`items` • [référence](#attributs)

`disabled: true` désactive une étape même lorsque le mode de navigation autoriserait son activation.

:::example {id="smart-components/steps/disabled" label="Étape désactivée"}
:::

## Comportement

### Navigation entre les étapes

`navigation` • vide par défaut • [référence](#attributs)

Sans `navigation`, le composant affiche une liste et laisse la page gérer ses boutons Précédent et Suivant. `navigation="visited"` permet de revenir aux étapes précédentes ou marquées comme terminées, ignorées ou en erreur. `navigation="free"` permet d’activer toute étape disponible. L’étape courante reste du texte.

Lors d’un clic, l’étape devient courante et émet l’événement `sf-steps-change`, qui remonte dans le DOM. `detail.previous` et `detail.current` donnent les index à partir de zéro, `detail.item` les données de l’étape et `detail.items` la liste complète. Un appel à `goToStep(index)` depuis un script n’émet pas cet événement. Si le résultat contient `outcome: "applied"`, affichez le panneau de l’étape courante.

:::example {id="smart-components/steps/navigation" label="Retour à une étape précédente" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## Accessibilité

- Donnez un nom accessible au groupe par `aria-label` sur `<sf-steps>`. Le nom français par défaut est « Étapes ».
- L’étape courante porte `aria-current="step"`. Le lecteur d’écran annonce l’état après le libellé, par exemple « Terminé », « En cours », « À venir », « Erreur » ou « Ignoré ». La langue de la page détermine ces mots. `completed-label`, `current-label` et les autres attributs de libellé peuvent les remplacer.
- Avec `navigation`, toute étape accessible par navigation est un bouton natif. `Tab` lui donne le focus et `Enter` ou `Space` l’active.
- Les repères et la ligne sont masqués aux technologies d’assistance. Le texte annonce également l’état indiqué par la couleur.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1`, `1/2` | Taille 1 ou 1/2 pour les interfaces denses. Sur ordinateur, le repère a la même hauteur qu’une ligne de la taille choisie : 24 ou 20 px. |
| `marker` | chaîne de caractères | `number` | `number`, `dot` | Numéro (coche une fois l’étape terminée, « ! » en cas d’erreur) ou point pour une carte dense. Repère plein : terminé. Plein avec un anneau : courant. Vide : à venir. |
| `layout` | chaîne de caractères | `auto` | `auto`, `row`, `column`, `count` | En mode `auto`, les étapes restent en ligne si elles tiennent, sinon elles passent en colonne. Sous 30 rem de largeur du composant, la feuille de style impose la colonne avant toute mesure JavaScript. Sous 20 rem, un compteur « Étape N sur M · libellé » apparaît au-dessus de sf-progress-bar. Les valeurs `row`, `column` et `count` imposent leur disposition ; une ligne trop large défile dans le composant. |
| `navigation` | chaîne de caractères | vide | vide, `visited`, `free` | Vide : liste informative. Avec `visited`, les étapes précédentes ou marquées comme terminées, ignorées ou en erreur deviennent des boutons. Avec `free`, toutes les étapes disponibles sont accessibles. Comme pour sf-wizard, l’étape courante ne devient jamais un bouton. |
| `error-step` | entier | — | à partir de 0 | Ancien index de l’étape en erreur. Pris en charge jusqu’au 1er janvier 2027, avec un signalement dans SF.deprecations. Préférez `state: "error"` sur l’étape. |
| `completed-label` | chaîne de caractères | — | — | Libellé annoncé après le nom d’une étape terminée. Si la valeur est vide, utilise la langue de la page. |
| `current-label` | chaîne de caractères | — | — | Libellé annoncé après le nom de l’étape courante. Si la valeur est vide, utilise la langue de la page. |
| `ahead-label` | chaîne de caractères | — | — | Libellé annoncé pour une étape à venir. Si la valeur est vide, utilise la langue de la page. |
| `error-label` | chaîne de caractères | — | — | Libellé annoncé pour une étape en erreur. Si la valeur est vide, utilise la langue de la page. |
| `skipped-label` | chaîne de caractères | — | — | Libellé annoncé pour une étape ignorée. Si la valeur est vide, utilise la langue de la page. |
| `running-label` | chaîne de caractères | — | — | Libellé annoncé pour une étape en cours d’exécution. Si la valeur est vide, utilise la langue de la page. |
| `count-label` | chaîne de caractères | — | — | Modèle du compteur, avec {n} et {count}. Si la valeur est vide, utilise la langue de la page. |
| `current` | entier | `0` | à partir de 0 | Index de l’étape courante, à partir de zéro. Une valeur égale au nombre d’étapes termine le parcours ; aucune étape n’est alors courante. |
| `aria-label` | chaîne de caractères | vide | — | Si la valeur est vide, utilise le nom du groupe dans la langue de la page (« Étapes » en français). |
| `items` | liste | `[]` | — | Tableau JSON ordonné de la forme `{label, text?, state?, disabled?}`. En colonne, `text` fournit une seconde ligne (date, heure, indication facultative ou cause d’erreur). `state` impose un état : `done`, `skipped`, `running`, `error` ou `ahead` pour une étape antérieure encore à venir. Sans valeur explicite, la position donne `done`, `current` ou `ahead`. Les anciens noms `completed` et `default`, pour `done` et `ahead`, sont reconnus jusqu’au 1er janvier 2027. |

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
| `goToStep(args: object\|number)` | objet | Active l’étape dont l’index est dans les limites de la liste. Refuse l’étape courante et les étapes désactivées. Le mode de navigation concerne l’utilisateur et ne restreint pas cette méthode. Elle n’émet pas sf-steps-change, réservé à l’activation par l’utilisateur. |
| `setState(nextState: object)` | objet | Convertit chaque clé en attribut kebab-case et sérialise le tableau `items` en JSON. Une valeur `false`, `null`, `undefined` ou vide retire l’attribut ; `true` l’ajoute sans valeur. |
| `onStepChange(handler: function, options?: object\|boolean)` | objet | Abonne un gestionnaire à sf-steps-change. Il reçoit `(current, detail, event)`. Un argument qui n’est pas une fonction est ignoré. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-steps>`, contrat `smart.steps`, version `1.5.1` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Liste à nommer par un libellé ou `aria-label`. Touches disponibles : `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/steps` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-steps` |

## Voir aussi

- [Étapes en CSS](/fr/components/navigation/step/) — présenter des étapes en HTML statique.
- [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/) — situer la page dans une hiérarchie.
- [Onglets](/fr/smart/navigation/tabs/) — passer entre des panneaux sans ordre imposé.
- Recettes : [« Passer une commande »](/fr/recipes/edit/checkout/), [« Statut d’une commande ou d’une demande »](/fr/recipes/progress/order-status/)
