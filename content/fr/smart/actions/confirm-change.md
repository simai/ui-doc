---
title: "Confirmation d’une modification"
description: "Présentez les valeurs actuelles et proposées, le délai de réponse et l’action « Confirmer », puis affichez le résultat."
---

# Confirmation d’une modification

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

La carte présente chaque valeur avant et après la modification proposée, puis attend une décision. « Confirmer » est le bouton principal, sur fond plein ; « Refuser » est plus discret. Le délai de réponse figure sous les boutons. Après la réponse, seul le résultat reste affiché. Utilisez cette carte pour examiner la suggestion d’un assistant, la modification d’un collègue ou un import avant son enregistrement. La carte émet un événement : c’est l’application qui applique la décision.

Pour une question sans comparaison des valeurs, par exemple confirmer une suppression dans une ligne, choisissez [Confirmation](/fr/smart/actions/confirm/).

## Exemple

:::example {id="smart-components/change-confirm/overview" label="Renommer une rubrique : avant et après"}
:::

## Balisage

- `heading` nomme la modification. À défaut, la carte indique ce qui va changer. Choisissez `heading-level` selon le niveau de titre approprié à cet endroit de la page.
- `changes` contient une liste de `{label, before, after}` : du JSON dans l’attribut ou un tableau dans la propriété. La propriété est prioritaire. Chaque valeur est du texte et une valeur vide est annoncée comme telle.
- `change-id` identifie la modification dans l’application. Chaque événement renvoie cet identifiant.
- Le slot `description` ajoute une ligne sous le titre, par exemple pour indiquer un code ou l’auteur de la proposition.

## Variantes

### Sans valeurs

Pour une suppression ou toute opération sans valeurs à comparer, la carte présente le titre et les deux réponses. `accept-text` et `decline-text` personnalisent le texte des boutons.

:::example {id="smart-components/change-confirm/no-values" label="Suppression : titre et deux réponses"}
:::

### Modification à risque

