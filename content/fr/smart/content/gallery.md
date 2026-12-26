---
title: "Galerie"
description: "Affiche les images en grille ou avec des miniatures et ouvre l’image sélectionnée en plein écran."
---

# Galerie

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

La galerie affiche des images sur la page. Sélectionnez une image pour l’ouvrir en plein écran. Pour un ruban de contenu défilant, utilisez le [carrousel de contenu](/fr/smart/content/slider/). Pour un formulaire ou un autre contenu personnalisé, utilisez une [fenêtre modale](/fr/smart/overlays/modal/).

## Exemple

:::example {id="components/gallery/overview" label="Galerie du projet" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## Balisage

Chaque enfant direct portant `slot="slide"` constitue un élément de la galerie. `heading` donne son nom à la galerie.

```html
<sf-gallery heading="Projet">
  <img slot="slide" src="/photos/1.jpg" alt="Façade">
  <img slot="slide" src="/photos/2.jpg" alt="Hall">
</sf-gallery>
```

Les espaces et les commentaires entre les éléments sont ignorés. Regroupez l’image, la légende et le lien d’une carte dans un seul élément racine, par exemple `figure`. Des éléments voisins deviennent des entrées distinctes.

Le contenu fournit les légendes et les textes alternatifs. Renseignez `alt` sur chaque image : le nom du fichier ne tient pas lieu de description.

## Variantes

### Sans fenêtre modale

`lightbox`, `inline` • [référence](#attributs)

`lightbox="false"` conserve la galerie sur la page. Utilisez ce réglage si l’agrandissement est superflu ou que le contenu occupe déjà une zone assez grande. Lorsque la vue agrandie est activée, `inline="false"` masque la galerie sur la page et permet de l’ouvrir par script dans la fenêtre modale.

:::example {id="components/gallery/inline" label="Sans vue plein écran"}
:::

## Comportement

### Données d’une source

`data-sf-source` • `data-sf-fields`

Avec l’attribut `data-sf-source`, la galerie lit elle-même les photos depuis une source sur le serveur : le champ de rôle `image` devient l’image (sans rôles, le premier champ de type `file`). Tant que la première portion est en cours de chargement, une ligne avec un spinner « Chargement des photos » s’affiche. Si la lecture échoue : « Impossible de charger les photos » avec « Réessayer », « Accès refusé » ou la phrase du serveur. Avec `inline="false"`, la galerie n’affiche rien sur la page, donc ni le chargement ni l’erreur ne sont visibles. Sans source, le réglage `loading` et la méthode `loadFailed()` activent la même chose. Pour en savoir plus, voir [Données de la page](/fr/guide/smart-components/data/#données-de-la-page-data-sf-source).

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### Créer une galerie à partir de liens

Une grille de miniatures existante peut rester en place sans être réécrite sous forme de `<sf-gallery>`. Donnez aux liens la même valeur de `data-sf-gallery` : chaque clic ouvre la galerie du groupe à l’élément correspondant. La source est tirée de `data-sf-src`, de `href` ou de l’image imbriquée. La légende vient de `data-caption`, de `title` ou de `alt` sur l’image.

:::example {id="components/gallery/delegated" label="Grille de liens"}
:::

Sur le lien, définissez le titre de la visionneuse avec `data-sf-gallery-title`. `data-sf-gallery-loop` règle le passage de la dernière image à la première et inversement.

### Carrousel et fenêtre modale

`layout` définit l’agencement des images sur la page : `grid`, `thumbnails` ou `masonry`. `heading` attribue un titre à la visionneuse et `loop` règle le passage entre la dernière image et la première.

### Position courante et événements

Les positions commencent à 1. `current` fixe l’élément initial et `goTo(n)`, `next()` et `prev()` permettent de le changer. `open(n)` ouvre la fenêtre sur l’élément voulu, `close()` la ferme et `toggle()` bascule son état. Un clic sur un élément de la galerie ouvre la fenêtre sur cet élément.

Changer d’élément émet `change`. Ouvrir ou fermer la fenêtre émet `sf-gallery-opened` ou `sf-gallery-closed`. Ces trois événements remontent dans le DOM et fournissent `current` et `total` dans `event.detail`. `change` fournit aussi `previous` et `from` pour indiquer l’origine du changement : `inline`, `lightbox` ou `api`.

:::example {id="components/gallery/counter" label="Compteur d’éléments" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

Lisez `gallery.current` pour connaître la position, comptée à partir de 1. L’événement `change` indique la position et le nombre total d’éléments dans `event.detail.current` et `event.detail.total`. Les anciennes méthodes `getInlineSlider()`, `getLightboxSlider()` et `getModal()` renvoient `null`.

### Ouvrir la visionneuse sans galerie

La visionneuse plein écran fait partie de la galerie. Une fois celle-ci chargée, l’API `SF.Gallery` permet d’ouvrir une liste d’images, de vidéos ou de fichiers PDF sans élément `<sf-gallery>` sur la page.

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: 'Plan de l’étage', caption: 'Étage 2'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: 'Contrat.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

Dans l’exemple, chaque lien ouvre la visionneuse sur le fichier correspondant et récupère le focus après fermeture.

:::example {id="components/gallery/viewer" label="Afficher une liste de fichiers" preview=sandbox}
:::

`SF.Gallery.view(items, options)` ouvre la visionneuse ou remplace le contenu de celle qui est déjà ouverte, puis renvoie `{close(), goTo(n), next(), prev(), current, total, open}`. `SF.Gallery.close()` la ferme ; `SF.Gallery.current` et `SF.Gallery.open` permettent de consulter la vue ouverte. Fournissez chaque élément sous forme de `{src, type, alt, caption, name, meta, download, open}` ou d’URL. `type` accepte `image`, `video` ou `pdf`. À défaut, l’URL détermine le type. Le navigateur lit les vidéos et affiche les PDF avec ses propres outils. Options : `start` fixe la position à partir de 1, `opener` désigne l’élément qui récupère le focus, `label` le nom accessible, `counter` le format `slash` (« 3 / 12 ») ou `words` (« 3 sur 12 »). Les autres options sont `loop`, `zoom`, `onChange` et `onClose`. [visionneuse de fichiers](/fr/smart/content/file-preview/) ouvre la même visionneuse.

## Accessibilité

- Définissez `heading` : le nom devient le titre de la fenêtre et son nom accessible. Sans titre explicite, la galerie utilise son libellé par défaut dans la langue de la page.
- Un élément de la galerie qui ouvre la visionneuse a le rôle d’un bouton et figure dans l’ordre de `Tab`. `Enter` ou la barre d’espace ouvre la fenêtre sur cet élément. Le contenu fournit le nom accessible : donnez à chaque image un `alt` descriptif et à chaque carte un libellé.
- Le focus reste dans la fenêtre modale. `Escape` la ferme et les boutons fléchés, chacun doté d’un nom accessible, permettent de naviguer.
- Pour une galerie constituée de liens, marquez les liens eux-mêmes. Ils peuvent recevoir le focus et s’ouvrir au clavier.
- Si l’utilisateur réduit les animations dans le système, le passage entre les éléments s’effectue sans animation.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `layout` | chaîne de caractères | `grid` | `grid`, `thumbnails`, `masonry` | Présentation des images (C150 (1), (11)). `grid` (par défaut) crée une grille de vignettes. `thumbnails` présente l’image entière dans un cadre, avec des miniatures et un compteur tel que « 3 / 12 » dessous. `masonry` répartit les images non recadrées dans au moins deux colonnes, en respectant leur format (`ratio` est ignoré). Chaque image rejoint dans l’ordre la colonne la plus courte, ce qui conserve un parcours visuel et au clavier de gauche à droite puis vers le bas. Le navigateur gère la disposition avec `display: grid-lanes` quand il le permet ; sinon la galerie utilise les dimensions fournies. Sans dimensions, une image réserve un carré jusqu’à son chargement. Pour une rangée défilante, utilisez sf-slider (C143). |
| `loading` | oui/non | non | — | Première lecture en cours : à la place d’une galerie vide, sf-empty-state processing inline, un spinner et « Chargement des photos » (`loading-text`), avec `aria-busy`. Les images dans le slot `slide` et `load-failed` y mettent fin ; la source sf.data (`data-sf-source`) le pose elle-même. Avec `inline false`, la galerie n’affiche rien sur la page, donc ni le chargement ni l’erreur ne sont visibles. |
| `tile-size` | chaîne de caractères | `m` | `s`, `m`, `l` | Taille minimale d’une vignette (C150 (2)) : `s` donne 6rem (96 px), `m` 10rem (160 px, par défaut) et `l` 15rem (240 px). La grille affiche autant de colonnes que possible, avec au minimum trois (`s`), deux (`m`) ou une (`l`, deux dans `masonry`). La grille reste ainsi présente sur téléphone. L’espacement utilise `--sf-space-1/3` : 8 px ou 4 px en densité compacte (C150 (3)). |
| `ratio` | chaîne de caractères | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | Format commun des vignettes (C150 (4)) : `1/1` (par défaut), `4/3` ou `16/9`. L’image couvre la vignette en respectant son point focal : `object-position` est fourni par le champ image à partir de `{x, y}` (C94 (3)). `auto` conserve le format naturel sans recadrer. Avec `layout` `thumbnails`, le rapport s’applique au cadre principal (4:3 à défaut) et l’image reste entièrement visible. |
| `caption` | chaîne de caractères | `viewer` | `viewer`, `under` | Position des légendes (C150 (5)). Avec `viewer` (par défaut), elles figurent uniquement sous l’image dans la visionneuse. `under` les affiche aussi sous les vignettes, sur des lignes entières dans un texte discret, par exemple dans un portfolio. La légende vient de `figcaption` dans `figure` ou, à défaut, de `data-caption` ou `title` sur l’enfant. |
| `selection` | chaîne de caractères | `none` | `none`, `many` | Sélection en médiathèque (C150 (9)). `many` place une case sur une pastille dans l’angle de début de chaque vignette. Elle apparaît au survol et au focus, puis sur toutes les vignettes dès qu’une image est sélectionnée. Un clic sélectionne la vignette ; Maj permet une sélection continue. Une barre au-dessus de la grille affiche le nombre sélectionné, les actions de la page (slot `actions`) et la commande d’effacement. Sur téléphone, un appui long active la sélection. Échap l’efface. `selected` fournit la valeur et `select` signale ses changements. |
| `heading` | chaîne de caractères | — | — | Nom du groupe utilisé par la grille, les miniatures et la visionneuse. À défaut, le composant emploie le terme « Galerie » dans la langue de la page. |
| `inline` | oui/non | oui | — | `true` (par défaut) affiche les images sur la page. `false` masque cette vue ; `open()` ouvre les images dans la visionneuse. |
| `lightbox` | oui/non | oui | — | `true` (par défaut) ouvre une image en plein écran au clic (C150 (7)). Avec `false`, les vignettes restent de simples images. |
| `loop` | oui/non | non | — | Dans la visionneuse ainsi qu’avec `next()` / `prev()`, revient à la première image après la dernière. |
| `open` | oui/non | non | — | État d’ouverture. Définir l’attribut ouvre la visionneuse sur l’image courante ; le retirer la ferme. |
| `current` | entier | `1` | à partir de 1 | Numéro de l’image, à partir de 1, utilisée par `thumbnails` et à l’ouverture de la visionneuse. La galerie actualise cette valeur à chaque navigation et la limite au nombre d’images. |
| `selected` | liste | `[]` | — | Avec `selection` `many`, numéros des images sélectionnées dans l’ordre, à partir de 1. La page peut affecter une liste ou fournir les numéros séparés par des virgules ou des espaces dans l’attribut. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `open(args?: object\|number)` | objet | Atteint l’image demandée si un numéro est fourni (à partir de 1), définit `open` et ouvre la visionneuse. Renvoie le résultat. |
| `close()` | objet | Ferme la visionneuse et retire `open`. Le focus revient à la vignette de la dernière image affichée. Renvoie le résultat. |
| `toggle(args?: object\|number)` | objet | Appelle `close()` si la visionneuse est ouverte et `open(index)` sinon. Renvoie le résultat. |
| `goTo(args: object\|number)` | objet | Atteint l’image demandée (numéro limité entre 1 et le nombre d’images), actualise `current` et synchronise la visionneuse ouverte. Émet `change` si la position change. Renvoie le résultat. |
| `next()` | objet | `goTo(current + 1)`. S’arrête à la dernière image en l’absence de `loop`. Renvoie le résultat. |
| `prev()` | objet | `goTo(current - 1)`. S’arrête à la première image en l’absence de `loop`. Renvoie le résultat. |
| `clearSelection()` | objet | Efface la sélection (`selection` `many`) et émet `select`. Renvoie le résultat. |
| `loadFailed(args: object)` | objet | La première lecture a échoué et il n’y a rien à montrer : à la place d’une galerie vide, une erreur, comme pour sf-list (sf-empty-state). `error` : source indisponible, « Impossible de charger les photos » et « Réessayer », qui envoie `retry` ; `no-access` : accès refusé ; `refused` : phrase de l’hôte (`text`), rien à cliquer. Les images dans le slot `slide` l’effacent. La source sf.data (`data-sf-source`) l’appelle elle-même. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | — |
| `sf-gallery-opened` | `{ current: number, total: number }` | — |
| `sf-gallery-closed` | `{ current: number, total: number }` | — |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | — |
| `sf-gallery-retry` | objet vide | « Réessayer » dans l’erreur (`load-failed error` ; vocabulaire §5, `retry`) : le composant affiche l’indicateur de chargement et l’hôte relance la même requête (la source sf.data le fait elle-même). Annuler l’événement laisse l’erreur. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-gallery>`, contrat `smart.gallery`, version `1.6.0` |
| Distribution | version `ui-87018fb0417e` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une liste. Un libellé ou `aria-label` est recommandé. Au clavier : `Tab`, `Enter`, `Espace`, `←`, `→`, `Home`, `End` et `Esc`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## Voir aussi

- [Diaporama](/fr/smart/content/slider/) — carrousel de contenu sans fenêtre modale.
- [Boîte de dialogue modale](/fr/smart/overlays/modal/) — fenêtre pour du contenu personnalisé.
