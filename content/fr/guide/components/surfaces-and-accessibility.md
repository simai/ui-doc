---
title: "Surfaces et accessibilité"
description: "Les composants partagent des rôles de bordure et de couleur d’icône ainsi que des paires associant une surface à son ombre."
---

# Surfaces et accessibilité

Cette page explique les rôles de couleur de bordure, d'élévation et d'icône à utiliser pour chaque composante. Elle décrit également les fonctions d'accessibilité intégrées dans les composantes et celles que vous fournissez dans le balisage.

## Surfaces, élévation et bordures

Les composants partagent les rôles de bordure et de couleur des icônes, ainsi que les paires de surface et d’ombre. Choisissez le rôle selon la fonction de l’élément.

### Bordures de contrôles et bordures de zones

Les composants utilisent deux [rôles frontaliers](/fr/guide/colour/colour-roles/#bordures) neutres. Pour la **bordure d’un contrôle**, utilisez `--sf-outline` : champs, listes déroulantes, cases à cocher, interrupteurs et boutons à contour. Le contrôle doit être repérable avant le survol ou le focus, y compris sur écran tactile. Au repos, la bordure maintient un [contraste](/fr/guide/colour/contrast/) d’au moins 3:1 dans les deux thèmes. Réservez `--sf-outline-variant` aux **bordures de zones**, telles que séparateurs, limites de cartes ou de panneaux. Cette couleur serait trop discrète pour un contrôle. Sur les contrôles désactivés, `--sf-outline-disabled` fournit un contour atténué qui conserve la forme.

### Associer une surface à une ombre selon son élévation

Lorsqu’un composant affiche une liste, un menu contextuel ou un panneau flottant au-dessus de la page, utilisez **la surface et l’ombre de ce niveau d’élévation**, par exemple `--sf-surface-popup` et `--sf-shadow-overlay`. Voir [Surface et ombre](/fr/guide/colour/elevation/) pour le fonctionnement de la paire et [Surfaces](/fr/guide/colour/surfaces/) pour le choix du fond. Les composants utilisent les ombres attribuées à leur niveau. Le contrat `elevation-shadow` explique les exceptions concernant les curseurs de glissière et d’interrupteur, les icônes d’accentuation et l’aperçu de déplacement.

### Couleur des icônes

Une icône de composant utilise l’un des trois rôles : `on-surface` pour le contenu principal, `on-surface-variant` pour le contenu secondaire ou `on-surface-disabled` pour un élément désactivé. Voir [Trois rôles couleur icône](/fr/guide/colour/colour-roles/#trois-rôles-pour-les-couleurs-d-icônes).

**Voir aussi:** [Bordures](/fr/guide/colour/colour-roles/#bordures), [Surface et ombre](/fr/guide/colour/elevation/), [Élévation](/fr/guide/size-and-type/borders-and-radii/#élévation), et [Trois rôles couleur icône](/fr/guide/colour/colour-roles/#trois-rôles-pour-les-couleurs-d-icônes).

## Accessibilité des composants

Les composants implémentent directement certaines fonctionnalités d'accessibilité. D'autres dépendent de la façon dont vous utilisez le composant dans le balisage.

Le volet prévoit :

- Un anneau de focus visible avec une variante de couleurs forcées.
- Contrôler le contraste frontal d'au moins 3:1.
- Associations entre un contrôle de formulaire et son étiquette, son indice et son message d'erreur.
- Un `type="button"` par défaut dans le constructeur de boutons pour éviter la soumission accidentelle du formulaire.
- Latitudes logiques donc le même markup fonctionne dans des configurations de gauche à droite et de droite à gauche.
- Support pour désactiver l'animation selon la préférence du système utilisateur.

Lors de l'écriture du balisage :

- **Choisissez l’élément natif correspondant à l’usage.** Utilisez `<button>` pour une action, `<a>` pour naviguer et `<input>` pour saisir une valeur. Évitez de fabriquer un bouton avec `<div>`. Pour une navigation présentée comme un bouton, appliquez les classes et éléments du bouton à un lien : `<a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-1"><span class="sf-button-text-container">Get started</span></a>`. Loader reconnaît la classe du bouton sur toute balise ; les couleurs de lien ordinaires n’écrasent pas sa présentation. Un lien n’a ni attribut `disabled` ni apparence désactivée. Si sa destination est indisponible, omettez-le.
- **Donnez à chaque commande un nom accessible.** Utilisez une étiquette telle que « Enregistrer » qui décrit le résultat. Donnez un bouton iconique uniquement à un `aria-label`.
- **Cacher les icônes décoratives de la technologie d'assistance** avec `aria-hidden="true"`.
- **Identifier les commutateurs.** Utilisez `active` avec `aria-pressed` uniquement sur les boutons qui commutant un état.
- **Expliquer comment corriger une erreur** dans le message d'erreur.
- **Signaler le résultat d'une action** à côté du bouton ou dans une région d'état.
- **Soignez l’apparence des boutons désactivés qui restent accessibles au clavier.** Un `.sf-button` reçoit les couleurs désactivées via l’attribut `disabled`. La classe `disabled` supprime le survol et l’appui, mais seule la variante `surface` adopte les couleurs désactivées avec cette classe. L’attribut `aria-disabled="true"` seul laisse l’apparence inchangée. Si le bouton utilise `aria-disabled` pour rester dans l’ordre de tabulation, appliquez `--sf-surface-disabled`, `--sf-on-surface-disabled` et `--sf-outline-disabled` dans le CSS du projet. Voir [État désactivé](/fr/guide/colour/colour-roles/#état-désactivé).

**Sélecteur numérique personnalisé.** Privilégiez le [champ de la quantité](/fr/components/forms/quantity/) (`sf-quantity`) ou un champ natif `<input type="number">` : le champ conserve la valeur, et le navigateur lui fournit son rôle et ses interactions clavier. Pour un contrôle personnalisé avec un bouton moins et un bouton plus de part et d’autre d’une valeur, attribuez à l’élément de valeur `role="spinbutton"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` et `tabindex="0"`. Prenez en charge les touches suivantes :

| Clé | Décision |
|:---|:---|
| Flèche vers le haut | Augmentation d'une étape. |
| Flèche vers le bas | Diminution d'une étape. |
| Page vers le haut / Page vers le bas | Augmenter ou diminuer d'une grande étape, s'il est défini. |
| Sommaire | Allez à la valeur minimale. |
| Fin | Allez à la valeur maximale. |

Utiliser des éléments `<button>` natifs avec des noms accessibles pour moins et plus. Désactiver le bouton correspondant à chaque extrémité de la plage. Expédier un évènement `change` lorsque le changement de valeur est engagé (voir [L'événement de changement](/fr/guide/smart-components/page/#l-événement-de-changement)).

Lors de la mise en œuvre de votre propre stepper, comptabilisez ce qui suit :

- **Nom et valeur.** Sur le groupe et sur l’élément de valeur, utilisez `aria-labelledby` pour référencer le libellé visible. Si le nombre seul prête à confusion, ajoutez `aria-valuetext` avec l’unité, par exemple « 3 billets ». Générez des identifiants de libellés uniques pour chaque instance, par exemple avec un compteur de module (`project-counter-${++sequence}`). La classe de base ne propose pas de fonction dédiée.
- **Focus aux limites.** Si le bouton focalisé devient désactivé à une limite de portée, le navigateur déplace le focus vers `<body>`, et les utilisateurs de clavier perdent leur place. Déplacez le focus vers l'élément de valeur avant de désactiver le bouton.
- **Annonces.** Les lecteurs d’écran annoncent les changements au clavier à partir de `aria-valuenow`. Évitez de répéter ces annonces dans une zone de statut. À l’appui sur un bouton, annoncez le résultat « libellé : valeur » dans une seule zone `role="status"` du contrôle. Masquez-la visuellement avec `sr-only`, puisque l’élément de valeur affiche déjà le nombre.
- **Tenir un bouton.** La répétition automatique est facultative. Le `sf-quantity` intégré change d'une étape par pression.
- **Styling de la valeur.** Pour une valeur bordée, utilisez `sf-quantity`. Le Framework n'a pas de classe de champ pour un élément de valeur autonome. Sur un élément personnalisé, utilisez `border-1 border-solid border-outline` pour la bordure de contrôle.
- **Flèche gauche et droite.** Ces touches sont facultatives. Si elles sont prises en charge, inversez leur comportement pour [Texte de droite à gauche](/fr/guide/size-and-type/directions/). Lisez la direction au moment de la touche avec `element.matches(':dir(rtl)')`. Le Framework n'a pas d'aide dédiée.
- **Grandes étapes.** Page Up et Page Down agissent uniquement lorsque le projet définit une grande étape. Sinon, ils n'ont aucun effet.
- **Les intervalles non limités.** Sans maximum, omettre `aria-valuemax` et laisser Fin inactif. Sans minimum, omettre `aria-valuemin` et quitter Inactif chez soi.
- **Contrôle désactivé.**Configurez `disabled` sur les deux boutons et `aria-disabled="true"` sur l'élément de valeur. Arrêtez l'entrée du clavier de modifier la valeur. Gardez la valeur dans l'ordre des onglets avec `tabindex="0"` et montrez sa bague de mise au point afin que les utilisateurs du clavier puissent toujours la lire.

Testez le composant de votre projet avec Tab, Enter et Space. Vérifiez le focus visible, les états désactivés et de chargement, les deux thèmes, un viseur étroit et les deux directions d'écriture.

**Voir aussi :** [Indicateur de focus](/fr/guide/size-and-type/focus/), [États](/fr/guide/components/states/), et [Nom, libellé et texte d’aide](/fr/guide/components/form-fields/#nom-libellé-et-texte-d-aide).
