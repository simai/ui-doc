---
title: "Barre de défilement"
description: "Les zones défilantes partagent une barre qui apparaît pendant le défilement et se masque au repos. Son emplacement reste réservé."
profile: reference
---

# Barre de défilement

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Dans SIMAI Framework, toutes les zones défilantes reçoivent automatiquement la même barre de défilement. Sur ses 14 px de largeur, 4 px séparent le contenu de la poignée, 6 px forment la poignée et 4 px la séparent du bord de la zone. La piste est transparente et les extrémités de la poignée sont arrondies. La poignée reprend la couleur de bordure de la surface (`--sf-outline`), puis celle du texte secondaire tant qu’on la maintient enfoncée. La zone réserve cet espace afin que le texte reste en place lorsque la barre apparaît ou disparaît.

Par défaut, la barre apparaît au défilement, lorsque le pointeur approche du bord ou lorsque le focus se trouve dans la zone. Elle apparaît également une fois lorsque la zone s’affiche pour la première fois. Après une seconde d’inactivité, elle se masque. Les écrans tactiles et le mode de couleurs forcées utilisent la barre du système. Firefox reprend la couleur et le masquage, mais détermine lui-même la largeur.

`sf-scrollbar` enveloppe un `sf-scrollbar__viewport`. Il donne au fenêtre un stop de focus du clavier et un nom accessible, s'efface les bords où plus de contenu est disponible et cartographie les mots-clés `data-mode` pour les classes de barre de défilement.

## Exemple

:::example {id="components/scrollbar/overview" label="Liste défilante"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum : une racine `sf-scrollbar` avec un enfant direct `sf-scrollbar__viewport` contenant le contenu.

- Définissez la hauteur dans la disposition environnante, ou la largeur pour le défilement horizontal. Le contenu défile dans cet espace.
- Seulement les défilements d'enfants `sf-scrollbar__viewport` directs.
- Donnez à la région un nom accessible avec `aria-label` ou `aria-labelledby`.

## Variantes

### Aspect de la barre de défilement

Appliquez des classes dans la région défileable et combinez-les selon les besoins. Sur un enveloppeur `sf-scrollbar`, listez les mots-clés correspondants dans `data-mode`, séparé par des espaces, comme dans `data-mode="thin flush"`.

| Classe | Mot clé `data-mode` | Effet | Où l'utiliser |
|:---|:---|:---|:---|
| `scrollbar-always` | `always` | Toujours visible | Tableaux, journaux, code et flux longs |
| `scrollbar-thin` | `thin` | 2 px de large, s'étendant jusqu'à 6 px au bord | Navigation latérale et tables des matières |
| `scrollbar-flush` | `flush` | Enlève l'écart au bord extérieur | Régions sans bordure au bord d'une fenêtre ou d'un panneau |
| `scrollbar-square` | `square` | Fins carrés | Régions rectangulaires et médias |
| `scrollbar-hidden` | `hidden` | Cache la barre de défilement | Lignes de puces ou d'onglets avec des bords ou des flèches en évanouissement |

Utilisez les paramètres par défaut pour les menus, les listes d'options, les panneaux latéraux, les boîtes de dialogue, les listes bordées, les champs de texte et la page elle-même.

:::example {id="components/scrollbar/modes" label="Barres de défilement standard, permanentes, fines et masquées"}
:::

### Axe

Utilisez `data-axis="horizontal"` pour une bande horizontale. La fenêtre défile latéralement et la bande horizontale suit la direction d'écriture.

:::example {id="components/scrollbar/horizontal" label="Défilement horizontal"}
:::

## Utilisation

### Fondu sur les bords

Lorsqu’il reste du contenu au-delà d’un bord, un dégradé indique que le défilement peut continuer. Le script indique les bords concernés dans `data-sf-scrollbar-more` (`start`, `end` ou `both`). Le dégradé s’étend vers l’intérieur sur `--sf-scrollbar-fade-size` (`--sf-space-2` par défaut). Il disparaît lorsque l’utilisateur atteint le bord ou lorsque tout le contenu tient dans la zone. Réglez cette dimension sur `0px` pour désactiver le dégradé dans une zone. La barre de défilement reste à côté de la zone visible, hors du dégradé.

### Noms historiques

Ces noms fonctionnent jusqu'en 2027-01-01. `SF.deprecations` enregistre leur utilisation avec le remplacement:

| Nom de l'héritage | Remplacement |
|:---|:---|
| `data-mode="overlay"`, `data-mode="standard"` | Omettre l'attribut pour utiliser le comportement par défaut. |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | Omet la classe. La barre de défilement se cache automatiquement. |
| `scroll-subtle`, `scroll-bg-*`, `scroll-*` spécifique à la couleur | Omet la classe. La couleur vient de la surface. |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | Omettre la classe pour les extrémités arrondies ou utiliser `scrollbar-square`. |
| `scroll-1…4`, `scroll-bg-1…4` | Omettre la classe pour la largeur standard ou utiliser `scrollbar-thin`. |
| Classe `scrollbar` | Omet la classe. Chaque région déroutable a une barre de défilement. |

## Accessibilité

- La région `sf-scrollbar__viewport` reçoit le rôle `region` et, si aucun index tab n'est présent, `tabindex="0"`. Son nom accessible vient de ses `aria-label` ou `aria-labelledby`, puis le wrapper. `aria-label`, puis.Scroll. Les utilisateurs peuvent faire défiler avec les touches flèches, Page Up, Page Down, Home et Fin.
- Évitez `scrollbar-hidden` lorsque la barre de défilement est la seule indication de plus de contenu. Gardez visible un bord du contenu clipé.
- Avec un mouvement réduit activé, la barre de défilement apparaît et se cache sans animation.

## JavaScript

Le script trouve les racines `.sf-scrollbar` sur la charge de page et dans le balisage ajouté plus tard. `SF.Scrollbar.init(target)` initialise les racines à l'intérieur de `target` et `SF.Scrollbar.destroy(root)` supprime les gestionnaires d'événements. Le script écrit `data-sf-scrollbar-overflow` (`true` lorsque le contenu déborde) et `data-sf-scrollbar-more` sur la racine. Le composant n'émet aucun événement.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-scrollbar` |
| Éléments | `sf-scrollbar__viewport` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-scrollbar`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-scrollbar--fade-direction` | Défini par des modificateurs, par exemple `.sf-scrollbar__viewport` : `to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | Défini par des modificateurs, par exemple `.sf-scrollbar__viewport` : `0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | Défini par des modificateurs, par exemple `.sf-scrollbar__viewport` : `0px` | `mask-image` |

## Voir aussi

- [Sommaire](/fr/smart/navigation/contents/)
