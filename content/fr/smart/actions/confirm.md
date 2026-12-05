---
title: "Confirmation"
description: "Posez une question là où l’utilisateur travaille : conséquences, deux réponses, état d’attente, résultat et délai."
---

# Confirmation

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Demandez confirmation sur place avant de supprimer un fichier dans sa ligne, de retirer un participant ou de rétablir l’affichage d’une rubrique. Le composant explique les conséquences, propose deux réponses, signale l’attente et affiche le résultat. Une activation transmet seulement la réponse ; la page exécute l’action.

## Exemple

Dans la liste des fichiers, cliquez sur une corbeille : la question remplace la ligne. Avec « Supprimer », le composant attend la réponse de la page, affiche le résultat, puis la ligne disparaît. « Annuler » rétablit la ligne. « Restaurer les fichiers » réinitialise l’exemple. Le journal en dessous affiche les réponses.

:::example {id="smart-components/confirm/overview" label="Suppression" preview=sandbox log_console=true log_open=false}
:::

Placez la question directement dans la ligne :

```html
<sf-confirm question="Supprimer le fichier « Devis.xlsx»? Il disparaîtra pour tous les participants."
            confirm-id="f-18" accept-text="Supprimer" status="danger"></sf-confirm>
```

`question` pose la question en une phrase complète. `confirm-id` est son identifiant dans la page, renvoyé dans chaque événement.

## Quand l’utiliser

- **La question concerne une ligne ou un objet à proximité.** Le composant reste dans le flux de la page sans ouvrir de fenêtre.
- **L’action est irréversible.** Par exemple, supprimer un fichier pour tous les participants, envoyer un élément ou révoquer un accès.
- **Le libellé indique l’action.** Préférez « Supprimer » et « Annuler » à une réponse vague comme « Oui ».

## Quand choisir un autre composant

- **L’action est réversible.** Exécutez-la immédiatement et proposez « Annuler » dans [notifications](/fr/smart/feedback/toast/). Des confirmations répétées ralentissent le travail et incitent à valider sans lire.
- **La question doit suspendre toute la page.** Utilisez [Boîte de dialogue modale](/fr/smart/overlays/modal/).
- **L’utilisateur doit comparer chaque valeur avant et après la modification.** Utilisez [Confirmation d’une modification](/fr/smart/actions/confirm-change/).

## Usages courants

### Suppression avec réponse du serveur

Choisir une réponse fait passer la question en attente. La page indique ensuite le résultat ou, en cas d’échec, rouvre la question avec une explication. Essayez « Supprimer » dans les deux exemples.

:::example {id="smart-components/confirm/server" label="Annulation" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = 'Échec de la suppression. Réessayez..';
    });
});
```

Si le gestionnaire annule l’événement `sf-confirm-answer`, la question reste ouverte.

## Apparence

### Style

`appearance` • valeur par défaut : `inline` • [référence](#attributs)

Affichez la question dans une ligne, dans une carte avec bordure ou dans une boîte de dialogue de confirmation.

| Valeur | Quand l’utiliser |
|:---|:---|
| `inline` | dans une ligne de tableau ou de liste, juste au-dessus de son séparateur, avec un fond discret et sans bordure supplémentaire |
| `card` | bloc indépendant ; placez l’explication dans le slot `description` |
| `window` | contenu d’une boîte de confirmation `sf-modal size="question"` : conséquences, avertissement final, options et réponses |

Dans une ligne, la question utilise un fond discret `surface-container`, un arrondi `--sf-radius-2` et un espacement de `--sf-space-1/2` en haut et en bas et de `--sf-space-1` sur les côtés (`--sf-space-1/2` de chaque côté sur téléphone). Le seul séparateur reste sous la question. Pour une opération à risque, le texte et le bouton rouge signalent le danger ; le fond garde sa couleur. Un refus retire la question et son fond, puis rend le focus au bouton qui l’a ouverte. Personnalisez l’espacement, l’arrondi et le fond avec `--sf-confirm-inset`, `--sf-confirm-radius` et `--sf-confirm-background-color`.

:::example {id="smart-components/confirm/card" label="Dans une carte, avec une explication" preview=inline}
:::

### Boîte de confirmation

Une boîte de confirmation pour une opération à risque utilise [fenêtre modale](/fr/smart/overlays/modal/) `size="question"` avec `sf-confirm appearance="window"` à l’intérieur. La question forme le titre de la fenêtre ; dans `sf-confirm`, elle sert uniquement de nom au groupe. Le slot `description` présente les conséquences et `consequence` ajoute un avertissement final sur le même fond discret. Utilisez `options` pour les options associées à la réponse. Les boutons sont alignés au début : confirmation rouge sur fond plein, puis « Annuler ». À l’ouverture, « Annuler » reçoit le focus. Ce bouton, `Escape`, la croix et un clic sur le fond répondent négativement et ferment la fenêtre.

Avec `require`, la fenêtre affiche le nom à saisir et un champ de confirmation. Le bouton rouge reste actif. Si l’utilisateur l’active trop tôt, le focus revient au champ et une aide précise la valeur attendue.

```html
<sf-modal modal-id="site" heading="Supprimer le site shop-example?" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="Supprimer le site shop-example?" accept-text="Supprimer le site"
      consequence="Le site ne pourra pas être restauré." require="shop-example">
    <p slot="description">La suppression du site entraînera également celle de 1 240 pages, 3 200 fichiers et commandes.</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="Dans une boîte de confirmation" preview=sandbox log_console=true log_open=false}
