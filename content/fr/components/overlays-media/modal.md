---
title: "Boîte de dialogue modale"
description: "Présentez une tâche dans une boîte de dialogue au-dessus de la page, puis ramenez l’utilisateur à la page une fois la tâche accomplie."
profile: reference
---

# Boîte de dialogue modale

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Utilisez une boîte de dialogue modal pour une seule tâche, comme confirmer une action ou remplir un petit formulaire. La page derrière la boîte de dialogue n'est pas disponible pendant qu'elle est ouverte. Utilisez une page séparée pour un flux de travail long et autonome ou un [toast](/fr/components/feedback/toast/) pour un message qui n'a pas besoin de décision.

## Exemple

:::example {id="components/modal/overview" label="Boîte de dialogue de confirmation de publication"}
:::

## Balisage

Le script du composant construit la boîte de dialogue à partir de ses paramètres. Le balisage de page ne nécessite que le bouton qui l'ouvre. Voir l'onglet JavaScript pour le code d'exemple.

- Un bouton `data-sf-modal-open="<id>"` ouvre la boîte de dialogue avec ce `id`. Un bouton dans la boîte de dialogue avec `data-sf-modal-close="<id>"` la ferme.
- La boîte de dialogue est constituée d'un bloc `sf-modal` avec le rôle `dialog`, un fond, un panneau et une surface. La surface contient un `sf-modal-header` avec un cap `sf-modal-header-content` et un `sf-modal-close-button`, suivi d'un `sf-modal-body` avec une région défilant.
- Passez le contenu sous `html`, `text`, ou les nœuds DOM dans `contentNodes`. Pour ajouter des actions au pied de page, passez-les sous `footerNodes` et utilisez `contentNodes` pour le corps. Placez l'action primaire en premier au début de la rangée, avec une action Annuler basse-accent à côté de lui. Laissez un écart de 8 entre eux, ou 4 en mode compact.
- Une boîte de dialogue centrée utilise une surface popup avec une ombre de dialogue. Le titre est situé au-dessus du contenu et le [bouton fermer](/fr/components/actions/close/) apparaît dans le coin du cadre.

## Variantes

### Position

Réglez `position` sur `center` (valeur par défaut) ou `top`. Pour un panneau qui glisse depuis un bord de l’écran, y compris depuis le bas, utilisez [tiroir](/fr/smart/overlays/drawer/) (`<sf-drawer>`). Les anciennes positions `left`, `right`, `inline-start`, `inline-end` et `bottom` restent disponibles jusqu’au 1ᵉʳ janvier 2027 et leur utilisation n’est consignée qu’une fois dans `SF.deprecations`.

:::example {id="components/modal/positions" label="Position centrale ou en haut"}
:::

### Voile d’arrière-plan

Par défaut, les boîtes de dialogue partagent un voile noir à 64 % d’opacité. Ouvrir une deuxième boîte n’ajoute pas de voile. Définissez `overlayPreset: 'focus'` pour flouter légèrement la page sous le voile. Les anciennes options `blur: true` et les intensités `'small'`, `'medium'` et `'large'` restent disponibles jusqu’au 1ᵉʳ janvier 2027. Avec `overlay: false`, la page reste visible sans assombrissement mais demeure inaccessible.

:::example {id="components/modal/backdrop" label="Voile standard, voile de mise en évidence ou absence de voile"}
:::

### Taille

Choisissez la largeur avec `size`. Utilisez `question` (28 rem) pour une question, `form` (36 rem, par défaut) pour une tâche courte comptant jusqu’à cinq à sept champs, `wide` (48 rem) pour la lecture, les tableaux ou les comparaisons, et `full` pour le plein écran. Sur les téléphones de moins de 32 rem de large, une boîte centrée devient un panneau en bas de l’écran, sur toute sa largeur, dont les actions tiennent sur une ligne. Une boîte `wide` ou `full`, ou un formulaire de plus de trois champs, occupe tout l’écran. Utilisez `width` et `height` pour définir les dimensions du panneau avec les unités CSS de votre choix.

:::example {id="components/modal/size" label="Boîtes de dialogue de question, de formulaire, larges et de plein écran"}
:::

## Accessibilité

