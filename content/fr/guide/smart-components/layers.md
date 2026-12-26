---
title: "Fenêtres et panneaux"
description: "Découvrez comment les dialogues, panneaux, fenêtres contextuelles, menus, listes déroulantes et notifications partagent une pile de calques, gèrent le focus, indiquent la cause d’une fermeture et demandent confirmation."
---

# Fenêtres et panneaux

Les dialogues, panneaux latéraux, fenêtres contextuelles, menus, listes déroulantes et notifications s’affichent au-dessus de la page. SIMAI Framework Core les gère dans une pile commune. Cette page explique comment gérer le focus, identifier la cause d’une fermeture et demander une décision à l’utilisateur depuis une règle d’assemblage.

## Pile d'une couche

Chaque composant qui apparaît au-dessus de la page s'enregistre avec la pile de couche **document .** et déclare son comportement :

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| Zone | Signification |
|:---|:---|
| `kind` | `modal` pour une boîte de dialogue, `panel` pour un panneau, `surface` pour une popover ou `toast` pour une notification |
| `locks-page` | Verrouille le défilement de la page |
| `traps-focus` | Maintient le focus clavier à l’intérieur du calque |

- La pile attribue à chaque calque un indice z de la même échelle de jetons, dans l'ordre où les calques sont ouverts. La calque la plus récente est ouverte sur le dessus.
- Seul le calque supérieur manipule Escape, clique en dehors du calque et Tab. Les calques en dessous ignorent ces interactions.

## Préserver le contexte hôte

Lorsqu'un calque se rend à l'extérieur de son hôte par un portail à la fin de `body`, il passe par :

- L'hôte a résolu `lang` et `dir`.
- Le thème de l'ancêtre le plus proche qui en définit un.
- Les valeurs calculées des variables publiques de CSS déclarées par l'hôte.

Le calque utilise la même apparence, le même langage et la même direction d'écriture qu'il aurait à l'emplacement de l'hôte. S'il déclare `locks-page`, il verrouille toujours la page défilant.

## Thème

Un calque avec `traps-focus` :

- Se concentre à l'intérieur quand il s'ouvre.
- Garde Tab et Shift+Tab à l'intérieur alors que c'est le calque supérieur.
- En fin de compte, restaure le focus vers l'élément actif lorsque le calque s'ouvre. Si cet élément n'existe plus, le focus va vers le nouveau calque supérieur, puis retombe vers le point de repère de la page le plus proche ou, enfin, `body`.

Fermer un calque en dessous du haut de la pile laisse le focus en place.

## Raisons étroites

Avant de fermer, un calque expédie une **requête cancelable**, `<tag>-close {reason, unsaved}`. Après sa fermeture, il expédie `<tag>-closed {reason}`.

| `reason` | Ce qui a déclenché la fermeture |
|:---|:---|
| `close` | Le bouton de fermeture du calque |
| `escape` | La clé d'évasion |
| `outside` | Un clic sur le fond ou en dehors du calque |
| `cancelled` | Une action d'annulation explicite |
| `api` | Une action invoquée par une règle ou un script |

- `unsaved` vient du paramètre calque `unsaved`. Définissez-le sur la page ou liez-le à une clé qui suit si le formulaire a changé.
- `dismissible: false` désactive la fermeture avec Escape ou un clic extérieur. Les actions explicites restent disponibles.
- Dans un panneau, `cancel` devient `close {reason: cancelled}`.

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('Close without saving your changes?')) {
    event.preventDefault();
  }
});
```

## Demander à l'utilisateur

La règle `ask` étape ouvre un calque et attend qu'il se ferme. Il reçoit une réponse dans le formulaire `{accepted, reason, value}`.

- `accepted` n'est vrai que lorsque l'utilisateur invoque l'action de confirmation du calque par le rôle `confirm` dans son pied de page ou un bouton avec `data-sf-action="<id>.confirm"`.
- L'étape stocke la réponse dans sa clé et préserve la chaîne des causes. La règle peut alors vérifier la réponse, par exemple avec `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`.

```html
<sf-modal id="ask-delete" heading="Delete record?">
  <p slot="content">Cet enregistrement sera définitivement supprimé.</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">Supprimer</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">Annuler</span>
    </button>
  </div>
</sf-modal>
```

## Voir aussi

- [Règles](/fr/guide/smart-components/rules/) passe par un exemple avec `ask`.
- [Intégration dans une page](/fr/guide/smart-components/page/) couvre les demandes annulables et `data-sf-action`.
- [Accessibilité](/fr/guide/smart-components/accessibility/) décrit les actions du clavier.