:::

### Action risquée

`status` • [référence](#attributs)

Dans une question ordinaire, une question à risque ou un dialogue, l’acceptation est l’action principale sur fond plein, tandis qu’« Annuler » reste discret. Utilisez `status="danger"` si l’acceptation supprime des données ou déclenche une opération irréversible. Le bouton de confirmation devient rouge. Dans une question ordinaire, il utilise la couleur principale.

:::example {id="smart-components/confirm/destructive" label="Action ordinaire et action à risque" preview=inline}
:::

`accept-text` et `decline-text` personnalisent les deux réponses. À défaut, le composant affiche « Confirmer » et « Annuler » dans la langue de la page.

## États

### Attente et résultat

`state` • valeur par défaut : `open` • [référence](#attributs)

L’état indique si l’utilisateur peut répondre, si l’application traite sa réponse ou si le résultat est disponible.

:::example {id="smart-components/confirm/states" label="États" preview=sandbox}
:::

| Valeur | Affichage |
|:---|:---|
| `open` | question et boutons de réponse |
| `pending` | réponse en cours de traitement : le bouton activé affiche un indicateur de chargement et l’autre bouton est désactivé |
| `accepted`, `declined`, `expired` | résultat seul |

### État désactivé

`disabled` • [référence](#attributs)

Les réponses restent visibles, mais sont désactivées, par exemple pendant un autre envoi.

:::example {id="smart-components/confirm/disabled" label="Réponses disponibles et réponses désactivées" preview=inline}
:::

### Délai

`expires-at` • [référence](#attributs)

À l’échéance, la question encore ouverte expire. L’exemple laisse dix secondes pour répondre. « Recommencer » repose la question avec un nouveau délai.

:::example {id="smart-components/confirm/expiry" label="Délai de réponse" preview=sandbox log_console=true log_open=false}
:::

Indiquez l’échéance au format ISO 8601. Une fois le délai écoulé, le composant émet `sf-confirm-expired` une seule fois.

## Accessibilité

La question constitue un groupe dont le texte fournit le nom accessible. La ligne d’état est une région d’annonce polie, présente dans la page avant sa première annonce.

Lorsqu’une activation masque les réponses, le focus passe à la ligne d’état. Si la page rouvre la question, le focus revient à la première réponse.

Tab atteint les réponses. Entrée et Espace activent la réponse choisie. Échap dans une question ouverte équivaut à « Annuler ».

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `question` | chaîne de caractères | vide | — | Question en une phrase sur les conséquences de l’action, par exemple « Supprimer le fichier Rapport.pdf ? ». À défaut, les lecteurs d’écran annoncent « Confirmation ». |
| `state` | chaîne de caractères | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` affiche les réponses disponibles. L’activation d’un bouton déclenche `pending` pendant l’envoi de la réponse. `waiting` indique que la réponse a été envoyée et qu’une autre personne doit la confirmer. Les boutons de réponse sont masqués et `waiting-text` s’affiche sous l’icône d’horloge. L’application définit `waiting`, puis passe à `accepted`, `declined` ou `expired`. Ces trois états affichent uniquement le résultat. Si la personne refuse ici, le composant est masqué (`hidden`). Le focus revient, avec son contour visible, au contrôle qui a posé la question, à un élément voisin pouvant recevoir le focus, ou à l’élément suivant de la page. Un état `declined` défini par l’application sans réponse dans le composant reste visible. |
| `expires-at` | chaîne de caractères | vide | — | Échéance au format ISO 8601, par exemple `2026-12-01T18:00`. Une fois cette date passée, la question expire et `sf-confirm-expired` est émis. |
| `confirm-id` | chaîne de caractères | vide | — | Identifiant de la question dans l’application, par exemple celui de la ligne ou de l’enregistrement. Chaque événement le renvoie. |
| `disabled` | oui/non | non | — | La confirmation reste visible mais désactivée, par exemple pendant un envoi. Le refus, Échap et la fermeture de la fenêtre restent possibles pour permettre de quitter la carte. |
| `status` | chaîne de caractères | vide | vide, `danger` | Effet de l’acceptation (C13). danger indique une suppression ou une opération irréversible. Le bouton d’acceptation est alors rouge, sur fond plein, tandis que le refus reste discret (C25). |
| `appearance` | chaîne de caractères | `inline` | `inline`, `card`, `window` | `inline` place la question et les réponses sur une ligne, juste au-dessus du séparateur, sans bordure propre (surface `surface-container`, `--sf-radius-2`, espacement intérieur `--sf-space-1/2` sur `--sf-space-1`, et `--sf-space-1/2` de tous côtés sur téléphone). `card` affiche une carte avec bordure et marge intérieure. `window` fournit le contenu d’un dialogue (`sf-modal size="question"`). Si la fenêtre porte déjà la question en titre, la ligne de question est masquée. Sur une page indépendante, la question apparaît en premier avec la typographie des titres de dialogue (titre 4, gras), à `--sf-space-1` au-dessus du fond discret. Ce fond réunit les conséquences et l’avertissement final (`consequence`) sur sa propre ligne. Viennent ensuite les options de la page, le champ de saisie (`require`) et les réponses alignées au début, avec la confirmation à risque sur fond plein en premier. |
| `consequence` | chaîne de caractères | vide | — | Dans un dialogue, affiche une phrase décisive sur sa propre ligne, en graisse moyenne, après les conséquences. Exemples : « Le site ne pourra pas être restauré. » ou « Le menu restera 30 jours dans la corbeille. » La phrase et le bouton de confirmation signalent le risque sans changer la couleur du fond. |
| `require` | chaîne de caractères | vide | — | Dans un dialogue, indique le nom à saisir avant d’autoriser l’action. L’invite « Pour confirmer, saisissez &lt;nom&gt; » précède le nom affiché comme du code et un champ. Un clic copie le nom complet et le champ autorise le collage. Le bouton principal reste actif et sur fond plein. Si l’utilisateur l’active trop tôt ou appuie sur `Enter` dans le champ, le focus passe au champ et une aide y rappelle le texte attendu. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille des deux boutons de réponse. Par défaut, le pas 1 correspond au champ et au bouton, sauf réglage de la page. Dans une zone compacte (data-sf-density=compact), les deux boutons diminuent d’un pas. |
| `accept-text` | chaîne de caractères | — | — | Libellé du bouton d’acceptation. À défaut : « Confirmer » dans la langue de la page. |
| `decline-text` | chaîne de caractères | — | — | Libellé de la réponse négative. À défaut : « Annuler » dans la langue de la page. |
| `waiting-text` | chaîne de caractères | — | — | Texte d’état lorsque la question attend la confirmation d’une autre personne (état `waiting`). À défaut, « En attente de confirmation » dans la langue de la page. |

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
| `open()` | objet | Rouvre la question pour permettre une nouvelle réponse. Si la question provient d’une composition, celle-ci reçoit la réponse `{accepted, reason, value}` dès la décision de l’utilisateur ou à l’expiration du délai. |
| `answer(args: object)` | objet | Répond depuis le code : `answer({accepted: true})` pour accepter, `answer({accepted: false})` pour refuser. Sans effet si la question est absente, fermée ou désactivée, ou si la réponse a été annulée. |
| `confirm()` | objet | Répond « oui » comme le bouton d’acceptation. Équivalent dans la composition : `data-sf-action="<id>.confirm"`. |
| `cancel()` | objet | Refuse comme le bouton de réponse négative. Équivalent dans la composition : `data-sf-action="<id>.cancel"`. Échap dans une question ouverte a le même effet. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | L’utilisateur a répondu. Annulez l’événement pour garder la question ouverte. |
| `sf-confirm-expired` | `{ id: any }` | L’échéance `expires-at` est dépassée. Cet événement se produit une seule fois par échéance. |

### Emplacements

Placez un élément dans un emplacement avec l’attribut `slot` : `<p slot="description">…</p>`.

| Position | Contenu attendu |
|:---|:---|
| `description` | Précisions si la question seule ne suffit pas : quels éléments resteront et lesquels disparaîtront. |
| `options` | Dans un dialogue, option traitée par la page avec la réponse (par exemple « Supprimer définitivement sans passer par la corbeille »), à `--sf-space-2` sous les conséquences. |

### Variables

Les noms des variables publiques sont stables. Définissez-les sur le composant ou sur l’un de ses ancêtres.

| Variable | Rôle |
|:---|:---|
| `--sf-confirm-gap` | Espacement entre la question, l’explication et les réponses. |
| `--sf-confirm-inset` | Marge intérieure de la carte (`appearance="card"`). |
| `--sf-confirm-radius` | Rayon des angles de la carte. |
| `--sf-confirm-background-color` | Couleur de fond de la carte. |
| `--sf-confirm-border-color` | Couleur de la bordure de la carte. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-confirm>`, contrat `smart.confirm`, version `1.6.0` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran annoncent un groupe dont le composant fournit le nom. Commandes au clavier : `Tab`, `Enter`, `Espace`, `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## Voir aussi

- [Confirmation d’une modification](/fr/smart/actions/confirm-change/) — comparer les valeurs actuelles et proposées.
- [Boîte de dialogue modale](/fr/smart/overlays/modal/) — suspendre les interactions avec le reste de la page le temps d’une réponse.
- Recettes : [« Sélection de lignes et actions groupées »](/fr/recipes/remove/bulk-actions/), [«Suppression»](/fr/recipes/remove/delete/)
