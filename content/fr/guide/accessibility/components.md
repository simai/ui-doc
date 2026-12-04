---
title: "Composants"
description: "Retrouvez le rôle et les commandes au clavier de chaque composant intelligent ainsi que sa référence d’accessibilité."
---

# Composants

Chaque composant intelligent définit son rôle, son nom accessible et ses états, et gère les interactions au clavier. Ce tableau reprend les descripteurs de la version du framework. Il indique le rôle de l’élément principal et les touches prises en charge. La fiche de chaque composant détaille son nom, les annonces et la gestion du focus.

Un tiret dans la colonne Rôle indique que le composant utilise la sémantique des boutons, champs ou listes qui le constituent.

| Composant | Rôle | Touches |
|:---|:---|:---|
| [Éditeur en ligne](/fr/smart/editor/inline-editor/#accessibilité) | — | Entrée, Échap, Maj+Entrée, Mod+B, Mod+I … |
| [Avatar](/fr/smart/content/avatar/#accessibilité) | `img` | Tab |
| [Groupe d’avatars](/fr/smart/content/avatars/#accessibilité) | `group` | — |
| [Accordéon](/fr/smart/content/accordion/#accessibilité) | — | Tab, Entrée, Espace, ↑, ↓, Début, Fin |
| [Badges](/fr/smart/feedback/badges/#accessibilité) | — | — |
| [Panneau latéral](/fr/smart/overlays/drawer/#accessibilité) | `dialog` | Tab, Maj+Tab, Échap |
| [Onglets](/fr/smart/navigation/tabs/#accessibilité) | `tablist` | Tab, Entrée, Espace, ↑, ↓, ←, →, Début, Fin |
| [Heure](/fr/smart/content/time/#accessibilité) | `time` | Tab, Échap |
| [Fenêtre contextuelle](/fr/smart/overlays/popover/#accessibilité) | `dialog` | Tab, Entrée, Espace, Échap |
| [Notifications temporaires](/fr/smart/feedback/toast/#accessibilité) | `status` | Tab |
| [Champ de recherche de valeur](/fr/smart/forms/lookup/#accessibilité) | `combobox` | Tab, Entrée, Échap, ↑, ↓, ←, →, Début, Fin, Retour arrière, Suppr |
| [Cartes de sélection](/fr/smart/forms/input-choice/#accessibilité) | `radiogroup` | Tab, Espace, ↑, ↓, ←, → |
| [Sélecteur de profil](/fr/smart/composite/profile-picker/#accessibilité) | `menu` | Tab, Entrée, Espace, Échap, ↑, ↓, Début, Fin |
| [Sélecteur de langue](/fr/smart/navigation/language/#accessibilité) | `radiogroup` | Tab, Entrée, Espace, Échap, ↑, ↓, ←, →, Début, Fin |
| [Liste déroulante](/fr/smart/navigation/dropdown/#accessibilité) | `combobox` | Tab, Entrée, Espace, Échap, ↑, ↓, Début, Fin, Page préc., Page suiv. |
| [Galerie](/fr/smart/content/gallery/#accessibilité) | `list` | Tab, Entrée, Espace |
| [Arborescence](/fr/smart/navigation/tree/#accessibilité) | `tree` | Tab, Entrée, Espace, ↑, ↓, ←, →, Début, Fin |
| [Importation de fichier](/fr/smart/forms/file-upload/#accessibilité) | `button` | Tab, Entrée, Espace |
| [Modification](/fr/smart/content/change/#accessibilité) | — | Tab, Entrée, Espace |
| [Poignée de redimensionnement](/fr/smart/overlays/resizer/#accessibilité) | `separator` | Tab, Entrée, ←, →, Début, Fin, Page préc., Page suiv. |
| [Icônes](/fr/smart/content/icons/#accessibilité) | `img` | — |
| [Sélecteur de date](/fr/smart/forms/datepicker/#accessibilité) | `dialog` | Tab, Maj+Tab, Entrée, Espace, Échap, ↑, ↓, ←, →, Début, Fin, Page préc., Page suiv., Maj+Page préc., Maj+Page suiv. |
| [Bouton de fermeture](/fr/smart/actions/close/#accessibilité) | `button` | Tab, Entrée, Espace |
| [Bouton de copie](/fr/smart/actions/copy-button/#accessibilité) | `button` | Tab, Entrée, Espace |
| [Boutons](/fr/smart/actions/buttons/#accessibilité) | `button` | Tab, Entrée, Espace, Échap, ↑, ↓ |
| [Boutons à icône](/fr/smart/actions/icon-buttons/#accessibilité) | `button` | Tab, Entrée, Espace |
| [Code de vérification](/fr/smart/forms/code-input/#accessibilité) | `group` | Tab, ←, →, Début, Fin, Retour arrière |
| [Indicatif de pays](/fr/smart/forms/country-code/#accessibilité) | `textbox` | Tab, Entrée, Espace, Échap, ↑, ↓, Début, Fin |
| [Quantité](/fr/smart/forms/quantity/#accessibilité) | `spinbutton` | Tab, Entrée, Échap, ↑, ↓, Début, Fin, Page préc., Page suiv. |
| [Anneau de progression](/fr/smart/feedback/progress-ring/#accessibilité) | `meter` | — |
| [Menu contextuel](/fr/smart/navigation/context-menu/#accessibilité) | `menu` | Tab, Entrée, Espace, Échap, ↑, ↓, ←, →, Début, Fin |
| [Fil d’actualité](/fr/smart/content/list-feed/#accessibilité) | `region` | Tab, ↑, ↓, Début, Fin |
| [Navigation entre pages](/fr/smart/navigation/pager/#accessibilité) | `navigation` | Tab, Entrée, Espace, ←, →, Crochet ouvrant, Crochet fermant |
| [Assistant par étapes](/fr/smart/composite/wizard/#accessibilité) | `region` | Tab, Entrée, Espace, Échap |
| [Menu](/fr/smart/navigation/menu/#accessibilité) | `navigation` | Tab, Entrée, Espace, Échap |
| [Zone de texte](/fr/smart/forms/textarea/#accessibilité) | `textbox` | Tab |
| [Boîte de dialogue modale](/fr/smart/overlays/modal/#accessibilité) | `dialog` | Tab, Maj+Tab, Échap |
| [Paramètres](/fr/smart/navigation/settings/#accessibilité) | `menu` | Tab, Entrée, Espace, Échap, ↑, ↓, ←, →, Début, Fin |
| [Calque de composition](/fr/smart/editor/composition-overlay/#accessibilité) | `tree` | Tab, Entrée, Espace, Échap, ↑, ↓, ←, →, Début, Fin |
| [Sommaire](/fr/smart/navigation/contents/#accessibilité) | `navigation` | Tab, Entrée, Espace, Échap |
| [Pagination](/fr/smart/navigation/pagination/#accessibilité) | `navigation` | Tab, Entrée, Espace |
| [Interrupteur](/fr/smart/forms/switch/#accessibilité) | `switch` | Tab, Espace |
| [Éléments à réordonner](/fr/smart/editor/sortable/#accessibilité) | — | Tab, Entrée, Espace, Échap, ↑, ↓, ←, →, Début, Fin |
| [Bandeau d’alerte](/fr/smart/feedback/alert-bar/#accessibilité) | `region` | Tab, Entrée, Espace, Échap |
| [Tuile d’indicateur](/fr/smart/content/tile-metric/#accessibilité) | `group` | Tab, Entrée, Espace |
| [Infobulle](/fr/smart/feedback/tooltip/#accessibilité) | `tooltip` | — |
| [Bouton d’aide](/fr/smart/feedback/help-mark/#accessibilité) | `button` | Tab, Entrée, Espace, Échap |
| [Confirmation](/fr/smart/actions/confirm/#accessibilité) | `group` | Tab, Entrée, Espace, Échap |
| [Confirmation de modification](/fr/smart/actions/confirm-change/#accessibilité) | `region` | Tab, Entrée, Espace |
| [Recherche sur le site](/fr/smart/composite/search/#accessibilité) | `dialog` | Tab, Entrée, Échap, ↑, ↓, →, Mod+K, Mod+Entrée, Retour arrière |
| [Champ image](/fr/smart/forms/image-field/#accessibilité) | `group` | Tab, Entrée, Espace |
| [Aperçu de fichier](/fr/smart/content/file-preview/#accessibilité) | `group` | Tab |
| [Barre de progression](/fr/smart/feedback/progress-bar/#accessibilité) | `progressbar` | — |
| [État vide](/fr/smart/feedback/empty-state/#accessibilité) | `status` | Tab |
| [Boutons radio](/fr/smart/forms/radio/#accessibilité) | `radio` | Tab, Espace, ↑, ↓ |
| [Sélecteur segmenté](/fr/smart/actions/segmented/#accessibilité) | `radiogroup` | Tab, ↑, ↓, ←, →, Début, Fin |
| [Téléchargement de fichier](/fr/smart/actions/download-file/#accessibilité) | `link` | Tab, Entrée, Espace |
| [Squelette de chargement](/fr/smart/feedback/skeleton/#accessibilité) | — | — |
| [Curseur de plage](/fr/smart/forms/range-slider/#accessibilité) | `slider` | Tab, ↑, ↓, ←, →, Début, Fin, Page préc., Page suiv. |
| [Carrousel de contenu](/fr/smart/content/slider/#accessibilité) | `region` | Tab |
| [Indicateur de chargement](/fr/smart/feedback/spinner/#accessibilité) | `status` | — |
| [Liste](/fr/smart/content/list/#accessibilité) | `list` | Tab, Entrée, ↑, ↓, Début, Fin, F2, Maj+F10, Menu contextuel |
| [Liste de descriptions](/fr/smart/content/list-description/#accessibilité) | `group` | Tab, Entrée |
| [Lien de référence](/fr/smart/content/reference-link/#accessibilité) | `link` | Tab |
| [Élément de liste](/fr/smart/content/list-item/#accessibilité) | — | Tab, Entrée, ↑, ↓, Début, Fin |
| [Étiquettes](/fr/smart/content/tags/#accessibilité) | `button` | Tab, Entrée, Espace |
| [Champ de texte](/fr/smart/forms/inputs/#accessibilité) | `textbox` | Tab |
| [Éléments à traiter](/fr/smart/feedback/list-attention/#accessibilité) | `region` | Tab, Entrée, Espace |
| [Alerte](/fr/smart/feedback/alert/#accessibilité) | `status` | Tab |
| [Case à cocher](/fr/smart/forms/checkbox/#accessibilité) | `checkbox` | Tab, Espace |
| [Texte enrichi](/fr/smart/forms/rich-text/#accessibilité) | `textbox` | Tab, ↓, ←, →, Début, Fin, Mod+B, Mod+I, Mod+K … |
| [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/#accessibilité) | `navigation` | Tab, Entrée |
| [Progression d’une opération](/fr/smart/feedback/progress-run/#accessibilité) | `region` | Tab, Entrée, Espace |
| [Chronologie](/fr/smart/content/list-timeline/#accessibilité) | `list` | Tab, Entrée, Espace, Échap |
| [Couleur](/fr/smart/forms/color/#accessibilité) | `group` | Tab, Entrée, Espace, Échap |
| [Inclusion d’un fragment de page](/fr/smart/content/include/#accessibilité) | — | Tab, Entrée, Espace |
| [Étapes](/fr/smart/navigation/steps/#accessibilité) | `list` | Tab, Entrée, Espace |
| [En-tête du site](/fr/smart/composite/site-header/#accessibilité) | `banner` | Tab, Entrée, Espace, Échap |
| [En-tête de page](/fr/smart/composite/page-header/#accessibilité) | — | Tab, Entrée, Espace |
| [Échelle de progression](/fr/smart/feedback/progress-scale/#accessibilité) | `progressbar` | — |

## Conventions du clavier

| Touche | Comportement habituel |
|:---|:---|
| Tab, Maj+Tab | Déplacer le focus vers ou hors du composant. |
| Entrée, Espace | Activer, ouvrir ou sélectionner. |
| Échap | Fermer et replacer le focus sur le déclencheur. |
| Flèches, Début, Fin | Parcourir une liste, un menu ou des onglets. Début et Fin mènent au premier ou au dernier élément. |
| Page préc., Page suiv. | Avancer ou reculer par pas plus grands, par exemple un mois dans un calendrier ou une page dans une liste. |
| Mod | Commande sur Mac, Ctrl sur les autres systèmes. |
