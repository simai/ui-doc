---
title: "Rendu des champs par type de propriété"
description: "Avec SF.fieldRenderers, affichez, modifiez et filtrez les propriétés selon leur type, produisez le rendu des cellules et transmettez les modifications à l’hôte."
---

# Rendu des champs par type de propriété

Une propriété d’enregistrement — chaîne, nombre, date, choix, référence, fichier ou couleur — conserve la même présentation dans les fiches, les lignes de tableau et les filtres. `SF.fieldRenderers` fournit les fonctions de rendu de chaque type. Le composant ou la page qui les appelle (l’hôte) fournit les valeurs et répond aux requêtes. Les fonctions de rendu n’ont ni stockage ni connexion au serveur propres.

> Cette page décrit la version utilisée pour construire ce site. Sous la norme, une cellule d'affichage uniquement utilise un balisage basé sur la classe. Un élément intelligent apparaît seulement pendant l'édition, et une cellule d'écriture attend `settle`. Voir [Modifier un enregistrement dans une cellule](/fr/guide/smart-components/entries/#modifier-un-enregistrement-dans-une-cellule).

## Réglages disponibles

Chaque type de propriété prend en charge jusqu'à quatre modes :

- **View** affiche une valeur en lecture seule sur une carte d'enregistrement.
- **Edit** fournit un contrôle de formulaire pour modifier la valeur.
- **Cell** affiche une valeur dans une ligne de table.
- **Filter** fournit un contrôle pour le filtrage par cette propriété.

`<sf-view-table>` utilise les renders de cellules et de filtres. La carte d'enregistrement, `<sf-view-properties>`, utilise les rendus de vue et d'édition. Les deux appartiennent à l'ensemble `view`. Voir [Tableau de données](/fr/sets/view/table/) et [Vue de la propriété](/fr/sets/view/properties/). Une page peut appeler directement les mêmes fonctions.

Les renderers sont disponibles sur `window.SF.fieldRenderers`.

| Membre | Objet |
|:---|:---|
| `renderViewField(field, value, host, options)` | Afficher le modèle |
| `renderEditField(field, value, host, options)` | Modifier le modèle |
| `renderCellField(field, value, host)` | Contenu des cellules de table |
| `renderFilterField(field, host)` | Modèle de commande du filtre |
| `FILTER_RENDERERS` | Fonctions de filtre claquées par type de propriété et nom de contrôle du filtre |
| `dateTime` | Date/heure et heure de la journée: `split`, `compose`, `normalizeTime`, `splitTime`, et `composeTime` |
| `registry` | Types de propriétés avec leurs modèles, paramètres et modes |

## Lorsque les renders sont disponibles

Le jeu de render n'a pas de balise pour déclencher le chargement à partir de la balise de page. Le jeu `view` bundles une copie avec chacun des `<sf-view-table>`, `<sf-view>`, et `<sf-view-properties>`. La version fournit également `smart/field-renderers/js/field-renderers.js` sous le chemin de base des composants Smart, `SF.Loader.smartPath`.

