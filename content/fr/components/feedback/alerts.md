---
title: "Alertes"
description: "Mettre en évidence un conseil, un avertissement, une erreur ou une confirmation dans une page."
profile: reference
---

# Alertes

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

Une alerte apparaît dans le flux de la page et donne un tip, met en garde contre un problème, signale une erreur, ou confirme un résultat pour la page ou la section courante. Utilisez un [Barre d'alerte](/fr/smart/feedback/alert-bar/) pour l'état du produit, un [toast](/fr/components/feedback/toast/) pour un bref retour d'information sur une action, ou un [boîte de dialogue de confirmation](/fr/smart/actions/confirm/) pour demander à l'utilisateur de faire un choix.

## Exemple

:::example {id="components/alerts/basic" label="Alerte d'information"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `sf-alert`, placez l'icône `sf-icon` et `sf-alert-wrap`. L'enveloppe contient `sf-alert-content`, qui contient `sf-alert-text` et `sf-alert-supporting-text`.

- Appliquez une classe de statut et une classe d'apparence au bloc `sf-alert`.
- Utilisez `sf-alert-text` pour l'explication et `sf-alert-supporting-text` pour l'explication. Les deux utilisent la même taille de police. Le titre utilise un poids moyen.
- L'icône optionnelle est décorative. Donnez-lui `aria-hidden="true"`.
- Placez les boutons d'action dans `sf-alert-buttons` à l'intérieur de `sf-alert-wrap`. Faites du bouton de fermeture le dernier enfant du bloc.

## Variantes

### État

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [référence des classes](#classes)

L’état détermine les couleurs du fond, de la bordure, du texte et de l’icône. Le Framework propose cinq états communs : `sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning` et `sf-alert--error`. Utilisez `neutral` pour un simple conseil. Choisissez les autres états selon le sens du message.

:::example {id="components/alerts/overview" label="État des alertes"}
:::

### Apparence

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [référence des classes](#classes)

Utilisez `sf-alert--default` pour un message autonome proéminent avec un remplissage et une bordure. Utilisez `sf-alert--outlined` pour un message plus silencieux et uniquement bordure sur la page. Utilisez `sf-alert--flat` pour un message rempli à l'intérieur d'une surface dont le conteneur fournit la bordure. Gardez l'apparence cohérente dans un flux de travail donné.

:::example {id="components/alerts/appearance" label="Styles d’alerte"}
:::

### Actions

Pour la première action, utilisez un bouton gris teinté (`sf-button--tonal sf-button--on-surface`) de taille `1` avec `sf-button--height-low`. Pour la seconde, choisissez `sf-button--ghost sf-button--on-surface`, plus discret et de même hauteur. Le fond des boutons reste identique pour tous les états. Le bouton de fermeture utilise `sf-icon-button--close` à la même hauteur réduite, avec `sf-close--size-1`. Sa croix mesure 16 px (14 px sur téléphone) et reprend la couleur du texte du thème à 64 % d’opacité : noire en thème clair, blanche en thème sombre. Elle conserve cette teinte pour tous les états et styles et prend la couleur du texte de l’alerte au survol.

Lorsque l’alerte est assez large, les boutons se placent à côté du texte : dès 36 rem (576 px) pour un bouton et 48 rem (768 px) pour deux. Sur une alerte plus étroite, ils passent sous le texte. Utilisez `sf-alert--actions-under` pour les garder en dessous quelle que soit la largeur, notamment pour un long message. Dans cette disposition, l’espace sous le dernier bouton est égal à l’espace au-dessus de l’icône d’état.

:::example {id="components/alerts/actions-layout" label="Position du bouton d’action"}
:::

### Explication d’une action à venir

Pour expliquer une action à venir, utilisez `sf-alert--info sf-alert--outlined` avec une simple bordure, sans bouton de fermeture ni action. Réservez le lien intégré à l’aide (« En savoir plus »). Il reprend la couleur du texte de l’alerte. Placez les autres actions dans `sf-alert-buttons`.

:::example {id="components/alerts/callout" label="Explication d’une action à venir"}
:::

### Structure

Il n'est nécessaire que le titre. Ajoutez le texte de support, une icône, des boutons d'action et un bouton de fermeture au besoin. L'icône prend automatiquement la couleur d'état ou la couleur de texte secondaire pour `neutral`. Les alertes utilisent la taille du texte de base et n'ont pas de variantes de taille.

:::example {id="components/alerts/composition" label="Parties d'une alerte"}
:::

## Accessibilité

- Pour les alertes introduites dynamiquement, utilisez `role="status"` pour les messages de routine et `role="alert"` pour les erreurs urgentes. Un message présent sur la charge initiale ne nécessite aucun rôle de région live.
- Transmettre le sens dans le texte. La couleur et l'icône le renforcent.
- Donnez au bouton de fermeture un nom accessible comme `aria-label="Close alert"`.
- Si le focus se trouvait dans l’alerte au moment de sa fermeture, l’application doit le déplacer vers l’élément suivant dans l’ordre logique. En supprimant l’alerte, on supprime aussi l’élément qui portait le focus.

## JavaScript

Les poignées de scripts de composants cliquent à l'intérieur de `.sf-alert` :

| Attribut bouton | Comportement |
|:---|:---|
| `data-action="value"` | Le bloc délivre `sf-alert-action` et l'alerte reste en place. |
| `data-close` | Le bloc expédie `sf-alert-close` et est ensuite supprimé. |

Dans l'exemple, Télécharger signale l'action sélectionnée et laisse l'alerte ouverte. Le bouton × la retire. Après avoir fermé l'alerte, vous pouvez la restaurer dans l'exemple.

Les deux événements remontent dans le DOM. Pour `sf-alert-action`, l’objet `detail` contient `action` (valeur de l’attribut), `alert` et `trigger`. Pour `sf-alert-close`, il contient `alert` et `trigger`. Les boutons désactivés (`disabled` ou `aria-disabled="true"`) n’émettent aucun des deux événements. Lors de sa suppression, le bloc reçoit la classe `closing` et disparaît en fondu avec les jetons de mouvement. Si les animations sont réduites dans le système, il disparaît immédiatement.

:::example {id="components/alerts/actions" label="Alerte avec un bouton Télécharger" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

Écouter pour une action :

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-alert` |
| Éléments | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| Modificateurs | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-alert`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-alert-background-color` | Couleur de remplissage de l'alerte. | `var(--sf-surface-container)` (varie selon l'apparence et le statut) |
| `--sf-alert-border-color` | Couleur de bordure. | `var(--sf-outline)` (varie selon l'apparence et le statut) |
| `--sf-alert-color` | Couleur du texte. | `var(--sf-on-surface)` (varie selon l'apparence et le statut) |
| `--sf-alert-border-width` | Largeur de la bordure de tous les côtés. | `var(--sf-px)` |
| `--sf-alert-radius` | Rayon des angles. | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | Le couvercle avant et après le contenu sur l'axe en ligne. | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | Le couvercle est au-dessus et au-dessous du contenu. La première ligne s'intègre à la hauteur d'un contrôle de basse hauteur. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | Écart entre l'icône, le texte et les boutons. | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-alert`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-alert--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default` : `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default` : `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert.closing` : `0` | `opacity` |
| `--sf-alert-buttons--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-buttons` : `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-buttons` : `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-content` : `transparent` | `background-color` |
| `--sf-alert-content--gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-content` : `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-supporting-text` : `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-supporting-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-supporting-text` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-supporting-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-supporting-text` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-text` : `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-text` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-text` : `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-text` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-wrap` : `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | Désactiver. Les modificateurs le définissent, par exemple `.sf-alert .sf-alert-wrap` : `var(--sf-space-1/2)` | `gap` |

## Voir aussi

- [Notification temporaire](/fr/components/feedback/toast/)
- [Alerte de le composant Smarte](/fr/smart/feedback/alert/)