`status` • [référence](#attributs)

L’acceptation reste l’action principale, sur fond plein, tandis que le refus est plus discret. Pour une suppression ou une opération irréversible, `status="danger"` colore le bouton d’acceptation en rouge. La ligne sous les réponses indique le délai, puis le résultat.

:::example {id="smart-components/change-confirm/danger" label="Modification ordinaire et modification à risque"}
:::

## États

### Envoi en cours et état désactivé

Une pression fait passer la carte à `pending`. Les boutons disparaissent pour empêcher une double réponse, et la ligne d’état indique l’opération en cours. `disabled` laisse les réponses visibles mais les désactive, par exemple pendant un autre envoi.

:::example {id="smart-components/change-confirm/state-pending" label="Réponse en cours d’envoi et boutons désactivés"}
:::

### Résultat

Une fois la réponse traitée, l’application définit `state` sur `accepted` pour une confirmation ou `declined` pour un refus. En cas d’échec d’envoi, rétablissez `open`. Après `expires-at`, une carte encore ouverte passe à `expired` et émet `sf-confirm-change-expired` une seule fois.

:::example {id="smart-components/change-confirm/state-outcome" label="Confirmation, refus et expiration"}
:::

## Utilisation

### Réponse et événements

La réponse déclenche `sf-confirm-change-answer` avec `{id, accepted}`. `id` reprend la valeur de `change-id`, et `accepted` vaut `true` pour une acceptation ou `false` pour un refus. L’application applique ou rejette la modification et enregistre le résultat. Si elle annule l’événement (`preventDefault()`), la question reste ouverte. `answer({accepted: true})` et `answer({accepted: false})` permettent de répondre depuis le code exactement comme avec les boutons.

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## Accessibilité

- La carte constitue une section dont le titre fournit le nom accessible. Les valeurs forment une liste de descriptions, par exemple « Nom : auparavant Actualités, désormais Événements ».
- Les deux réponses sont des boutons natifs (`Tab`, `Enter`, `Space`).
- La ligne d’état est une région d’annonce polie. Quand une réponse fait disparaître les boutons, elle reçoit le focus. Si l’application annule l’événement, le focus revient à la première réponse.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `heading` | chaîne de caractères | vide | — | Intitulé de la modification. À défaut, le titre de la carte indique ce qui va changer. |
| `heading-level` | chaîne de caractères | `3` | `2`, `3`, `4`, `5`, `6` | Niveau du titre dans la hiérarchie de la page. |
| `state` | chaîne de caractères | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` affiche les réponses disponibles. L’activation d’un bouton déclenche `pending` pendant l’envoi de la réponse. `waiting` indique que la réponse a été envoyée et qu’une autre personne doit la confirmer. Les boutons de réponse sont masqués et `waiting-text` s’affiche sous l’icône d’horloge. L’application définit `waiting`, puis passe à `accepted`, `declined` ou `expired`. Ces trois états affichent uniquement le résultat. Si la personne refuse ici, le composant est masqué (`hidden`). Le focus revient, avec son contour visible, au contrôle qui a posé la question, à un élément voisin pouvant recevoir le focus, ou à l’élément suivant de la page. Un état `declined` défini par l’application sans réponse dans le composant reste visible. |
| `expires-at` | chaîne de caractères | vide | — | Date et heure au format ISO 8601. Avant cette échéance, une ligne près des boutons indique le délai avec sf-time, par exemple « Confirmation possible jusqu’à 23 h 30 » ou « … jusqu’à demain à 10 h ». L’infobulle précise l’instant exact et ajoute une explication. Une carte encore ouverte à l’échéance expire et émet `sf-confirm-change-expired` une seule fois. |
| `change-id` | chaîne de caractères | vide | — | Identifiant de la modification dans l’application, renvoyé dans chaque événement. |
| `disabled` | oui/non | non | — | La confirmation reste visible mais désactivée, par exemple pendant un envoi. Le refus, Échap et la fermeture de la fenêtre restent possibles pour permettre de quitter la carte. |
| `status` | chaîne de caractères | vide | vide, `danger` | Nature de l’acceptation (C25, comme le réglage de sf-confirm). `danger` désigne une suppression ou une action irréversible : le bouton d’acceptation prend le style de danger. Sans ce réglage, il utilise le style principal sur fond plein `primary` (C183, point 6). Le refus reste discret dans les deux cas. |
| `accept-text` | chaîne de caractères | — | — | Libellé du bouton d’acceptation. À défaut : « Confirmer » dans la langue de la page. |
| `decline-text` | chaîne de caractères | — | — | Libellé du bouton de refus. À défaut : « Refuser » dans la langue de la page. |
| `waiting-text` | chaîne de caractères | — | — | Texte d’état lorsque la modification attend la confirmation d’une autre personne (état `waiting`). À défaut, « En attente de confirmation » dans la langue de la page. |
| `changes` | liste d’objets | `[]` | — | Valeurs au format JSON pour le balisage. Une propriété définie en JavaScript est prioritaire. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | `default` | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `open()` | objet | Rouvre la question pour permettre une nouvelle réponse. Si la question provient d’une composition, celle-ci reçoit la réponse `{accepted, reason, value}` dès la décision de l’utilisateur ou à l’expiration du délai. |
| `answer(args: object)` | objet | Pour `accepted`, true confirme et false refuse. La demande échoue si la carte est fermée ou désactivée, ou si la réponse est annulée. |
| `confirm()` | objet | Répond « oui » comme le bouton d’acceptation. Équivalent dans la composition : `data-sf-action="<id>.confirm"`. |
| `cancel()` | objet | Équivaut à activer le bouton de refus. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | L’utilisateur a répondu. Annulez l’événement pour garder la question ouverte. |
| `sf-confirm-change-expired` | `{ id: any }` | La carte était encore ouverte à `expires-at`. L’événement est émis une fois par échéance. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-confirm-change>`, contrat `smart.confirm-change`, version `1.11.0` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran annoncent une région de la page. Le composant fournit lui-même son nom accessible. Commandes au clavier : `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