- La boîte de dialogue reçoit `role="dialog"` et `aria-modal="true"`. Son nom accessible vient de `title` à `aria-labelledby`. Choisissez un titre qui nomme la tâche.
- À l’ouverture, le focus passe à l’intérieur de la boîte de dialogue. Tab et Maj+Tab le maintiennent dans la boîte et `aria-modal="true"` indique aux lecteurs d’écran que la page en arrière-plan est indisponible. À la fermeture, le focus revient sur l’élément qui a ouvert la boîte.
- Appuyez sur Escape, cliquez sur le fond ou utilisez le bouton de fermeture pour supprimer la boîte de dialogue. Lorsque plusieurs boîtes de dialogue sont ouvertes, Escape ne ferme que la première.
- Le bouton Fermer obtient le nom accessible. Fermer. En utilisant `lang` sur `<html>` ou l'ancêtre le plus proche. Il n'a pas besoin de nom personnalisé.
- Définissez `unclose: true` uniquement lorsque l'utilisateur doit prendre une décision. Ceci désactive les trois méthodes de renvoi, donc fournissez des boutons dans la boîte de dialogue pour compléter la tâche.
- La page ne peut pas défiler pendant la boîte de dialogue ouverte. L'espace de la barre de défilement est réservé pour empêcher un changement de mise en page.

## JavaScript

Le composant enregistre la classe `Modal`. `SF.Loader` est disponible lorsque `window` reçoit `sf-loader-init`. Appelez `SF.Loader.ready('Modal', callback)` pour recevoir la classe une fois qu'il s'enregistre. Le constructeur ajoute immédiatement la boîte de dialogue à la page et l'enregistre par `id`, permettant ses déclencheurs `data-sf-modal-open`.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'Supprimer le projet ?', text: 'Cette action est irréversible.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

Paramètres de dialogue (`param`)

| Paramètre | Propriété contrôlée |
|:---|:---|
| `title`, `text`, `html` | Titre et contenu |
| `contentNodes`, `headerNodes`, `footerNodes` | Noeuds DOM pour le corps, l'en-tête et le pied de page |
| `size`, `position`, `width`, `height`, `fullscreen` | Taille et position |
| `overlay`, `overlayPreset` | Fond de superposition. `blur` est l’ancien nom du préréglage `focus`. |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | Méthodes de renvoi |
| `container` | Contenant la boîte de dialogue couvre, fourni comme un sélecteur (`'#stage'`) ou un élément. Voir ci-dessous. |
| `open` | Ouvrez la boîte de dialogue dès qu'elle est créée |
| `mode`, `src`, `preload` | `mode: 'ajax'` ou `'iframe'` charge le contenu de `src` |
| `display: 'inline'` | Insérez la boîte de dialogue dans l'élément `root` dans le flux de page normal avec le rôle `region`, sans arrière-plan, piège de mise à l'accent ou verrouillage de défilement |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | Callbacks du cycle de vie. Le retour de `false` à partir d'un callback `before…` annulera la transition. |

