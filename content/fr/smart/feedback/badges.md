---
title: "Badges"
description: "Indiquez un état, une catégorie, une version ou un nombre avec une courte mention non interactive à côté de l’objet."
---

# Badges

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Un badge apporte une précision sur un objet : état d’une fiche, catégorie, version ou nombre de nouveaux événements. Il ne s’active pas. Pour une étiquette à sélectionner ou à supprimer, utilisez [Étiquettes](/fr/smart/content/tags/).

Le composant utilise les classes décrites dans [Badges](/fr/components/feedback/badges/). Ces classes conviennent aussi pour du balisage statique sans JavaScript.

## Exemple

:::example {id="smart-components/badges/overview" label="États et compteur"}
:::

## Balisage

Donnez au badge un texte à afficher.

```html
<sf-badge text="Brouillon"></sf-badge>
```

L’attribut `text` fournit le texte. Utilisez les slots `text`, `icon-start` et `icon-end` pour remplacer les parties correspondantes par du balisage.

## Variantes

Réglez séparément la visibilité (`appearance`), le rôle de couleur (`scheme`), l’état sémantique (`status`), la taille, l’alignement sur une ligne de texte, les icônes et l’état d’exécution.

### Style

`appearance` • valeur par défaut : `tonal` • [référence](#attributs)

`appearance` règle la visibilité : `tonal` pour un fond discret (par défaut), `outline` pour un contour et `main` pour un fond plein. Réservez le fond plein au compteur qui exige une attention particulière, avec `status="error"`.

:::example {id="smart-components/badges/appearance" label="Apparences du badge"}
:::

Choisissez l’apparence selon l’usage.

| Usage | Style |
|:---|:---|
| État ou valeur : rubrique, étiquette ou choix dans une cellule | `tonal` avec `status` ou une couleur sémantique |
| Mention à côté d’un nom : version ou type | `outline` |
| Quantité | `tonal`, en gris |
| Compteur qui demande une intervention | `main` avec `status="error"` |
| Étape d’exécution | `activity` |

Adaptez la taille à l’emplacement du badge, comme le font les composants du Framework.

| Emplacement | Taille | Présentation |
|:---|:---|:---|
| Ligne de liste, cellule ou rangée de champs de taille `1/2` ou `1` | `1/3` | `line` de même taille ; dans une liste ou un tableau, `tight` |
| Ligne de taille `2` | `1/2` | `line="2"` |
| Titre de rubrique de taille `3` | `1` | `line="text"` |
| À côté du titre de la page | `1/2` | `outline` pour une mention et `tonal` gris pour un nombre |
| Entrée du sommaire ou onglet | — | `line="text"` : même hauteur que le texte, cercle pour un seul chiffre |
| Variation sur une tuile d’indicateur | une taille en dessous de la tuile | `tonal` avec `status` |

### Couleur

`scheme`, `status` • [référence](#attributs)

`scheme` choisit une couleur sémantique parmi `neutral`, `primary`, `secondary`, `tertiary` et `on-surface`. `status` indique un état : `info`, `success`, `warning` ou `error`. `status` l’emporte sur `scheme` pour la couleur. Utilisez une couleur pour distinguer des catégories et un état pour décrire la situation de l’objet. Nommez cet état dans le texte du badge.

:::example {id="smart-components/badges/color" label="Couleurs et états"}
:::

### Taille

`size` • valeur par défaut : `1/3` • [référence](#attributs)

`size` accepte `1/3` (par défaut), `1/2` et `1`.

:::example {id="smart-components/badges/sizes" label="Tailles du badge"}
:::

La marge entre le texte et le bord utilise `--sf-space-1/2` : 12 px sur ordinateur et 8 px sur téléphone, comme ailleurs dans l’échelle d’espacement. Le mode dense `sf-badge--tight` a une marge propre à la taille.

:::example {id="smart-components/badges/tight" label="Taille"}
:::

### Dans une ligne de texte

`line` • [référence](#attributs)

Dans une cellule ou une rangée de champs, utilisez `line` (`1/2`, `1` ou `2`). Le badge prend la hauteur de la ligne de texte correspondante sans agrandir la ligne.

:::example {id="smart-components/badges/line" label="Dans une ligne de texte"}
:::

### Icônes

`icon`, `icon-position`, `icon-start` • [référence](#attributs)

`icon` place une icône avant le texte. `icon-position="end"` la place après. Pour afficher deux icônes à la fois, utilisez `icon-start` et `icon-end`.

:::example {id="smart-components/badges/icons" label="Icônes dans le badge"}
:::

### État d’exécution

`activity`, `status`, `text` • [référence](#attributs)

`activity` indique où en est l’opération : `running`, `waiting`, `done`, `stopped` ou `failed`. Chaque état fournit une icône et un mot dans la langue de la page. `running` affiche un indicateur animé à la place de l’icône. `status` exprime le résultat de l’opération. Quand les deux réglages sont présents, `activity` détermine l’icône, le texte et la couleur. `text` et `icon` permettent de remplacer le mot ou l’icône.

`icon-only` ne laisse visible que l’icône. Le texte reste son nom accessible et le badge tient dans une ligne de liste compacte. Une ligne de liste ne constitue pas une région dynamique : son badge n’est pas annoncé spontanément. Avec les animations réduites, l’indicateur reste fixe.

:::example {id="smart-components/badges/activity" label="État d’exécution"}
:::

## Accessibilité

- Le badge est du texte. Il ne reçoit pas le focus et ne traite aucune touche.
- Le lecteur d’écran lit le texte visible. S’il faut du contexte pour comprendre « 3 » ou « β », précisez le sens avec `aria-label`, par exemple « 3 erreurs ». Le lecteur d’écran annonce alors `aria-label` à la place du texte.
- Un badge sans texte ni `aria-label` est masqué aux lecteurs d’écran, par exemple lorsqu’il ne comporte qu’un point ou une icône. Fournissez le même renseignement à proximité sous forme de texte.
- Les icônes sont décoratives.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | chaîne de caractères | vide | Vain, `1/2`, `1`, `2`, `text` | Aligne le badge sur la hauteur d’une ligne de texte du champ pour préserver la hauteur d’une cellule ou d’une rangée. text hérite de la taille et de l’interligne du texte voisin, sans marge intérieure verticale. Le compteur d’un sommaire, d’un onglet ou d’une liste tient ainsi sur une ligne ; un chiffre seul forme un cercle. |
| `appearance` | chaîne de caractères | `tonal` | `main`, `tonal`, `outline` | Apparence : tonal pour un fond discret (par défaut), outline pour une mention de version ou de type à côté d’un titre, main pour un compteur d’attention avec l’état error. Dans une autre couleur, main s’affiche comme tonal ; cet usage est consigné dans SF.deprecations jusqu’au 1ᵉʳ janvier 2027. |
| `scheme` | chaîne de caractères | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | Couleur du badge, par exemple `primary`. Les noms d’état tels que `error` sont également acceptés. |
| `status` | chaîne de caractères | vide | Vain, `info`, `success`, `warning`, `error` | Couleur sémantique, par exemple `success` ou `error`. `danger` est aussi accepté comme synonyme de `error`. |
| `hue` | chaîne de caractères | vide | vide, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Teinte issue des données, par exemple pour une rubrique ou une étiquette dans une cellule. La classe `sf-badge--<hue>` applique une des seize teintes statiques : ton 50 avec remplissage de niveau 24 sous le texte `--sf-on-surface`, en thème clair comme sombre. Sans teinte, la couleur sémantique ou l’état s’applique. L’état l’emporte sur la teinte ; `outline` conserve ses couleurs. `--sf-badge-background-color` et `--sf-badge-color` restent prioritaires. |
| `activity` | chaîne de caractères | vide | vide, `running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | État d’exécution : `running` affiche un indicateur à la place de l’icône. `waiting` (intervention nécessaire), `done`, `stopped`, `failed`, `paused` (en pause) et `queued` (en attente) ont chacun leur icône, leur texte et leur couleur. Ce réglage est prioritaire sur `status` et `scheme`. `text` et `icon` permettent de personnaliser le texte et l’icône. |
| `icon-only` | oui/non | non | — | Affiche seulement l’icône dans un cadre carré, pour les lignes étroites. Le texte reste le nom accessible. Sans icône, le texte reste visible. L’ancien indicateur compact a le même effet jusqu’au 1ᵉʳ janvier 2027 ; son utilisation est consignée dans SF.deprecations. |
| `tight` | oui/non | non | — | Réduit les marges latérales pour les tableaux et compteurs en ligne : --sf-space-1/3, un cran en dessous de --sf-space-1/2 par défaut (8 px, 4 en zone compacte, 8 sur téléphone). |
| `text` | chaîne de caractères | vide | — | — |
| `value` | chaîne de caractères | vide | — | Affiche un second texte après un fin séparateur dans le même badge : « sf-wizard \| 1.5.3 ». La clé et la valeur restent ensemble ; une clé trop longue est tronquée, la valeur reste entière. Sans cet attribut, seul le texte principal apparaît. Le slot `value` accepte du balisage à cet emplacement. La propriété `value` reste l’objet d’état du badge et contient le texte sous la clé `value`. |
| `value-label` | chaîne de caractères | — | — | Mot annoncé avant la valeur, sans être affiché. Le badge est lu sous la forme « texte, valeur précédée du libellé » (par exemple « sf-wizard, version 1.5.3 »). En l’absence de libellé, la langue de la page fournit le mot « valeur ». |
| `icon` | chaîne de caractères | vide | — | — |
| `icon-start` | chaîne de caractères | vide | — | — |
| `icon-end` | chaîne de caractères | vide | — | — |
| `icon-position` | chaîne de caractères | `start` | `start`, `end` | — |
| `aria-label` | chaîne de caractères | vide | — | — |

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

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-badge>`, contrat `smart.badge`, version `1.9.0` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Aucun rôle explicite pour les lecteurs d’écran. Selon le contexte, fournissez un libellé ou un `aria-label`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/badge` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-badge` |

## Voir aussi

- [Badges](/fr/components/feedback/badges/) pour construire les badges avec des classes.
- [Étiquettes](/fr/smart/content/tags/) pour une étiquette que l’on peut sélectionner ou retirer.