`SF.whenFieldRenderers()` renvoie une promesse qui se résolve sur le jeu. Si le jeu est manquant, la fonction charge le fichier autonome une fois, en utilisant le suffixe `.min.js` lorsque `SF.Loader.minified` est activé. Quel que soit le paquet fournit le jeu des expéditions `sf-field-renderers-ready` sur `document`, résoudre la promesse. Ceci permet à la fois le chargement script et la disponibilité :

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` est disponible après le démarrage de Loader. Les scripts qui sont exécutés plus tôt doivent d'abord `await SF.ready`.

La promesse attend aussi les libellés du moteur de rendu dans la langue de la page, pendant au plus `SF_BOOT_CONFIG.languageWait` millisecondes (800 par défaut). En attendant, les libellés des types et des modèles dans `registry`, y compris `label.ru`, sont en anglais. Si la page copie ces libellés dans son balisage, produisez le rendu après `await SF.whenFieldRenderers()` et actualisez-le si les chaînes arrivent ensuite. Abonnez-vous avec `SF.language.onChange(listener)` pour recevoir chaque changement des textes de la page.

## Descripteur de champ

Le premier argument est un objet simple, `field`. Le render utilise la première clé de type définie dans cet ordre : `propertyType`, `type`, `dataType`. Les filtres vérifient `filter.control` en premier et retournent à la recherche de texte si aucun type n'est disponible.

| Clé | Comportement |
|:---|:---|
| `key` | Nom du champ. Le contrôle du formulaire reçoit `name="sf_field_<key>"` et le filtre reçoit `sf_filter_<key>`. |
| `label` | Fournit le contrôle de modification `aria-label` ou `label`, ou l'étiquette de couleur. |
| `template` | Sélectionnez un modèle spécifique au type. Les nombres prennent en charge `stepper`, `scale`, et `meter`. Un seul choix prend en charge `buttons`, plusieurs choix prennent en charge `checklist` et `badges`, et les fichiers prennent en charge `image`, `image_card`, et `image_list`. Omettre pour le [modèle par défaut](#types-de-biens). |
| `templateParams` | Les options de modèle incluent `size`, `swatches`, `trueText`, `falseText`, `badge`, et `language`, décrits ci-dessous. |
| `options` | Choix comme `{value, label}`. Optionnel `color` définit la couleur du badge en utilisant un schéma de cadre ou de valeur hexagonale . Recherche revient à `filter.options`, puis `constraints.options`. |
| `required` | Définit l’attribut `required` du champ pour les chaînes, le texte, les nombres, les dates, les choix, les sélecteurs d’enregistrements et le code. Un booléen obligatoire utilise une case à cocher dans un formulaire avec un bouton Enregistrer, ou un interrupteur pour un changement immédiat (`apply: 'instant'`). Une couleur obligatoire ne peut pas être effacée. |
| `readonly` | Avec `true`, `renderEditField` retourne la vue pour n'importe quel type. |
| `unit` | Unité affichée après un numéro en mode vue. |
| `placeholder` | Conseil dans les champs vides chaîne, texte et enregistrement et les déroulements à choix simple ou multiple. |
| `mask` | Modèle pour une chaîne simple, supporté par le port de vue d'enregistrement 1.16.0. Voir `mask-pattern` dans [Entrées](/fr/smart/forms/inputs/). Les types `phone` et `password` l'ignorent. |
| `nullable` | Quand `false`, une chaîne masquée effacée retourne `""`. |
| `templateParams.size` | Étape de taille pour le modèle de choix `buttons` : `1/2`, `1`, ou `2`. Par défaut à la taille du panneau. |
| `searchPlaceholder` | Indication de recherche dans un sélecteur d’enregistrements. |
| `multiple` | Permet plusieurs fichiers dans un champ de fichier. |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | Restrictions de zone de dépôt de fichiers et texte. |
| `templateParams.swatches` | Palette utilisée pour modifier les montres et les options de filtre. |
| `inheritedValue` | Couleur du thème à utiliser jusqu'à ce qu'une couleur locale soit sélectionnée. |
| `templateParams.trueText`, `templateParams.falseText` | Oui/pas d'étiquettes pour un champ booléen. Également disponible sous `labels.true` et `labels.false`. |
| `templateParams.badge` | Aspect du badge dans une vue ou une cellule. Par défaut, `tonal`. Pour les options choisies, `true` affiche un badge et `false` affiche un point coloré. |
| `templateParams.language` | Langue de code pour `include`, exposé sous `data-language`. |
| `filter` | Options de filtre: `control`, `operators`, `defaultOperator`, `options`, et `searchable`. |

Le seul membre que les renders lisent de `constraints` est `constraints.options`.

## Valeurs par type

Le deuxième argument est la valeur de champ. Vous pouvez enrober un scalar comme `{value, text}`, où `value` détient les données et `text` est la représentation formatée par l'hôte affichée en mode vue. Une échelle numérique a besoin de la `value` sous-jacente .

| Type | Valeur |
|:---|:---|
| `string`, `text`, `include` | Chaîne |
| `email` | Adresse e-mail comme `name@example.com`. Vues et cellules affichent un lien `mailto:`. |
| `password` | `{set: true}` ou `{set: false}`. L'hôte ne fournit jamais le mot de passe stocké. |
| `number` | Le nombre ou la chaîne décimale comme `"1500.50"`. Le modèle `scale` s'attend à 0–100 et affiche d'autres valeurs comme texte. |
| `date` | `YYYY-MM-DD` ou une chaîne date/heure. L'édition du jour préserve l'heure. |
| `datetime` | Date et heure au format ISO 8601, par exemple `2026-11-15T10:30:00`, avec secondes, fractions de seconde et fuseau horaire facultatifs. Accepte également `YYYY-MM-DD` seul. |
| `time` | Heure de la journée au format `hh:mm`, ou `hh:mm:ss` avec des secondes fractionnées en option lorsque l'hôte stocke des secondes. |
| `boolean` | `true` ou `false`. Une valeur manquante signifie désactiver. |
| `choice` | Une valeur de `options` |
| `choices` | Array de valeurs de `options`. Dans une cellule `badges`, chaque élément peut être `{value, text}`. |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`. Inclure `href` uniquement pour un enregistrement que l'utilisateur peut ouvrir. |
| `lookup` | `{value, label}`, ou un tableau de ces objets avec `multiple`. La valeur n'a pas de cible de navigation. |
| `file` | `{label, mime, href, size}` ou un tableau de ces objets. Accepte `name` pour `label` et `mimeType` pour `mime`. Les cellules nécessitent `label`. |
| `color` | Chaîne de couleur comme `#1d4ed8` |

