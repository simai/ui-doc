---
title: "Alerte"
description: "Affichez dans la page un message persistant avec un état, un texte, jusqu’à deux actions et un bouton de fermeture."
---

# Alerte

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

L’alerte reste dans la page jusqu’à sa fermeture. Elle peut annoncer un avertissement avant une action, une erreur de formulaire ou le résultat d’une vérification. Pour un message temporaire superposé à l’interface, utilisez [Notification temporaire](/fr/smart/feedback/toast/).

Le composant utilise les classes décrites dans [Notifications](/fr/components/feedback/alerts/). Ces classes conviennent aussi pour du balisage statique sans JavaScript.

## Exemple

:::example {id="smart-components/alert/overview" label="Avertissement et confirmation" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## Balisage

Donnez à l’alerte un état et un titre.

```html
<sf-alert status="info" heading="Mise à jour disponible"
  supporting-text="Enregistrez vos modifications avant d’actualiser la page."></sf-alert>
```

`heading` résume le message et `supporting-text` ajoute une explication de taille normale. Le slot `supporting-text` accepte du balisage, par exemple un lien vers l’aide à la fin du texte.

```html
<sf-alert status="warning" heading="Le message n’a pas été remis">
  <span slot="supporting-text">Vérifiez l’adresse. <a href="/help/mail">Consulter les instructions</a></span>
</sf-alert>
```

## Variantes

### État

`status` • valeur par défaut : `neutral` • [référence](#attributs)

`status` indique la signification du message : `neutral`, `info`, `success`, `warning` ou `error`. Choisissez l’état selon le contenu. L’icône correspondante apparaît automatiquement.

:::example {id="smart-components/alert/status" label="États de l’alerte"}
:::

### Style

`appearance` • valeur par défaut : `default` • [référence](#attributs)

`appearance` distingue le message de son environnement : `default` associe fond et bordure, `outlined` utilise la bordure seule, `flat` conserve le fond seul si le conteneur délimite déjà l’alerte.

:::example {id="smart-components/alert/appearance" label="Apparences de l’alerte"}
:::

### Composition

`icon`, `action-text`, `secondary-action-text` • [référence](#attributs)

Seul le titre est obligatoire. `icon` remplace l’icône de l’état et `icon="none"` la masque. `action-text` affiche le bouton d’action principal, `secondary-action-text` l’action secondaire et `closable` le bouton de fermeture.

:::example {id="smart-components/alert/composition" label="Éléments d’une alerte"}
:::

### Actions à côté ou en dessous du texte

`actions-layout` • valeur par défaut : `auto` • [référence](#attributs)

Avec `auto`, les boutons se placent à côté du texte si la largeur le permet, sinon en dessous. `actions-layout="under"` les place toujours sous le texte, ce qui convient à un long message avec deux actions. L’espace sous le dernier bouton correspond à l’espace au-dessus de l’icône.

Réservez le lien dans le texte à un renvoi vers l’aide (« En savoir plus »). Utilisez un bouton pour toute autre action.

:::example {id="smart-components/alert/actions-layout" label="Bouton à côté ou en dessous du texte"}
:::

## Comportement

### Actions

`action` et `secondary-action` identifient les actions principale et secondaire ; leurs valeurs par défaut sont `action` et `secondary`. Une activation émet `sf-alert-action`, qui remonte et indique la valeur du bouton dans `event.detail.action`. Le message reste affiché et l’application exécute l’action.

### Fermeture

Fermer le message émet `sf-alert-close` avec `event.detail.reason` (`close` pour le bouton, `api` pour un appel par script). L’élément est ensuite retiré après l’animation de sortie, ou aussitôt si les animations sont réduites. `preventDefault()` laisse le message en place. Un script peut le fermer avec `close()`.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` transmet au gestionnaire la valeur de l’action, `detail` et l’événement. `onClose(handler)` transmet `detail` et l’événement.

:::example {id="smart-components/alert/actions" label="Action et fermeture" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### Création par script

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: 'Échec de l’enregistrement',
  supportingText: 'Vérifiez la connexion et réessayez.',
  role: 'alert',
});
form.prepend(alert);
```

## Accessibilité

- Une alerte déjà présente au chargement est lue comme du texte ordinaire. Pour annoncer une alerte ajoutée à la suite d’une action, utilisez `role="status"`, ou `role="alert"` si l’erreur est urgente.
- L’icône est décorative. Formulez clairement `heading` pour que le message soit compris indépendamment de sa couleur.
- Les actions et la fermeture utilisent des boutons natifs dans l’ordre de `Tab`. Le bouton de fermeture porte le nom par défaut de la langue de la page. `close-label` permet de le personnaliser.
- Si le focus était dans l’alerte fermée, replacez-le à un endroit pertinent, par exemple le champ concerné par le message. Le composant ne déplace pas le focus lui-même.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `status` | chaîne de caractères | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Couleur sémantique : `neutral`, `info`, `success`, `warning` ou `error`. Les alias `clear` et `danger` correspondent à `neutral` et `error`. |
| `appearance` | chaîne de caractères | `default` | `default`, `outlined`, `flat` | Apparence : default combine fond et bordure, outlined affiche seulement la bordure et flat associe un fond coloré à l’ombre d’une carte, sans bordure. |
| `icon` | chaîne de caractères | vide | — | Icône à utiliser à la place de l’icône d’état. `none` la masque. |
| `heading` | chaîne de caractères | vide | — | — |
| `supporting-text` | chaîne de caractères | vide | — | Texte explicatif facultatif à la taille normale. |
| `action-text` | chaîne de caractères | vide | — | Libellé visible de l’action principale facultative. |
| `action` | chaîne de caractères | `action` | — | Identifiant stable de l’action, transmis dans sf-alert-action. |
| `secondary-action-text` | chaîne de caractères | vide | — | Libellé visible de l’action secondaire facultative. |
| `secondary-action` | chaîne de caractères | `secondary` | — | Identifiant stable de l’action secondaire, transmis dans sf-alert-action. |
| `actions-layout` | chaîne de caractères | `auto` | `auto`, `under` | Disposition des boutons : auto les place à côté du texte si l’espace suffit, sinon en dessous ; under les place toujours en dessous. Toute autre valeur se comporte comme auto. |
| `closable` | oui/non | non | — | Affiche un bouton de fermeture avec un nom explicite. |
| `close-label` | chaîne de caractères | — | — | Nom accessible du bouton de fermeture. Une valeur vide utilise le libellé localisé par défaut (« Close alert » en anglais). |
| `aria-label` | chaîne de caractères | vide | — | — |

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
| `onAction(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire de sf-alert-action appelé avec (action, detail, event). Renvoie l’élément. |
| `onClose(handler: function, options?: object\|boolean)` | Objet | Ajoute un gestionnaire de sf-alert-close appelé avec (detail, event). Renvoie l’élément. |
| `dismiss()` | Objet | Émet sf-alert-close puis retire l’alerte du DOM après son animation, ou immédiatement si les animations sont réduites. Renvoie l’élément. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-alert-action` | `{ action: string }` | Une action interne ([data-action] ou [data-alert-action]) a été activée. L’événement remonte, traverse le DOM fantôme (composed: true) et ne peut pas être annulé. L’alerte reste affichée. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | Le bouton de fermeture et les méthodes `dismiss()` et `close()` demandent la fermeture. L’événement remonte et traverse la frontière du DOM fantôme (`composed: true`). Appelez `event.preventDefault()` pour garder l’alerte ouverte. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-alert>`, contrat `smart.alert`, version `1.5.5` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un état. Le composant fournit son nom. Au clavier : `Tab`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert` |

## Voir aussi

- [Notifications](/fr/components/feedback/alerts/) pour construire des messages avec des classes.
- [Notification temporaire](/fr/smart/feedback/toast/) pour afficher un message temporaire par-dessus l’interface.
- Recettes : [« Choix par cartes »](/fr/recipes/find/choice-cards/), [« Dialogue avec formulaire »](/fr/recipes/edit/dialog-form/), [« Apparence : couleurs et thème »](/fr/recipes/edit/brand-theme/), [« Enregistrement et erreurs dans un formulaire »](/fr/recipes/edit/save-and-errors/) et [«État de la commande ou de la demande»](/fr/recipes/progress/order-status/)
