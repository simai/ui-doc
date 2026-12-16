---
title: "Statut d’une commande ou d’une demande"
description: "Situez une commande ou une demande sur une chronologie datée. Signalez les retards et les annulations au-dessus de l’historique."
---

# Statut d’une commande ou d’une demande

Lorsqu’un acheteur consulte sa commande ou qu’un employé ouvre sa demande, la chronologie doit répondre en un coup d’œil : à quelle étape en est-on, quand les précédentes ont-elles été terminées et quand la suivante est-elle prévue ? Indiquez explicitement le motif d’un retard ou d’une annulation.

## Exemple

Pour un délai ou une annulation, une alerte en haut explique pourquoi. Pour une commande annulée, marquez l’étape où elle s’est arrêtée en tant qu’erreur et utilisez des lignes en tirets pour les étapes restantes.

:::example {id="recipes/order-status/overview" label="Commande № 48 215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Une commande suit trois à six étapes fixes et l’utilisateur attend la prochaine. | Cette recette |
| Dates importantes : quand une étape est terminée et quand la prochaine est attendue | Utilisez cette recette avec une date sous chaque étape. |
| L’utilisateur complète les étapes personnellement. | Utilisez [Parcours de commande](/fr/recipes/edit/checkout/) ou un assistant étape par étape. |
| Un serveur fait état de ses progrès. | [Opération de longue durée](/fr/smart/feedback/progress-run/) |
| Il y a des événements mais pas de stades fixes. | Utilisez un [Chronologie](/fr/smart/content/list-timeline/) seul. |

## Variantes

### Commande annulée

Gardez les étapes terminées marquées. Marquez l’étape où l’ordre s’est arrêté comme une erreur et mettez la raison dans sa légende. Utilisez des lignes en tirets pour les étapes ultérieures qui ne se produiront jamais. Dans une alerte au-dessus des étapes, expliquez pourquoi l’ordre a été annulé et ce qui se passe ensuite.

:::example {id="recipes/order-status/variants" label="Commande annulée" preview=sandbox}
:::

### Demande dans une carte compacte

Lorsque le statut est l’une des nombreuses parties d’une carte de requête, utilisez des marqueurs de scène plus petits avec des points.

:::example {id="recipes/order-status/variants-2" label="Demande de congés" preview=sandbox}
:::

### État dans une liste d’ordres

Dans une liste d’ordres, affichez le statut en tant que tonal [Badges](/fr/components/feedback/badges/). Cartez huit étapes à quatre couleurs d’état par sens : avertissement pour une action que l’utilisateur doit prendre, info pour un progrès normal, succès pour la livraison, et erreur pour l’annulation. Utilisez des noms de stade explicites de sorte que la couleur sert seulement de repère. Assignez une couleur de palette statique séparée à la section du catalogue avec `--sf-badge-background-color`, comme dans [Les badges, avec les couleurs extraites de la palette.](/fr/components/feedback/badges/#couleurs-de-la-palette). Gardez des couleurs de section séparées des couleurs d’état.

| Étape | Couleur |
|:---|:---|
| En attente de paiement, retour | `warning` |
| Payé, Emballage, remis au transporteur, En transit | `info` |
| Livraison | `success` |
| Annulé | `error` |

:::example {id="recipes/order-status/list-badges" label="Liste des commandes"}
:::

## États

:::example {id="recipes/order-status/states" label="États" preview=sandbox}
:::

## Sur téléphone

Placez les étapes au-dessus de l’historique. Gardez les étapes dans une colonne comme sur le bureau. Ouvrez l’exemple plein écran et sélectionnez un port de vue téléphonique.

:::example {id="recipes/order-status/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Utilisez la densité compacte pour une carte de commande d’administration. Définissez `data-sf-density="compact"` sur la racine de l’écran pour réduire les étapes avec les autres parties.

:::example {id="recipes/order-status/density" label="Densité" preview=sandbox}
:::

## Libellés

| Position | Présentation conseillée | Éviter |
|:---|:---|:---|
| Étape | « Poigné au transporteur » | « EXPLOITÉ » ou « État 3 » |
| Date d’achèvement | « 12 novembre à 15 h 40 » | « 12.11.2026 15:40:07 » |
| Date prévue | « Prévu le 15 novembre » | « ETA 15.11 » |
| Délai | « La livraison a été reportée au 17 novembre parce que l’entrepôt du transporteur est plein. » | « Retards possibles » |
| Annuler | « Ordre annulé le 12 novembre » · « Votre remboursement atteindra votre carte dans les 3 jours. » | « Ordre annulé » |

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Étapes verticales avec une date en dessous de chacune | [Étapes](/fr/smart/navigation/steps/) | `layout="column"`, `items[].text`. Introduire des dates futures avec « Expedition ». |
| Complet, actuel, à venir, erreur, sauté | [Étapes](/fr/smart/navigation/steps/) | `current`, `items[].state`: `error`, `skipped` |
| Étapes en lecture seule | [Étapes](/fr/smart/navigation/steps/) | Omettre `navigation`. |
| Marqueurs point pour statut dans une carte compacte | [Étapes](/fr/smart/navigation/steps/) | `marker="dot"`, `size="1/2"` |
| L’histoire avec qui a changé quoi et quand, les valeurs avant et après, et les longues séries s’est effondrée | [Chronologie](/fr/smart/content/list-timeline/) | `items[].actor`, `change`, `collapse` |
| Retard ou annulation au-dessus des étapes | [Alerte](/fr/smart/feedback/alert/) | `status="warning"` ou `"error"`, avec la raison au `supporting-text` |
| Statut de commande dans une liste et une couleur séparée pour la section catalogue | [Badges](/fr/components/feedback/badges/) | `sf-badge--tonal` et une classe de statut. Pour la section, définir `--sf-badge-background-color: var(--sf-<nuance>-50--alfa-24)`. |

## Accessibilité

- Présentez les étapes comme une liste ordonnée nommée « état de la commande ». Marquez l’étape actuelle et donnez à chaque étape un état en mots : complet, courant, à venir, erreur ou sauté.
- Gardez les étapes en lecture seule en dehors de l’ordre des onglets.
- Donnez à la liste d’historique un nom accessible et annoncez chaque fois comme une date complète.
- Mettez un délai ou une alerte d’annulation au-dessus des étapes, il est donc lu en premier sans déplacer la mise au point.

## Bonnes pratiques

- **Signalez clairement l’annulation.** Placez en haut une notification expliquant la raison et les conséquences sur le paiement. Marquez l’étape annulée comme une erreur.
- **Utilisez des pointillés pour les étapes qui ne se produiront plus.** Après une annulation, laisser une étape vide pourrait laisser croire qu’elle est encore prévue.
- **Distinguez les étapes des actions.** La chronologie décrit le déroulement. Utilisez des boutons séparés sur la fiche pour agir sur la commande.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Statut d’une commande ou d’une demande », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-steps layout="column" sans navigation. Dans items[].text, indiquez la date d’achèvement d’une étape ou « Prévu le <date> ».
2. Fixez current à l’indice de l’étape en cours. Si toutes sont terminées, utilisez le nombre total d’étapes.
3. Pour un retard, définissez items[current].state = 'error'. Au-dessus des étapes, affichez sf-alert status="warning" avec la nouvelle date et le motif.
4. Pour une annulation, appliquez state: 'error' à l’étape concernée et expliquez pourquoi. Marquez les suivantes state: 'skipped' pour obtenir des pointillés. Affichez sf-alert status="error" au-dessus des étapes avec « Commande annulée le <date> », le motif et les conséquences sur le paiement. Utilisez les états existants.
5. Pour une carte compacte, utilisez marker="dot" size="1/2".
6. Pour l’historique, utilisez sf-list-timeline. Renseignez actor, time, title et text ou change {label, before, after}. Utilisez collapse pour regrouper les séries d’événements.
7. Dans une liste de commandes, utilisez sf-badge sf-badge--tonal avec une classe de statut : warning pour une attente d’action, info pour le traitement normal, success pour une livraison, error pour une annulation. Pour les catégories du catalogue, utilisez --sf-badge-background-color: var(--sf-<hue>-50--alfa-24) et --sf-badge-color: var(--sf-on-surface). Évitez les couleurs codées en dur. -->
<sf-alert status="error" heading="La commande a été annulée. 12 novembre"
  supporting-text="Le produit « bouilloire en terre » n’a pas été trouvé sur le stock. Les fonds seront remboursés sur la carte dans 3 jours."></sf-alert>
<sf-steps layout="column" aria-label="Statut de commande" current="1" items='[
  {"label":"La commande a été prise.","text":"12 novembre, 10:14"},
  {"label":"Fabriqué sur site.","text":"Annulé : aucun article disponible.","state":"error"},
  {"label":"Livré à la livraison.","state":"skipped"},
  {"label":"Reçu.","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="Historique de commande" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## Cas d’utilisation

- Larena stocke des cartes de commande pour les clients et les gestionnaires.
- Demandes de congés, laissez-passer ou achats.

## Voir aussi

- [Parcours de commande](/fr/recipes/edit/checkout/)
- [Étapes](/fr/smart/navigation/steps/), [Chronologie](/fr/smart/content/list-timeline/)
- [Choisir le type de message](/fr/recipes/notify/which-message/)
