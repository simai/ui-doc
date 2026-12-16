---
title: "Indicateur de focus"
description: "Indiquez quel élément reçoit le focus au clavier à l’aide du contour commun à tous les composants."
---

# Indicateur de focus

Le contour de focus permet à une personne qui navigue au clavier de repérer l’élément qui recevra sa prochaine saisie. Tous les composants utilisent le même contour : il est reconnaissable partout et se personnalise à un seul endroit.

## Un indicateur de focus commun aux composants

En navigation sans souris, l’indicateur de focus permet de savoir où l’on se trouve. Chaque composant dessine son contour à partir de quatre variables :

| Variable | Valeur | Motif |
|:---|:---|:---|
| `--sf-focus--width` | 2 px | Le framework prend comme référence, pour son indicateur de focus, l’aire d’un contour de 2 px conformément aux WCAG 2.2. À périmètre égal, un contour de 1 px couvre une surface plus faible. |
| `--sf-focus--style` | `solid` | Le rapport de contraste de l'anneau translucide mesuré était de 1,4:1, en dessous de la cible de 3:1. |
| `--sf-focus--offset` | 1 px | L’espace laisse apparaître la surface derrière le contrôle et détache ainsi le contour du fond. |
| `--sf-focus--color` | Le rôle `--sf-focus` ([Rôles des couleurs utilitaires](/fr/guide/colour/colour-roles/#rôles-des-couleurs-utilitaires)) | Modifier ce rôle met à jour les contours de focus dans tout le projet. |

La largeur et le décalage sont exprimés en pixels à l’aide de `--sf-px`. Même si la taille de police racine change, le trait garde une largeur de 2 px et l’écart reste de 1 px.

L’exemple illustre le tracé du contour. Core fournit déjà une règle globale pour les éléments qui doivent afficher le focus (voir [Cas particuliers](#cas-particuliers)). Ajoutez une règle propre au projet uniquement si le contrôle exige un traitement différent.

```css
.project-control:focus-visible {
    outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
    outline-offset: var(--sf-focus--offset);
}
```

Les valeurs proviennent des mesures. Par exemple, un anneau touchant la piste bleue d'un commutateur avait un rapport de contraste de 1,0:1. Un espace d'un pixel sépare l'anneau de la piste.

## Focus au clavier

Le framework utilise `:focus-visible` pour afficher le contour pendant la navigation au clavier. Lors d’une activation au pointeur, le navigateur décide si l’indicateur doit apparaître.

- Appliquez le contour avec `:focus-visible`. Utiliser `:focus` l’afficherait aussi à chaque clic donnant le focus à l’élément.

## Tracer l’indicateur avec un contour

Tracez le contour avec `outline`. Une ombre utilise la même propriété que l’élévation, peut recouvrir les contrôles voisins et disparaît en mode de couleurs forcées.

La distinction vaut aussi pour les utilitaires. Utilisez `focus-visible:outline-*` pour tracer un contour véritable. Les [Utilitaires `focus-visible:ring-*`](/fr/utilities/outline/ring/) produisent une ombre. Pour le focus au clavier, préférez le préfixe `focus-visible:` : `focus:` s’applique aussi après un clic. En mode de contraste élevé (`forced-colors`), le navigateur utilise une couleur système, telle que la couleur du texte de l’élément ou `Highlight`. Un contrôle du projet qui utilise un contour en bénéficie automatiquement.

## Cas particuliers

- **Les éléments adjacents.** Les segments de groupe de boutons, les onglets, les cellules de calendrier et les lignes de liste peuvent toucher leurs voisins. Un anneau extérieur pourrait chevaucher un autre élément ou être coupé par un conteneur de défilement. Déplacez l'anneau à l'intérieur en utilisant `outline-offset: calc(var(--sf-focus--width) * -1)`.
- **Éléments à fond plein.** La couleur de fond et celle du contour peuvent être proches dans la palette. En mode sombre, par exemple, le contraste entre le fond d’un bouton principal et son contour n’est que de 1,31:1. Le bouton ajoute donc un trait intérieur de la couleur de son libellé, déjà contrastée avec le fond. Son ombre d’élévation reste intacte.
- **Contrôles propres au projet.** Dans `sf.base`, la règle globale `:focus-visible { outline: … var(--sf-focus--*) }` de Core trace un contour sur tout élément qui reçoit le focus au clavier, y compris les éléments du projet accessibles au clavier portant `tabindex="0"` ou `role="button"`. Ajoutez une règle `:focus-visible` uniquement si vous souhaitez un traitement particulier, par exemple un contour intérieur. La classe `.focus-visible` trace le même contour.
- **Quel élément dessine le contour ?** La règle globale cible l’élément qui reçoit le focus. Si le composant affiche déjà le contour sur une enveloppe visible, par exemple le bord d’un champ, la case d’une case à cocher ou la piste d’un interrupteur, masquez le contour de l’élément natif tant que son remplacement reste visible. Dans le cas contraire, les deux apparaissent :

  ```css
  .project-field:has(input:focus-visible) .project-field-box {
      outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
      outline-offset: var(--sf-focus--offset);
  }

  .project-field input:focus-visible {
      outline: none;
  }
  ```

Suivre les règles suivantes:

- Toujours fournir un indicateur visible équivalent lors de la suppression du contour par défaut. L'utilisation de `outline: none` seule masque la mise au point du clavier.
- Tracez un contour. Les ombres risquent de recouvrir les éléments voisins et disparaissent en mode de contraste élevé.
- Utilisez le rôle de couleur commun `--sf-focus` pour pouvoir modifier les contours de focus dans tout le projet.

## Voir aussi

- [Rôles des couleurs utilitaires](/fr/guide/colour/colour-roles/#rôles-des-couleurs-utilitaires) — le rôle de couleur `--sf-focus`.
- [Élévation : surfaces et ombres](/fr/guide/colour/elevation/) — ombres d'élévation.
- [Liens](/fr/guide/size-and-type/typography/#liens) — indicateurs de focus pour les liens.
