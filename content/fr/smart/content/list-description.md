---
title: "Liste descriptive"
description: "Présente des paires libellé-valeur pour un site, un serveur, une fiche ou une tâche."
---

# Liste descriptive

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

La liste associe un libellé à chaque valeur : résumé d’un site, caractéristiques d’un serveur, en-tête de fiche, paramètres d’une tâche ou informations de licence. Une valeur peut être un lien, un chemin en caractères à chasse fixe avec un bouton de copie, ou être accompagnée d’un état et d’une précision. La page fournit les données. La liste se charge uniquement de les afficher.

Pour modifier les valeurs sur place, consultez [Propriétés de la fiche](/fr/sets/view/properties/).

## Exemple

:::example {id="smart-components/list-description/overview" label="Informations sur le site" preview=sandbox log_console=true log_open=false}
:::

## Balisage

Fournissez les lignes dans un bloc JSON généré par le serveur ou via la propriété `items`.

```html
<sf-list-description label="Informations sur le site">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "Adresse", "value": "posuda.ru", "href": "https://posuda.ru/"},
      {"label": "Racine du site", "value": "/var/www/posuda/public", "mono": true, "copy": true},
      {"label": "Certificat", "value": "Valable jusqu’au 12 décembre", "status": "success",
       "hint": "Let's Encrypt, renouvellement automatique"}
    ]}
  </script>
</sf-list-description>
```

Champs de chaque ligne

| Champ | | Valeur |
|:---|:---|:---|
| `label` | obligatoire | Libellé. Les lignes sans libellé sont ignorées. |
| `value` | | Valeur textuelle. Les nombres sont affichés tels quels et les éléments d’une liste sont séparés par des virgules. Le texte n’est pas interprété comme du HTML. |
| `id` | | Identifiant de la ligne transmis dans l’événement du lien. |
| `mono` | | Affichage à chasse fixe pour un chemin, une empreinte ou une clé. |
| `copy` | | Ajoute un bouton de copie après la valeur. |
| `href` | | Transforme la valeur en lien. |
| `status` | | `success`, `warning`, `error` ou `info` place une icône d’état avant la valeur. `neutral` ou une valeur vide masque l’icône. |
| `hint` | | Explication placée sous la valeur. |

Les libellés partagent une colonne de la largeur du plus long, plafonnée à `--sf-list-description-label-width` (40 %). Les valeurs sont alignées en regard. Si aucun titre ne nomme la liste, `label` sur le composant lui donne un nom accessible. Une liste sans lignes reste vide.

## Variantes

### Disposition

