---
title: "Notification temporaire"
description: "Signalez brièvement le résultat d’une action par-dessus l’interface sans interrompre l’utilisateur."
---

# Notification temporaire

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

Une notification temporaire indique le résultat d’une action, par exemple « Modifications enregistrées » ou « Fichier supprimé — Annuler ». Elle apparaît dans un coin de l’écran et peut disparaître automatiquement.

Pour un état qui persiste dans une rubrique ou une page jusqu’à sa résolution, utilisez une [alerte](/fr/smart/feedback/alert/). Pour un problème qui affecte l’ensemble du produit, placez un [bandeau de notification](/fr/smart/feedback/alert-bar/) au-dessus de l’en-tête. Si une décision est nécessaire pour poursuivre, utilisez une boîte de confirmation.

Voir aussi [Notification temporaire](/fr/components/feedback/toast/) pour des notifications à base de classes sans élément Smart et pour la région de notification `SF.notify` de la page.

## Exemple

:::example {id="smart-components/toast/overview" label="Résultat"}
:::

## Balisage

Donnez un titre au message. Ajoutez une précision, une icône et une action si nécessaire.

```html
<sf-toast status="success" icon="check_circle" heading="Modifications enregistrées"
  supporting-text="La nouvelle version est disponible pour les membres du projet."></sf-toast>
```

`heading` résume le résultat, `supporting-text` ajoute une précision en texte de taille normale et `icon` fournit une icône décorative.

## Variantes

### État

