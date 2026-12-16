---
title: "Lien de référence"
description: "Ouvre une URL et affiche à côté du lien une indication telle qu’un chemin, une source ou un numéro de section."
---

# Lien de référence

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

Le lien de référence associe une destination à une indication courte, par exemple un chemin, une source ou un numéro de document. Utilisez-le lorsque le lecteur a besoin de cette information pour choisir sa destination. Pour un simple lien dans une phrase, une ancre HTML suffit. Une action sans URL relève d’un bouton.

Pour la version en HTML statique sans JavaScript, consultez [Lien de référence](/fr/components/content/reference-link/). L’élément utilise les classes de ce composant.

## Exemple

:::example {id="smart-components/reference-link/overview" label="Carte et lien sans cadre"}
:::

## Balisage

Fournissez le libellé et l’URL de destination.

```html
<sf-reference-link label="Guide" text="ui.simai.io/ru/guide/" href="https://ui.simai.io/ru/guide/"></sf-reference-link>
```

`label` nomme la destination dans le texte visible. `text` ajoute une indication telle qu’un chemin, un domaine ou un numéro de section. Un lien actif exige `href` : sans URL, le libellé reste du texte. Les slots `label` et `text` permettent de fournir votre propre balisage pour le libellé et l’indication.

`target` précise où ouvrir la destination. La valeur par défaut est `_self`. Pour une ouverture dans une autre fenêtre, le composant ajoute `rel="noopener noreferrer"`. Avec `target="_blank"`, un signe de nouvel onglet apparaît après le libellé, et les mots « (s’ouvre dans un nouvel onglet) » sont ajoutés au nom accessible, dans la langue de la page.

## Variantes

### Sans cadre

