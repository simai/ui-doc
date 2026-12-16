---
title: "Bandeau de notification"
description: "Placez un bandeau pleine largeur au-dessus de l’en-tête pour signaler une erreur, un avertissement ou une information qui nécessite une intervention immédiate."
---

# Bandeau de notification

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Le bandeau surplombe l’en-tête de la page ou de l’administration. Il rassemble les situations à traiter sans attendre : disque presque plein, échec d’une sauvegarde, site indisponible ou mise à jour disponible. Il affiche en premier la situation la plus grave et en reprend la couleur.

Pour une nouvelle qui ne nécessite aucune intervention, utilisez une [notification temporaire](/fr/smart/feedback/toast/). Pour un message dans le corps de la page, utilisez une [Alerte](/fr/smart/feedback/alert/).

## Exemple

:::example {id="smart-components/alert-bar/overview" label="Notifications" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Balisage

Placez un seul bandeau au-dessus de l’en-tête. Fournissez les notifications dans un bloc JSON généré par le serveur ou via la propriété `items`.

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "Disque occupé à 98%.",
       "source": "Serveur", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "Libérer de l’espace", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "La dernière sauvegarde du site shop.ru a échoué.",
       "action": {"label": "Voir les sauvegardes", "href": "/backups/"},
       "acknowledge": {"label": "Marquer comme lu"}}
    ]}
  </script>
</sf-alert-bar>
```

Champs d’une notification :

| Champ | | Valeur |
|:---|:---|:---|
| `id` | Il est nécessaire. | Identifiant de la situation dans l’application, repris dans chaque événement. |
| `level` | Il est nécessaire. | `error`, `warning` ou `info`. |
| `text` | Il est nécessaire. | Situation décrite en une phrase. |
| `source` | | Source, par exemple « Serveur » ou « Site shop.example ». |
| `time` | | Début de la situation, au format ISO 8601. Durant les premières 24 heures, l’heure est relative (« il y a 5 minutes ») ; ensuite, la date et l’heure sont affichées. |
| `action` | | `{label, href}` : lien d’action unique. |
| `acknowledge` | | `{label}` : bouton « Marquer comme lu ». Sans `label`, le libellé par défaut s’applique. |
| `dismissible` | | `false` empêche de fermer un avertissement ou une information. |

Le bandeau est masqué lorsque la liste est vide. Lorsqu’une situation apparaît ou se résout, l’application transmet à nouveau la liste complète.

## Variantes

### Niveau

`level` définit la signification et la couleur : `error` pour une erreur, `warning` pour un avertissement et `info` pour une information. Le bandeau prend la couleur de la première notification après le tri.

:::example {id="smart-components/alert-bar/levels" label="Niveaux de gravité" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### Taille

`size` • valeur par défaut : `1/2` • [référence](#attributs)

`size` détermine la taille du texte, de l’icône, des boutons et des marges. Utilisez `1/2` (par défaut) au-dessus de l’en-tête de l’administration et `1` sur une page dont le texte est plus grand.

:::example {id="smart-components/alert-bar/sizes" label="Étapes 1/2 et 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## États

### Bandeau réduit

`minimized` • [référence](#attributs)

Une erreur ne peut pas être fermée. Son bouton réduit tout le bandeau à une fine ligne qui conserve la couleur et le nombre de notifications. Cliquez sur la ligne pour le déployer. `minimized` l’affiche initialement réduit, ce qui permet de rétablir le choix de l’utilisateur entre deux pages. Une nouvelle erreur le déploie automatiquement.

:::example {id="smart-components/alert-bar/state-minimized" label="Bandeau réduit" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Comportement

### Ordre et notifications multiples

Le bandeau trie les erreurs, puis les avertissements et enfin les informations. À niveau égal, `time` place les plus récents en tête. Seul le premier message s’affiche. Le bouton « N autres » indique le nombre de notifications restantes ; il ouvre leur liste sous le bandeau, chacune avec son action, sa confirmation de lecture et sa fermeture. Le même bouton, désormais « Replier la liste », ou `Escape` ferme la liste et le focus revient au bouton. Il n’y a ni pagination ni flèches.

Si le bandeau mesure moins de 38 rem (608 px), l’icône, le texte et la fermeture occupent la première ligne ; les actions et « N autres » passent en dessous. Les actions conservent la largeur de leur libellé : le texte du message passe à la ligne avant le déplacement des actions.

### Fermeture

- Un **avertissement** est masqué pendant 24 heures : `sf-alert-bar-close` contient `hide: "day"`.
- Une **information** est fermée définitivement : `hide: "always"`.
- Une **erreur** reste présente. Son bouton réduit le bandeau.

Une notification fermée ou marquée comme lue disparaît aussitôt. Le bandeau ne conserve pas ce choix. L’application doit le mémoriser et omettre l’élément dans la prochaine liste.

### Événements

Tous les événements remontent et traversent les frontières du DOM fantôme.

| Événement | `detail` | Quand |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{id, level, href}` | Activation du lien d’action. Cet événement est annulable. Par défaut, le navigateur suit `href`. Une application avec routeur peut annuler l’événement et effectuer elle-même la navigation. |
| `sf-alert-bar-acknowledge` | `{id, level}` | L’utilisateur a confirmé qu’il avait vu la situation. L’événement est annulable. |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | Fermeture d’une notification : `hide` vaut `day` ou `always`, `reason` vaut `close` pour le bouton ou `api` pour `close()`. L’événement est annulable. |
| `sf-alert-bar-minimize` | `{minimized}` | Le bandeau d’erreur a été réduit (`true`) ou déployé (`false`). |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### Fermer par script

