---
title: "API JavaScript"
description: "Retrouvez les fonctions et les objets publics de window.SF selon le moment où ils deviennent disponibles."
---

# API JavaScript

Le framework expose ses fonctions et objets sur `window.SF`. Cet index regroupe les noms publics selon le code qui les rend disponibles. Il renvoie au [guide des fonctions](/fr/guide/functions/) ou à la référence pertinente. L’API de script de chaque composant, par exemple `SF.Input` ou `SF.Tabs`, figure sur sa fiche.

Les noms publics suivent le même [cycle des modifications](/fr/guide/connection/change-lifecycle/) que les attributs. Tout changement de nom ou retrait passe par le journal des modifications. Les noms internes sous `SF.__internal` peuvent évoluer à chaque version. Utilisez l’API publique dans les scripts des pages. Les anciens noms exposés directement sur `SF`, tels que `SF.send` et `SF.litHtml`, restent disponibles jusqu’à la date indiquée dans le journal. Leur utilisation est consignée dans `SF.deprecations`.

Les ensembles de composants (pro, view, chat, mail, editor, effects et chart) exposent leurs fonctions via `SF.package('<set>')`. Chaque ensemble documente ses fonctions. Voir l’[API des ensembles](/fr/guide/functions/loading/package/).

## API par couche

Cet index suit `core/contracts/public-js-api.json` pour la version `ui-87018fb0417e` et est mis à jour avec elle.

### Core

Ces noms sont disponibles dès l’exécution de `core.js`.

