---
title: "Réglages d’affichage"
description: "Un bouton ouvre un panneau pour régler la taille du texte, les couleurs, l’espacement, les images et les animations de l’ensemble du site."
---

# Réglages d’affichage

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Les visiteurs peuvent agrandir le texte, choisir des couleurs plus contrastées, augmenter les espacements, afficher les images en niveaux de gris, les masquer ou arrêter les animations. Le panneau enregistre ces préférences. Le noyau de SIMAI Framework les applique sur toutes les pages, même si le panneau n’y figure pas. Utilisez-le sur le site d’une bibliothèque, d’une école ou d’une administration dont les visiteurs demandent des réglages visuels. Le guide [Réglages d’affichage](/fr/guide/accessibility/display-settings/) explique comment ces réglages complètent les exigences d’accessibilité du site.

## Exemple

La page de la bibliothèque comprend un en-tête, des actualités, des messages, des cartes, un tableau, un formulaire et un extrait de code. Ouvrez « Confort de lecture » au-dessus de l’en-tête. Essayez « A+ », l’espacement « Plus large » ou l’option « Masquer » du groupe Images. Le réglage s’applique à toute la page. `Escape` ferme le panneau. L’onglet JavaScript présente le code.

:::example {id="smart-components/display-settings/overview" label="Page avec le panneau au-dessus de l’en-tête" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

Dans ce cadre de démonstration, les couleurs héritées de la documentation prennent le pas sur la palette choisie. Sur le site, celle-ci s’applique au texte, aux bordures, aux boutons, aux indicateurs et aux liens.

## Balisage

```html
<sf-display-settings label="Confort de lecture"></sf-display-settings>
```

- `label` donne son libellé au bouton et son nom au panneau. Le nom français par défaut est « Paramètres d’affichage ». Adaptez le libellé aux habitudes du public, par exemple « Confort de lecture ».
- Le panneau enregistre les choix dans le navigateur. Le noyau les applique sur chaque page.

## Variantes

### Bouton ou panneau intégré

`layout` • valeur par défaut : `disclosure` • [référence](#attributs)

| Valeur | Quand l’utiliser |
|:---|:---|
| `disclosure` | Place un bouton dans l’en-tête ou le pied de page ; le panneau s’ouvre en dessous. |
| `panel` | Affiche le panneau sans bouton sur une page de réglages ou dans le pied de page. |

:::example {id="smart-components/display-settings/panel" label="Panneau intégré dans la page" preview=sandbox}
:::

### Police et liens

`show-font`, `show-links` • désactivés par défaut • [référence](#attributs)

Le site peut activer deux groupes supplémentaires. « Police » propose la police du site, une police sans empattement ou une police avec empattement. « Liens » permet de souligner les liens. Lorsqu’une palette de couleurs est active, les liens sont toujours soulignés.

:::example {id="smart-components/display-settings/extra" label="Réglages de la police et des liens" preview=sandbox}
:::

## Comportement

### Contenu du panneau

| Groupe | Variantes |
|:---|:---|
| Texte | 100, 125, 150, 175 et 200 % de la taille de texte choisie dans le navigateur. |
| Couleur | Couleurs du site, noir sur blanc, blanc sur noir, jaune sur noir, bleu sur bleu clair ou marron sur crème. |
| Espacement | Normal ou augmenté pour les interlignes, paragraphes, lettres et mots, selon le critère WCAG 1.4.12. |
| Images | En couleur, en niveaux de gris ou masquées. La description `alt` s’affiche à la place d’une image masquée. |
| Animations | Suivre le réglage de l’appareil ou arrêter les animations et transitions. |
| Affichage standard | Efface les préférences et rétablit l’affichage du site. |

Si le système impose des couleurs contrastées (`forced-colors`), le groupe « Couleur » est désactivé et indique « Les couleurs sont définies par votre appareil ». Si l’appareil réduit déjà les animations, le groupe « Animations » le signale.

### Stockage des préférences

Les choix restent dans `localStorage`, dans le navigateur, sans cookie ni envoi au serveur. Le noyau applique à `<html>` les attributs `data-sf-scheme`, `data-sf-text-scale`, `data-sf-text-spacing`, `data-sf-images`, `data-sf-motion`, `data-sf-font` et `data-sf-links`. Le site peut aussi les définir directement. Pour lire ou modifier les choix depuis un script, utilisez [`SF.displaySettings`](/fr/guide/functions/person/display-settings/).

### Événement et réinitialisation

Après un changement, `sf-display-settings-change` transmet `{settings, previous, setting}`. Le champ `setting` désigne la préférence modifiée (`scheme`, `textScale`, `textSpacing`, `images`, `motion`, `font`, `links`) ou vaut `reset`. Le nouvel affichage est déjà appliqué au moment de l’événement. La propriété en lecture seule `settings` renvoie les choix actuels. `reset()` rétablit l’affichage standard.

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### Apparence

Variables CSS disponibles : `--sf-display-settings-background` pour la surface du panneau, `--sf-display-settings-border-color` pour sa bordure, `--sf-display-settings-label-color` pour les libellés de groupe, `--sf-display-settings-gap` pour l’espacement entre les groupes et `--sf-display-settings-group-gap` pour l’espacement interne.

## Accessibilité

- La commande est un bouton doté de `aria-expanded`. `Escape` ferme le panneau et redonne le focus au bouton.
- Le panneau est un groupe dont le nom vient de `label`. Chaque réglage forme un groupe nommé avec des boutons à bascule portant `aria-pressed`. Les boutons « A− » et « A+ » ont pour noms accessibles « Texte plus petit » et « Texte plus grand ».
- Le panneau offre un confort de lecture supplémentaire. La conformité aux WCAG s’évalue sur le site lui-même et ne peut se déduire de la présence du panneau ou de son libellé.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `label` | chaîne de caractères | — | — | Libellé du bouton et nom du panneau. En français, la valeur par défaut est « Paramètres d’affichage ». Vous pouvez choisir un libellé adapté au public, par exemple « Confort de lecture ». |
| `layout` | chaîne de caractères | `disclosure` | `disclosure`, `panel` | `disclosure` affiche un bouton qui déplie le panneau en dessous (`aria-expanded`). Échap referme le panneau et ramène le focus sur le bouton. `panel` affiche le panneau directement sur une page ou dans un pied de page. |
| `open` | oui/non | non | — | État ouvert du panneau en mode `disclosure`. Le bouton l’ouvre ou le ferme ; Échap le ferme. |
| `show-font` | oui/non | non | — | Affiche le groupe « Police » : police du site ou police système `--sf-sans` ou `--sf-serif`. Le site doit activer cette option. |
| `show-links` | oui/non | non | — | Affiche le réglage « Souligner » pour les liens. Le site doit activer cette option. Les palettes de couleurs soulignent toujours les liens. |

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
| `reset()` | objet | Rétablit l’affichage du site et efface les préférences enregistrées. L’événement `change` porte la clé `setting` avec la valeur `reset`. Renvoie `{reason: unchanged}` si aucun réglage n’a changé. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | Émis lorsqu’un réglage change ou que l’utilisateur rétablit l’affichage standard. La page a déjà appliqué le changement et le navigateur l’a enregistré. Les données restent locales ; le site peut écouter cet événement. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-display-settings>`, contrat `smart.display-settings`, version `1.3.0` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Groupe à nommer par un libellé ou `aria-label`. Tab parcourt les boutons, Entrée ou Espace les active. En mode `disclosure`, Échap ferme le panneau et redonne le focus à son bouton. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/display-settings` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-display-settings` |

## Voir aussi

- [Réglages d’affichage](/fr/guide/accessibility/display-settings/) — rôle et limites du panneau.
- [`SF.displaySettings`](/fr/guide/functions/person/display-settings/) — lire et modifier les préférences depuis un script.
- [Réglages](/fr/smart/navigation/settings/) — menu des réglages du produit, notamment le thème, la langue et la taille du texte.
- [Sélecteur de langue](/fr/smart/navigation/language/)
