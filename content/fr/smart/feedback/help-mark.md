---
title: "Bouton d’aide"
description: "Un point d’interrogation près du libellé ouvre une courte explication au clic ou au toucher. Elle peut contenir des liens."
---

# Bouton d’aide

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Près du libellé, le bouton d’aide explique à quoi sert un champ ou un réglage. Pour afficher le nom d’un bouton à icône au survol, utilisez les classes décrites dans [Infobulle](/fr/components/overlays-media/tooltip/).

## Exemple

:::example {id="smart-components/help-mark/overview" label="Aide à côté des champs"}
:::

## Balisage

Donnez au bouton un nom accessible et une explication.

```html
<sf-help-mark label="À propos du code de la solution"
  text="Nom unique du module en caractères latins, par exemple simai.billing."></sf-help-mark>
```

- `text` contient l’explication. Le slot `content` accepte du balisage, par exemple une liste ou des liens.
- `heading` ajoute un titre court au-dessus de l’explication.
- `label` fournit le nom accessible du bouton. Sa valeur par défaut signifie « En savoir plus ».

```html
<sf-help-mark label="À propos des niveaux d’accès">
  <div slot="content">Les rôles déterminent les autorisations. Consultez le <a class="sf-link" href="/help/access">guide des accès</a>.</div>
</sf-help-mark>
```

La largeur de l’explication est limitée à 20 rem.

## Variantes

### Style

L’icône en forme de point d’interrogation est sans fond ni bordure. Sa couleur est plus discrète que celle du libellé. Au survol, elle prend la couleur du texte. Au clavier, un anneau signale le focus.

:::example {id="smart-components/help-mark/look" label="Aide à côté d’un libellé ou d’une ligne"}
:::

### Taille

`size` • valeur par défaut : `1/2` • [référence](#attributs)

`size` accepte `1/3`, `1/2` (par défaut) et `1`. Centré verticalement, le bouton peut dépasser de la ligne sans en augmenter la hauteur. Utilisez `1/3` à côté d’un libellé de champ.

:::example {id="smart-components/help-mark/sizes" label="Tailles du bouton"}
:::

### Position

`placement` • valeur par défaut : `auto` • [référence](#attributs)

Les valeurs de `placement` sont `auto` (par défaut, en dessous si l’espace le permet, sinon au-dessus), `top`, `bottom`, `start` et `end`.

:::example {id="smart-components/help-mark/placement" label="Position"}
:::

## Comportement

### Bouton d’aide ou infobulle

| | [Infobulle](/fr/smart/feedback/tooltip/) | Bouton d’aide |
|:---|:---|:---|
| Usage | Nom court d’un bouton à icône, par exemple « Supprimer » ou « Copier » | Explication d’un champ ou d’un réglage |
| Ouverture | Au survol ou à la prise de focus ; disparaît automatiquement | À l’activation ; reste ouverte jusqu’à la fermeture |
| Sur écran tactile | Non | Oui |
| Liens dans le contenu | Non | Oui |

### Ouvrir et fermer

L’explication s’ouvre au clic, au toucher, avec `Enter` ou avec la barre d’espace. Le survol seul ne l’ouvre pas. Une seconde activation, `Escape` ou un clic à l’extérieur la ferme. Un script peut appeler `open()` et `close()`. Le composant émet respectivement `sf-help-mark-opened` et `sf-help-mark-closed`.

### À côté du libellé d’un champ

```html
<label for="solution-code">Code de la solution</label>
<sf-help-mark label="À propos du code de la solution" heading="Code de la solution" size="1/3"
              text="Nom unique du module en caractères latins, par exemple simai.billing."></sf-help-mark>
<input id="solution-code" name="code">
```

Placez le bouton à côté de `<label>`. À l’intérieur, il risquerait de devenir le contrôle associé au libellé : cliquer sur le texte ouvrirait alors l’aide au lieu de placer le focus dans le champ. Voir [Champs de texte : champ avec aide sur le libellé](/fr/components/forms/inputs/#champ-avec-aide-d-étiquette) pour le balisage complet.

## Accessibilité

- `label` définit le nom accessible du bouton. Précisez le sujet, par exemple « À propos du code de la solution », plutôt que le libellé générique « En savoir plus ». Le nom figure uniquement dans `aria-label`. En l’absence de `title`, le lecteur d’écran ne le répète pas en guise de description.
- Le bouton expose `aria-expanded`. À l’ouverture, le lecteur d’écran annonce l’explication sans interrompre la lecture et le focus reste sur le bouton.
- Si l’explication contient un lien ou un contrôle, `Tab` y déplace le focus. L’aide se ferme quand le focus quitte à la fois le bouton et son contenu. Sans contrôle, `Tab` poursuit le parcours et l’aide reste ouverte jusqu’à `Escape`, une seconde activation ou un clic à l’extérieur.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `text` | chaîne de caractères | vide | — | Texte explicatif. Le slot `content` peut accueillir des liens ou des listes à sa place. |
| `heading` | chaîne de caractères | vide | — | Titre facultatif, lu en premier à l’ouverture. `title` est l’ancien nom de cet attribut, pris en charge jusqu’au 1ᵉʳ décembre 2026. |
| `label` | chaîne de caractères | — | — | Nom accessible du bouton. Précisez le sujet, par exemple « À propos du code de la solution », pour remplacer le libellé générique. |
| `size` | chaîne de caractères | `1/2` | `1/3`, `1/2`, `1` | Taille de l’icône, alignée sur le libellé : `1/3`, `1/2` (par défaut) ou `1`. La cible mesure au moins 24 px, et 28 px sur ordinateur à la taille `1/3`. |
| `placement` | chaîne de caractères | `auto` | `auto`, `top`, `bottom`, `start`, `end` | Position de l’explication par rapport au bouton : `auto` (en dessous si l’espace suffit, sinon au-dessus), `top`, `bottom`, `start` ou `end`. |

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
| `open()` | objet | Ouvre l’explication. |
| `close()` | objet | Ferme l’explication. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-help-mark-opened` | objet vide | — |
| `sf-help-mark-closed` | objet vide | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-help-mark>`, contrat `smart.help-mark`, version `1.7.1` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un bouton. Donnez-lui un libellé ou un `aria-label`. Touches prises en charge : `Enter`, `Espace`, `Esc` et `Tab`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/help-mark` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-help-mark` |

## Voir aussi

- [Infobulle](/fr/smart/feedback/tooltip/)
- [Panneau contextuel](/fr/smart/overlays/popover/)