Fournit des noms d'affichage pour les personnes et les enregistrements. Les renders ne résout pas les IDs aux noms.

L’ensemble `view` (`sf-view-properties`, `sf-view-flow`) gère l’affichage et la modification des types `money`, `percent`, `items`, `complex` et `ru.requisites`. Les fonctions de rendu des champs prennent en charge uniquement les cellules et les filtres correspondants. Un montant accepte `{amount, currency}`, ou la seule valeur du montant si `currency` est précisé. Exemples de valeurs formatées : « 1 500,50 RUB », « 12,5 % » et « 3 lignes ». Les montants sont transmis sous forme de chaînes décimales afin de préserver la précision.

## Valeurs de retour

`renderViewField(field, value, host, options)` retourne un modèle littéraire, `SF.nothing` lorsqu'il n'y a rien à afficher, ou `null` lorsqu'il n'y a pas de vue. L'argument `host` est optionnel.

`renderEditField(field, value, host, options)` retourne un modèle littrique, ou `null` si le type n'a pas d'éditeur ou si l'hôte manque de `setFieldValue`. Pour `readonly: true`, il retourne le modèle de vue. Un picteur d'enregistrement (`user`, `record`, `relation`) retourne `null` à moins que l'hôte ne fournisse à la fois `getFieldOptionsPage` et `loadFieldOptions`. Il retourne également `null` si l'hôte répond avec `status: 'unsupported'`.

Utilisez `SF.render(template, container)` pour rendre un modèle dans un conteneur de page. `options.size` définit l'étape de la taille de contrôle à `'1/2'` ou le `'1'` par défaut. Dans une vue, il définit `line` pour les badges, liens et avatars.

Dans une vue `choices`, chaque valeur obtient un `<sf-tag>` suffisamment large pour son texte. Les balises s'enveloppent sur les lignes suivantes, donc même une centaine de valeurs restent lisibles dans une colonne étroite. La vue ne peut pas s'effondrer une longue liste. Sur une carte d'enregistrement, le champ agit comme un bouton pour éditer son groupe, et un bouton ne peut pas contenir un autre contrôle.

