---
title: "Notification temporaire"
description: "Indiquez brièvement le résultat d’une action au-dessus de l’interface, sans interrompre le travail de l’utilisateur."
profile: reference
---

# Notification temporaire

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Un toast signale brièvement le résultat d'une action au-dessus de l'interface sans interrompre l'utilisateur. Pour un message persistant dans le flux de page, utilisez un [alerte](/fr/components/feedback/alerts/). Si l'utilisateur doit faire un choix avant de procéder, utilisez un [dialogue modal](/fr/components/overlays-media/modal/).

## Exemple

:::example {id="components/toast/basic" label="Toast de succès"}
:::

## Balisage

L'exemple ci-dessus montre le marquage minimum. À l'intérieur de `sf-toast`, placez les boutons `sf-icon` et `sf-toast-container`. Le conteneur contient `sf-toast-wrap`, qui contient `sf-toast-text` et `sf-toast-supporting-text`. Placez les boutons d'action dans `sf-toast-bottom` après `sf-toast-wrap` et faites du bouton de fermeture le dernier enfant du bloc.

- Donnez à `sf-toast` une classe d'état.
- `sf-toast-text` détient le titre et `sf-toast-supporting-text` l'explication. Seul le titre est requis.
- L'icône optionnelle est décorative et prend la couleur d'état.
- Placez un bouton d'action tonale gris (`sf-button--tonal sf-button--on-surface`) de taille `1` et de basse hauteur (`sf-button--height-low`) dans `sf-toast-bottom`. Une seule action se trouve à côté du texte lorsque le toast est plus large que 24rem. Sur des toasts plus étroits ou avec deux actions, les boutons se déplacent sous le texte. Utilisez `sf-toast--actions-under` pour garder des actions sous le texte à n'importe quelle largeur.
- Le script du composant construit le bouton de fermeture comme `sf-icon-button--close` à la taille `1` avec `sf-icon-button--height-low` et une icône `sf-close--size-1`.
- Le composant gère un toast. Le conteneur d'application contrôle la position de l'écran, l'ordre et le nombre de toasts visibles à la fois.

## Variantes

