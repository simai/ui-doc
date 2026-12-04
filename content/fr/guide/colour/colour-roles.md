---
title: "Rôles des couleurs"
description: "Les rôles de couleur identifient l’usage d’une couleur et l’associent à un ton de palette dans chaque thème."
---

# Rôles des couleurs

Les rôles de couleur spécifient ce qu'une couleur fait et sélectionnez un ton de palette pour chaque thème. Les composants peuvent utiliser le même rôle dans les thèmes clairs et sombres.

## Qu'est-ce qu'un rôle de couleur?

Un rôle **color** est un jeton nommé pour son but, comme l'accent primaire, un fond de zone, un texte sur un fond d'erreur, ou une bordure.

Les composants et les utilitaires utilisent des rôles pour la couleur. Un bouton demande `--sf-primary` et le thème fournit le ton.

Hover, sélection, et états pressés ont des rôles dédiés, y compris `-hover`, `-active`, et `-state-*`. Appliquez-les avec une propriété CSS standard ou utilitaire.

## Rôles, couleurs de premier plan et conteneurs

Chaque accent ou couleur de statut a une **famille de rôles**. Le même motif s'applique aux `primary`, `secondary`, `tertiary`, `success`, `warning`, `error`, et `info`. Le tableau montre la famille `primary`.

| Rôle | Objet | Thème clair | Thème sombre |
|:---|:---|:---|:---|
| `--sf-primary` | Remplir, texte et icônes d'accent solide | Ton 40 | Ton 80 |
| `--sf-primary-hover` / `-active` | Accent au survol ou à l’appui | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | Texte et icônes sur `--sf-primary` | Blanc | Ton 20 |
| `--sf-primary-container` | Fond d'accent subtil | Ton 50 à 12 % | Ton 50 à 24 % |
| `--sf-primary-container-hover` / `-active` | Conteneur au survol ou à l’appui | 16 % / 20 % | 28 % / 32 % |
| `--sf-on-primary-container` | Texte et icônes sur le conteneur | Ton 10 | Ton 90 |
| `--sf-on-primary-container-graphic` | Grands graphiques sur le conteneur | Ton 50 | Ton 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | Couche d'état sur n'importe quelle surface | Ton 50 à 4 / 8 / 12 % | Ton 90 à 4 / 8 / 12 % |
| `--sf-primary-container-strong` | Revêtement accent plus fort | Ton 50 à 24 % | Ton 90 à 24 % |
| `--sf-primary-outline` | Bordure d ' accent | Ton 50 | Ton 60 |

Voici comment utiliser les familles de rôles :

- **Parez le fond et son contenu.** Utilisez `--sf-on-primary` sur `--sf-primary` et `--sf-on-primary-container` sur `--sf-primary-container`. Chaque paire maintient le contraste dans les deux thèmes. Une paire inégalée comme `--sf-on-surface` sur `--sf-primary` peut passer dans un seul thème.
- **Choisissez l'accent.** Utilisez un remplissage d'accent solide pour l'action principale sur un écran. Utilisez un conteneur pour un bouton tonal, un badge d'état ou une ligne sélectionnée.
- ** Les conteneurs sont translucides.** Tone 50 mélanges avec la surface en dessous, de sorte que le conteneur reste visible sur une page blanche, un fond gris, ou un panneau surélevé. Voir [Opacité](/fr/guide/colour/transparency/).
- **Le thème sombre sélectionne ses propres tons.** L'accent solide devient plus clair (ton 80) et le texte sur lui devient plus foncé (ton 20).

Les boutons utilisent les rôles suivants :

| Style bouton | Historique | Texte et icône |
|:---|:---|:---|
| Remplis ( `default` ) | `--sf-primary` | `--sf-on-primary` |
| Tonal ( `tonal` ) | `--sf-primary-container` | `--sf-on-primary-container` |
| Défini ( `outline` ), `ghost` | Transparent | `--sf-primary` |
| Invalide remplie ou tonale | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