L'éditeur `choices` utilise un déroulement multisélection pour jusqu'à 12 options. À 13 ou plus, il utilise des cases à cocher dans deux colonnes lorsque l'espace le permet et une autre. Cela permet de garder les sélections visibles et d'éviter le défilement niché. Pour surcharger la longueur par défaut à n'importe quelle liste, utilisez `template: 'checklist'` ou `template: 'dropdown'`.

Un champ `datetime` utilise un seul [Découleur de date](/fr/smart/forms/datepicker/), `<sf-input-date mode="datetime">`, dont le champ de saisie de l’heure apparaît sous le calendrier. Il accepte par exemple « 15/11/2026 10:30 », utilise la même taille que les autres champs et reprend son nom accessible du libellé. Le champ `time` utilise le même élément avec `mode="time"` et n’affiche que la saisie de l’heure (« 10:30 », par exemple). Pour `datetime`, réglez `min` et `max` sur des dates ou des dates-heures au format ISO. Pour `time`, utilisez `hh:mm`. Réglez `step` sur un intervalle de 1 à 60 minutes.

- Un champ intact n'envoie rien.
- Changer la journée préserve le temps stocké, y compris les secondes et le fuseau horaire. Changer la durée préserve la zone. Une nouvelle valeur n'a pas de zone et représente l'heure locale de l'hôte. Pour l'heure de la journée, garder la même minute renvoie le texte original. Une nouvelle minute préserve le format de stockage, comme `hh:mm:00` lorsque l'hôte stocke des secondes.
- Effacer le champ envoie `null`. Restaurer la valeur originale envoie `undefined`, indiquant aucun changement.
- Le contrôle n'accepte que des valeurs complètes. Un jour comprend toujours un temps. Si le texte saisi ne peut être analysé, le champ restaure la valeur précédente. Les valeurs incomplètes n'atteignent jamais l'hôte.

Un hôte qui rend son propre champ peut utiliser les mêmes aides `SF.fieldRenderers.dateTime`.

| Fonction | Comportement |
|:---|:---|
| `split(value)` | Retourne `{date, time, rest, zone, known}`. Avec `known: false`, la valeur n'est pas une date/heure. |
| `compose(stored, {date, time})` | Retourne `{value}` à écrire ou `{error}` avec `dateMissing`, `dateInvalid`, `timeMissing`, ou `timeInvalid`. |
| `normalizeTime(text)` | Retourne `hh:mm`, une chaîne vide pour entrée vide, ou `null` pour une période invalide. |
| `splitTime(value)` | Analyse une heure de la journée comme `split` analyse une date/heure. |
| `composeTime(stored, text)` | Retourne `{value}` pour écrire (`null` le clarifie) ou `{error: 'timeInvalid'}`. |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

Pour `password`, l’hôte transmet uniquement `{set: true}` ou `{set: false}`. Une valeur absente ou `null` signifie qu’aucun mot de passe n’est défini. Les vues, cellules et champs en lecture seule affichent uniquement « Défini » ou « Non défini » dans la langue de la page. Le champ de modification du mot de passe est vide à l’ouverture (`autocomplete="new-password"`). Son bouton de visibilité s’applique au texte nouvellement saisi et annonce l’action suivante : « Afficher le mot de passe » ou « Masquer le mot de passe ». Si un mot de passe existe, une indication précise qu’une nouvelle saisie le remplacera. Le champ ignore alors `required`. Le laisser vide conserve le mot de passe existant. Seule une saisie déclenche `setFieldValue`. Enregistrer le champ sans le modifier ne supprime pas le mot de passe et ne le transmet pas de nouveau. Ce champ ne permet pas d’effacer un mot de passe existant.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // indéfini : l'utilisateur a effacé le champ, donc la clé est omise lors de l'enregistrement.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'Mot de passe du stockage', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**Chaînes avec masque.** Une chaîne simple munie de `mask` utilise [entrée](/fr/smart/forms/inputs/) avec le motif indiqué. L’hôte reçoit le texte affiché, y compris les caractères littéraux du masque. Un champ vide transmet `null`, ou une chaîne vide avec `nullable: false`. Si la saisie est incomplète, le moteur de rendu transmet le texte saisi et appelle `setFieldError` avec un message invitant à compléter le champ. L’erreur s’affiche à la perte du focus. Si l’hôte ne fournit pas `setFieldError`, le moteur transmet `undefined` afin d’exclure la clé de l’enregistrement. L’erreur disparaît lorsque la saisie est complète.

