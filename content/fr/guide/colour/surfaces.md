---
title: "Surfaces"
description: "Choisissez des fonds pour les pages, les régions, les cartes, les popups et les infobulles. Appliquez des calques translucides pour les contrôles, l'interaction, la sélection et le statut."
---

# Surfaces

Choisissez un arrière-plan selon où l'élément apparaît : sur la page, à côté du contenu principal, sur une carte, ou dans un popup. Chaque rôle de surface s'adapte aux modes clairs et sombres et à la couleur du thème. Le contrôle remplit, survole les points forts, les états désactivés et les arrière-plans modaux sont translucides afin qu'ils puissent s'asseoir sur différentes surfaces.

Utiliser deux règles :

- **Donner à la surface un fond opaque** en utilisant l'un des cinq rôles de placement.
- ** Utiliser une couche translucide sur la surface**, à une étape de la [Échelle d'opacité](/fr/guide/colour/transparency/).

Les composants du framework utilisent ces rôles pour leurs arrière-plans. Utilisez-les aussi pour les composants du projet : le placement détermine le fond, la couleur du texte et l'ombre.

## Cinq emplacements de surface

| Déplacement | Rôle | Classe utilitaire | Exemples | Ombre |
|:---|:---|:---|:---|:---|
| Page | `--sf-surface-page` | `bg-surface-page` | Contenu principal, espace de travail, colonne de contenu du tiroir | Aucun |
| Région | `--sf-surface-area` | `bg-surface-area` | Barre latérale, liste à côté d'un espace de travail, rail de navigation, pied de page | Utiliser une ligne au bord. |
| Carte | `--sf-surface-card` | `bg-surface-card` | Carte, tuile ou panneau dans le flux de la page | Une bordure au repos. Utilisez `--sf-shadow-raised` sur hover pour une carte interactive. |
| Popup | `--sf-surface-popup` | `bg-surface-popup` | Menu, menu déroulant, popover, calendrier, notification, dialogue ou tiroir superposé | `--sf-shadow-overlay`, ou `--sf-shadow-modal` pour un mode |
| Inverse | `--sf-surface-inverse` | `bg-surface-inverse` | Infobulle courte ou pastille sombre sur une page claire | Aucun |

Utilisez `--sf-on-surface` pour le texte primaire et `--sf-on-surface-variant` pour le texte secondaire. Utilisez `--sf-on-surface-inverse` sur une surface inverse.

Deux variantes affiner ces placements. **Le point de remontée** ( `--sf-surface-raised` ) est pour une carte en suspension, un segment sélectionné ou un pouce de glissement. **Le point de remontée** ( `--sf-surface-popup-nested` ) est pour un sous-menu ouvert à partir d'un autre menu. En mode sombre, chaque niveau au-dessus de la page est plus léger que celui au-dessous. En mode clair, ces surfaces correspondent à la page, avec des ombres et des bordures qui distinguent les niveaux.

Comparez les cinq placements dans les deux thèmes : une région contenant une liste de sections, une page avec une carte, un menu et un tooltip.

:::example {id="guide/colour/surfaces-places" label="Cinq emplacements de surface"}
:::

En mode clair, la page, la carte et le popup sont tous blancs. Leurs bords et leurs ombres `--sf-outline-variant` les distinguent. En mode sombre, les ombres sont moins visibles, donc un fond plus léger indique un niveau supérieur. Utilisez ** l'arrière-plan et l'ombre pour ce niveau**. Voir [Surfaces et ombres](/fr/guide/colour/elevation/).

### Erreurs courantes

- En utilisant une étape de palette comme `--sf-surface-2` par `--sf-surface-5` ou `--sf-neutral-95` directement. Une étape ne porte pas d'informations de placement et peut donner le mauvais résultat dans un autre thème.
- Donner une carte nichée à l'intérieur d'une carte un autre remplissage. Utilisez un bord `--sf-outline-variant` et laissez le fond du parent montrer.
- Utilisation d'une surface popup pour un petit infobulles. Utilisez une surface inverse. Si le contenu comprend des boutons ou des liens, utilisez un popover.

## Couches translucides au-dessus d'une surface

Un calque translucide permet d'afficher la couleur sous-jacente. Le même rôle peut donc fonctionner sur une page, une carte ou un menu contextuel.

| Couche | Étapes d'opacité | Rôles | Exemples |
|:---|:---|:---|:---|
| Remplissement de la commande | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | Champ rempli, bouton tonal neutre, étiquette |
| Calque d'état | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | Passez, sélectionnez dans un ensemble ou appuyez sur un élément non rempli tel qu'un élément de menu ou une ligne de table |
| Désactivé | 12 pour le remplissage, 80 / 48 pour le texte | `--sf-surface-disabled`, `--sf-on-surface-disabled` | Fond et texte d’un contrôle désactivé |
| Voile d’assombrissement | 64 | `--sf-scrim-color` | Page derrière une boîte de dialogue ou un tiroir modal |
| Verre sur supports | 48 / 64 / 80 | `--sf-surface-media`, `-hover`, `-active`. Classe: `sf-surface-media`. | Légendes et boutons sur les images ou la vidéo |

Par exemple, un élément de menu rempli gagne un calque de hover lorsque le pointeur se déplace sur lui. Pour le texte secondaire sur un calque de remplissage ou sous un calque d'état, utilisez `--sf-on-surface-container-variant`. `--sf-on-surface-variant` ordinaire sur une carte sombre sous un calque peut tomber sous 4,5:1. Voir [Contraste](/fr/guide/colour/contrast/).

:::example {id="guide/colour/surfaces-layers" label="Couches d'état sur trois surfaces"}
:::

Les mêmes étapes s'appliquent à tous les emplacements et thèmes. Le neutre sous-jacent change de gris dans le thème de lumière à presque blanc dans le thème sombre. Cela maintient les lignes sous-estimées de la même manière sur une page, une carte et un menu.

### Voile d’assombrissement et effet de verre

Une boîte de dialogue modale ou un tiroir empêche l'interaction avec la page derrière elle. Couvrir cette page avec le **voile d’assombrissement**, `--sf-scrim-color`, noir à 64 % opacité dans les deux thèmes. L'utilitaire est `bg-scrim`. Placer la boîte de dialogue au-dessus du scrim sur une surface popup avec `--sf-shadow-modal`.

Pour les sous-titres et les boutons sur une photographie, utilisez **glass**. La classe `sf-surface-media` fournit un fond noir flou à 48 % opacité, texte blanc, et ses propres couches d'état. La photographie reste la même dans les différents thèmes, ainsi le verre le fait aussi.

:::example {id="guide/colour/surfaces-scrim-glass" label="Voile d’assombrissement et effet de verre"}
:::

Utilisez le même voile d’assombrissement pour les boîtes de dialogue, les tiroirs, le menu d'en-tête mobile et les boîtes de dialogue de recherche. Le `--sf-surface-veil` léger (8 %) est à l’atténuation du contenu et est inapproprié comme fond modal.

## Éléments sélectionnés et courants

Utilisez ** `--sf-primary-container` ** avec le texte `--sf-on-primary-container` pour marquer la section actuelle d'une liste, l'élément de menu sélectionné, l'onglet pilule, la puce sélectionnée ou le jour du calendrier sélectionné. Le rôle suit la couleur du thème et reste visible sur toute la page, la région, la carte et les surfaces contextuelles.

Le silencieux `--sf-surface-state-select` (8 %) marque les éléments qu'un utilisateur a choisis dans un ensemble, comme une ligne cochée ou un élément qui est traîné. La distinction entre un remplissage sélectionné et un remplissage hover est moins prononcée en mode sombre. Donnez à l'élément de navigation actuel un second signal tel que le texte en gras, une barre ou un cocheur.

## Couleurs de l'état et des accents

Les sept rôles `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, et `error` partagent le même motif :

| Intensité | Historique | Texte | Bordure | États |
|:---|:---|:---|:---|:---|
| subtile | `--sf-{role}-container` (plus `-hover`, `-active` ) | `--sf-on-{role}-container` | `--sf-{role}-outline` | `--sf-{role}-state-hover`, `-select`, `-active` |
| Forte | `--sf-{role}` (plus `-hover`, `-active` ) | `--sf-on-{role}` | — | — |

Un fond de couleur subtil est également une surface. Les contrôles sur elle utilisent sa famille de couleurs: `--sf-{role}-outline` pour la bordure, `--sf-on-{role}-container` pour le texte, et `--sf-{role}-state-hover` pour le hover. Une bordure gris neutre peut perdre le contraste sur un conteneur teinté. La bordure spécifique au rôle le conserve.

:::example {id="guide/colour/surfaces-colour" label="Couleurs de l'état et des accents"}
:::

## Adapter les découpes à leur surface

Certains détails ressemblent à des découpes parce qu'ils utilisent la couleur sous eux. Des exemples incluent l'anneau autour d'un badge ou indicateur en ligne, l'écart entre les avatars chevauchants, l'espace autour d'un curseur d’un interrupteur, et le fond d'un cadre de table. Ces parties lisent ** `--sf-surface-place` **, qui par défaut à la page. Les utilitaires `bg-surface-page`, `bg-surface-area`, `bg-surface-card`, `bg-surface-popup`, et `bg-surface-popup-nested` chacun définissent cette variable, de même que `bg-{role}`, `bg-{role}-container`, et les composants popup du framework.

Cet exemple dessine trois cercles qui se chevauchent avec une bordure `3px solid var(--sf-surface-place)`. Sur chaque surface la bordure correspond à l'arrière-plan, créant un écart entre les cercles.

:::example {id="guide/colour/surfaces-place-cutout" label="Les découpes reprennent la couleur du fond"}
:::

Un composant de projet qui établit son propre fond déclare également sa couleur de surface :

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## Fonds des composants

Les composants suivent la même règle que les pages : choisissez une surface opaque pour le placement, puis appliquez des couches translucides sur elle. Cela permet au même champ, étiquette ou bouton de travailler dans une barre latérale, sur une page ou une carte, et à l'intérieur d'une fenêtre sans configuration supplémentaire.

| Composante ou état | Historique | Détails |
|:---|:---|:---|
| Champ à bordure, bouton de liste déroulante, zone de texte | Transparent | Le contour définit la forme, et le placement fournit le fond. |
| Champ rempli | `--sf-surface-container`, ou `--sf-surface-container-hover` sur le volant | Le remplissage translucide s'adapte à la surface. |
| Voie de contrôle segmentée, voie de progression, squelette | Remplir le contenant | S'adapte à la surface. |
| Indicateur de segment sélectionné | Surface levée avec ombre en mode clair, `--sf-surface-container-active` sur la piste en mode sombre | L’indicateur reste plus clair que la piste. |
| Tag, bouton tonal, badge | Remplir le contenant ou remplir un état subtil pour une variante d'état | — |
| onglet de pilule sélectionné, bouton appuyé, élément de liste sélectionné | `--sf-primary-container` | Rôle de sélection partagé. |
| Item de menu de navigation actuel | Plus fort `--sf-primary-container-active` et une étiquette semi-audace | Se distingue du panneau et de son état de survol. |
| Élément de menu ou ligne de liste au survol | `--sf-surface-state-select` | Visible sur chaque surface et plus calme que la sélection. |
| Alternance des lignes d’un tableau ou survol d’une ligne | `--sf-surface-state-hover`. Une ligne vérifiée utilise `--sf-surface-state-select`. | — |
| Case à cocher, interrupteur ou bouton radio | `--sf-surface-place` | La découpe correspond à son arrière-plan. |
| Code, accordion, message neutre, inscription dans une carte | Remplir le contenant | Un rôle pour le contenu intégré. |
| Carte | Surface de carte. Dans une carte ou une boîte de dialogue, utilisez uniquement un bord `--sf-outline-variant`. | Nidification n'a pas besoin de fond supplémentaire. |
| Ouvrir la liste, menu, popover, notification, boîte de dialogue | `--sf-surface-popup` | — |
| Liste ou menu ouvert à partir d'une boîte de dialogue ou menu | `--sf-surface-popup-nested` | En thème sombre, la surface est plus claire que celle du parent. |
| Conseil d'outils court | `--sf-surface-inverse` | — |
| Élément désactivé | `--sf-surface-disabled` | — |

### Inserts à l'intérieur des cartes

Un total, un groupe de champs liés, ou un ensemble de conditions peuvent partager une entrée dans une carte. Utilisez `--sf-surface-container` avec `--sf-radius--ui`. La teinte neutre subtile distingue l'entrée de la carte dans l'un ou l'autre thème. Utilisez les champs décrits à l'intérieur de celle-ci afin que leurs limites restent visibles. Un remplissage de région solide peut disparaître dans une barre latérale ou ressembler à une profonde enfouissement sur une carte sombre.

### Sur une surface colorée

Un fond de couleur subtil comme `bg-primary-container` adapte le conteneur remplit et les couches d'état à sa propre teinte. Un champ rempli, une étiquette ou une piste segmentée apparaît dans la même teinte à une opacité supérieure. Un fond de couleur solide comme un en-tête `bg-primary` adapte également les rôles neutres et accentués. Les boutons remplis, les boîtes cochées et les interrupteurs actifs utilisent la couleur de l'avant-plan de la surface, produisant par exemple un bouton blanc sur un en-tête bleu. Une carte, menu ou notification opaque à l'intérieur de la zone colorée restaure la couleur du texte du thème habituelle.

### Densité

La densité compacte change de dimensions. Les couleurs de fond des composants restent les mêmes à la densité normale et compacte.

## Choisissez un arrière-plan

1. **Contenu principal:** utiliser `--sf-surface-page`.
2. **Colonne à côté du contenu**, comme une liste, une zone de navigation ou un rail : utilisez `--sf-surface-area` avec un diviseur `--sf-outline-variant`.
3. **Bloc indépendant dans le flux de page:** utiliser `--sf-surface-card` avec un bord `--sf-outline-variant`. Ajoutez une ombre pour un lien de carte plané.
4. **Contexte temporaire:** utilisez `--sf-surface-popup` avec `--sf-shadow-overlay`. Pour une boîte de dialogue ou un tiroir modal, utilisez `--sf-shadow-modal` et le fond `--sf-scrim-color`.
5. **Short tooltip:** utiliser `--sf-surface-inverse`.
6. **Rétroaction de contrôle ou de pointeur :** utiliser un remplissage de contrôle translucide, un état de la couche ou un rôle désactivé sur la surface.
7. **Sélectionné ou courant:** utiliser `--sf-primary-container`.
8. **Message Status :** utiliser un arrière-plan `--sf-{role}-container` subtil avec des commandes dans la famille de couleurs du même rôle.

Si aucun de ces placements n'est adapté, demandez un placement à l'équipe de cadre avant d'introduire une nouvelle nuance.

## Noms

Les rôles d'arrière-plan utilisent le motif **role, variante, état**. Les noms décrivent le but plutôt qu'une étape de l'échelle numérotée.

| Partie | Exemples |
|:---|:---|
| Rôle de placement | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| Variante | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| État | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| Bordure dans la teinte du rôle | `--sf-primary-outline`, `--sf-error-outline` |

Les anciens noms restent disponibles comme alias jusqu’au 1ᵉʳ janvier 2027. Cela comprend les niveaux numérotés comme `surface-0`, les classes d’élévation, les suffixes `-transparent-*`, `outline-{role}` et `disable`. Remplacez `elevation-N` par deux classes, une pour la surface et une pour l’ombre. Voir [Nouveaux noms d'ombre](/fr/guide/connection/updating/#nouveaux-noms-des-ombres) et [nom des variables anciennes](/fr/guide/connection/updating/#anciens-noms-de-variables), établi à partir du journal des modifications.

## Voir aussi

- [Surfaces et ombres](/fr/guide/colour/elevation/) — ombres par positionnement et scrums modaux.
- [Transparence](/fr/guide/colour/transparency/) — étapes d'opacité et les trois familles.
- [Rôles des couleurs](/fr/guide/colour/colour-roles/) — rôles disponibles et leurs finalités.
- [Contraste](/fr/guide/colour/contrast/) — seuils et mesures pour le texte secondaire.
- [Couleur de fond](/fr/utilities/background/background-color/) — la référence de l'utilitaire `bg-*`.
