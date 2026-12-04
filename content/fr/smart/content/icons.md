---
title: "Icônes"
description: "Affiche un symbole Material Symbols. Le chargeur de SIMAI Framework télécharge uniquement les glyphes nécessaires."
---

# Icônes

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

L’icône affiche un symbole Material Symbols désigné par son nom. Seul le sous-ensemble de la police utilisé par la page est téléchargé. Les attributs règlent la taille, la famille, le remplissage et l’épaisseur selon l’échelle de SIMAI Framework. Pour une action, utilisez [Boutons à icône](/fr/smart/actions/icon-buttons/).

Pour la version en HTML statique sans JavaScript, consultez [Icônes](/fr/components/content/icons/). L’élément utilise les classes de ce composant.

## Exemple

:::example {id="smart-components/icons/overview" label="Variantes d’icônes"}
:::

## Balisage

Indiquez le nom du symbole.

```html
<sf-icon icon="home"></sf-icon>
```

`icon` est un nom de Material Symbols, par exemple `home` ou `settings`. Pour une icône autonome porteuse de sens, fournissez `label` (voir [Accessibilité](#accessibilité)).

## Variantes

### Épaisseur du trait

`weight` • valeur par défaut : `400` • [référence](#attributs)

`weight` règle l’épaisseur de `100` à `700` par pas de 100 (valeur par défaut : `400`).

:::example {id="smart-components/icons/weights" label="Épaisseur du trait de 100 au 700"}
:::

### Remplissage

`filled` • [référence](#attributs)

`filled` remplit la forme, par exemple pour signaler une sélection.

```html
<sf-icon icon="star" filled weight="600" size="2"></sf-icon>
```

:::example {id="smart-components/icons/fill" label="Icône en contour et icône pleine"}
:::

### Couleur

`class="color-*"` • [Trois rôles de couleur](/fr/guide/colour/colour-roles/#trois-rôles-pour-les-couleurs-d-icônes)

L’icône hérite de la couleur du texte environnant. Pour la changer, appliquez l’utilitaire `color-*` à l’icône ou à un ancêtre. Choisissez parmi trois rôles en fonction de l’importance de l’information.

- `color-on-surface` : l’icône a la même importance que le texte, par exemple dans un titre ou un menu.
- `color-on-surface-variant` : icône secondaire telle qu’une poignée de déplacement, une commande de fermeture ou une aide.
- `color-on-surface-disabled` : contrôle indisponible.

Dans un bouton ou un champ coloré, l’icône reprend la couleur du texte du contrôle.

:::example {id="smart-components/icons/colour" label="Les trois rôles de couleur"}
:::

### Taille

`size` • [référence](#attributs)

`size` sélectionne un palier de taille : `1/4`, `1/3`, `1/2`, `1` à `7`. Sans `size`, l’icône utilise le palier `3`. Près d’un libellé, choisissez la hauteur de sa ligne de texte.

:::example {id="smart-components/icons/sizes" label="Tailles de 1/4 au 7"}
:::

### Axes de la police

`grade`, `optical-size` • [référence](#attributs)

`grade` (de `-50` à `200`) et `optical-size` (de `20` à `48`) affinent les axes de la police. Une valeur hors intervalle est ramenée à la borne la plus proche.

:::example {id="smart-components/icons/axes" label="Axes de la police"}
:::

### Compteur et point

`badge-count`, `badge-dot`, `badge-cap` • [référence](#attributs)

- `badge-count` ajoute un compteur à l’icône. Fournissez un entier supérieur à `0`. `0` ou une valeur vide masque le badge.
- `badge-dot` signale une nouveauté par un point sans nombre.
- `badge-cap` fixe le seuil d’affichage, égal à `99` par défaut. Au-delà, le compteur affiche `99+`.
- `badge-label` personnalise les mentions de messages non lus ou de nouveauté. Séparez les formes de pluriel par `|` et placez `{count}` à l’emplacement du nombre.

Avec un badge, l’icône est placée dans un conteneur `sf-badge-anchor` de même taille. Le badge suit `size`. De `1/4` à `2`, il devient un point. À `3` ou sans `size`, le compteur est petit. À `4` et `5`, il est moyen et à `6` et `7`, grand. Avec `label`, le conteneur devient une image nommée, par exemple « Courrier, 3 messages non lus ». Sans `label`, cette information reste accessible dans un texte masqué. Pour les règles du badge, voir [Badge ancré](/fr/components/feedback/badges/#badge-ancré).

:::example {id="smart-components/icons/badge" label="Compteur et point"}
:::

## Comportement

### Chargement des glyphes

Le chargeur de SIMAI Framework suit chaque `<sf-icon>` et télécharge les glyphes requis, y compris après un changement de `icon`. Tant que le glyphe est indisponible, la largeur de l’icône reste nulle pour éviter que le nom du symbole n’apparaisse à sa place. Le composant ajoute lui-même `loaded` lorsque le glyphe est prêt.

## Accessibilité

- Sans `label`, l’icône est décorative et masquée au lecteur d’écran (`aria-hidden="true"`). Ce comportement convient si le texte voisin ou le nom du bouton porte déjà le sens. Dans un bouton nommé, laissez `label` vide sur l’icône.
- Pour une icône autonome porteuse de sens, renseignez `label`. L’élément reçoit `role="img"` et ce nom accessible.
- L’icône seule ne reçoit pas le focus et ne propose pas d’interaction au clavier. Pour une action, utilisez un bouton.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `icon` | chaîne de caractères | vide | — | Nom du symbole Material Symbols (home, mail, star). Seul ce glyphe est demandé à la police. |
| `filled` | oui/non | non | — | Remplit le symbole (axe FILL à 1). Désactivé, il s’affiche en contour. |
| `weight` | entier | `400` | de 100 à 700 | Épaisseur du trait sur l’axe wght, de 100 à 700 par pas de 100. Sans réglage explicite, l’icône reprend la graisse normale ou moyenne du texte voisin, par exemple le libellé d’un bouton ou d’un onglet. Les deux graisses sont chargées en une requête. Une autre valeur non admise utilise 400. |
| `size` | chaîne de caractères | vide | vide, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Taille de l’icône. Si l’icône ou un ancêtre porte `data-sf-icon-scale="ladder"`, elle suit l’échelle de son composant hôte. `1/3`, `1/2`, `1`, `2` et `3` donnent respectivement 16, 20, 24, 28 et 36 px sur ordinateur, et un palier de moins sur téléphone ou en densité compacte. `4` à `7` couvrent les grandes icônes des états vides (28, 32, 36 et 40 px, un palier de moins sur téléphone). Ailleurs, l’ancienne échelle reste en vigueur jusqu’au 1er janvier 2027 : `1/4`, `1/3`, `1/2`, `1`, `2` et `3` donnent 12, 12, 14, 16, 20 et 24 px. `SF.deprecations` l’indique avec le nom du palier, et `value-icon-size-ladder` figure dans le journal. Sans valeur, l’icône prend la taille de son conteneur (`--sf-icon--font-size`) ou 24 px (20 sur téléphone), soit le palier `1`. |
| `mirror` | chaîne de caractères | `auto` | `auto`, `on`, `off` | Miroir en écriture de droite à gauche (`dir="rtl"`). `auto` inverse les symboles directionnels : flèches, chevrons, envoi, réponse, annuler/rétablir, listes et retraits, nouvel onglet, connexion et déconnexion. `on` inverse tous les symboles et `off` aucun. Avec `auto`, les horloges, coches, symboles multimédias et logos gardent leur orientation. |
| `type` | chaîne de caractères | vide | vide, `outlined` | outlined est la famille fournie par SIMAI Framework. Jusqu’au 1er janvier 2027, les anciennes valeurs rounded et sharp sont acceptées et s’affichent en outlined. |
| `grade` | entier | `0` | de -50 à 200 | Axe GRAD de -50 à 200. Affine la graisse sans changer la largeur. Par défaut, il vaut 0 en thème clair et -25 en thème sombre, où un trait clair sur fond sombre paraît plus épais. |
| `optical-size` | nombre | `24` | de 20 à 48 | Axe opsz de 20 à 48. Adapte le dessin du symbole à sa taille en pixels. Par défaut, il suit la taille de l’icône, avec un minimum de 20 et un maximum de 48. |
| `label` | chaîne de caractères | vide | — | Nom accessible. Lorsqu’il est renseigné, l’icône devient une image nommée (role img). Sinon, elle est décorative et masquée aux technologies d’assistance. |
| `badge-count` | chaîne de caractères | vide | — | Compteur sur l’icône. Fournissez un entier positif. Zéro ou une valeur vide masque le badge. Au-delà de badge-cap, il affiche un seuil tel que « 99+ ». Le nombre exact reste disponible dans le nom accessible (« Courrier, 3 messages non lus ») et dans l’infobulle. |
| `badge-dot` | oui/non | non | — | Point signalant une nouveauté. Sans badge-count, il apparaît sans nombre. Si un compteur est défini, ce point le remplace visuellement. Le nom accessible comprend son équivalent textuel, personnalisable avec badge-label. |
| `badge-cap` | entier | `99` | à partir de 1 | Seuil du compteur. Au-delà, ajoute un signe plus, par exemple « 99+ ». |
| `badge-label` | chaîne de caractères | vide | — | Texte du badge dans l’infobulle et pour les lecteurs d’écran. Pour un point, indiquez une phrase complète, par exemple « Nouveautés disponibles ». Pour un nombre, séparez les formes par une barre verticale et utilisez `{count}` à la place du nombre, par exemple `{count} nouveau\|{count} nouveaux\|{count} nouveaux`. |
| `loaded` | oui/non | non | — | Indique que le sous-ensemble exact requis pour ce symbole est chargé. Le chargeur gère cette valeur automatiquement. |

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
| Balise | `<sf-icon>`, contrat `smart.icon`, version `1.4.5` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une image. Un libellé ou `aria-label` est recommandé. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/icon` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-icon` |

## Voir aussi

- [Icônes](/fr/components/content/icons/) — icônes en classes CSS.
- [Boutons à icône](/fr/smart/actions/icon-buttons/) — bouton composé d’une seule icône.
