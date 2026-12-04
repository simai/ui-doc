---
title: "Bouton de fermeture"
description: "Une croix pour fermer une fenêtre, un panneau ou un message."
---

# Bouton de fermeture

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Le même bouton « Fermer » convient aux fenêtres, aux panneaux latéraux, aux notifications, aux bandeaux, aux étiquettes, aux champs à effacer et aux visionneuses. `<sf-button-close>` est un véritable bouton : il reçoit le focus au clavier et s’active avec `Enter` ou Espace. Son nom par défaut est « Fermer » dans la langue de la page. La page écoute son événement `click`. Le trait de la croix mesure toujours 2 px et reste lisible même sur les petits boutons.

Équivalent CSS pour un balisage statique sans JavaScript : [Bouton de fermeture](/fr/components/actions/close/).

## Exemple

:::example {id="smart-components/close/overview" label="Bouton de fermeture" preview=inline}
:::

```html
<!-- fenêtres, panneaux, notifications et bandeaux -->
<sf-button-close aria-label="Fermer la notification"></sf-button-close>
<!-- étiquettes, effacement d’un champ et retrait d’un élément dans une ligne -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="Effacer la recherche"></sf-button-close>
<!-- sur une photo ou une vidéo -->
<sf-button-close appearance="media" size="1" aria-label="Fermer la visionneuse"></sf-button-close>
```

## Quand l’utiliser

- **Pour fermer une fenêtre, un panneau ou un message, ou retirer une étiquette**, utilisez `<sf-button-close aria-label="…">`. Il fournit le bouton et une croix de la taille appropriée.
- **L’ancien balisage avec une croix dans un bouton personnalisé** (`<button class="sf-icon-button …"><sf-button-close>`) fonctionne toujours. Le composant fournit uniquement la croix, tandis que le bouton englobant porte le nom et déclenche l’action. Pour migrer, utilisez directement le composant : `<sf-button-close aria-label="…">`.
- **Suppression de données.** La croix ferme ou masque un élément. Pour supprimer des données, utilisez un bouton avec une icône de corbeille.

## Apparence

### Style

