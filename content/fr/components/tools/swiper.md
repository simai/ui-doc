---
title: "Moteur de défilement des diapositives"
description: "Parcourez une série de diapositives avec les boutons, au clavier ou par glissement. Ce moteur anime les diaporamas et les galeries."
profile: reference
---

# Moteur de défilement des diapositives

Swiper, le moteur de glissement intégré Framework, déplace une rangée de diapositives en réponse aux boutons, entrée de clavier, glisser, ou des appels de script. Il alimente le curseur et laisse le style et le comportement de glisse au projet. Pour les flèches intégrées, les points de pagination et la lecture automatique, utilisez le [diaporama](/fr/components/overlays-media/slider/).

## Exemple

:::example {id="components/swiper/overview" label="Diapositives"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum : une racine `swiper` contenant une piste `swiper-wrapper` et ses enfants `swiper-slide`.

- `swiper` clips la piste à sa largeur. `swiper-wrapper` arrange les diapositives en rangée et se déplace lorsque la diapositive active change. Chaque `swiper-slide` couvre la largeur complète de la racine par défaut.
- Utilisez les boutons standard Framework n'importe où sur la page et les transmettre au moteur à travers ses options. Lorsqu'un bouton n'a pas de diapositive pour naviguer, il reçoit `disabled` et `swiper-button-disabled`, laisse l'ordre Tab et prend son aspect désactivé. Si elle avait focus, focus se déplace vers l'autre bouton.
- Définir l'écart entre les diapositives en pixels avec `spaceBetween`. Le rebordement à l'intérieur d'une diapositive ne définit pas cet écart.
- Initialisation de chaque racine explicitement avec `new Swiper(root, options)` pour permettre la navigation.

## Variantes

### Nombre de diapositives visibles

`slidesPerView` règle le nombre de diapositives visibles à la fois. Une valeur décimale comme 2,2 laisse entrevoir la diapositive suivante. Utilisez `breakpoints` pour changer les options à partir de certaines largeurs exprimées en pixels. Par défaut, le moteur mesure la piste (`breakpointsBase: 'container'`) : le composant s’adapte à l’espace qu’il occupe. Utilisez `breakpointsBase: 'window'` pour mesurer la fenêtre. Lorsque la largeur change, le moteur réévalue `breakpoints` et émet `breakpoint` et `resize`.

:::example {id="components/swiper/responsive" label="Nombre de diapositives selon la largeur"}
:::

## Accessibilité

- Donnez la racine `role="region"` et un nom accessible avec `aria-label`. Ajoutez `tabindex="0"` si les contrôles clavier sont activées.
- Le moteur donne chaque diapositive `role="group"` et un nom tel que.. Configurer les étiquettes et le rôle avec `a11y.slideLabelMessage` (`{{index}}`, `{{slidesLength}}`), `a11y.itemRoleDescriptionMessage` et `a11y.slideRole`. `update()` recalcule les noms de sorte qu'une troisième diapositive supplémentaire devient.. 3 / 3..
- Les marques de moteur glissent en dehors de la zone visible `inert`, en supprimant leurs liens et boutons de l'ordre de focus. Avec `a11y: false`, le code d'appel gère l'accessibilité.
- Donner des noms accessibles de boutons de navigation tels que.Précédente diapositive et.Suivant diapositive.
- Avec `keyboard: true`, les flèches gauche et droite permettent de parcourir les éléments dans le sens de l’écriture lorsqu’on les utilise dans `keyboard.el` (la piste par défaut). Les champs conservent leur fonctionnement natif au clavier.
- Faites glisser la piste à la souris, au doigt ou au stylet. Un déplacement de plus de 15 % de la largeur d’une diapositive ou un balayage rapide fait passer à la diapositive voisine. Sinon, la piste revient à sa position initiale. Un mouvement vertical fait défiler la page. Le moteur ignore les clics qui suivent immédiatement un glissement. Les champs et les éléments `.swiper-no-swiping` ne déclenchent pas de glissement.
- Avec le réglage de mouvement réduit activé, les glissières changent sans transition glissante et la lecture automatique ne démarre pas.

## JavaScript

`window.Swiper` est le constructeur du moteur. Il devient disponible après le script de composants. Le carrousel Framework attend automatiquement.

Options :

| Option | Effet |
|:---|:---|
| `slidesPerView` | Nombre de diapositives visibles (par défaut 1). Une valeur fractionnée révèle une partie de la diapositive suivante. |
| `spaceBetween` | Écart entre les diapositives en pixels. |
| `breakpoints` | Options par largeur minimale de la voie ou largeur de la fenêtre avec `breakpointsBase: 'window'`. |
| `breakpointsBase` | `container` (par défaut) ou `window`. |
| `allowTouchMove` | `false` désactive le glissement. |
| `simulateTouch` | `false` désactive le glissement de la souris tout en préservant le toucher et le glissement du stylo. |
| `initialSlide` | Indice zéro de la première diapositive à afficher. |
| `speed` | Durée de la transition en millisecondes (par défaut 300). |
| `loop` | Retourner à la première diapositive après la dernière. |
| `keyboard` | `true` permet la navigation des touches fléchées. Utilisez `{el}` pour indiquer où écouter les touches. |
| `a11y` | Configure les étiquettes de diapositives. Réglez `false` pour gérer l'accessibilité vous-même. |
| `navigation` | `prevEl` et `nextEl` (éléments ou sélecteurs) et `disabledClass`. |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass` et `bulletActiveClass` configurer un point par diapositive. Stylez les points avec des classes. Utilisez `type: 'fraction'` pour un compteur tel que..2 / 12... Avec `keyboard: true`, les points partagent un arrêt d'onglet et prennent en charge les touches fléchées, `Home` et `End`. |
| `autoplay` | `{delay}` avance les diapositives chaque milliseconde `delay`. |

L’instance propose `slideNext()`, `slidePrev()`, `slideTo(index)`, `update()` après ajout ou suppression de diapositives, ainsi que `enable()`, `disable()`, `autoplay.start()` et `autoplay.stop()`. Appelez `destroy()` pour retirer les gestionnaires d’événements et les styles. `activeIndex` désigne la diapositive courante, `slides` énumère toutes les diapositives et `previousIndex` désigne celle qui précédait le dernier changement. Utilisez `on(name, listener)` pour vous abonner à `init`, `slideChange`, `transitionEnd`, `autoplayStart`, `autoplayStop`, `breakpoint`, `resize`, `update` et `destroy`. Chaque fonction d’écoute reçoit l’instance.

Après avoir changé l'ensemble des diapositives, appelez `update()` sur l'instance existante. Gardez une instance par racine.

:::example {id="components/swiper/lifecycle" label="Ajouter une diapositive"}
:::

Initialisation du moteur avec des boutons de navigation, un espace et un compte de diapositives qui s'adapte à la largeur de la voie :

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `swiper` |
| Éléments | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Voir aussi

- [Carrousel](/fr/components/overlays-media/carousel/)
- [Diaporama](/fr/components/overlays-media/slider/)
