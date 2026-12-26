---
title: "Appui prolongé"
description: "Détectez un appui de 500 ms avec SF.longPress, annulez-le en cas de défilement et neutralisez le menu du navigateur et le clic consécutif à l’appui."
---

# Appui prolongé

`SF.longPress` appelle votre fonction lorsqu'un utilisateur tient un doigt sur un élément pour 500 ms. Les listes de cadre, les cartes et les cartes utilisent le même geste. Voir [Appui prolongé](/fr/guide/size-and-type/touch-screens/#appui-prolongé) dans les lignes directrices de l'écran tactile.

## Utilisation

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // le relâchement suit un appui prolongé
  openCard(card);
});

watch.stop();                      // cesser d'observer
```

| Membre | Comportement |
|:---|:---|
| `ms` | `500`, la durée de retenue par défaut en millisecondes. |
| `watch(target, {accepts, press, ms})` | Appels `press(event)` quand une touche primaire reste sur `target` pour `ms` millisecondes et `accepts(event)` a accepté le `pointerdown` initial. Par défaut, `accepts` accepte chaque cible de départ et `ms` est 500. Retourne `{swallowed(), stop()}`. |
| `swallowed()` | Retourne `true` une fois pour le clic que le navigateur envoie après une longue pression reconnue. Utilisez-le pour sauter l'action de clic normal de l'élément. |
| `stop()` | Enlève tous les écouteurs. |

## Comportement

- Seule une touche primaire avec `pointerType` réglée sur `touch` peut déclencher une longue pression. L'entrée de souris et de stylo ne déclenche pas.
- Si le navigateur interprète la touche comme défilant, `pointercancel` annule le geste avant que `press` ne s'exécute.
- Le menu contextuel de longue pression du navigateur reste fermé pendant que le doigt est maintenu en bas.
- Le callback `press` définit l'action. Sur une surface avec une sélection multiple, il sélectionne l'élément et entre en mode de sélection. Sinon, il ouvre le menu items. Fournissez toujours une alternative visible, comme un bouton Sélectionner ou un bouton.

## Disponibilité

Disponible depuis Core dès que `core.js` est lancé. Les sorties avant que `core.runtime` 1.69.0 ne manquent de cet objet. Vérifiez `window.SF?.longPress` lorsqu'il supporte les versions précédentes.

## Exemple

Ouvrez la page sur un téléphone ou activez l'émulation tactile dans les outils de développeur, puis maintenez un doigt sur la carte. Le journal enregistre la longue presse. Un petit tap ouvre la carte. Relâcher après une longue presse ne l'ouvre pas aussi.

:::example {id="guide/functions/long-press" label="Pressez longuement sur une carte" preview=sandbox log_console=true}
:::

## Voir aussi

- [Écrans tactiles](/fr/guide/size-and-type/touch-screens/) couvre les gestes et leurs alternatives visibles.
- [Disposition et type de pointeur](/fr/guide/functions/screen/device/) décrit `SF.device`.