`appearance` • valeur par défaut : `ghost` • [référence](#attributs)

| Style | Aspect | Cas d’utilisation |
|:---|:---|:---|
| `ghost` | croix de la couleur du texte environnant, avec un fond au survol | fenêtres, panneaux, notifications et cartes |
| `plain` | sans fond : la croix s’assombrit au survol et un anneau l’entoure au focus | étiquettes, effacement d’un champ et retrait d’un élément dans une ligne |
| `media` | cercle sombre semi-transparent et croix blanche dans les deux thèmes | sur une photo ou une vidéo |

`radius="rounded"` donne au fond du style `ghost` la même forme circulaire que celle des boutons à icône ronds adjacents. Sur une bande ou un bandeau coloré, `backdrop="color"` reprend la couleur du texte pour la croix.

:::example {id="smart-components/close/appearance" label="ghost, plain et media" preview=inline}
:::

### Taille

`size` • valeur par défaut : `1/3` • [référence](#attributs)

Les tailles suivent l’échelle des contrôles. `1/3`, `1/2`, `1`, `2` et `3` correspondent respectivement à 28, 32, 40, 48 et 56 px sur ordinateur, et à 24, 28, 36, 44 et 52 px sur téléphone, selon la même échelle que `sf-button-icon` pour la taille et `sf-button` pour la hauteur. La valeur par défaut, `1/3`, donne 28 px sur ordinateur. À côté de boutons de taille `1`, utilisez `size="1"`.

:::example {id="smart-components/close/sizes" label="Tailles" preview=inline}
:::

`height` règle la hauteur indépendamment de la taille : `low`, `default`, `high` et `highest`, comme pour `sf-button`. Le bouton reste carré et la croix conserve ses dimensions. Avec `<sf-button-close height="low">` et sans `size`, le bouton mesure 32 px, ou 28 px dans une zone compacte et sur téléphone, comme pour la fermeture d’une notification.

## Accessibilité

`<sf-button-close>` est un bouton dans l’ordre de tabulation (`Tab`). Activez-le avec `Enter` ou Espace. Sans `aria-label`, son nom est « Fermer » dans la langue de la page. Si plusieurs boutons ferment des éléments différents, précisez leur cible, par exemple « Fermer la notification ». `disabled` désactive la croix dans tous les styles.

À l’intérieur d’un bouton HTML natif, le composant sert uniquement d’icône. Il est masqué aux lecteurs d’écran et ne reçoit pas le focus. Le bouton englobant fournit le nom accessible et gère l’activation.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Taille du bouton sur l’échelle des contrôles. Son cadre suit les mêmes dimensions qu’un bouton à icône : 1/3, 1/2, 1, 2 et 3 donnent respectivement 28, 32, 40, 48 et 56 px sur ordinateur, ou 24, 28, 36, 44 et 52 px sur téléphone. La croix suit le pas correspondant. Les valeurs 1/4 et 4 à 7 règlent uniquement la croix ; le bouton adopte le pas disponible le plus proche. Le trait mesure toujours 2 px. |
| `height` | chaîne de caractères | `default` | `low`, `default`, `high`, `highest` | Hauteur du bouton, comme pour sf-button et sf-button-icon. L’attribut size détermine la taille de la croix et le pas du cadre. L’attribut height sélectionne une hauteur de cadre à ce pas selon la densité : low, default, high ou highest. Le cadre reste carré et la croix conserve sa taille. Au pas 1, les hauteurs sont de 32/40/48/56 px sur ordinateur et de 28/36/44/52 px sur téléphone. Sans size, height part du pas 1, abaissé dans une zone compacte. Ainsi `<sf-button-close height="low">` donne 32 px, ou 28 px dans une zone compacte et sur téléphone : c’est le cas de la fermeture d’une notification. Une taille explicite diminue également dans une zone compacte ; data-sf-density=&quot;normal&quot; rétablit le pas normal. Sans size ni height, le pas reste 1/3. Dans un bouton englobant, seule la croix apparaît et height est sans effet. Toute valeur inconnue équivaut à default. |
| `appearance` | chaîne de caractères | `ghost` | `ghost`, `plain`, `media` | Style de la croix (C14). `ghost`, le style par défaut, reprend la couleur du texte environnant ; au survol et à l’appui, un fond de la forme définie par `radius` apparaît. `plain` n’a pas de fond : la croix s’assombrit au survol et un anneau l’entoure au focus. Utilisez-le pour les étiquettes, l’effacement d’un champ ou le retrait d’un élément dans une ligne. `media` superpose un cercle sombre semi-transparent et une croix blanche aux photos et vidéos, dans les deux thèmes. |
| `radius` | chaîne de caractères | `default` | `default`, `rounded` | Forme du fond pour le style `ghost`, à accorder avec les boutons à icône adjacents : `default` pour un carré arrondi, `rounded` pour un cercle. `plain` n’a pas de fond et `media` est toujours circulaire. |
| `scheme` | chaîne de caractères | `on-surface` | `on-surface`, `on-surface-variant` | Couleur de la croix : celle du texte ou une nuance plus discrète, qui passe à `on-surface` au survol. Avec `media`, elle reste blanche. |
| `backdrop` | chaîne de caractères | `surface` | `surface`, `color` | Support de la croix. `surface`, par défaut, convient aux pages, cartes et fenêtres. Sur une bande ou un bandeau coloré, `color` reprend la couleur du texte pour la croix et cette même couleur aux niveaux d’état 8 et 12 pour le fond. |
| `disabled` | oui/non | non | — | Désactive le bouton, retire son fond et applique à la croix la couleur de l’état désactivé. La touche Tab ignore le bouton. |
| `aria-label` | chaîne de caractères | vide | — | — |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Le composant ne définit pas d’événements spécifiques. Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-button-close>`, contrat `smart.button-close`, version `1.4.7` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran l’annoncent comme un bouton. Indiquez de préférence un libellé ou `aria-label`. Commandes au clavier : `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-close` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-close` |

## Voir aussi

- [Boutons à icône](/fr/smart/actions/icon-buttons/) — autres actions représentées par une icône.
- [Boîte de dialogue modale](/fr/smart/overlays/modal/) — fenêtre avec son propre bouton de fermeture.
- [Fermeture avec des classes CSS](/fr/components/actions/close/) — la même croix dans un balisage statique.
- Recettes : [« Écran d’accueil et promotion »](/fr/recipes/decorate/hero-and-promo/)