`close(id)` effectue la même fermeture que le bouton, avec `reason: "api"`. La méthode renvoie `{outcome: 'applied'}` ou `{outcome: 'refused', reason}` : `missing` si le message est absent, `danger` pour une erreur ou un élément avec `dismissible: false`, `prevented` si la page a annulé l’événement.

## Accessibilité

- Le bandeau est une région nommée par `label` ou, à défaut, par le libellé localisé des notifications importantes.
- Le bandeau ne prend jamais le focus. Le lecteur d’écran n’annonce pas à son apparition un bandeau déjà présent au chargement. Les nouvelles erreurs sont annoncées immédiatement (`role="alert"`) et les autres nouveaux messages de façon non prioritaire (`role="status"`).
- Tous les contrôles sont des boutons ou liens natifs dans l’ordre de `Tab`. Si le contrôle actif disparaît avec sa notification, le focus passe au contrôle suivant du bandeau.
- Décrivez la situation dans le texte pour que la couleur ne soit pas le seul indice.
- Les animations sont désactivées avec `prefers-reduced-motion: reduce`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1/2` | `1/2`, `1` | Taille du bandeau, qui détermine le texte, les icônes, les boutons et les espacements : `1/2` pour l’administration, `1` pour une page dont le texte est plus grand. |
| `label` | chaîne de caractères | — | — | Nom de la région. Par défaut, la langue de la page fournit le libellé des notifications importantes. |
| `minimized` | oui/non | non | — | Réduit le bandeau d’erreur à une ligne affichant le nombre de notifications. Cliquez pour le déployer. Seul un bandeau dont le message le plus grave est une erreur peut être réduit. La page peut rétablir ce choix. Une nouvelle erreur le déploie. |
| `items` | Liste | `[]` | — | Messages courants au format `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`. `level` vaut `error`, `warning` ou `info` (l’ancien `danger` est interprété comme `error`). Fournissez la liste par propriété ou dans un bloc JSON rendu par le serveur. Remplacez-la en entier à chaque changement. Les erreurs précèdent les avertissements puis les informations ; au sein de chaque niveau, les plus récents selon `time` (ISO 8601) passent en premier. Le bandeau prend la couleur du premier message. `dismissible: false` interdit de fermer un avertissement ou une information ; une erreur peut seulement être réduite. |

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
| `close(args: object\|string)` | Objet | Ferme l’élément identifié par `id` comme le ferait son bouton et émet `sf-alert-bar-close` avec `reason: api`. Refus possibles : `missing` si l’élément est absent ; `danger` pour une erreur ou un élément avec `dismissible: false` ; `prevented` si la page a annulé `sf-alert-bar-close`. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | Activation du lien d’action. Une application avec routeur peut annuler l’événement et assurer la navigation. Par défaut, le navigateur suit `href`. Un clic avec modificateur ou un clic du milieu ouvre le lien séparément sans émettre de demande. |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | L’utilisateur confirme la lecture du message. L’application conserve ce choix pour les personnes concernées jusqu’à la prochaine occurrence de la situation. Sans annulation de l’événement, l’élément disparaît jusqu’à la prochaine mise à jour de la liste. |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | L’utilisateur a fermé l’élément (`reason: close`) ou la page a appelé `close(id)` (`reason: api`). Un avertissement est masqué pendant 24 heures, une information définitivement. L’application doit mémoriser ce choix et omettre l’élément de la prochaine liste. Le retrait est immédiat ; une erreur ne peut pas être fermée. |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | Bandeau d’erreur réduit (`minimized: true`) ou déployé (`false`), après activation ou ajout d’une nouvelle erreur. L’événement suit le changement. La page peut mémoriser ce choix et réappliquer `minimized` sur la page suivante. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-alert-bar>`, contrat `smart.alert-bar`, version `1.8.0` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Région nommée par le composant. Tab parcourt le lien d’action, la confirmation de lecture, l’horodatage et son infobulle, « N autres », puis la fermeture ou la réduction. Dans la liste déployée, Tab parcourt les actions, confirmations et fermetures ; les horodatages y sont du texte ordinaire. `Enter` et `Espace` activent un bouton. `Enter` suit le lien. Échap ferme la liste et replace le focus sur « N autres ». |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert-bar` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert-bar` |

## Voir aussi

- [Alerte](/fr/smart/feedback/alert/) pour un message dans le corps de la page.
- [Notification temporaire](/fr/smart/feedback/toast/) pour un résultat temporaire au-dessus de l’interface.
- Recettes : [« Barre système »](/fr/recipes/notify/system-bar/)