**Choix avec le modèle `buttons`.** Pour une courte liste comme le mode d’affichage, le niveau ou les options oui/non/peut-être, le champ utilise [Contrôle segmenté](/fr/smart/actions/segmented/) avec un bouton par option. Tab place le focus dans le groupe. Les flèches déplacent la sélection, Espace ou Entrée la valident. Les lecteurs d’écran annoncent un groupe de boutons radio. Sur un écran étroit, les boutons passent à la ligne et conservent leur type de commande. Réglez `size` sur `1/2`, `1` ou `2`, ou utilisez la taille héritée du panneau. La piste s’aligne sur les champs voisins, à la hauteur d’un bouton de même taille. Une option numérique comme `2` renvoie un nombre. Sélectionner de nouveau le bouton actif efface un champ facultatif (`null`) et maintient la sélection d’un champ obligatoire. En lecture seule, le groupe affiche la sélection sans permettre de la modifier. Désactiver le champ désactive tout le groupe.

`renderCellField(field, value, host)` retourne le même format de contenu qu'un hôte passe à la table : une chaîne, un objet `{component: {type, props}}` ou un tableau de ceux-ci. Couleur et code retournent des modèles litt. Un résultat `null` indique à la table d'afficher la valeur telle qu'elle est fournie. Les éléments cellulaires utilisent `line` défini à `1/2` de manière à ce que le dimensionnement d'un contrôle n'augmente pas la hauteur de ligne.

`renderFilterField(field, host)` retourne un modèle de contrôle de filtre. `FILTER_RENDERERS` expose les mêmes fonctions par type de propriété et par nom de contrôle: `range`, `date-range`, `multi-select`, `single-select`, `entity-multi-select`, et `entity-single-select`.

## Hôte et modifications

Le jeu de render n'émet aucun événement propre. Un éditeur écoute `change` sur son contrôle de formulaire, plus `input` pour les chaînes, le texte, les numéros et le code, puis appelle `host.setFieldValue(field, value)`. L'hôte stocke la valeur et décide quand rendre à nouveau.

| Type | Valeur passée à `setFieldValue` |
|:---|:---|
| `string`, `text`, `include` | Chaîne. Pour les chaînes avec masque, les caractères littéraux visibles du masque sont inclus. |
| `email` | Adresse avec espace blanc de tête et de traînée supprimé. Si l'adresse semble non valide, le champ affiche une erreur demandant une adresse email. Les hôtes avec `setFieldError` reçoivent l'entrée et l'erreur. D'autres hôtes reçoivent `undefined`. |
| `password` | Mot de passe nouvellement saisi, ou `undefined` lorsque l'entrée est effacée. |
| `number` | Nombre, ou `null` lorsque climé. Si la valeur originale était une chaîne ou le champ déclare `precision`, il retourne une chaîne décimale comme `"1500.50"` et rejette les décimales en excès. Le modèle `stepper` retourne la valeur numérique d'un [champ de quantité](/fr/smart/forms/quantity/) avec `step`, `min` et `max`. Les places décimales proviennent de `precision`, puis `step`, par défaut à deux. Les entiers n'ont pas de décimales. |
| `date` | Date chaîne, en conservant l'heure précédente pour une valeur date/heure. |
| `datetime` | La chaîne date/heure ISO 8601, `null` lorsqu'il est effacé ou `undefined` lorsqu'il est restauré à la valeur originale. |
| `time` | Chronologie, `null` lorsque cleaned, ou `undefined` quand restauré à la valeur originale. |
| `boolean` | `true` ou `false`, plus `null` pour un champ optionnel. |
| `choice` | Valeur de l'option. Le modèle `buttons` peut également envoyer `null` lorsque le bouton actif est repoussé. |
| `choices` | Arrangement de valeurs. |
| `user`, `record`, `relation` | Enregistrement sélectionné sous `{value, label}`, ou `null`. |
| `lookup` | Option sélectionnée comme `{value, label}`, ou `null`. Avec `multiple`, un tableau. |
| `file` | Les fichiers restants après la suppression comme un tableau, un fichier unique, ou `null`. Pour un fichier unique avec le modèle `image`, le [champ image](/fr/smart/forms/image-field/) retourne un objet de fichier avec un `File` dans `file` et son URL dans `href`, ou `null` après la suppression. |
| `color` | Corde de couleur. |