Le paramètre `scheme` du composant sélectionne la famille de rôles. Par exemple, `scheme="primary"` utilise la famille primaire et `scheme="on-surface"` utilise des couleurs de contenu neutres. Voir [Paramètres des composants](/fr/guide/components/settings/).

Les swatchs ci-dessous utilisent des variables de la version actuelle. Changez entre les thèmes clairs et sombres dans les paramètres de documentation pour voir chaque fond et son texte changer ensemble.

:::example {label="Paires de couleurs"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primaire</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondaire</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Tertiaire</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Info</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Succès</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Avertissement</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Erreur</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Conteneur de surface</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Surface inversée</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## Rôles d’accentuation

- **Primary** marque l'action la plus importante ou un état sélectionné. Limiter les accents primaires à un ou deux par écran de sorte qu'ils se distinguent.
- **Secondaire** est un parent plus silencieux des éléments primaires pour les éléments répétés tels que les éléments de menu, les onglets et les boutons dans les listes.
- **Tertiaire** contraste avec primaire. Utilisez-le pour distinguer un élément tout en maintenant l'action principale en évidence. Liens visités et fond de code utilisent également tertiaire.

Ensemble, les trois accents distinguent l'action principale (primaire), les actions fréquentes (secondaire) et les cas spéciaux (tertiaire).

L'illustration montre où le primaire et son premier plan, au premier plan, apparaissent dans une interface.

![Bouton principal, onglet sélectionné, et le message de chat de l'utilisateur dans la couleur primaire](/fr/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## Rôles des couleurs d’état

- **Info** transmet des informations.
- **Le succès** indique un résultat positif.
- **Attention** attire l'attention sur une condition qui doit être examinée.
- **Erreur** indique une erreur ou une action destructrice.

Les rôles de statut suivent le même [structure familiale comme accents](#rôles-couleurs-de-premier-plan-et-conteneurs). Ils correspondent aux valeurs `status` `info`, `success`, `warning`, et `error` dans [réglages des composants](/fr/guide/components/settings/). Le statut `neutral` utilise `--sf-neutral`, `--sf-on-neutral`, et `--sf-neutral-container`.

Le [couleur de la marque](/fr/smart/forms/color/#couleur-de-la-marque) modifie les palettes accentuées et neutres. Les palettes statuts utilisent des teintes fixes. Par exemple, `info` utilise le bleu ( `--sf-blue-50` ), de sorte que les messages d'information restent bleus avec n'importe quelle couleur de marque.

Un statut donne une signification. Appliquer le rôle d'erreur de façon cohérente sur la bordure, le texte du message et l'icône afin que les trois apparaissent rouge. Le contrat de cadre vérifie les icônes d'erreur qui utilisent incorrectement le gris neutre.

Ces illustrations montrent la couleur de l'état solide, son conteneur, et sa bordure dans le contexte.

![Message d'erreur, bouton de suppression et bannière d'erreur](/fr/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![Étiquette de réduction, bannière d'avertissement et indicateur de batterie](/fr/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![Statut en ligne, confirmation de paiement et notification de succès](/fr/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## Surfaces et leur contenu

Un **surface** est un fond neutre pour une page, une région ou un panneau. Voir [Surfaces](/fr/guide/colour/surfaces/) pour des conseils sur le choix d'un arrière-plan.

| Rôle | Objet |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | Page et zone adjacente. La page est blanche dans le thème de lumière et utilise le ton le plus sombre dans le thème sombre. |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | Carte, surface surélevée, popup et popup niché. Ces cartes correspondent à la page dans le thème de lumière et deviennent progressivement plus clair dans le thème sombre. |
| `--sf-surface-2` … `--sf-surface-5` | Les étapes neutres utilisées pour construire des surfaces de thèmes sombres. Les composants utilisent les surfaces nommées. |
| `--sf-surface-container` (plus `-hover`, `-active` ) | Fond neutre translucide pour un champ rempli ou un bouton tonal neutre |
| `--sf-surface-inverse` | Surface inverse pour les bouts d'outils et les toasts. L'obscurité dans le thème clair et la lumière dans le thème obscur. |
| `--sf-surface-veil` | Revêtement de lumière en noir ou blanc à 8 %. Utilisez `--sf-scrim-color` derrière une boîte de dialogue ou une feuille. |
| `--sf-on-surface` | Texte et icônes primaires |
| `--sf-on-surface-hover` / `-active` | Texte principal au survol ou à l’appui |
| `--sf-on-surface-variant` | Texte secondaire et icônes utilitaires |
| `--sf-on-surface-container-variant` | Texte secondaire sur `--sf-surface-container`. Les composants avec cet arrière-plan l'appliquent automatiquement. |
| `--sf-on-surface-muted` | Plus faible accent, réservé aux éléments désactivés ou décoratifs |
| `--sf-on-surface-inverse` | Texte sur la surface inverse |

Les rôles se terminant dans `-fixed` (`--sf-on-surface-fixed`, `--sf-surface-inverse-fixed`, et `--sf-on-surface-inverse-fixed` ) gardent la même valeur dans les deux thèmes. Utilisez-les pour des éléments qui maintiennent intentionnellement leur apparence.

**Les niveaux de surface servent à deux fins**.

Une *région d'écran* est fixée lorsque vous configurez la mise en page. ** Plus la région est proche du contenu principal de la page, plus sa surface devrait être proche de la surface de la page.**

| Région | Surface |
|:---|:---|
| Espace de travail | `--sf-surface-page` |
| Panneau de support, comme une liste ou une barre latérale | `--sf-surface-area` |
| Application chrome, comme une barre d'icônes ou un rail de navigation | `--sf-surface-area` avec un diviseur `--sf-outline-variant` |

Dans une région, une carte utilise `--sf-surface-card` et une bordure `--sf-outline-variant`. Donnez une carte nichée seulement une bordure, donc le texte secondaire conserve un contraste suffisant à n'importe quelle profondeur.

L'exemple montre trois régions, des cartes sur la page et un menu au-dessus d'elles.

:::example {id="guide/fundamentals/surfaces" label="Surfaces dans une disposition"}
:::

Dans le thème sombre, la page utilise le ton le plus sombre. La zone adjacente est une étape plus claire, et les surfaces au-dessus de la page deviennent plus claires avec l'élévation.

*L'élévation* change avec l'état, par exemple lorsqu'un menu ou une boîte de dialogue s'ouvre. Chaque niveau paire un [surface avec une ombre](/fr/guide/colour/elevation/). Le thème sombre utilise `--sf-surface-2` à travers `--sf-surface-5` pour construire ces surfaces. Assignez des surfaces nommées pour les régions d'écran.

![Page arrière plan, fiche produit, clavier et liste de résultats montrant les rôles de surface](/fr/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**Trois niveaux d'accent sur le texte.** Utilisez `on-surface` pour le contenu primaire, `variant` pour les informations de support, et `muted` pour le contenu désactivé ou purement décoratif. Vers 3,2:1 dans le thème lumineux et 2,9:1 dans le thème sombre, `muted` n'a pas de contraste suffisant pour le texte ou les graphiques significatifs. Le contrat vérifie que les étiquettes, les conseils, les marqueurs de place et les icônes l'évitent. Les utilitaires de couleur de texte sont `color-on-surface` et `color-on-surface-variant`. Voir [Couleur du texte](/fr/utilities/text-formatting/text-color/).

** Texte secondaire sur un conteneur.** Dans le thème sombre, le `--sf-surface-container` translucide est plus léger que la surface sous lui, donc le texte secondaire ordinaire tombe sous 4,5:1. Utiliser `--sf-on-surface-container-variant`. Tags, avatars initiaux, notifications, accordions, entrées, keycaps, toasts et autres composants avec ce fond définissent automatiquement le rôle. À l'intérieur d'eux, `var(--sf-on-surface-variant)` résout déjà à la valeur correcte. L'utilitaire `bg-surface-container` définit le rôle de la même manière que `bg-surface-card` et `bg-surface-popup`. Dans CSS personnalisé, surpasser le rôle comme vous le feriez sur une surface surélevée:

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### Papier et fond en retrait

Utilisez ces rôles pour afficher un document à l'intérieur de l'interface, comme un courriel, une page ou une disposition d'impression.

| Rôle | Thème clair | Thème sombre | Objet |
|:---|:---|:---|:---|
| `--sf-paper` | Blanc | Blanc | Feuille sur laquelle le document figure |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | Texte de l’interface affiché sur la feuille, hors du document |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | Zone encastrée autour d'une toile ou d'une feuille |
| `--sf-paper-primary` | `primary-40` | `primary-40` | Sélection et autres annotations de l'éditeur sur la feuille |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | Contour au survol sur la feuille |
| `--sf-paper-hover` | `primary-50` à 4 % | `primary-50` à 4 % | Mettre en évidence le bloc sous le pointeur |
| `--sf-paper-select` | `primary-50` à 8 % | `primary-50` à 8 % | Mettre en évidence le bloc sélectionné |

** Le papier garde sa couleur dans les différents thèmes.** Les couleurs du document sont conçues pour le papier blanc, de sorte que la feuille reste blanche et le texte reste sombre. La paire `--sf-on-paper` et `--sf-paper` donne 17,2:1 dans les deux thèmes. Garder les contrôles d'interface sur les surfaces de l'interface et utiliser `--sf-on-surface` pour le texte d'interface.

**Le fond autour de la feuille semble en retrait.** Dans le thème clair, il se trouve à un niveau en dessous de `--sf-surface-area`, et `--sf-shadow-raised` sépare la feuille blanche de lui. Dans le thème sombre, la zone en retrait utilise le ton le plus sombre , de sorte que la feuille se distingue par son propre . Texte dans la zone en retrait, comme une étiquette de largeur d'aperçu , utilise `--sf-on-surface` et `--sf-on-surface-variant`.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="Aperçu des courriels" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**Les annotations de l'éditeur sur papier utilisent des couleurs de thèmes clairs.** Un bord de sélection, un contour hover ou un surlignement doit rester visible sur la feuille blanche même lorsque l'éditeur utilise le thème sombre. Quatre rôles d'annotation `--sf-paper-*` conservent leurs valeurs de thèmes lumineux. Sur papier, `--sf-paper-primary` donne 6,5:1 et `--sf-paper-outline` dépasse 3:1. Ces rôles fonctionnent n'importe où, y compris une couche de page hôte au-dessus d'un `iframe`. Dans la feuille, `class="theme-light"` définit chaque rôle à sa valeur de thèmes lumineux, y compris les rôles de contrôle.

```js
// La couverture de la page hôte met en évidence le bloc sélectionné sur la toile.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## Rôles interactifs

Choisissez un rôle d'état selon que l'élément a son propre remplissage.

**Pour un élément rempli**, modifier le ton de remplissage de `--sf-primary` à `--sf-primary-hover` au survol et `--sf-primary-active` sur la presse. Pour un conteneur, utiliser `--sf-primary-container`, `--sf-primary-container-hover`, et `--sf-primary-container-active`.

**Pour un élément sans remplissage**, comme un élément de menu, une ligne de table ou un bouton délimité, placez une couche d'état translucide sur sa surface.

| Rôle | État |
|:---|:---|
| `--sf-{role}-state-hover` | Survol |
| `--sf-{role}-state-select` | Item marqué dans un ensemble, tel qu'une ligne vérifiée ou un élément étant traîné |
| `--sf-{role}-state-active` | Appuyée |

La couche translucide fonctionne sur n'importe quelle surface sous-jacente. Pour les éléments neutres, utilisez `--sf-surface-state-*`. Les éléments sélectionnés et actuels tels que les éléments de menu, les onglets de pilule et les puces utilisent `--sf-primary-container` avec le texte `--sf-on-primary-container` entre les composants. Voir [Éléments sélectionnés et courants](/fr/guide/colour/surfaces/#éléments-sélectionnés-et-courants).

## Bordures

Les bordures neutres remplissent **deux rôles distincts**.

- ** `--sf-outline` ** marque un contrôle dont l'utilisateur a besoin pour **loquer**, comme une entrée, une zone de texte, sélectionner, cocher, bouton radio, commutateur, ou bouton délimité. Il doit maintenir un rapport de contraste **3:1** contre sa surface. Voir [Contraste](/fr/guide/colour/contrast/).
- ** `--sf-outline-variant` ** décrit une **région** ou divise son contenu, comme dans un panneau, une carte, une table ou une rangée. Son contraste subtil (environ 1,3:1 et 1,9:1) est suffisant pour diviser l'espace mais trop bas pour une limite de contrôle.

Hover utilise `--sf-primary`, focus utilise l'anneau `--sf-focus`, les erreurs utilisent `--sf-error`, et les bordures désactivées utilisent `--sf-outline-disabled`. Voir [Thème](/fr/guide/size-and-type/focus/). L'exemple suivant montre les règles de champ d'entrée :

```css
--sf-input-field--border-color: var(--sf-outline);          /* au repos */
--sf-input-field--border-color: var(--sf-primary);          /* survol */
--sf-input-field--border-color: var(--sf-error);            /* erreur */
--sf-input-field--border-color: var(--sf-outline-disabled);  /* désactivé */
```

Les bordures colorées comme `--sf-primary-outline` et `--sf-error-outline` suivent le motif `--sf-{role}-outline`. Ils utilisent le ton 50 dans le thème de lumière et 60 dans le thème sombre.

Les commandes remplies, comme les boutons tonaux et les entrées remplies, utilisent l'étiquette de remplissage, l'étiquette persistante et l'état pour identifier la commande.

Les limites de contrôle atteignent le seuil de 3:1 avec 3,1:1 dans le thème de lumière et 4,1:1 dans le thème de noir. Pour augmenter le contraste pour tous les contrôles, définissez le rôle partagé dans votre projet CSS:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## État désactivé

| Rôle | Objet |
|:---|:---|
| `--sf-surface-disabled` | Remplir l'élément désactivé |
| `--sf-on-surface-disabled` | Texte et icône désactivés |
| `--sf-outline-disabled` | Bordure désactivée |

Lorsqu'un contrôle devient désactivé, remplacer tout remplissage ( `primary`, `primary-container` ) par `surface-disabled`, tout premier plan ( `on-primary`, `on-primary-container` ) par `on-surface-disabled`, et toute bordure avec `outline-disabled`.

Appliquer ces règles:

1. **Disabled a priorité sur cochée ou allumée.** Une case à cocher, un bouton radio sélectionné ou un commutateur en position initiale utilise normalement les couleurs désactivées lorsque l'utilisateur ne peut plus changer la valeur, de sorte qu'un contrôle verrouillé est visiblement distinct d'un contrôle interactif.
2. **Utilisez `--sf-surface-disabled` pour le remplissage.** Sa 12 % d'opacité est suffisante pour le fond mais trop bas pour le texte. Utilisez `--sf-on-surface-disabled` pour l'étiquette et le symbole.
3. **Conserver la bordure désactivée visible.** Réduire son accent tout en préservant la forme de la commande.

![Bouton catalogue non disponible, ligne de panier désactivée et bouton de formulaire inactif](/fr/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

WCAG exempte les commandes désactivées des exigences de contraste. Le framework maintient les étiquettes désactivées lisibles à environ 3,1:1 dans le thème de lumière et 4,1:1 dans le thème sombre. Cela maintient également la marque visible dans une case à cocher verrouillée afin que les utilisateurs puissent lire sa valeur.

## Rôles des couleurs utilitaires

- **Link** utilise `--sf-link` avec `-hover`, `-active`, et `-visited` états. Liens utilisent des tons primaires et des liens visités utilisent tertiaire.
- **Focus** utilise `--sf-focus` pour l'indicateur de focus. L'anneau suit la palette primaire, en utilisant `--sf-primary-50` dans le thème clair et `--sf-primary-90` dans le thème sombre. Il utilise une couleur solide pour maintenir le contraste 3:1 requis. Voir [Thème](/fr/guide/size-and-type/focus/) pour la largeur de l'anneau, offset, et les règles de dessin.
- **Mark** utilise `--sf-mark` pour mettre en évidence un fragment de texte, comme un match de recherche ou une annotation. Il utilise le jaune translucide à 24 % d'opacité, avec le ton 50 dans le thème de lumière et le ton 90 dans le thème obscur.
- **Code** utilise `--sf-code`, un ton tertiaire translucide, pour le fond d'un fragment de code.

![Anneau de focalisation sur un champ de formulaire et correspondances de recherche surlignées en texte et résultats](/fr/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## Trois rôles pour les couleurs d’icônes

Une icône et son texte adjacent sont lus ensemble. Associez l'accent de l'icône au texte avec l'un de ces rôles :

| Rôle | Quand les utiliser |
|:---|:---|
| `--sf-on-surface` | L'icône transmet le sens à côté du texte dans un titre, un élément de menu ou un bouton d'action. |
| `--sf-on-surface-variant` | L'icône prend en charge une action utilitaire, comme le glissement, la fermeture, l'ouverture des paramètres, l'affichage d'un indice ou le tri d'une colonne. |
| `--sf-on-surface-disabled` | L'élément est désactivé. |

À l'intérieur d'un contrôle coloré, utilisez la couleur de texte du contrôle pour son icône, comme `--sf-on-primary` dans un bouton rempli ou `--sf-error` dans un champ avec une erreur. Pour un accent ou une icône de statut en dehors d'un contrôle, utilisez le rôle d'accent solide ou de statut, comme `--sf-primary` ou `--sf-error`.

Évitez les rôles suivants pour les icônes significatives :

- `--sf-on-surface-muted` a trop peu de contraste pour des graphismes significatifs.
- `--sf-outline`, `--sf-outline-variant`, et `--sf-outline-disabled` définissent les bordures. En les utilisant pour les icônes, les icônes changeront chaque fois qu'un thème ajuste ses bordures.

Par défaut, une icône hérite de `currentColor`, la couleur du texte environnant. Dans le balisage du projet, appliquez un utilitaire de couleur à l'icône ou à un ancêtre :

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

La règle des icônes vit dans `sf.base`, de sorte que les utilitaires `color-*` peuvent la remplacer directement sur l'icône. Les composants passent la couleur des icônes à travers la variable interne `--sf-icon--color`. Utilisez les utilitaires publics dans les styles de projet.

### Logos et SVG intégrés

Pour un logo ou une marque monocolore dans un en-tête, appliquez les utilitaires `fill-*` et `stroke-*` directement sur le `<svg>` ou ses parties. Par exemple, utilisez `fill-primary` pour une marque d'accent et `fill-on-surface` pour une marque neutre. La marque suit ensuite le thème. Voir [Couleur de remplissage](/fr/utilities/svg/svg-fill-color/).

```html
<a href="/" aria-label="Sommaire">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Alternativement, configurez `fill="currentColor"` ou `stroke="currentColor"` dans le SVG et appliquez un utilitaire `color-*` à la marque ou à son lien de fermeture. La marque hérite de la couleur du texte.

Gardez les couleurs de marque d'un logo multicolore et vérifiez son contraste sur la surface dans les deux thèmes. Utilisez le [Utilitaires de remplissage de marque](/fr/utilities/svg/svg-fill-brand/) pour les logos des médias sociaux.

## Voir aussi

- [Opacité](/fr/guide/colour/transparency/) énumère les étapes d'opacité pour les rôles.
- [Toutes les variables](/fr/guide/colour/all-tokens/) énumère les valeurs des rôles dans les deux thèmes.
- [Contraste](/fr/guide/colour/contrast/) couvre le contraste des rôles.
- [Thème](/fr/guide/size-and-type/focus/) décrit l'indicateur de focus.
- [Paramètres des composants](/fr/guide/components/settings/) documents `scheme` et `status`.
