---
title: "Envoi de fichiers"
description: "Permet de choisir ou de déposer des fichiers et affiche leur liste, leur progression et leurs erreurs d’envoi."
---

# Envoi de fichiers

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

Le composant accepte les fichiers du sélecteur natif ou d’un glisser-déposer. La liste affiche la progression et l’état de chaque fichier. L’application assure la transmission et la validation des fichiers.

Pour le même rendu avec des classes CSS, consultez [Envoi de fichiers](/fr/components/forms/file-upload/). Le composant `<sf-file-upload>` construit le balisage à partir de ses attributs.

## Exemple

:::example {id="smart-components/file-upload/overview" label="Résultat" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## Balisage

Donnez à la zone un nom accessible qui décrit l’action.

```html
<sf-file-upload aria-label="Choisir des documents"></sf-file-upload>
```

Le texte d’invitation ne suffit pas comme nom accessible : fournissez `aria-label`. Sans texte personnalisé, l’invitation suit la langue de la page.

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle la taille : `1/2`, `1` ou `2`. La zone et les lignes de fichiers changent de taille ensemble.

:::example {id="components/file-upload/smart-sizes" label="Tailles 1/2, 1 et 2"}
:::

### Contenu de la zone

`link-text`, `text`, `supporting-text` • [référence](#attributs)

`link-text` donne le texte du lien (« Choisir un fichier »), `text` le texte qui le **suit** sur la même ligne (« ou le déposer ici »). `text` ne remplace pas `link-text` et ne correspond pas à l’invitation entière : il s’ajoute au texte du lien. `supporting-text` affiche une aide sous l’invitation. À défaut, le composant utilise `formats` ou, sans `formats`, déduit les formats de `accept`. Sans aucune indication, il omet la ligne des formats. `icon` change l’icône de la zone ; l’icône neutre par défaut est `upload_file`.

:::example {id="smart-components/file-upload/composition" label="Contenu de la zone"}
:::

### Un ou plusieurs fichiers

`accept`, `multiple` • [référence](#attributs)

`accept` indique les types de fichiers autorisés dans le sélecteur natif et lors d’un dépôt. `sf-file-upload-rejected` signale les fichiers refusés. Vérifiez aussi le contenu et la taille côté application et côté serveur. Avec `multiple`, les nouveaux fichiers s’ajoutent aux précédents et les doublons sont ignorés. En sélection unique, chaque fichier accepté remplace le précédent.

:::example {id="components/file-upload/smart-selection" label="PDF et Word"}
:::

### Limites

`max-files`, `max-size`, `max-total-size`, `required` • [référence](#attributs)

`max-files` limite le nombre de fichiers, `max-size` la taille de chaque fichier et `max-total-size` la taille totale, en octets. `0` signifie sans limite. Un fichier refusé n’est pas ajouté ; la raison apparaît sous la zone. `required` bloque l’envoi si la sélection est vide (« Ajoutez un fichier » ou, avec `multiple`, « Ajoutez au moins un fichier »). Indiquez ces limites dans l’aide avant la sélection.

:::example {id="smart-components/file-upload/limits" label="Jusqu’à trois fichiers de 5 Mo" log="sf-file-upload-rejected" log_open=false}
:::

### Présentation

`root-class` ajoute à la zone des classes utilitaires de SIMAI Framework pour le fond, les marges internes et le rayon, sans CSS personnalisé.

:::example {id="components/file-upload/smart-customization" label="Présentation"}
:::

## États

L’application définit l’état de chaque ligne dans `state`, via `setItems()`.

### Envoi en cours

`state: 'process'` affiche une barre de progression. La valeur `progress` entre 0 et 100 détermine la progression affichée.

:::example {id="smart-components/file-upload/state-process" label="Fichier en cours d’envoi"}
:::

### Envoyé

`state: 'done'` affiche une marque de réussite.

:::example {id="smart-components/file-upload/state-done" label="Fichier envoyé"}
:::

### Erreur

`state: 'error'` affiche la raison sur une ligne distincte dans la couleur d’erreur (« Non envoyé : … » à partir de `errorMessage`) et un bouton « Réessayer » dont le nom accessible inclut le nom du fichier.

:::example {id="smart-components/file-upload/state-error" label="Fichier dont l’envoi a échoué"}
:::

### Désactivé

`disabled` • [référence](#attributs)

`disabled` désactive la sélection et le dépôt, retire la zone de l’ordre de `Tab` et désactive les boutons des lignes. La liste reste visible.

:::example {id="components/file-upload/smart-disabled" label="Zone désactivée"}
:::

## Comportement

### Transmission et états des fichiers

La sélection émet `sf-file-upload-attach` avec `event.detail.files` (tableau de fichiers) et `event.detail.source` : `input` pour le sélecteur natif ou `drop` pour un dépôt. Chaque entrée contient `file` (le `File` choisi), `name` et `fileSize` pour le libellé de la ligne, `progress` de 0 à 100 et `state` pour l’état de l’envoi (`process`, `done` ou `error`). Avant l’envoi, l’état initial est ready. `getItems()` renvoie la liste actuelle. L’événement natif `change` provient du sélecteur. Pour traiter à la fois le sélecteur et le dépôt, écoutez `sf-file-upload-attach`.

L’application met à jour la progression via `setItems()`. En cas d’erreur, définissez `state: 'error'` et renseignez `errorMessage`. L’état `done` déclenche `sf-file-upload-completed` et `error` déclenche `sf-file-upload-failed`. Lorsque tous les fichiers passent à `done`, `sf-file-upload-finished` est émis. Le composant compare les listes successives : transmettez à `setItems()` de nouveaux objets pour les entrées modifiées.

:::example {id="components/file-upload/smart-states" label="Trois fichiers en cours d’envoi"}
:::

### Entrée de la liste

Chaque entrée est un objet ordinaire. `getItems()` renvoie ces objets et `setItems()` les accepte. Les événements incluent l’entrée dans `event.detail.item`, son `index` et la liste complète `items`. Après une sélection, le composant construit ces entrées et conserve le `File` natif dans chacune.

| Clé | Valeur |
|:---|:---|
| `id` | Identifiant stable entre les appels à `setItems()`. Il permet de traduire les changements d’état en événements `sf-file-upload-failed`, `sf-file-upload-completed` et `sf-file-upload-finished`. Pour un fichier sélectionné, il s’agit de `<nom>-<taille>-<lastModified>`. Sans `id`, le composant identifie l’entrée par le fichier ou par son nom et sa position. |
| `name` (ou `fileName`) | Nom affiché sur la ligne. Si les deux propriétés manquent, le composant utilise `File`. |
| `fileSize` (ou `sizeText`) | Taille déjà formatée (« 348 Ko ») pour une entrée sans `File` ni `size` en octets. Si `File` ou `size` fournit le nombre d’octets, la ligne utilise la langue et les unités de la page. |
| `progress` | De 0 à 100. Les décimales sont conservées et les valeurs hors limites sont ramenées à la borne la plus proche. `null` indique une progression inconnue : la barre s’anime sans pourcentage. La valeur 100 ne passe pas automatiquement l’entrée à `done`. |
| `state` (ou `status`) | `ready` : sélectionné, en attente d’envoi, sans barre. `process` : progression. `done` : marque de réussite. `error` : raison de l’échec et bouton de nouvelle tentative. La sélection et le dépôt créent des entrées dans l’état `ready`. L’application ou `uploader` les fait passer à `process`. |
| `errorMessage` (ou `error`) | Motif de l’échec en `error`. Une ligne dans la couleur d’erreur affiche « Non envoyé : … ». |
| `retryText` | Libellé du bouton de nouvelle tentative dans le balisage à classes. La ligne Smart affiche « Réessayer » avec le nom du fichier dans son nom accessible. |
| `icon` | Icône de la ligne à classes. La ligne Smart détermine l’icône du type de fichier avec `sf-file-preview`. |
| `imageUrl` | Image d’aperçu pour tout type de fichier : miniature, image vidéo ou page d’un PDF. Une photo sélectionnée fournit aussi son propre aperçu. |
| `stored` | `true` indique un fichier déjà enregistré. Le bouton de suppression identifie le fichier et demande confirmation avant de l’effacer. |
| `href` | Adresse du fichier envoyé (`done`). Son nom devient un lien et la ligne propose de le télécharger. |
| `file` | Objet `File` natif que l’application peut transmettre. Le composant n’en lit pas le contenu. |

Définissez explicitement `state` et `progress` dans chaque entrée passée à `setItems()`. L’application gère la transmission et la validation serveur. Elle actualise `progress` et `state` via `setItems()` au fil de l’envoi.

### Retrait et nouvelle tentative

Les boutons d’une ligne permettent de retirer le fichier ou de relancer un envoi en échec. `sf-file-upload-detach` et `sf-file-upload-retry` fournissent `detail.item`, `detail.index` et `detail.items`. Une nouvelle tentative ramène le fichier à `process` ; la progression reste indéterminée jusqu’au prochain signal du transfert. La fonction de téléversement ou l’application gère la requête. `removeItem({index})` et `clear()` retirent les fichiers par script.

### Écouter les événements avant l’enregistrement

`onFileAdd()` et les autres méthodes de `on…()` sont disponibles une fois l’élément enregistré par le chargeur. Les appeler avant l’enregistrement de `<sf-file-upload>` provoque `… is not a function`. Deux solutions sont possibles.

```js
// 1. Écouter l’événement qui remonte depuis l’élément, sans appeler de méthode.
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. Attendre l’enregistrement de l’élément avant d’appeler ses méthodes.
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached` est émis pour chaque fichier ajouté et `sf-file-upload-attach` une fois pour toute la sélection. Les méthodes correspondent aux événements `sf-file-upload-attached`, `sf-file-upload-failed`, `sf-file-upload-completed`, `sf-file-upload-detach`, `sf-file-upload-retry` et `sf-file-upload-finished`.

### Envoi des fichiers

Si le champ porte `name`, le formulaire ajoute dans `FormData` une entrée de ce nom par fichier : un objet `File` pour un fichier choisi localement ou l’identifiant d’un fichier déjà enregistré. Un champ désactivé ou sans nom est exclu. Pour lancer l’envoi dès la sélection, définissez `uploader`. Dans l’exemple, le serveur renvoie du JSON avec la clé `id`.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('Le serveur a refusé le fichier');
  const {id} = await response.json();
  return {value: id};
};
```

### Importation dans le navigateur sans serveur

Les fichiers sont enregistrés dans IndexedDB. Chaque ligne indique la sélection, la validation, l’enregistrement ou la nouvelle tentative après un échec.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → entrée

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // la barre progresse
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('Le fichier dépasse 5 Mo');
    await put(item.id, item.file); // écriture dans IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

`errorMessage` s’affiche sur une ligne sous le nom du fichier. Le bouton de nouvelle tentative identifie ce fichier : l’utilisateur peut lire la raison de l’échec puis cliquer sur « Réessayer » pour le renvoyer.

IndexedDB est indisponible dans le cadre de documentation, donc `put()` conserve les fichiers en mémoire. Le reste reprend le code ci-dessus. Activez « Stockage plein », choisissez un fichier, désactivez ce réglage puis cliquez sur « Réessayer ».

:::example {id="smart-components/file-upload/browser-import" label="Importation sans serveur" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## Accessibilité

- `Tab` place le focus sur la zone, qui se comporte comme un bouton. `Enter` ou `Space` ouvre le sélecteur natif. Donnez à `aria-label` un nom décrivant l’action, par exemple « Choisir des documents ». L’invitation seule ne suffit pas.
- Les boutons de retrait et de nouvelle tentative de chaque ligne ont des noms accessibles distincts. Ils sont désactivés si le composant est désactivé.
- La sélection native au clavier permet les mêmes choix que le glisser-déposer.
- Annoncez la fin de la transmission par du texte, par exemple dans une région portant `aria-live`. Le changement d’icône seul ne déclenche aucune annonce.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `name` | chaîne de caractères | vide | — | Nom utilisé par le formulaire. Il transmet une entrée par fichier : un File pour une sélection locale ou l’identifiant enregistré (value) après téléversement. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille sur l’échelle de sf-input (`1/3`, `1/2`, `1`, `2`, `3`). Le texte de la zone suit la taille du champ et les espacements suivent leur échelle. Le libellé, le bouton d’aide et le message de refus mesurent une taille de moins. La ligne de fichier utilise les trois tailles de cette famille (`1/2` pour `1/3`, `2` pour `3`). |
| `label` | chaîne de caractères | vide | — | Libellé visible au-dessus de la zone, de couleur de texte et une taille en dessous du texte de la zone (C153 (1)). Il nomme la zone en l’absence de `aria-label`. `required` ajoute un astérisque dans la couleur du libellé. Sans libellé, la ligne est omise. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le libellé (C153 (8)). Le bouton suit la taille du libellé et conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans aide ou libellé, il est masqué. |
| `icon` | chaîne de caractères | `upload_file` | — | — |
| `link-text` | chaîne de caractères | — | — | Si la valeur est vide, le composant utilise la langue de la page (« Cliquez pour envoyer » en français). |
| `text` | chaîne de caractères | — | — | — |
| `formats` | chaîne de caractères | vide | — | Ligne des formats sous l’action. Par défaut, elle est déduite de `accept`. Sans indication des formats acceptés, elle est omise. |
| `supporting-text` | chaîne de caractères | vide | — | Texte d’aide. Utilise formats par défaut. |
| `accept` | chaîne de caractères | vide | — | — |
| `multiple` | oui/non | non | — | — |
| `max-size` | nombre | `0` | — | Taille maximale par fichier en octets. 0 signifie aucune limite. Les fichiers trop volumineux sont refusés avec le motif size affiché sous la zone. |
| `min-size` | nombre | `0` | — | Taille minimale en octets. 0 signifie aucune limite (motif min-size). Les fichiers vides sont toujours refusés (empty). |
| `max-files` | nombre | `0` | — | Nombre maximal de fichiers pour une sélection multiple. 0 signifie aucune limite (motif count). Une zone de sélection unique conserve un seul fichier et le remplace à la sélection suivante. |
| `max-total-size` | nombre | `0` | — | Taille maximale cumulée des fichiers, en octets. 0 signifie aucune limite (motif total). |
| `disabled` | oui/non | non | — | — |
| `required` | oui/non | non | — | Bloque l’envoi sans fichier. Le navigateur signale la zone avec value-missing : « Ajoutez un fichier » ou, en mode multiple, « Ajoutez au moins un fichier ». |
| `invalid` | oui/non | non | — | État d’erreur visible. La bordure en pointillés de la zone prend la couleur d’erreur. |
| `error-message` | chaîne de caractères | vide | — | Message sous le contrôle pendant l’état d’erreur, dans la couleur d’erreur. Expliquez le problème comme pour les autres champs (`sf-input`, `sf-input-choice`). Ce texte décrit le contrôle natif. Sans `invalid`, aucun message n’apparaît. |
| `aria-label` | chaîne de caractères | vide | — | — |
| `items` | liste | `[]` | — | Liste des fichiers et état de leur envoi. Un fichier choisi ou déposé commence en ready (sélectionné, non transmis). L’application ou le téléverseur le passe en process avec progress de 0 à 100, puis en done ou error. Chaque entrée en process correspond à un transfert. |
| `uploader` | Objet | `null` | — | Propriété : fonction asynchrone (file, {signal, onProgress, item}) renvoyant la valeur enregistrée ({value, href} ou identifiant). Le composant lui confie chaque fichier ready ou à renvoyer et gère la ligne : process et progression par onProgress(done, total), done avec la valeur ou error avec le message et la raison de l’échec. Retirer le fichier interrompt l’envoi via signal. Sans cette fonction, l’application gère items et traite retry. |
| `value` | liste | `[]` | — | Fichiers transmis avec le formulaire au format sf-input-image : {label, mime, size, file} pour un fichier local et {value, label, mime, size, href} pour un fichier enregistré. Les fichiers déjà enregistrés sont présentés comme envoyés. L’attribut accepte un tableau JSON ou des adresses séparées par des virgules. |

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
| `removeItem(args: object)` | Objet | Retire l’entrée à l’indice donné. Un indice hors liste ne produit aucun effet. Renvoie l’élément. |
| `clear()` | Objet | Vide la liste. Renvoie l’élément. |
| `getItems()` | liste d’objets | Fichiers de la liste sous forme d’objets. |
| `setItems(items: array)` | Objet | Remplace la liste par ces entrées (name, fileSize, state, progress, errorMessage). Renvoie l’élément. |
| `setState(state: object)` | Objet | Applique plusieurs paramètres à la fois : size, icon, linkText, text, formats, supportingText, accept, multiple, disabled et items. Renvoie l’élément. |
| `onFileAdd(handler: function, options?: object)` | Objet | Écoute sf-file-upload-attached. Le gestionnaire reçoit l’événement. Renvoie l’élément. |
| `onFileError(handler: function, options?: object)` | Objet | Écoute sf-file-upload-failed. Le gestionnaire reçoit l’événement. Renvoie l’élément. |
| `onFileComplete(handler: function, options?: object)` | Objet | Écoute sf-file-upload-completed. Le gestionnaire reçoit l’événement. Renvoie l’élément. |
| `onFileRemove(handler: function, options?: object)` | Objet | Écoute sf-file-upload-detach. Le gestionnaire reçoit l’événement. Renvoie l’élément. |
| `onFileRetry(handler: function, options?: object)` | Objet | Écoute sf-file-upload-retry. Le gestionnaire reçoit l’événement. Renvoie l’élément. |
| `onComplete(handler: function, options?: object)` | Objet | Écoute sf-file-upload-finished. Le gestionnaire reçoit l’événement. Renvoie l’élément. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ files: array, source: "input" \| "drop" }` | Des fichiers ont été choisis dans le sélecteur ou déposés. Dans ce dernier cas, `detail` contient `files` et `source: 'drop'`. Le formulaire est informé dans les deux cas. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | Des fichiers ont été choisis pour l’envoi. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | Un fichier a été ajouté à la liste. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | Un fichier a été retiré de la liste. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Fichiers refusés à la sélection ou au dépôt, chacun avec une raison et un message : type absent d’accept, fichier supplémentaire en sélection unique ou doublon. Le même message s’affiche sous la zone. L’ancien nom sf-file-upload:reject transmet les mêmes données jusqu’au 1er décembre 2026. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | Un fichier en échec est renvoyé. La ligne reprend la transmission avec progress à null (barre animée sans chiffre) jusqu’à la première progression. Le téléverseur renvoie le fichier ou, à défaut, la page traite l’événement. L’ancien nom sf-file-upload:retry transmet les mêmes données jusqu’au 1er décembre 2026. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | Une entrée passe en process après une sélection, un dépôt ou une nouvelle tentative. Son transfert commence. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | L’application a actualisé la progression d’une entrée en process : `{id, done, total}` avec total égal à 100. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | Le fichier a été envoyé. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | L’envoi du fichier a échoué. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | Une entrée en process a été retirée par l’utilisateur ou l’application. Son transfert a pris fin sans aboutir. |
| `sf-file-upload-finished` | `{ items: array }` | Tous les fichiers ont été traités. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-file-upload>`, contrat `smart.file-upload`, version `1.6.5` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran l’annoncent comme un bouton. Indiquez de préférence un libellé ou `aria-label`. Commandes au clavier : `Tab`, `Enter`, `Espace`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-upload` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-upload` |

## Voir aussi

- [Champ d’image](/fr/smart/forms/image-field/) accepte une seule image avec miniature.
- [Zone de téléversement avec des classes CSS](/fr/components/forms/file-upload/) présente la même zone en HTML statique.
- Recettes : [« Téléversement de fichiers avec progression »](/fr/recipes/progress/file-upload-progress/)