Chaque méthode d'hôte optionnelle permet une capacité spécifique.

| Méthode hôte | Objet |
|:---|:---|
| `formatFieldValue(field, value)` | Formatage personnalisé dans les vues et dans les cellules de date et de numéro. Retourne une chaîne ou rien. |
| `getFieldText(key)` | Personnalise les libellés tels que « Oui », « Réessayer » et « Charger la suite ». |
| `setFieldError(field, message)` | Signale une erreur de champ affichée par le render, comme une chaîne masquée incomplète. Un message `null` élimine l'erreur. |
| `getFieldOptionsPage(field)` | Fournit une page de résultats au sélecteur d’enregistrements sous la forme `{items, status, nextCursor}`. |
| `loadFieldOptions(field, {cursor, search})` | Demande la page suivante ou une recherche. |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | Lisez ou écrivez la chaîne de recherche du sélectionneur d'enregistrements. |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | Gérer les téléchargements. La zone de téléchargement nécessite les deux méthodes. |
| `retryFieldUpload(field, index)` | Retraite un téléchargement de fichier. |

Les filtres utilisent un autre hôte qui gère l'état de dialogue du filtre de table. Utilisez `getFilterControlValue(key)` et `patchTempFilterValue(key, {value, values, operator, currency})` pour lire ou modifier la valeur. La liste `values` contient les valeurs collées dans une condition `in`. Pour les champs monétaires qui acceptent plusieurs devises, `currency` indique la devise. Les identifiants des opérateurs suivent le format `snake_case`, par exemple `not_empty`, `last_days` et `next_days`. Utilisez `getFilterOperatorLabel(operator)` pour obtenir le libellé d’un opérateur. Utilisez `getVisibleFilterOptions(field)` et `renderFilterOption(field, option)` pour la liste d'options, `getFilterOptionSearch(key)` et `patchTempFilterOptionSearch(key, search)` pour les recherches d'options, et `getEndpointFilterPage(field)` et `loadEndpointFilterPage(field, cursor, search)` pour les options fournies par le serveur. `host.size` définit l'étape de taille des contrôles de filtre.

## Appeler les renders

### Valeur en lecture seule

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: 'Poids', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### Champ éditable

```js
const values = {title: 'SIMAI : paiements'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'Titre', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### Cellule de tableau

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: 'Publié', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: 'Publié', appearance: 'tonal', scheme: 'success'} }}
```

### Exemple de visualisation, de modification et de rendu de cellules

La page obtient les renders par `SF.whenFieldRenderers()`, affiche quatre champs en lecture seule et deux champs modifiables, puis montre les valeurs reçues par l'hôte et le contenu de la cellule en dessous d'eux.

:::example {id="guide/field-renderers/overview" label="Aperçu"}
:::

Voir le [type de propriété galerie](/fr/guide/smart-components/property-types/) pour chaque type et modèle en mode de visualisation et de modification.

## Types de biens

La table vient du registre de la version, la même liste disponible pour une page par le biais de `SF.fieldRenderers.registry`. Générez-la avec `node scripts/build-property-types-reference.mjs`. Les éditions manuelles divergeront de la version lorsque la vérification se déroule.