`layout` • valeur par défaut : `auto` • [référence](#attributs)

`columns` utilise toujours deux colonnes. `stacked` place le libellé au-dessus de la valeur. `auto` choisit la présentation en fonction de l’espace : dans une zone étroite, comme un téléphone ou un petit panneau latéral, les paires s’empilent.

:::example {id="smart-components/list-description/layout" label="Disposition" preview=sandbox}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`1/2` convient à un panneau latéral, `1` est la taille courante et `2` la grande taille. Ce réglage concerne le libellé, la valeur, la précision et la hauteur de ligne. Une ligne simple a la hauteur d’un champ de la même taille.

:::example {id="smart-components/list-description/sizes" label="Tailles 1/2, 1 et 2" preview=sandbox}
:::

### Séparer les lignes

`dividers` • désactivé par défaut • [référence](#attributs)

Un trait fin entre les lignes facilite la lecture d’une longue liste ou d’un tableau de paramètres.

:::example {id="smart-components/list-description/dividers" label="Avec ou sans séparateurs" preview=sandbox}
:::

### Valeurs longues

`overflow` • valeur par défaut : `wrap` • [référence](#attributs)

`wrap` permet les retours à la ligne, même dans un chemin ou une empreinte, sans élargir la page. `truncate` tronque le texte sur une ligne avec des points de suspension. Le texte complet apparaît dans une infobulle et se déploie sur place tant qu’il a le focus, après un clic ou avec `Tab`.

:::example {id="smart-components/list-description/overflow" label="Retour à la ligne et troncature" preview=sandbox}
:::

## États

### Valeur vide

`empty-text` • valeur par défaut : « — » • [référence](#attributs)

Une valeur vide affiche `empty-text`, sans lien ni bouton de copie.

:::example {id="smart-components/list-description/empty" label="Valeurs vides" preview=sandbox}
:::

## Comportement

### Suivre un lien ou copier une valeur

Activer une valeur qui est un lien émet d’abord `sf-list-description-navigate` avec `{id, href}`. La page peut annuler cet événement pour laisser son routeur gérer la navigation. Sinon, le navigateur suit `href`. Un clic avec touche de modification ou avec le bouton du milieu conserve le comportement natif. Dans l’exemple d’introduction, la page annule l’événement et l’inscrit dans le journal.

Le bouton de copie [Bouton de copie](/fr/smart/actions/copy-button/) utilise un palier de moins que la liste. Il est centré sur la première ligne de la valeur sans en modifier la hauteur.

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## Accessibilité

- Le composant contient une liste de descriptions `dl`. `dt` identifie le terme et `dd` sa valeur. Le lecteur d’écran associe les deux et peut annoncer le nombre de paires.
- Avec `label`, la liste forme un groupe accessible portant ce nom.
- Le lecteur d’écran annonce le statut avant la valeur. L’icône est décorative.
- Le nom du bouton de copie comprend le libellé de la ligne, par exemple « Copier : Racine du site ».
- La liste elle-même ne reçoit pas le focus. `Tab` atteint les liens, les boutons de copie et les valeurs tronquées. `Enter` active le lien ou la copie.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `label` | chaîne de caractères | vide | — | Nom accessible de la liste lorsqu’aucun titre placé au-dessus ne la désigne. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille du libellé, de la valeur, de la précision et de la ligne. `1/2` convient aux panneaux latéraux. |
| `layout` | chaîne de caractères | `auto` | `auto`, `columns`, `stacked`, `grid` | `columns` place les libellés dans une colonne ajustée au plus long, plafonnée à `--sf-list-description-label-width`, et les valeurs en regard. `stacked` place le libellé au-dessus de la valeur. `auto` utilise des colonnes, mais empile les paires dans un panneau de 20rem ou moins et sur téléphone sous `md` ; à partir de 24rem en panneau latéral, les paires sont côte à côte (C180 (3)). `grid` crée un résumé de fiche : libellé sur valeur, colonnes d’au moins 11rem dans la limite de `columns`. Chaque valeur tient sur une ligne avec points de suspension et le texte complet dans `title`. |
| `columns` | chaîne de caractères | `4` | `1`, `2`, `3`, `4` | Pour `layout="grid"`, limite le nombre de colonnes de 11rem pouvant tenir dans la largeur disponible. |
| `dividers` | oui/non | non | — | Ajoute un trait fin entre les lignes. |
| `overflow` | chaîne de caractères | `wrap` | `wrap`, `truncate` | Pour une valeur trop longue, `wrap` autorise la coupure à n’importe quel endroit, y compris dans un chemin ou une empreinte. `truncate` garde une ligne et des points de suspension. Le texte complet apparaît au survol ou au focus. |
| `empty-text` | chaîne de caractères | — | — | Texte de remplacement en l’absence de valeur, sauf si l’élément fournit son propre `empty`. À défaut, le composant affiche l’équivalent local de « Non renseigné ». |
| `heading-level` | entier | `3` | de 2 à 6 | Niveau des titres des sections dans la hiérarchie de la page. |
| `items` | liste | `[]` | — | Liste ordonnée d’éléments `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}` et de sections `{type: "section", label, id?, action?}` ouvrant un groupe dans la fiche. Fournissez-la par propriété ou dans un îlot JSON généré par le serveur. `value` est un texte (nombres affichés avec chiffres tabulaires) ou, via la propriété, un nœud DOM ou un gabarit Lit. Le contenu rendu fournit le texte à copier. `slot` désigne un slot qui remplace le texte dans la cellule. `value` reste disponible pour la copie et l’infobulle ; le contenu rendu n’est pas enveloppé dans le lien `href`. Sans contenu dans le slot, la cellule affiche le texte. Si texte et icône sont absents, `empty` ou `empty-text` indique la valeur manquante, sans lien, copie ni statut. `mono` utilise une chasse fixe et `numeric` des chiffres tabulaires. `copy` ajoute un bouton de copie toujours visible et `href` transforme la valeur en lien. `status` indique un statut (`success`, `warning`, `error`, `info`). `neutral` et `none` n’affichent aucune icône. Avec `none` et une icône, celle-ci devient le seul indicateur. `badge` affiche `sf-badge` sur la ligne de valeur (`{text, status \| scheme, icon?}`), `hint` ajoute une précision sous la valeur et `help` une aide (`sf-help-mark`) après le libellé. `action` ajoute un bouton-lien après la valeur, y compris pour renseigner une valeur vide (`{label, event?, href?}`). Le clic demande `apply` ou, avec `href`, `navigate`. Le libellé d’une section forme son titre de niveau `heading-level` et l’action figure en fin d’en-tête. Les libellés de toutes les sections se partagent la même colonne. Un élément sans libellé est ignoré. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-list-description-navigate` | `{ id: string, href: string }` | Un clic sur une valeur ou une action liée (`href`) émet `{id, href}`. La page peut annuler la demande pour laisser le routeur naviguer. Sinon, le navigateur suit `href`. Un clic avec une touche de modification ou avec le bouton du milieu suit le comportement natif sans émettre de demande. |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | Pour une action d’élément ou de section dépourvue de `href`, `action` désigne l’événement (`edit` par défaut), `ids` et `id` identifient l’élément ou la section et `kind` indique `item` ou `section`. La page exécute l’action (ouvrir un formulaire ou un dialogue, par exemple), puis actualise la liste. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-list-description>`, contrat `smart.list-description`, version `1.4.1` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe. Un libellé ou `aria-label` est recommandé. Tab parcourt les actions de section, les aides, les liens des valeurs, les boutons de copie, les actions d’élément et, avec `overflow="truncate"`, les valeurs tronquées. Entrée suit le lien ou active la commande. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-description` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-description` |

## Voir aussi

- [Liste](/fr/smart/content/list/) — lignes interactives : sélection, actions et renommage.
- [Éléments à traiter](/fr/smart/feedback/list-attention/) — problèmes nécessitant une intervention.
- Recettes : [« Fiche d’enregistrement »](/fr/recipes/edit/record-card/), [« Passer une commande »](/fr/recipes/edit/checkout/)