**Boîte de dialogue dans un conteneur.** Normalement, la boîte recouvre la fenêtre du navigateur et bloque le défilement de la page. Définissez `param.container` pour la monter dans un conteneur précis et ne recouvrir que cet élément. Si nécessaire, le conteneur reçoit `data-sf-overlay-container` et utilise `contain: layout`. La page peut toujours défiler. Sans `container` explicite, chaque `open()` vérifie si le focus se trouve dans un élément portant `data-sf-overlay-container` et, le cas échéant, recouvre cet élément. Passez `container` si la boîte doit toujours recouvrir le même élément, indépendamment du focus. Ailleurs, la boîte recouvre la fenêtre comme d’habitude. [boîte de dialogue intelligente `<sf-modal>`](/fr/smart/overlays/modal/#dialogue-dans-un-bloc) prend en charge le même comportement.

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'Aperçu', text: 'Cette boîte de dialogue couvre uniquement la zone d’édition.'},
});
```

L’instance propose `open({animate})`, `close()`, `toggle()`, `setSrc(url)` et `reloadContent()` pour le contenu distant, ainsi que `setOverlay(value)` et `destroy()`. Retrouvez une instance par son `id` dans `Modal.registry`. En attendant le contenu distant, la boîte affiche [lanceur](/fr/components/feedback/spinner/) de taille 3 et le libellé traduit « Chargement… ». La zone de chargement possède `role="status"` et reprend le même libellé pour `aria-label`. Ouvrir la boîte pendant `preload` affiche le même état. En cas d’échec, la boîte affiche le texte de l’erreur ou, à défaut, un message signalant l’impossibilité de charger le contenu ou la page `iframe` intégrée. La boîte à base de classes et `<sf-modal>` partagent le dictionnaire `sf-modal` : enregistrer une langue traduit les deux (voir [Langue d'interface](/fr/guide/size-and-type/language/)).

Les événements partent du bloc de dialogue, remontent dans le DOM et sont également émis sur `window`. Avant une transition, le bloc émet `modal:before-open` ou `modal:before-close`. Appelez `preventDefault()` sur le bloc pour annuler la transition. Ensuite, le bloc émet `modal:after-open` ou `modal:after-close`. `modal:before-content-upload` et `modal:after-content-upload` signalent respectivement le début et la fin du chargement du contenu. Le champ `detail` de l’événement contient `modal`, `id` et `isOpen`.

Dans cet exemple, la page annule `modal:before-close` alors qu'un nom de profil a des changements non enregistrés. Le bouton Fermer, touche Escape et fond de fond cliquez sur tout laisser la boîte de dialogue ouverte.

:::example {id="components/modal/before-close" label="Boîte de dialogue avec modifications non enregistrées" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-modal` |
| Éléments | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| Modificateurs | `sf-modal--inline` |
| Tailles | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-modal-surface`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-modal-background-color` | Le tableau de fond a son propre tableau. | `var(--sf-surface-popup)` ; varie selon l'apparence |
| `--sf-modal-border-color` | Couleur de la bordure du panneau. | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | Largeur de la bordure du panneau de tous les côtés. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | Rayon de coin du panneau. Un panneau plein écran garde des coins carrés. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | Remplissage en ligne à l'intérieur du panneau. La boîte de dialogue `surface-padding` a priorité. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | Remplissage en haut et en bas à l'intérieur du panneau. La boîte de dialogue `surface-padding` attribut a priorité. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | Écart entre l'en-tête, le corps et le pied de page. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | Écart entre les actions de pied de page alignées. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-modal`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-modal--body-inset` | Aucune valeur par défaut. Exemple de modificateur : `[data-sf-modal-surface]` définit `var(--sf-focus-room)`. | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | Aucune valeur par défaut. Exemple de modificateur : `[data-sf-modal-surface]` définit `0`. | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal--size-question [data-sf-modal-surface]` définit `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))`. | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal--size-question [data-sf-modal-surface]` définit `var(--sf-modal--frame-block)`. | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal--size-question [data-sf-modal-surface]` définit `var(--sf-modal--frame-inline)`. | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-close-button` définit `var(--sf-space-1/3)`. | `inset-inline-end` |
| `--sf-modal-close-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-close-button` définit `var(--sf-space-1/3)`. | `top` |
| `--sf-modal-header-gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-header` définit `var(--sf-space-1)`. | `gap` |
| `--sf-modal-hide-right` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-hide-button` définit `var(--sf-space-2)`. | `inset-inline-end` |
| `--sf-modal-hide-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-hide-button` définit `var(--sf-space-1/3)`. | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-skeleton` définit `calc(var(--sf-text-size-1) * 0.727)`. | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `var(--sf-modal-background-color, var(--sf-surface-area))`. | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))`. | `border` |
| `--sf-modal-surface-border-style` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `solid`. | `border` |
| `--sf-modal-surface-border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))`. | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `var(--sf-modal-gap, var(--sf-space-1))`. | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)`. | `padding` |
| `--sf-modal-surface-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `var(--sf-modal-radius, var(--sf-radius--surface))`. | `border-radius` |
| `--sf-modal-surface-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-modal-surface` définit `var(--sf-shadow-flat)`. | `box-shadow` |

## Voir aussi

- [Composante intelligent de dialogue Modal](/fr/smart/overlays/modal/)
- [Toasts](/fr/components/feedback/toast/)