Les colonnes **Affichage** et **Modifier** indiquent si le type dispose de son propre contrôle pour afficher ou modifier la valeur. Dans **Cellule** et **Filtre**, « Personnalisé » désigne une fonction propre au type. « Texte » indique que la cellule affiche la valeur telle quelle ou que le filtre effectue une recherche textuelle.

| Type | Nom | Modèles | Paramètres | Affichage | Modifier | Cellule | Filtre |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | Chaîne | `input` — Entrée texte (par défaut) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `phone` | Téléphone | `phone_input` — Entrée du téléphone avec code pays (par défaut) | `defaultCountry`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `password` | Mot de passe | `input` — Entrée du mot de passe (par défaut) | `placeholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `url` | URL | `input` — Entrée URL (par défaut) | `placeholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `email` | Courriel | `input` — Entrée par courriel (par défaut) | `placeholder`, `autocomplete`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `link` | Lien avec le texte | `link` — Lien (par défaut) | `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `ru.inn` | Numéro d'identification du contribuable russe | `input` — Entrée numérique (par défaut) | `holder`, `placeholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `text` | Texte | `textarea` — Entrée textuelle multilingue (par défaut) | `placeholder`, `required`, `readonly` | Oui | Oui | Texte | Personnalisé |
| `html` | Texte riche | `editor` — Éditeur (par défaut) | `placeholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Texte |
| `number` | Numéro | `input` — Entrée du nombre (par défaut), `stepper` — Boutons minus et plus, `scale` — Échelle de niveau, `meter` — Fraction d'une limite | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `date` | Date | `datepicker` — Date d'entrée avec calendrier (par défaut) | `min`, `max`, `format`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `datetime` | Date et heure | `datepicker` — Date et heure d'entrée (par défaut) | `min`, `max`, `step`, `format`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `time` | Heure | `timepicker` — Entrée du temps (par défaut) | `min`, `max`, `step`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `boolean` | - Oui. | `switch` — Interrupteur (par défaut), `checkbox` — Case de contrôle, `buttons` — Oui/Non boutons | `trueText`, `falseText`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `choice` | Choix unique | `dropdown` — Déroulement (par défaut), `buttons` — Boutons | `options`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `choices` | Choix multiple | `dropdown` — Déroulement (par défaut), `checklist` — Cases de contrôle, `badges` — Insignes | `options`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `user` | Utilisateur | `reference_picker` — Choix des employés (par défaut) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `record` | Enregistrement | `reference_picker` — Sélectionneur d'enregistrement (par défaut) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `relation` | Rapport | `reference_picker` — Sélectionneur d'enregistrement (par défaut) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `lookup` | Recherche | `source_picker` — Picker de recherche (par défaut) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `file` | Fichier | `upload` — Téléchargement de fichier (par défaut), `image` — Image, `image_card` — Carte d'image, `image_list` — Liste d'images | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `color` | Couleur | `color_picker` — Choix de couleurs (par défaut) | `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `include` | Code | `script` — Code (par défaut) | `required`, `readonly` | Oui | Oui | Personnalisé | Texte |
| `money` | Deniers | `money_input` — Montant en monnaie (par défaut) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `percent` | Pourcentage | `input` — Entrée du nombre (par défaut), `stepper` — Boutons minus et plus, `scale` — Échelle de niveau, `meter` — Fraction d'une limite | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | Oui | Oui | Personnalisé | Personnalisé |
| `items` | Lignes | `rows` — Tableau des lignes (par défaut) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | Non | Non | Personnalisé | Personnalisé |
| `complex` | Composée | `parts` — Pièces (par défaut) | `parts`, `required`, `readonly` | Non | Non | Texte | Texte |
| `ru.requisites` | Informations concernant l'enregistrement | `requisites` — bloc de données d'enregistrement (par défaut) | `parts`, `required`, `readonly` | Non | Non | Texte | Texte |