| Nom | Rôle | Référence |
|:---|:---|:---|
| `SF.aliases` | Liste les anciens noms d’événements, d’options et d’attributs d’un élément. | [Noms et terminologie commune](/fr/guide/smart-components/names/) |
| `SF.Assembly` | Fournit le moteur d’exécution des assemblages. | [Assemblages](/fr/guide/smart-components/assemblies/) |
| `SF.breakpoints` | Expose les points de rupture de largeur aux scripts. | [Points de rupture](/fr/guide/functions/screen/breakpoints/) |
| `SF.codeCopy` | Active la copie d’un fragment de code en ligne par clic. | [Copier du code en ligne](/fr/guide/functions/actions/code-copy/) |
| `SF.Composition` | Fournit les fonctions auxiliaires de composition et d’édition des blocs. | [API de composition](/fr/guide/layouts/reference/api/) |
| `SF.copyFeedback` | Indique le résultat d’un bouton de copie personnalisé par une coche, une annonce pour lecteur d’écran ou un conseil en cas d’échec. | [Copier du texte](/fr/guide/functions/actions/copy-text/) |
| `SF.copyText` | Écrit du texte dans le presse-papiers. | [Copier du texte](/fr/guide/functions/actions/copy-text/) |
| `SF.deprecations` | Signale les anciens noms encore pris en charge et leurs remplaçants. | [Cycle des modifications](/fr/guide/connection/change-lifecycle/) |
| `SF.device` | Détermine la disposition mobile ou ordinateur du composant et le type de pointeur. Filtre les éléments selon les appareils configurés. | [Disposition et pointeur](/fr/guide/functions/screen/device/) |
| `SF.displaySettings` | Fournit les préférences de taille du texte, de palette, d’espacement et de mouvement pour le site. | [Réglages d’affichage](/fr/guide/functions/person/display-settings/) |
| `SF.EarlyPort` | Lance la première requête d’un port déclaré dans le balisage avant le chargement du composant. | [Données du serveur](/fr/guide/smart-components/data/) |
| `SF.Effects` | Ancien nom du moteur d’effets d’arrière-plan. Utilisez `SF.package('effects')`. | [Effets d’arrière-plan](/fr/guide/layouts/building/background-effects/) |
| `SF.format` | Formate les dates, les jours, les nombres et les tailles de fichiers dans la langue de la page. | [Dates, nombres et tailles](/fr/guide/functions/text/format/) |
| `SF.FragmentRefresh` | Actualise un bloc via ses liens et formulaires sans recharger la page. | [Actualisation d’un bloc](/fr/guide/layouts/building/block-refresh/) |
| `SF.icons` | Fournit une liste d’icônes parmi lesquelles choisir. | [Sélection d’icônes](/fr/guide/functions/person/icons/) |
| `SF.language` | Fournit la langue de la page et les traductions complémentaires des composants. | [Langue de la page](/fr/guide/functions/text/language/) |
| `SF.loadRuntime` | Charge le socle commun des composants intelligents. Le chargeur appelle cette fonction. | [Chargement et socle commun](/fr/guide/smart-components/runtime/) |
| `SF.locales` | Liste des langues SIMAI et choix de la langue du système parmi elles. | [Langue de la page](/fr/guide/functions/text/language/) |
| `SF.longPress` | Gère l’appui prolongé sur les listes, les cartes et les tableaux. | [Appui prolongé](/fr/guide/functions/screen/long-press/) |
| `SF.Mask` | Applique un masque de saisie à un champ et formate les valeurs en conséquence. | [Masques de saisie](/fr/guide/functions/text/mask/) |
| `SF.menu` | Ouvre le menu d’actions de la page près d’un bouton ou d’un point et renvoie l’élément choisi. | [Menu contextuel](/fr/smart/navigation/context-menu/#menu-d-actions-partagé-par-la-page) |
| `SF.newTabLink` | Ajoute ou rétablit l’indicateur et le texte accessible des liens qui s’ouvrent dans un nouvel onglet. | [Liens](/fr/components/navigation/link/#nouvel-onglet) |
| `SF.notifications` | Expose les paramètres de la zone de notification et les messages affichés. | [Notifications](/fr/guide/functions/actions/notify/) |
| `SF.notify` | Affiche un message dans la zone de notification de la page. | [Notifications](/fr/guide/functions/actions/notify/) |
| `SF.package` | Renvoie l’API enregistrée par un ensemble de composants. | [API des ensembles](/fr/guide/functions/loading/package/) |
| `SF.pageLanguage` | Renvoie la langue effective d’un nœud de la page. | [Texte des composants](/fr/guide/functions/text/page-text/) |
| `SF.pageText` | Renvoie une chaîne de composant dans la langue du nœud. | [Texte des composants](/fr/guide/functions/text/page-text/) |
| `SF.Position` | Maintient une fenêtre contextuelle alignée sur son point d’ancrage. | [Positionnement par ancrage](/fr/guide/functions/screen/position/) |
| `SF.Preferences` | Enregistre les préférences telles que l’ordre, la largeur et le tri. | [Préférences de vue](/fr/guide/functions/person/preferences/) |
| `SF.readingPosition` | Enregistre la position de lecture dans une colonne défilante. | [Position de lecture](/fr/guide/functions/screen/reading-position/) |
| `SF.ready` | Attend le démarrage du chargeur. S’utilise comme promesse ou comme fonction. | [Disponibilité du chargeur](/fr/guide/functions/loading/ready/) |
| `SF.RegionNavigation` | Navigue en remplaçant la zone de contenu de la page. | [Navigation par région](/fr/guide/layouts/building/region-navigation/) |
| `SF.RuleLoader` | Fournit les règles de chargement et enregistre les paquets de composants. | [Paquets de composants](/fr/guide/connection/loader/#paquets-de-composants) |
| `SF.runtimeModule` | Fournit un module partagé à un composant intelligent compilé. | [Chargement et socle commun](/fr/guide/smart-components/runtime/) |
| `SF.safeHref` | Vérifie si l’URL d’un lien peut être conservée. | [HTML externe](/fr/guide/functions/text/sanitize-html/) |
| `SF.sanitizeHtml` | Assainit le HTML externe avant son insertion dans la page. | [HTML externe](/fr/guide/functions/text/sanitize-html/) |
| `SF.shortcuts` | Raccourcis clavier de la page : enregistrement, conflits et saisie des touches. | [Infobulle : raccourci clavier](/fr/smart/feedback/tooltip/) |
| `SF.tags` | Répertorie les anciennes balises des composants intelligents renommés. | [Noms et terminologie commune](/fr/guide/smart-components/names/) |
| `SF.workspace` | Pilote la liste, la zone principale et le panneau d’un espace de travail. | [Espace de travail](/fr/guide/layouts/building/workspace/) |

### Chargeur

Ces noms deviennent disponibles ensemble au démarrage du chargeur, après `sf-loader-init` ou `await SF.ready`.

| Nom | Rôle | Référence |
|:---|:---|:---|
| `SF.create` | Crée un élément de composant à partir de son nom. | [Créer un élément](/fr/guide/functions/loading/create/) |
| `SF.createAsync` | Crée un élément et attend la définition de sa balise. | [Créer un élément](/fr/guide/functions/loading/create/) |
| `SF.Loader` | Charge les composants à la demande et surveille le balisage ajouté ultérieurement. | [Chargement à la demande](/fr/guide/functions/loading/loader/) |
| `SF.loadSmartBase` | Charge le socle des composants intelligents. | [Charger le socle](/fr/guide/functions/loading/smart-base/) |
| `SF.smartBaseReady` | Fournit une promesse pour le socle, quel que soit son mode de chargement. | [Charger le socle](/fr/guide/functions/loading/smart-base/) |
| `SF.whenDefine` | Ancien nom de `SF.whenDefined`. | [Attendre un élément](/fr/guide/functions/loading/when-defined/) |
| `SF.whenDefined` | Attend la définition d’un élément intelligent. | [Attendre un élément](/fr/guide/functions/loading/when-defined/) |
| `SF.whenFieldRenderers` | Charge les moteurs de rendu des champs. | [Rendu des champs par type de propriété](/fr/guide/smart-components/field-renderers/) |

### Socle des composants intelligents

Ces noms deviennent disponibles au chargement du premier élément intelligent de la page ou après `await SF.loadSmartBase()`.

| Nom | Rôle | Référence |
|:---|:---|:---|
| `SF.html` | Balise de littéral de gabarit pour le rendu des éléments intelligents. | [Composants intelligents personnalisés](/fr/guide/functions/loading/smart/) |
| `SF.nothing` | Représente une position vide dans un modèle. | [Composants intelligents personnalisés](/fr/guide/functions/loading/smart/) |
| `SF.render` | Effectue le rendu d’un modèle dans un nœud. | [Composants intelligents personnalisés](/fr/guide/functions/loading/smart/) |
| `SF.SfBaseElement` | Classe de base d’un élément intelligent. | [Composants intelligents personnalisés](/fr/guide/functions/loading/smart/) |
| `SF.smart` | Fournit la classe de base et les fonctions auxiliaires pour les composants personnalisés. | [Composants intelligents personnalisés](/fr/guide/functions/loading/smart/) |

### Scripts des composants

Chaque objet devient disponible lorsque le chargeur récupère le composant correspondant au balisage de la page. Consultez la fiche du composant pour ses méthodes.

| Nom | Référence |
|:---|:---|
| `SF.AdminMenu` | [Base du menu d’administration](/fr/components/internal/admin-menu/#javascript) |
| `SF.AnchoredBadge` | [Badges](/fr/components/feedback/badges/#badge-ancré) |
| `SF.ButtonGroup` | [Groupe de boutons](/fr/components/actions/button-group/#javascript) |
| `SF.Carousel` | [Carrousel](/fr/components/overlays-media/carousel/) |
| `SF.Checkbox` | [Case à cocher](/fr/components/forms/checkbox/#javascript) |
| `SF.Clipboard` | [Presse-papiers](/fr/components/actions/clipboard/#javascript) |
| `SF.CompositionOverlay` | [Calque de l’éditeur](/fr/smart/editor/composition-overlay/#méthodes) |
| `SF.CountryCode` | [Indicatif de pays](/fr/components/forms/country-code/#javascript) |
| `SF.DownloadFile` | [Téléchargement de fichier](/fr/components/actions/download-file/#javascript) |
| `SF.fieldRenderers` | [Rendu des champs par type de propriété](/fr/guide/smart-components/field-renderers/) |
| `SF.FileUpload` | [Importation de fichier](/fr/components/forms/file-upload/#javascript) |
| `SF.Flag` | [Drapeau](/fr/components/content/flag/#javascript) |
| `SF.Gallery` | [Galerie](/fr/smart/content/gallery/#ouvrir-la-visionneuse-sans-galerie) |
| `SF.Highlight` | [Coloration syntaxique](/fr/components/content/highlight/#javascript) |
| `SF.InlineEditor` | [Éditeur en ligne](/fr/smart/editor/inline-editor/#méthodes) |
| `SF.Input` | [Champs de texte](/fr/components/forms/inputs/#javascript) |
| `SF.ProgressBar` | [Barre de progression](/fr/components/feedback/progress-bar/#javascript) |
| `SF.ProgressScale` | [Échelle de progression](/fr/components/feedback/progress-scale/#javascript) |
| `SF.Radio` | [Boutons radio](/fr/components/forms/radio/#javascript) |
| `SF.RangeSlider` | [Curseur de plage](/fr/components/forms/range-slider/#javascript) |
| `SF.Resizer` | [Redimensionnement](/fr/smart/overlays/resizer/#méthodes) |
| `SF.Scrollbar` | [Barre de défilement](/fr/components/tools/scrollbar/#javascript) |
| `SF.Slider` | [Carrousel de contenu](/fr/components/overlays-media/slider/#javascript) |
| `SF.Sortable` | [Glisser-déposer](/fr/smart/editor/sortable/#méthodes) |
| `SF.Spinner` | [Indicateur de chargement](/fr/components/feedback/spinner/#javascript) |
| `SF.Switch` | [Interrupteur](/fr/components/forms/switch/#javascript) |
| `SF.Tab` | [Anciens noms des onglets](/fr/components/navigation/tabs/#noms-précédents) |
| `SF.Tabs` | [Onglets](/fr/components/navigation/tabs/#javascript) |
| `SF.Textarea` | [Zone de texte](/fr/components/forms/textarea/#javascript) |
| `SF.ThemePalette` | [Couleur : thèmes dans le code](/fr/smart/forms/color/#utiliser-le-thème-en-javascript) |
| `SF.Toast` | [Notifications temporaires](/fr/components/feedback/toast/#javascript) |
| `SF.Tree` | [Arborescence](/fr/components/navigation/tree/#javascript) |
| `SF.Verification` | [Code de vérification](/fr/components/forms/verification/#javascript) |

## Voir aussi

- Les [fonctions](/fr/guide/functions/) sont regroupées par tâche avec leurs exemples.
- Le [fonctionnement du chargeur](/fr/guide/connection/loader/) décrit le démarrage de la page et le moment où les noms deviennent disponibles.
- Le [cycle des modifications](/fr/guide/connection/change-lifecycle/) explique comment les noms publics sont renommés et supprimés.