### État

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [référence des classes](#classes)

Le statut définit les couleurs de remplissage, de bordure, de texte et d'icône. Choisissez le statut de cadre correspondant au message: `sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning`, ou `sf-toast--error`.

:::example {id="components/toast/overview" label="Statuts des toasts"}
:::

### Durée

Sans `data-duration`, la notification reste visible jusqu’à sa fermeture manuelle. Donnez à `data-duration` une durée en millisecondes pour activer la fermeture automatique. Le délai est suspendu lorsque le pointeur ou le focus clavier est dans la notification. Les avertissements et les erreurs nécessitent toujours une fermeture manuelle, même avec `data-duration`. Laissez aussi ouvertes les notifications qui proposent des actions pour donner le temps de lire et d’agir.

:::example {id="components/toast/lifetime" label="Durée"}
:::

## Accessibilité

- Pour les toasts insérés dynamiquement, définissez `role="status"` pour un résultat de routine ou `role="alert"` pour une erreur urgente. Un toast présent sur la charge de page initiale ne nécessite aucun rôle de région live.
- Transmettre le sens dans le texte. La couleur et l'icône le renforcent.
- Donnez au bouton de fermeture un nom accessible, tel que `aria-label="Fermer le message"`.
- Gardez les étapes et les informations nécessaires pour que l'utilisateur continue à envoyer des messages temporaires.
- Si le focus se trouvait dans la notification au moment de sa fermeture, l’application doit le déplacer vers l’élément suivant dans l’ordre logique. En supprimant la notification, on supprime aussi l’élément qui portait le focus.

## JavaScript

Le script de composant trouve des blocs `.sf-toast` sur la charge de page et dans le balisage inséré par la suite et manipule des clics à l'intérieur d'eux :

| Attribut bouton | Comportement |
|:---|:---|
| `data-action="value"` | Le bloc délivre `sf-toast-action` et le toast reste en place. |
| `data-close` | Le bloc expédie `sf-toast-close` et est ensuite supprimé. |

Les deux événements remontent dans le DOM. Pour `sf-toast-action`, l’objet `detail` contient `action` (valeur de l’attribut), `toast` et `trigger`. Pour `sf-toast-close`, il contient `toast` et `trigger`. Lors d’une fermeture automatique, `trigger` vaut `null`. Les boutons désactivés (`disabled` ou `aria-disabled="true"`) n’émettent aucun des deux événements. À la suppression, le bloc reçoit la classe `closing` et disparaît en fondu. Si les animations sont réduites, il disparaît immédiatement. L’application exécute elle-même l’action.

:::example {id="components/toast/actions" label="Toast avec une action Annuler"}
:::

Fonctions `SF.Toast` :

| Fonction | Comportement |
|:---|:---|
| `SF.Toast.show(target, options)` | Construit un toast, l'ajoute à `target` (un élément ou sélecteur) et retourne le bloc. |
| `SF.Toast.create(options)` | Construit et retourne le bloc toast sans l'ajouter à la page. |
| `SF.Toast.dismiss(toast)` | Rejette le toast de la même manière qu'un bouton `data-close`. |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'Lien copié',
  duration: 5000,
  role: 'status',
  closeLabel: 'Fermer la notification',
});
```

Les paramètres sont `status`, `icon` (nom de l’icône), `title`, `supportingText`, `actionText` et `action` (libellé et valeur du bouton d’action), ainsi que `actions` (jusqu’à deux boutons, sous la forme d’une liste d’objets `{text, action}`). Pour proposer un simple lien de navigation, utilisez `link` (`{text, href, target}`). Le lien prend la forme d’un bouton à l’emplacement de l’action et remplace `actions`. Les autres paramètres sont `actionsLayout` (`auto` ou `under`), `closable` (`true` par défaut), `closeLabel`, `duration` (ignoré pour les avertissements et les erreurs) et `role` (`status` ou `alert`). `status` accepte les valeurs `neutral`, `info`, `success`, `warning` et `error`. Toute valeur inconnue produit une notification neutre. Le composant enregistre aussi une classe `Toast` qui accepte les mêmes paramètres. `SF.Loader.ready('Toast', callback)` transmet la classe après `sf-loader-init`.

### Notifications de page

Utilisez `SF.notify` pour les messages qui apparaissent et disparaissent. La page a une région de notification pour tous ces messages, il n'y a donc pas besoin d'insérer un toast à côté du composant originel.

### Exemple de notification de page

:::example {id="components/toast/notify" label="Notifications de page de succès et d'erreur"}
:::

### Options de notification

```js
const handle = SF.notify({
  status: 'success',         // neutre, info, succès, avertissement, erreur
  title: 'Fonds ajoutés',
  text: 'Les fonds seront disponibles dans une minute.',
  action: {label: 'Ouvrir', onSelect: (record) => {}}, // ou utiliser des actions pour deux actions au maximum
  duration: 5000,            // La valeur 0 maintient la notification ouverte jusqu’à sa fermeture manuelle. La durée par défaut est de 5 secondes. Les avertissements et les erreurs restent toujours ouverts jusqu’à leur fermeture manuelle.
  source: 'billing',         // source de la notification
  key: 'topup:42',           // les notifications avec la même clé sont traitées comme une seule
});
handle.close();
```

- La région se trouve au bord de la fenêtre dans le calque supérieur de la page. Il apparaît aussi au-dessus d'un mode ouvert, donc une erreur peut être affichée pendant que le mode reste ouvert. Utilisez `SF.notifications.configure({placement: 'top-end', max: 4})` pour choisir un coin (`top-start`, `top-end`, `bottom-start`, ou `bottom-end`) et définir combien de notifications apparaissent à la fois.
- Les notifications s’empilent, la plus récente devant ; les deux précédentes, légèrement plus étroites, restent partiellement visibles derrière. Au survol, au focus ou au toucher, la pile devient une liste et les délais sont suspendus. Échap ferme la notification qui a le focus et le déplace vers la suivante. Utilisez `SF.notifications.configure({layout: 'list'})` pour afficher une liste sans empilement. Quatre notifications peuvent être visibles à la fois ; les autres attendent. Une notification répétée avec la même clé, ou les mêmes état, titre et texte, incrémente un compteur tel que `×2` sur la notification existante.
- Sans `duration`, une notification reste cinq secondes. Les avertissements et les erreurs nécessitent un licenciement manuel même si `duration` est réglé. Le minuteur s'arrête alors que le pointeur ou le clavier se concentre sur la notification.
- Utilisez `action` ou `actions` pour deux boutons `{label, onSelect}`. Une action avec un `href`, comme `{label: 'Ouvrir la commande', href: '/orders/42'}`, place un bouton de lien dans le emplacement d'action.
- Les erreurs sont annoncées immédiatement (`role="alert"`). D'autres états utilisent une annonce polie (`role="status"`).
- Avant chaque notification apparaît, le document expédie `sf-notification` avec `id`, `status`, `title`, `text`, `source` et `time` dans `detail`. Le centre de notification enregistre à ce point. Annuler l'événement avec `preventDefault()` conserve l'enregistrement et supprime le toast. `SF.notifications.history()` retourne la page des cinquante derniers enregistrements.

Le premier appel à `SF.notify` charge le composant toast.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-toast` |
| Éléments | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| Modificateurs | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-toast`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-toast-background-color` | Sur la surface de toast surélevée. Une classe d'état comme `sf-toast--neutral` ou `sf-toast--info` la définit. Sans un état, la surposition est absente et cette variable n'a aucun effet. | `var(--sf-surface-container)` (varie par statut) |
| `--sf-toast-color` | Couleur du titre et du texte de support. | `var(--sf-on-surface)` (varie par statut) |
| `--sf-toast-border-color` | Couleur de bordure. | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | Largeur de la bordure de tous les côtés. | `var(--sf-px)` |
| `--sf-toast-radius` | Rayon des angles. | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | Le couvercle avant et après le contenu sur l'axe en ligne. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | Le couvercle est au-dessus et au-dessous du contenu. La première ligne s'intègre à la hauteur d'un contrôle de basse hauteur. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | Écart entre l'icône, le texte et le bouton de fermeture. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-toast`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-toast--background-color` | Désactiver. Les modificateurs le définissent, par exemple `:is(.sf-toast--neutral, .sf-toast--default)` : `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | Désactiver. Les modificateurs le définissent, par exemple `:is(.sf-toast--neutral, .sf-toast--default)` : `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-bottom` : `transparent` | `background-color` |
| `--sf-toast-container--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-container` : `transparent` | `background-color` |
| `--sf-toast-container--gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-container` : `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text` : `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-supporting-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-supporting-text` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-supporting-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-supporting-text` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text` : `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-text` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-text` : `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-text` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-wrap` : `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-toast .sf-toast-wrap` : `var(--sf-0)` | `gap` |

## Voir aussi

- [Alertes](/fr/components/feedback/alerts/)
- [Composant intelligent pour toast](/fr/smart/feedback/toast/)