`status` • valeur par défaut : `neutral` • [référence](#attributs)

`status` indique l’état sémantique : `neutral`, `info`, `success`, `warning` ou `error`. Choisissez-le selon la signification du message. Pour ajouter une icône, fournissez `icon` : l’état n’en ajoute pas automatiquement.

:::example {id="smart-components/toast/status" label="États de la notification"}
:::

## Comportement

### Durée d’affichage

Par défaut, le message reste jusqu’à sa fermeture. `duration` fixe une durée en millisecondes. Le compte à rebours s’arrête pendant le survol ou tant que le focus se trouve dans le message. Omettez `duration` pour laisser le temps d’activer une action.

```html
<sf-toast status="success" heading="Lien copié" duration="5000" role="status"></sf-toast>
```

### Action et fermeture

`action-text`, `action`, `actions-layout`, `closable` • [référence](#attributs)

`action-text` affiche un bouton d’action et `action` lui associe une valeur stable transmise dans l’événement. Le bouton reprend la teinte de l’état. Réservez-le aux actions réversibles : confirmez une suppression dans une boîte de dialogue et proposez « Annuler » dans la notification.

Avec une seule action, le bouton reste à côté du texte si la largeur dépasse 20 rem, sinon il passe en dessous. `actions-layout="under"` le place toujours sous le texte. Avec une seconde action (`secondary-action-text`), les deux boutons figurent sous le texte.

Réservez le lien dans le texte à l’aide (« En savoir plus »). Utilisez un bouton pour toute autre action.

:::example {id="smart-components/toast/actions" label="Action à côté ou en dessous du texte" log="sf-toast-action sf-toast-close" log_open=false}
:::

Une activation émet `sf-toast-action` avec `detail.action`. La fermeture émet `sf-toast-close` et retire l’élément. L’application exécute l’action métier.

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('Notification fermée'));
```

Dans l’exemple, « Annuler » rétablit le fichier dans la liste tant que le message est affiché.

:::example {id="smart-components/toast/undo" label="Annuler une suppression" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` masque le bouton de fermeture. Le message peut alors être fermé par le minuteur ou la méthode `close()`.

### Position à l’écran

Utilisez [`SF.notify`](/fr/guide/functions/actions/notify/) pour afficher le résultat d’une action dans la région de notification commune de la page, située au-dessus des boîtes de dialogue. Utilisez votre propre conteneur avec `<sf-toast>` pour gérer l’emplacement et l’ensemble des messages.

Un élément représente une seule notification. Le conteneur détermine leur position, leur ordre et leur nombre à l’écran. Une colonne fixe dans un coin de l’écran convient généralement : `fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`. Ajoutez-y les messages avec `append()`. Ils sont retirés à la fermeture ou au terme de `duration`.

Dans l’exemple, un cadre de 12 rem de haut représente l’écran. `contain: layout` en fait le repère du conteneur fixe, et la notification s’affiche dans son coin. Sur une page ordinaire, le conteneur se place directement dans un coin de la fenêtre.

:::example {id="smart-components/toast/container" label="Position à l’écran"}
:::

Cette règle concerne les conteneurs personnalisés. Une boîte de dialogue ouverte est au-dessus du calque `z-9` : une notification dans votre propre conteneur apparaîtra derrière. Attendez `close()` avant d’y afficher le résultat d’une action dans la boîte. En revanche, la région de `SF.notify` reste au-dessus de la boîte ouverte.

## Accessibilité

- Pour un message ajouté dynamiquement, prévoyez une région dynamique. Le plus fiable est un conteneur déjà présent au chargement et portant `role="status"` : le lecteur d’écran annonce les messages insérés sans qu’ils aient leur propre rôle. Une région insérée en même temps que son contenu n’est pas toujours annoncée. Sans conteneur dédié, donnez à la notification le rôle `role="status"` pour un résultat ordinaire ou `role="alert"` pour une erreur urgente. Les messages déjà présents au chargement n’ont pas besoin d’un rôle dynamique.
- `close-label` personnalise le nom accessible du bouton de fermeture. Par défaut, le composant fournit une formulation dans la langue de la page.
- Évitez les étapes obligatoires et les informations essentielles dans un message qui disparaît. Le minuteur s’interrompt au survol et au focus, mais peut expirer avant que l’utilisateur n’atteigne le message.
- Les boutons d’action et de fermeture sont des boutons natifs dans l’ordre normal de `Tab`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `status` | chaîne de caractères | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Couleur sémantique, par exemple `success` ou `error`. Les alias `default` et `primary` correspondent à `neutral` et `info`. |
| `icon` | chaîne de caractères | vide | — | Nom facultatif de l’icône décorative. |
| `heading` | chaîne de caractères | vide | — | — |
| `supporting-text` | chaîne de caractères | vide | — | Court texte complémentaire, à la taille normale du texte courant. |
| `action-text` | chaîne de caractères | vide | — | Libellé de la première action facultative. Si action-href est fourni et que cette action est la seule, le bouton devient un lien vers cette adresse. |
| `action` | chaîne de caractères | `action` | — | Identifiant stable de l’action, transmis dans sf-toast-action. |
| `action-href` | chaîne de caractères | vide | — | Adresse d’une action de navigation unique (« Ouvrir », « Voir », « Détails »). En l’absence de seconde action, un lien portant les classes du bouton mène à cette adresse et celle-ci figure dans sf-toast-action. |
| `secondary-action-text` | chaîne de caractères | vide | — | Libellé de la seconde action. Les deux boutons apparaissent sous le texte et action-href reste sans effet. |
| `secondary-action` | chaîne de caractères | `secondary` | — | Identifiant stable de la seconde action, transmis dans sf-toast-action. |
| `actions-layout` | chaîne de caractères | `auto` | `auto`, `under` | Placement : auto à côté du texte si l’espace le permet, sinon en dessous ; under toujours en dessous. Toute autre valeur est interprétée comme auto. |
| `closable` | oui/non | oui | — | Affiche un bouton de fermeture avec un nom explicite. |
| `close-label` | chaîne de caractères | — | — | Nom accessible du bouton de fermeture. Une valeur vide utilise le libellé localisé (« Close message » en anglais). |
| `duration` | nombre | `0` | à partir de 0 | Durée en millisecondes. Avec 0, le message reste jusqu’à sa fermeture. |
| `role` | chaîne de caractères | vide | Vider, `status`, `alert` | Rôle de région dynamique pour un résultat ajouté après le chargement. |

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
| `close()` | Objet | Comme dismiss, émet sf-toast-close et retire la notification. |
| `show(args?: object\|string)` | Objet | Affiche la notification. |
| `setState(nextState: object)` | Objet | Écrit chaque clé comme attribut en kebab-case. false, null, undefined ou une valeur vide supprime l’attribut ; true ajoute un attribut vide. Les autres valeurs sont converties en chaînes. |
| `onAction(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire de sf-toast-action appelé avec (action, detail, event). Une valeur qui n’est pas une fonction est ignorée. |
| `onClose(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire de sf-toast-close appelé avec (detail, event). Une valeur qui n’est pas une fonction est ignorée. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-toast-action` | `{ action: string }` | Émis une fois à l’activation de l’action facultative. |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Émis une fois avant la fermeture de la notification demandée par script. |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-toast>`, contrat `smart.toast`, version `1.4.10` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un état. Le composant fournit son nom. Au clavier : `Tab`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/toast` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-toast` |

## Voir aussi

- [Notification temporaire](/fr/components/feedback/toast/) pour les messages à base de classes, sans élément Smart.
- [Alerte](/fr/smart/feedback/alert/) pour un message qui reste dans la page.
- Recettes : [« Passer une commande »](/fr/recipes/edit/checkout/), [Suppression.](/fr/recipes/remove/delete/), [« Formulaire de réglages »](/fr/recipes/edit/settings-form/)
