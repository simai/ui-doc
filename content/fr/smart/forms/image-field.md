---
title: "Champ d’image"
description: "Permet de choisir, déposer, remplacer ou supprimer une image et affiche sa miniature, son nom et sa taille."
---

# Champ d’image

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.7]{variant=outline scheme=on-surface size=1/2}

Ce champ accepte une seule image : logo, couverture, photo de produit ou portrait. Il affiche une miniature, le nom et la taille du fichier ainsi que les boutons « Remplacer… » et « Retirer ». L’utilisateur peut aussi déposer ou coller un fichier, le recadrer, placer son point focal et le décrire. Pour plusieurs fichiers, utilisez [Téléversement de fichiers](/fr/smart/forms/file-upload/).

## Exemple

:::example {id="smart-components/image-field/overview" label="Logo avec miniature" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## Balisage

Dans le balisage minimal, l’élément porte `label` et `name`, ainsi que `value` si une image existe déjà.

```html
<sf-input-image label="Logo" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` contient l’image sous forme de fichier `{value, label, mime, size, href}`. `value` est son identifiant dans l’application, `label` son nom (également utilisé comme `alt` de la miniature), `mime` son type, `size` sa taille en octets ou sous forme de texte et `href` son adresse. L’attribut accepte le même objet en JSON ou une simple adresse.
- Le champ de fichier natif envoie le fichier sélectionné sous le nom `name` avec le formulaire.
- `accept` limite les fichiers proposés dans la fenêtre de sélection ainsi que les fichiers acceptés par glisser-déposer. La valeur par défaut est `image/*`.

## Variantes

### Ligne ou aperçu

`layout` • valeur par défaut : `row` • [référence](#attributs)

`row` place en ligne la miniature, le nom, la taille et les boutons : une disposition adaptée aux formulaires, aux réglages et aux panneaux étroits. `preview` affiche une image encadrée avec cette même ligne en dessous, sur la largeur de l’image. Utilisez-le pour une couverture, un avatar, un logo ou un produit. Les boutons ne recouvrent pas l’image.

:::example {id="smart-components/image-field/layout" label="Ligne et aperçu encadré"}
:::

### Forme et proportions

`shape`, `aspect`, `fit` • [référence](#attributs)

`shape="circle"` arrondit le cadre pour un portrait. Utilisez le cadre carré pour un objet. `aspect` définit ses proportions : `16/9`, `1/1` ou `1.91/1`. `fit="cover"` remplit le cadre et `fit="contain"` affiche l’image entière, par exemple un logo ou un produit sur fond blanc. Les proportions de l’image sont préservées.

:::example {id="smart-components/image-field/shape" label="Cadre rond pour un portrait, carré pour un produit"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle la taille du champ : `1/2`, `1` ou `2`.

:::example {id="smart-components/image-field/sizes" label="Tailles 1/2, 1 et 2"}
:::

## États

### Vide

`empty-text` • [référence](#attributs)

Sans image, le champ affiche `empty-text` (« Aucune image choisie » par défaut) et le bouton « Choisir… ».

:::example {id="smart-components/image-field/empty" label="Couverture sans image"}
:::

### Erreur

`invalid`, `error-message`, `required` • [référence](#attributs)

`invalid` et `error-message` remplacent l’aide par une erreur. `required` empêche d’envoyer le formulaire sans image.

:::example {id="smart-components/image-field/state-error" label="Champ obligatoire en erreur"}
:::

### Désactivé

`disabled` • [référence](#attributs)

`disabled` conserve l’image visible avec des boutons désactivés et refuse les dépôts de fichiers.

:::example {id="smart-components/image-field/state-disabled" label="Champ désactivé"}
:::

### Lecture seule

`readonly` • [référence](#attributs)

`readonly` affiche l’image sans boutons et refuse les dépôts de fichiers.

:::example {id="smart-components/image-field/state-readonly" label="Champ en lecture seule"}
:::

## Comportement

### Sources d’images

`sources`, `library-label` • valeur par défaut : `device` • [référence](#attributs)

`sources` énumère les sources disponibles : `device` pour un fichier de l’appareil, `library` pour la bibliothèque de la page et `url` pour une adresse. Avec une seule source, « Choisir… » et « Remplacer… » y conduisent directement. Avec plusieurs, « Remplacer ▾ » ouvre un menu. Le choix de la bibliothèque émet `sf-input-image-library`. La page ouvre alors sa bibliothèque et fournit l’image avec `setValue()`. `library-label` personnalise le libellé de cette option.

Ouvrez « Remplacer ▾ », puis choisissez « Fichiers du site ». Le journal affiche l’événement et la page charge une image de la bibliothèque.

:::example {id="smart-components/image-field/sources" label="Appareil, bibliothèque et adresse" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### Recadrage et point focal

`edit` • [référence](#attributs)

`edit="crop,focus"` ajoute le bouton « Modifier », qui ouvre une fenêtre d’édition, en plein écran sur téléphone. L’utilisateur déplace ou agrandit le cadre et place un point focal qui restera visible quel que soit le recadrage. « Terminé » enregistre `crop` et `focus` dans la valeur. « Annuler », `Escape` et la croix conservent l’état initial. Le fichier d’origine reste entier : c’est la vue qui applique le recadrage.

:::example {id="smart-components/image-field/edit" label="Recadrage 16:9 et point focal" preview=sandbox log="change" log_console=true log_open=false}
:::

### Description de l’image

`alt` • valeur par défaut : `none` • [référence](#attributs)

`alt="field"` ajoute un champ « Description de l’image » et une case « Décorative » pour une image qui ne transmet aucune information. `alt="required"` empêche l’envoi tant que l’image n’est ni décrite ni marquée comme décorative. La valeur contient `alt` et `decorative`.

:::example {id="smart-components/image-field/alt" label="Description obligatoire" preview=sandbox log="change" log_console=true log_open=false}
:::

### Validation du fichier

`accept`, `max-size`, `min-width`, `min-height` • [référence](#attributs)

Le champ refuse les fichiers dont le type est incorrect, dont la taille dépasse `max-size` octets ou dont la largeur ou la hauteur est inférieure à `min-width` ou `min-height` pixels respectivement. La raison apparaît sous le champ. L’événement `sf-input-image-rejected` énumère les fichiers refusés et le motif : `type`, `size`, `min-width`, `min-height`, `empty`, `unreadable` ou `count` pour les fichiers supplémentaires d’un dépôt multiple.

Déposez une petite image ou un document sur le champ. Le journal affiche le motif du refus.

:::example {id="smart-components/image-field/checks" label="Type, taille et largeur du fichier" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### Téléversement et événements

Sans fonction de téléversement, le champ émet `sf-input-image-attach` avec `file`. L’application transmet le fichier puis définit sa valeur enregistrée avec `setValue()`. « Retirer » émet `sf-input-image-detach` avec la valeur précédente. Chaque modification déclenche `input` et `change` avec `value`, `file`, `source` et `name`.

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: 'Échec du téléversement du fichier'});
  }
});
```

### Fonction de téléversement

`uploader` • [référence](#attributs)

La propriété `uploader` permet au champ de piloter la transmission selon le même contrat que [Téléversement de fichiers](/fr/smart/forms/file-upload/). La fonction reçoit le fichier, `signal` et `onProgress`, puis renvoie la valeur enregistrée. Pendant l’envoi, l’image affiche un anneau de progression et le bouton « Annuler » ; le formulaire ne peut pas être envoyé. En cas d’échec, le message et « Réessayer » apparaissent sous le champ. En fin de transmission, `change` est émis avec `source: "upload"`, ou avec `source: "cancel"` après une annulation.

Choisissez une image dans l’exemple. La transmission est simulée et dure deux secondes.

:::example {id="smart-components/image-field/upload" label="Envoi avec anneau de progression" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accessibilité

- Le champ forme un groupe nommé par `label`, ou « Image » par défaut. L’aide ou l’erreur lui sert de description.
- « Remplacer… », « Retirer » et « Choisir… » sont des boutons dont le nom accessible identifie le fichier, par exemple « Remplacer l’image logo.png ».
- Le recadrage s’ouvre dans une boîte de dialogue qui reçoit le focus et le rend à « Modifier » à la fermeture. Les flèches déplacent le cadre ou le point focal. `+` et `−` ajustent le zoom. `Enter` valide et `Escape` annule.
- La zone de dépôt ne reçoit pas le focus. Après une suppression, le focus passe sur « Choisir… ». La sélection, la suppression ou le refus d’un fichier sont annoncés sans interrompre le lecteur d’écran.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `name` | chaîne de caractères | vide | — | Nom utilisé par le champ de fichier natif pour envoyer l’image avec le formulaire. |
| `label` | chaîne de caractères | vide | — | Libellé au-dessus de l’image qui nomme le groupe. À défaut, le groupe se nomme « Image ». |
| `hint` | chaîne de caractères | vide | — | Explication sous le champ. Le slot `hint` accepte également du HTML. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le libellé (C153 (8)). Le bouton utilise la même taille que le libellé, une taille de moins que la valeur, sans modifier la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans aide ou libellé, le bouton est masqué. |
| `accept` | chaîne de caractères | `image/*` | — | Types proposés dans le sélecteur de fichiers et autorisés au dépôt : `.ext`, `type/*` ou `type/sub` séparés par des virgules. |
| `max-size` | nombre | `0` | — | Taille maximale du fichier en octets. 0 signifie aucune limite. Un fichier trop volumineux est refusé avec le motif size affiché sous le champ. Même nom que pour sf-file-upload. |
| `min-width` | nombre | `0` | — | Largeur minimale en pixels. 0 signifie aucune limite. Le champ lit l’image avant de l’accepter et signale une largeur insuffisante avec le motif min-width. |
| `min-height` | nombre | `0` | — | Hauteur minimale en pixels. 0 signifie aucune limite. Le motif de refus est min-height. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille sur l’échelle de sf-input (`1/3`, `1/2`, `1`, `2`, `3`). L’espacement et le nom suivent la taille du champ. Le libellé, le bouton d’aide, la taille du fichier et le message utilisent une taille de moins. La miniature correspond à la hauteur du contrôle de taille supérieure (hauteur de `3` pour `2` et `3`). Les boutons mesurent une taille de moins que le champ. |
| `layout` | chaîne de caractères | `row` | `row`, `preview` | Disposition. row aligne miniature, nom, taille et boutons pour les formulaires et les panneaux étroits. preview place l’image dans un cadre et la même ligne en dessous sur la largeur de l’image, en réservant assez de place pour son nom et les boutons. Convient aux couvertures, avatars, logos et photos de produit. Les boutons restent hors de l’image. |
| `shape` | chaîne de caractères | `square` | `square`, `circle` | Forme de la miniature et du cadre : circle pour un portrait, square pour un objet. |
| `aspect` | chaîne de caractères | vide | — | Proportions du cadre d’aperçu et du cadre de recadrage, par exemple 16/9, 1/1 ou 1.91/1. Par défaut, le cercle utilise 1/1. Sinon, le composant suit les proportions de l’image et utilise 16/9 avant son chargement. |
| `fit` | chaîne de caractères | `cover` | `cover`, `contain` | cover remplit le cadre en conservant le point focal (photo ou couverture). contain affiche toute l’image (par exemple un logo). Les proportions sont préservées. |
| `sources` | chaîne de caractères | `device` | — | Sources séparées par des virgules ou des espaces : device ouvre le sélecteur de fichiers, library demande la bibliothèque de la page (événement library suivi d’un appel à setValue()), url accepte une adresse. Avec une seule source, les boutons y conduisent directement. Avec plusieurs, « Remplacer ▾ » ouvre un menu. |
| `library-label` | chaîne de caractères | vide | — | Libellé de l’option bibliothèque, par exemple « Depuis l’e-mail ». Par défaut : « Depuis la bibliothèque ». |
| `edit` | chaîne de caractères | vide | — | Outils séparés par des virgules ou des espaces : crop pour le cadre (`aspect`, zoom et position) et focus pour le point focal. « Modifier » ouvre une fenêtre (sf-modal ; en plein écran sous md). « Terminé » enregistre crop {aspect, zoom, x, y} et focus {x, y} dans la valeur. « Annuler », Échap, un clic sur le fond ou × conservent la valeur initiale. Le focus revient sur « Modifier ». Le fichier d’origine reste entier. |
| `alt` | chaîne de caractères | `none` | `none`, `field`, `required` | Description de l’image dans le champ. field affiche « Description de l’image » et « Décorative ». required impose une description ou une image marquée décorative avant l’envoi. La valeur contient alt et decorative. |
| `meta` | chaîne de caractères | vide | — | Texte sous le nom du fichier. Par défaut, dimensions de l’image et taille du fichier après chargement, par exemple « 450 × 300 · 2 Ko ». |
| `empty-text` | chaîne de caractères | vide | — | Texte du champ vide. Par défaut : « Aucune image choisie ». |
| `required` | oui/non | non | — | Rend l’image obligatoire et bloque l’envoi sans image. À la perte de focus ou lors de la validation, le champ vide demande de choisir une image. Aucun bouton de suppression n’est proposé. |
| `disabled` | oui/non | non | — | Affiche l’image sans permettre la modification. Comme sur sf-input, le champ désactivé perd son fond et utilise les couleurs du texte et du contour désactivés. Les boutons, le dépôt et le collage sont désactivés. |
| `readonly` | oui/non | non | — | Affiche l’image sans boutons, avec un trait comme pour sf-input en lecture seule. Refuse le dépôt et le collage. |
| `invalid` | oui/non | non | — | État d’erreur. Le contour et le message prennent la couleur d’erreur et le groupe porte aria-invalid. |
| `error-message` | chaîne de caractères | vide | — | Message remplaçant l’aide tant que le champ est en erreur. Le slot `error` accepte également du HTML. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible du groupe en l’absence de libellé dans le champ. Une page qui affiche déjà son propre libellé peut ainsi nommer le groupe sans le répéter. |
| `uploader` | Objet | `null` | — | Propriété permettant à la page de transmettre le fichier, selon le même contrat que sf-file-upload. La fonction asynchrone (file, {signal, onProgress, value}) renvoie la valeur enregistrée ({value, href} ou un identifiant). Le champ lance le transfert et affiche sur l’image un anneau selon onProgress(done, total) et « Annuler ». S’il échoue, le message d’erreur et « Réessayer » apparaissent sous le champ. Le formulaire est bloqué pendant le transfert. Sans cette propriété, l’application envoie le File reçu dans les événements et appelle setValue(). |
| `value` | Objet | `null` | — | Image sous forme de fichier {value, label, mime, size, href, file?}, enrichie des informations disponibles : width, height, alt, decorative, focus {x, y} et crop {aspect, zoom, x, y}. null si le champ est vide. L’attribut accepte une adresse ou le même objet en JSON. |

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
| `clear()` | Objet | Efface la valeur par script, comme setValue(null). Renvoie l’élément. |
| `choose()` | oui/non | Ouvre le sélecteur natif de fichiers comme « Choisir… » ou « Remplacer… » avec la source appareil. Renvoie false si le champ est désactivé ou en lecture seule. |
| `removeImage()` | oui/non | Retire l’image comme le bouton de suppression. Émet input, change et sf-input-image-detach, puis place le focus sur « Choisir… ». Un champ obligatoire signale ensuite l’absence d’image. Indique si une image était présente. |
| `takeFile(args: object)` | oui/non | Accepte un File comme après une sélection utilisateur (source input, drop, paste ou autre source nommée par l’application). Vérifie accept, max-size, min-width et min-height, affiche la miniature via une URL d’objet, puis émet input, change et sf-input-image-attach. En cas de refus, affiche la raison sous le champ et dans rejected. Avec min-width ou min-height, le champ lit l’image et renvoie une promesse du résultat. |
| `setError(args: object)` | Objet | Affiche une erreur et son message, ou les efface si le message est vide. Met à jour error-message et invalid. Renvoie l’élément. |
| `setValue(value: object\|string\|null)` | Objet | Définit l’image par script à partir d’un objet fichier ou d’une adresse. null efface le champ. N’émet aucun événement. Renvoie l’élément. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Émis une fois par modification utilisateur : sélection, dépôt, collage, ajout par adresse, description, édition ou suppression. Le CustomEvent du composant contient la valeur, le File et le nom dans le formulaire. source indique l’action. Avec une fonction de téléversement, change est aussi émis à la fin (source upload) avec l’identifiant enregistré, ou avec source cancel après une annulation. Les événements change natifs des champs internes restent dans le composant. |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Précède change avec les mêmes données pour chaque modification de l’utilisateur, comme pour un champ de fichier natif. Pendant la saisie d’une description, est émis à chaque frappe. |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | Fichier choisi ou déposé. L’application reçoit le File à transmettre et définit ensuite la valeur enregistrée. |
| `sf-input-image-detach` | `{ value: object, name: string }` | L’utilisateur a retiré l’image. detail contient sa valeur précédente. |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Fichiers refusés avec leur motif et leur message : rejected [{file, name, reason, message}]. reason vaut type, empty, size, min-width, min-height, unreadable ou count pour les fichiers supplémentaires d’un dépôt. L’ancien nom sf-image-field:reject transporte les mêmes données jusqu’au 1er décembre 2026. |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | L’utilisateur a choisi la bibliothèque (source library). La page ouvre sa bibliothèque, par exemple les fichiers de Larena ou les images d’un e-mail, puis appelle setValue() avec l’image choisie. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-image>`, contrat `smart.input-image`, version `1.10.7` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un groupe. Fournissez un libellé ou `aria-label`. Commandes clavier : `Tab`, `Enter` et `Espace`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-image` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-image` |

## Voir aussi

- [Envoi de fichiers](/fr/smart/forms/file-upload/) gère plusieurs fichiers avec une liste des transferts et leur progression.
