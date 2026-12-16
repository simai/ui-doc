---
title: "Diaporama"
description: "Présente une succession de diapositives avec des flèches, des indicateurs et des miniatures."
---

# Diaporama

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Le carrousel présente le contenu une diapositive à la fois. On le parcourt à l’aide des flèches, des indicateurs, des miniatures ou d’un geste de balayage. Utilisez-le pour des contenus à consulter successivement. Pour permettre une comparaison, placez plutôt les éléments côte à côte.

Pour l’équivalent en classes CSS, consultez [Diaporama](/fr/components/overlays-media/slider/). `<sf-slider>` construit le carrousel autour des diapositives fournies et initialise la navigation.

## Exemple

:::example {id="smart-components/slider/overview" label="Résultat" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

Chaque enfant direct portant `slot="slide"` constitue une diapositive.

```html
<sf-slider>
  <article slot="slide">Première diapositive</article>
  <article slot="slide">Deuxième diapositive</article>
</sf-slider>
```

Placez le titre, le texte et l’action d’une carte dans le même élément. Les espaces et les commentaires entre éléments ne créent pas de diapositives. `slide-class` ajoute des classes utilitaires au conteneur de chaque diapositive.

## Variantes

### Images et cartes

`root-class` • [référence](#attributs)

La position des commandes dépend du contenu présenté.

- **Images** : aucune classe supplémentaire. Les flèches et indicateurs sont présentés sur des pastilles ombrées par-dessus l’image afin de rester lisibles. Le cadre réserve dès le premier affichage le rapport `ratio`.
- **Cartes** : `root-class="sf-slider--content"` convient aux actualités, avis et produits. Une ligne sous les cartes affiche la position au début et les flèches grises à la fin. Le bord de la carte suivante indique que la liste peut défiler.

:::example {id="smart-components/slider/navigation-position" label="Images et cartes"}
:::

### Flèches

`arrows`, `button-type`, `button-size` • [référence](#attributs)

`arrows` affiche les flèches, activées par défaut. Sans `button-type`, ce sont des boutons gris discrets : la navigation reste secondaire. `button-type` permet de choisir `primary`, `dark` ou `light` et `button-size` règle la taille des boutons.

:::example {id="smart-components/slider/arrows" label="Apparence des flèches"}
:::

### Indicateurs et compteur

`dots`, `dots-type` • [référence](#attributs)

`dots` active les indicateurs, visibles par défaut. Chaque point mesure 8 px et le point actif devient une pastille de 24 × 8 px. Jusqu’à sept diapositives, les points indiquent la position. À partir de huit, le composant affiche un compteur tel que « 2 / 12 ». Sur une image, les points sont regroupés sur un fond. Sous des cartes, ils apparaissent sans fond. `dots-type` permet de choisir le fond des points sur une surface colorée.

:::example {id="smart-components/slider/dots-type" label="Indicateurs et compteur"}
:::

### Miniatures

`thumbs`, `thumbs-class`, `thumb-class` • [référence](#attributs)

`thumbs` affiche une rangée de miniatures sous les diapositives. Chacune reprend l’image ou la vidéo de sa diapositive ou, à défaut, une copie de son contenu. `thumbs-class` et `thumb-class` ajoutent des classes utilitaires respectivement à la rangée et aux miniatures.

:::example {id="components/slider/smart-thumbnails" label="Carrousel avec miniatures"}
:::

### Réessayer

`loop` • [référence](#attributs)

`loop` permet de parcourir les diapositives en boucle.

:::example {id="smart-components/slider/loop" label="Avec ou sans boucle"}
:::

### Présentation

`slide-class`, `thumbs-class`, `thumb-class` • [référence](#attributs)

`root-class`, `slide-class`, `thumbs-class` et `thumb-class` acceptent les classes utilitaires de SIMAI Framework pour les couleurs, les espacements et les rayons. Dans un cadre, le rayon de la carte correspond au rayon extérieur moins la marge intérieure, avec un minimum de 4. Modifier uniquement l’apparence conserve la diapositive active et le focus.

:::example {id="components/slider/smart-customization" label="Présentation"}
:::

## États

### Aux extrémités

`loop` • [référence](#attributs)

Sans `loop`, la première et la dernière diapositive sont des bornes. La flèche qui conduirait au-delà est désactivée.

:::example {id="smart-components/slider/state-edge" label="Carrousel sur la première diapositive"}
:::

## Comportement

### Défilement automatique et pause

`data-autoplay`, `data-autoplay-delay`

`data-autoplay="true"` active le défilement automatique et `data-autoplay-delay` règle l’intervalle en millisecondes. Le carrousel ajoute une commande visible permettant d’arrêter puis de relancer le défilement. Sans cette commande, les diapositives restent fixes. Le focus dans le carrousel arrête le défilement jusqu’à une reprise explicite. Le survol ou le masquage de l’onglet le suspend temporairement. Si l’utilisateur réduit les animations dans le système, la transition est instantanée et le défilement automatique reste désactivé.

:::example {id="smart-components/slider/autoplay" label="Défilement automatique avec pause"}
:::

### Animation

`space-between`, `speed` • [référence](#attributs)

Sans `space-between` ni `speed`, les jetons de SIMAI Framework déterminent la distance entre les diapositives et la durée de transition. Une valeur numérique dans ces attributs les remplace.

### Piloter le carrousel en JavaScript

`slideNext()` et `slidePrev()` passent à la diapositive suivante ou précédente. Un changement émet `change`, qui remonte dans le DOM. Dans `event.detail`, `activeIndex` est l’indice courant, `previousIndex` le précédent et `realIndex` l’indice réel sans les copies ajoutées par `loop`. `refresh()` recalcule la disposition après un changement de taille du conteneur.

:::example {id="smart-components/slider/from-code" label="Navigation par programmation" preview=sandbox log="change" log_open=false}
:::

## Accessibilité

- Le carrousel est une région décrite comme telle. Le lecteur d’écran annonce chaque diapositive avec sa position, par exemple « diapositive 2 sur 5 ». Nommez la région avec `aria-label`, par exemple « Actualités de l’entreprise ». À défaut, le nom indique simplement qu’il s’agit de diapositives.
- Le défilement automatique dispose toujours d’un bouton de pause visible. Les changements automatiques de diapositive ne sont pas annoncés.
- Les points constituent un seul arrêt de `Tab`. Parcourez ensuite les diapositives avec `←` et `→`.
- Les flèches sont des boutons accessibles par `Tab`, nommés « Diapositive précédente » et « Diapositive suivante ». Chaque indicateur nomme la diapositive qu’il permet d’atteindre.
- Les diapositives hors de la zone visible sont exclues du focus et de l’arbre d’accessibilité. Leurs liens et boutons restent hors de l’ordre de `Tab`.
- Placez également les informations importantes à un endroit où elles restent disponibles sans attendre le défilement.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `button-type` | chaîne de caractères | `secondary` | — | Apparence des flèches. secondary (par défaut) utilise des boutons gris discrets, sur une pastille ombrée au-dessus d’une image ou en variante tonal on-surface sous des cartes. primary utilise un fond primary, dark un fond on-surface et light la variante ghost on-surface. |
| `button-size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille des boutons fléchés, sur l’échelle `sf-icon-button`. |
| `dots` | oui/non | oui | — | — |
| `dots-type` | chaîne de caractères | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | Rôle de couleur du fond des indicateurs. Par défaut, un fond ombré les distingue sur une image et aucun fond ne les accompagne sous des cartes. Les points mesurent 8 px, l’actif 24 × 8 px. À partir de huit diapositives, un compteur les remplace. primary-container associe le fond à on-primary-container, primary à on-primary, surface-container à on-surface, surface-inverse à on-surface-inverse. Jusqu’au 1er janvier 2027, les anciens noms restent admis : primary-dark pour primary-container, primary-light pour primary, light et clear pour surface-container, dark pour surface-inverse. |
| `dots-size` | chaîne de caractères | `2` | `1`, `2` | Palier de taille des indicateurs. |
| `thumbs` | oui/non | non | — | — |
| `thumbs-class` | chaîne de caractères | vide | — | — |
| `thumb-class` | chaîne de caractères | vide | — | — |
| `arrows` | oui/non | oui | — | — |
| `loop` | oui/non | non | — | — |
| `space-between` | nombre | `12` | — | — |
| `speed` | nombre | `450` | — | — |
| `slide-class` | chaîne de caractères | vide | — | — |
| `ratio` | chaîne de caractères | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | Rapport du cadre des images, réservé dès le premier affichage avant le chargement de JavaScript pour éviter un décalage. auto utilise la hauteur naturelle des diapositives. Le carrousel de cartes (root-class sf-slider--content) suit la hauteur des cartes et ignore cette valeur. |
| `indicator` | chaîne de caractères | `under` | `under`, `inside` | Position des indicateurs (points ou compteur à partir de huit diapositives) et du bouton de pause pour les images et le visuel d’ouverture. `under` (par défaut) les place sous l’image avec un espacement. `inside` les superpose en bas de l’image, à `--sf-space-2` du bord, sans fond ni voile, avec le compteur dans l’angle côté fin. Les cartes (`root-class="sf-slider--content"`) et les carrousels avec miniatures les conservent sous le contenu. |
| `indicator-ink` | chaîne de caractères | `auto` | `auto`, `light`, `dark`, `outline` | Couleur de l’indicateur superposé (`indicator="inside"`). Avec `auto` (par défaut), le composant mesure la bande sous les points à chaque changement de diapositive, chargement d’image ou redimensionnement. Il choisit les points clairs (`--sf-on-surface-media`) ou foncés (`--sf-surface-media-active`) selon le meilleur contraste, avec la transition `--sf-duration-normal`. Si la mesure est impossible (image externe sans CORS, vidéo, image de fond ou chargement en cours), si la bande est hétérogène avec un contraste de 3:1 ou si aucun ton n’atteint 3:1, il utilise `outline`. `light` et `dark` imposent une couleur. `outline` affiche des points clairs opaques cerclés d’un trait sombre de 1 px pour garantir un contraste d’au moins 3:1 sur toute l’image. La variable publique `--sf-slider-indicator-ink` reste prioritaire. |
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
| `refresh()` | objet | Réinitialise le carrousel après modification des diapositives. Transmet les attributs data et recrée Swiper en conservant les événements associés. Renvoie l’élément. |
| `slideNext()` | objet | Passe à la diapositive suivante, comme la flèche correspondante. Renvoie l’élément. |
| `slidePrev()` | objet | Passe à la diapositive précédente, comme la flèche correspondante. Renvoie l’élément. |
| `getSlider()` | objet ou valeur vide | Instance de Swiper utilisée par le carrousel, ou null avant son initialisation. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-slider>`, contrat `smart.slider`, version `1.5.0` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une région de la page. Un libellé ou `aria-label` est recommandé. Au clavier : `Tab`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/slider` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-slider` |

## Voir aussi

- [Carrousel en classes CSS](/fr/components/overlays-media/slider/) présente le même curseur en HTML statique.
