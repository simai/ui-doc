---
title: "États"
description: "Les états d’un composant signalent le survol, l’appui, le focus au clavier, la désactivation, la lecture seule, le chargement ou une erreur."
---

# États

L’état d’un composant indique ce qui lui arrive. Le tableau présente les actions qui déclenchent chaque état et les signes qui permettent de le reconnaître.

| État | Démarreur | Apparence ou comportement |
|:---|:---|:---|
| Lancement | `:hover` | Le remplissage ou la bordure devient une étape plus forte. |
| Appuyée | `:active`, ou la classe `active` pour une commutation | Le remplissage ou la bordure devient une étape plus forte à nouveau. |
| Focus clavier | `:focus-visible` | Un contour de focus apparaît. |
| Désactivé | Attribut `disabled` natif, ou la classe `disabled` sur des éléments qui ne sont pas des contrôles de forme | Le remplissage, la bordure et le texte sont muets. Hover et appuyez n'ont aucun effet. |
| Lecture seule | Attribut `readonly` natif | L'utilisateur peut concentrer le contrôle et sélectionner son contenu. Hover n'a aucun effet. |
| Chargement | La classe `loading`, `aria-busy="true"` et `disabled` | La commande semble désactivée. Un spinner remplace l'icône ou recouvre l'étiquette. |
| Erreur | La classe `error` sur la racine et le contrôle, plus `aria-invalid="true"` | La bordure et le message utilisent la couleur d'erreur. |

Utiliser ces règles lors de la mise en œuvre des États:

- **Privilégiez les attributs natifs.** Un bouton portant `disabled` n’est plus activable dans le navigateur et reçoit les styles `:disabled`. `aria-disabled="true"` expose l’état aux technologies d’assistance sans modifier l’apparence. La classe `disabled` supprime les effets de survol et d’appui, mais seule la variante `surface` reçoit ses couleurs désactivées par cette classe. Voir [Surfaces et accessibilité](/fr/guide/components/surfaces-and-accessibility/#accessibilité-des-composants).
- **Les éléments désactivés ignorent l'interaction.** Les règles de hover et d'appui excluent les éléments désactivés, de sorte qu'un bouton désactivé reste inchangé visuellement lorsque le pointeur s'y déplace.
- **Désactivez le bouton pendant le chargement.** Utilisez `disabled` pour empêcher un second clic de relancer l’action. Toutes les variantes du bouton prennent leur apparence désactivée. Le [d'une puissance n'excédant](/fr/components/feedback/spinner/) est le seul indicateur de chargement. De même taille que l’icône, il la remplace ou se superpose au libellé. Le texte reste en place et préserve la largeur du bouton. L’application qui gère la requête retire aussi l’état de chargement.
- **Expliquez les erreurs par un texte.** À côté de la bordure signalant l’erreur, affichez un message qui indique comment corriger la valeur. Voir [Champs de formulaire](/fr/guide/components/form-fields/).
- **Tracez un seul contour de focus par composant.** Entourez la partie visible du contrôle. Pour un champ de saisie, tracez-le autour de `sf-input-field`, qui contient l’élément natif `<input>`. Le contour utilise `outline` avec `--sf-focus--width`, `--sf-focus--style`, `--sf-focus--color` et `--sf-focus--offset`, ce qui préserve l’ombre d’un élément surélevé. En thème sombre, le bouton à fond plein ajoute un trait intérieur de la couleur du libellé pour détacher le contour du fond.
- **Respecter les préférences du système.** En mode couleurs forcées, l'anneau utilise une couleur du système. Lorsque l'utilisateur demande un mouvement réduit, les transitions sont désactivées et le spinner affiche un cadre fixe.

Pour savoir comment un composant intelligent déclare ses états, y compris le chargement, les états vides, et les données d'erreur, voir [Sept états de données](/fr/guide/smart-components/data/#sept-états-de-données).

**Voir aussi :** [Indicateur de focus](/fr/guide/size-and-type/focus/), [Erreurs de champ](/fr/guide/components/form-fields/#erreur), et [Sept états de données](/fr/guide/smart-components/data/#sept-états-de-données).