`appearance` • valeur par défaut : `card` • [référence](#attributs)

`appearance` détermine la présentation.

- `card` (par défaut) affiche une carte avec sa bordure, son fond et ses marges intérieures.
- `plain` affiche un lien de la largeur de son texte. Utilisez-le lorsque le conteneur possède déjà un cadre, par exemple dans la fiche d’un dossier ou dans un tableau.

:::example {id="smart-components/reference-link/plain" label="Styles card et plain"}
:::

### Icône

`icon` • valeur par défaut : `arrow_forward` • [référence](#attributs)

`icon` place une icône avant le libellé. Par défaut, il s’agit de la flèche `arrow_forward`. Laissez `icon=""` vide pour masquer l’icône, par exemple si le lien est déjà accompagné d’un libellé.

:::example {id="smart-components/reference-link/icon" label="Icône"}
:::

### Taille

`size` • [référence](#attributs)

`size` (`1/2`, `1`, `2`) donne au lien la hauteur d’un champ de même taille pour l’aligner dans une rangée de formulaire.

:::example {id="smart-components/reference-link/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Aligner sur une ligne de texte

`line` • [référence](#attributs)

`line` (`1/2`, `1`, `2`) aligne le lien sans cadre sur une ligne de texte de la taille indiquée. Dans un tableau, la cellule garde ainsi sa hauteur.

:::example {id="smart-components/reference-link/line" label="Aligner sur une ligne de texte"}
:::

## États

### Indisponible

`disabled`, `href` • [référence](#attributs)

`disabled` affiche uniquement le libellé, sans navigation. L’élément ne reçoit pas le focus et intercepte les clics. Omettez `href` lorsque la destination est indisponible.

:::example {id="smart-components/reference-link/state-disabled" label="Lien indisponible sans URL"}
:::

## Comportement

### Activation

`onClick(handler)` abonne un gestionnaire à l’événement `click` ordinaire ; le
composant n’a pas d’événements propres. Cliquez sur le lien : le gestionnaire de
l’exemple annule la navigation et écrit l’adresse dans le journal.

:::example {id="smart-components/reference-link/click" label="Gestionnaire de clic" preview=sandbox log_console=true log_open=false}
:::

## Accessibilité

- Le lien tire son nom accessible de `label`. L’indication `text` figure à côté sans faire partie du nom. Si le libellé est ambigu hors contexte, fournissez un `aria-label` qui réunit ces informations.
- Un lien qui s’ouvre dans un nouvel onglet (`target="_blank"`) l’annonce de
  lui-même : les mots « (s’ouvre dans un nouvel onglet) » sont ajoutés à son nom.
- L’icône est décorative et masquée aux lecteurs d’écran.
- `Tab` atteint le lien et `Enter` l’active. Un lien désactivé est exclu de l’ordre de `Tab` et porte `aria-disabled="true"`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `appearance` | chaîne de caractères | `card` | `card`, `inline`, `plain` | `card` affiche un bloc avec fond, bordure et marges intérieures. Le libellé occupe jusqu’à deux lignes et se souligne au survol ou au focus. `inline` insère un lien toujours souligné qui se replie avec la phrase et en reprend la taille de texte (C147). L’icône de type (`icon`, absente par défaut) et le numéro de dossier (`text`) accompagnent le nom dans une couleur atténuée. `plain` affiche un lien de la largeur de son texte dans un champ ou une cellule déjà encadrés. Il se souligne au survol. Avec `line` ou `size`, il tient sur une ligne et se termine par des points de suspension si nécessaire. |
| `copy` | oui/non | non | — | Carte uniquement. Ajoute en fin de carte le bouton « Copier le lien », qui copie l’adresse complète avec le mécanisme `data-sf-copy` du composant de copie (C48). Désactivé par défaut. |
| `disabled` | oui/non | non | — | Rend le lien indisponible et l’exclut de la navigation et de l’ordre de tabulation. |
| `href` | chaîne de caractères | vide | — | Adresse de destination. Obligatoire pour un lien actif. |
| `icon` | chaîne de caractères | `arrow_forward` | — | Icône de type avant le nom. Par défaut, une flèche apparaît dans la carte ou le lien sur une ligne ; le lien dans le texte (`inline`) n’a pas d’icône. Une valeur vide masque toujours l’icône. |
| `label` | chaîne de caractères | vide | — | Libellé visible désignant la destination du lien. |
| `line` | chaîne de caractères | vide | vide, `1/2`, `1`, `2` | Aligne le lien sans carte sur une ligne de texte de la taille donnée. Une cellule de tableau garde ainsi sa hauteur. |
| `size` | chaîne de caractères | vide | vide, `1/2`, `1`, `2` | Taille du lien près d’un champ ou dans une cellule, par exemple `1`. Une valeur vide conserve les marges de la carte. |
| `state` | chaîne de caractères | vide | vide, `missing`, `forbidden` | Destination indisponible : `missing` pour une suppression ou `forbidden` pour un accès refusé. Le texte est atténué et une icône de lien rompu ainsi que le motif dans la langue de la page accompagnent le nom. `href` ne déclenche aucune navigation. Une valeur vide conserve le lien actif. |
| `target` | chaîne de caractères | `_self` | — | Cible de navigation du navigateur. `_blank` ajoute le symbole `arrow_outward` après le texte et la mention « s’ouvre dans un nouvel onglet » au nom accessible, dans la langue de la page. |
| `text` | chaîne de caractères | vide | — | Chemin court, source ou numéro de dossier. L’indication est placée à l’autre extrémité de la carte ou de la ligne ; dans le texte, elle suit le nom dans une couleur atténuée. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible qui remplace le libellé visible lorsqu’il faut préciser la destination hors contexte. Sans cette valeur, le libellé fournit le nom accessible. |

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
| `onClick(handler: function, options?: object\|boolean)` | objet | Abonne une fonction à `click` sur l’élément. |

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-reference-link>`, contrat `smart.reference-link`, version `1.3.6` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un lien. Un libellé ou `aria-label` est recommandé. Au clavier : `Tab`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## Voir aussi

- [Lien de référence](/fr/components/content/reference-link/) — équivalent fondé sur les classes CSS.
