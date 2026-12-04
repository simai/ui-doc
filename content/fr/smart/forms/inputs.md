---
title: "Champ de texte"
description: "Permet de saisir sur une ligne un nom, une adresse e-mail, un mot de passe, un téléphone ou une URL, avec libellé, aide, erreur et masque de saisie."
---

# Champ de texte

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.0]{variant=outline scheme=on-surface size=1/2}

Le champ de texte accepte un nom, une adresse e-mail, un mot de passe, un numéro de téléphone, une URL ou une requête de recherche sur une seule ligne. Il peut afficher un libellé, une aide et un message d’erreur. Sa valeur est envoyée avec le formulaire comme celle d’un champ natif.

Équivalent CSS pour un balisage statique sans JavaScript : [Champs de texte](/fr/components/forms/inputs/).

## Exemple

Remplissez la demande et cliquez sur « S’inscrire ». Un champ obligatoire vide ou une adresse e-mail incomplète affiche une erreur. Corrigez la valeur puis quittez le champ pour la lever. Le journal sous l’exemple affiche les événements et les valeurs envoyées.

:::example {id="smart-components/inputs/overview" label="Demande" preview=sandbox log_console=true log_open=false}
:::

Donnez au champ un libellé et un nom pour le formulaire.

```html
<sf-input label="E-mail professionnel" name="email" input-type="email" required></sf-input>
```

## Quand l’utiliser

- **Valeur saisie sur une ligne** : nom, adresse e-mail, mot de passe, numéro de téléphone, URL ou requête de recherche.
- **Nombre saisi en entier** : montant, poids ou dimension. Utilisez un champ avec `input-type="number"` et consultez [Type de valeur](#type-de-valeur).

## Quand choisir un autre composant

- **Texte sur plusieurs lignes** : [Zone de texte](/fr/smart/forms/textarea/).
- **Petit entier modifié par paliers** : pour une quantité ou un nombre de personnes, utilisez [Quantité](/fr/smart/forms/quantity/).
- **Choix parmi des options connues** : [Boutons radio](/fr/smart/forms/radio/) pour quelques options visibles, [Sélection par recherche](/fr/smart/forms/lookup/) pour une longue liste de personnes ou d’objets.
- **Date ou heure** : [Calendrier](/fr/smart/forms/datepicker/).
- **Téléphone avec choix du pays** : [Indicatif téléphonique](/fr/smart/forms/country-code/).

## Usages courants

### Libellé et aide

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` • [référence](#attributs)

Le libellé nomme le champ pour tous les utilisateurs. L’aide sous le champ reste visible. `placeholder` montre un exemple de format dans le champ vide ; il disparaît à la saisie et ne remplace pas le libellé. `required` ajoute un astérisque et bloque l’envoi du champ vide. `help` ajoute au libellé un bouton « ? » qui donne une explication complémentaire sans modifier la hauteur de ligne.

:::example {id="smart-components/inputs/label" label="Libellé et recherche" preview=inline}
:::

Si la page affiche déjà le libellé ou si le champ se trouve dans un panneau sans libellé, donnez-lui `aria-label` pour les lecteurs d’écran. En présence d’un libellé visible, `aria-label` reste sans effet. Fournissez du HTML dans les slots `hint` et `error` pour personnaliser l’aide et l’erreur.

La ligne du libellé n’a pas de slot pour [bouton « ? »](/fr/smart/feedback/help-mark/). Pour assembler un champ et son explication avec des classes CSS, consultez [Champs de texte → Aide associée au libellé](/fr/components/forms/inputs/#champ-avec-aide-d-étiquette).

### Type de valeur

`input-type`, `autocomplete`, `inputmode` • valeur par défaut : `input-type="text"` • [référence](#attributs)

Le type de champ aide le navigateur à vérifier une adresse e-mail ou une URL, masquer un mot de passe, proposer le remplissage automatique et choisir le clavier tactile. Il vérifie aussi `minlength`, `maxlength` et `pattern` avant l’envoi.

:::example {id="smart-components/inputs/types" label="Types de valeurs" preview=inline}
:::

| Valeur | Quand l’utiliser |
|:---|:---|
| `text` | nom, titre ou texte quelconque sur une seule ligne |
| `email` | adresse e-mail : validation du format et clavier avec « @ » sur téléphone |
| `password` | mot de passe : caractères masqués |
| `tel` | téléphone : clavier numérique ; [masque](#masque-de-saisie) définit le format |
| `url` | adresse du site : le navigateur vérifie que l’URL est complète |
| `search` | recherche dans une page ou une liste |
| `number` | nombre saisi directement, comme un montant ou un poids ; `min`, `max` et `step` définissent les limites et le pas |

Pour un petit entier à modifier avec « − » et « + », utilisez [Quantité](/fr/smart/forms/quantity/).

### Icônes et texte dans le champ

`icon-start`, `text-start`, `text-end`, `hint-icon` • [référence](#attributs)

Une icône de début indique le type de saisie. Un préfixe (par exemple `https://` ou « +33 ») affiche une partie fixe qui n’entre pas dans la valeur. Un suffixe indique l’unité ou la devise. Une icône de fin peut signaler une aide. Les positions suivent le sens de lecture, y compris de droite à gauche. Les slots `start` et `end` acceptent votre contenu.

:::example {id="smart-components/inputs/composition" label="Icônes et texte" preview=inline}
:::

Les icônes sont décoratives. Reprenez dans le libellé ou l’aide l’information qu’elles suggèrent.

### Longueur et compteur

`maxlength`, `counter`, `minlength` • [référence](#attributs)

Avec `maxlength`, le compteur apparaît en fin de ligne sous le champ dès 80 % de la limite. Au-delà, sa couleur et celle du cadre signalent une erreur. `counter` affiche le compteur en permanence. Une valeur plus courte que `minlength` bloque l’envoi.

:::example {id="smart-components/inputs/counter" label="Compteur de caractères" preview=inline}
:::

### Icônes d’action dans le champ

`clearable`, `input-type`, `shortcut` • [référence](#attributs)

Les actions sont placées à l’intérieur du cadre, en fin de champ. Elles sont sans fond, utilisent la couleur de l’aide au repos et celle du texte au survol ou à l’appui. La zone cliquable occupe toute la hauteur du champ et l’anneau de focus entoure l’icône.

- `clearable` affiche une croix « Effacer » tant qu’il reste du texte. Elle vide le champ, émet `input` et `change` puis rend le focus au champ. Un champ de recherche (`input-type="search"`) affiche cette croix même sans réglage, à la place de celle du navigateur.
- Le champ de mot de passe (`input-type="password"`) affiche un œil pour révéler le mot de passe. L’œil barré permet ensuite de le masquer.
- `shortcut` affiche un raccourci à la fin du champ, par exemple ⌘K. Il s’agit d’une indication visuelle : la page écoute elle-même la combinaison.

En allant du texte vers le bord, on trouve l’effacement, l’action propre au champ (l’œil), puis la flèche ou le calendrier des sélecteurs. Hors des champs, les boutons des panneaux, tableaux et en-têtes de fenêtre conservent leur fond.

:::example {id="smart-components/inputs/actions" label="Effacement, mot de passe et raccourci"}
:::

### Masque de saisie

`mask`, `mask-pattern`, `mask-options` • [référence](#attributs)

Le masque guide la saisie d’un numéro de téléphone, d’un identifiant de document ou d’un code. Saisissez dix chiffres dans l’exemple : parenthèses, espace et tirets apparaissent automatiquement.

:::example {id="smart-components/inputs/mask" label="Téléphone avec masque de saisie" preview=sandbox log_console=true log_open=false}
:::

Dans le modèle, `0` représente un chiffre, `a` une lettre, `*` un caractère quelconque et `{…}` une partie fixe, soit `+{33}` dans l’exemple. `\` échappe le caractère suivant. Les autres caractères sont affichés seulement. La valeur conserve le numéro avec son format : `+33 6 12 34 56 78`. `mask-lazy="false"` affiche le modèle entier dès le départ, `mask-placeholder-char` fixe le caractère des emplacements vides et `mask-options` fournit la configuration JSON complète, par exemple `{"mask": "Number"}` pour un masque numérique. Consultez [« Champs de texte »](/fr/components/forms/inputs/#masque-de-saisie) pour la syntaxe et les réglages numériques.

Le masque guide la saisie. Vérifiez la validité de la valeur côté serveur.

### Valeur héritée

`inherited-value`, `inherited-text`, `reset-label` • [référence](#attributs)

La valeur héritée provient par exemple du réglage du site ou de la rubrique parente. Le champ vide l’affiche dans la couleur de l’aide avec une indication d’héritage. Cette valeur n’est pas envoyée avec le formulaire. Saisissez un nom puis utilisez la réinitialisation en fin de champ pour rétablir l’héritage.

:::example {id="smart-components/inputs/inherited" label="Nom de l’expéditeur" preview=sandbox log_console=true log_open=false}
:::

Le rétablissement est précédé de l’événement annulable `sf-field-reset`. Utilisez `resetToInherited()` pour le déclencher par script.

## Apparence

### Style

`appearance` • valeur par défaut : `bordered` • [référence](#attributs)

Utilisez le champ avec cadre par défaut. Réservez le fond plein aux recherches et filtres au-dessus d’une liste ou d’un tableau sur fond blanc, pour qu’il ne se confonde pas avec un fond gris ou coloré. Gardez une présentation cohérente dans chaque formulaire ([Formulaires : fond et regroupement des champs](/fr/guide/colour/forms/#choisissez-une-apparence-de-champ)).

:::example {id="smart-components/inputs/appearance" label="Styles" preview=inline}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

À chaque taille, le champ a la même hauteur qu’un bouton correspondant. `1/3` convient à une recherche compacte dans un panneau et `3` à une grande recherche en page d’accueil.

:::example {id="smart-components/inputs/sizes" label="Tailles" preview=inline}
:::

### Arrondi

`radius` • valeur par défaut : `default` • [référence](#attributs)

Adaptez le rayon aux boutons adjacents : `rounded` pour un champ près de boutons circulaires ou `square` pour un champ accolé à d’autres contrôles.

:::example {id="smart-components/inputs/radius" label="Arrondi" preview=inline}
:::

## États

### Désactivé

`disabled` • [référence](#attributs)

Un champ désactivé ne peut pas être modifié et sa valeur est exclue des données envoyées.

:::example {id="smart-components/inputs/state-disabled" label="Champ désactivé"}
:::

### Lecture seule

`readonly` • [référence](#attributs)

Une valeur en lecture seule reste sélectionnable et peut être copiée. Le formulaire l’envoie.

:::example {id="smart-components/inputs/state-readonly" label="Lecture seule"}
:::

### Erreur

`invalid`, `error-message` • [référence](#attributs)

Un message associé au champ remplace l’aide pour indiquer que la valeur est invalide. La page définit et efface l’erreur. Complétez l’adresse e-mail de l’exemple et quittez le champ pour la lever.

:::example {id="smart-components/inputs/state-error" label="Adresse e-mail en erreur" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

Le champ retrouve son aspect normal : le cadre d’erreur, le message et `aria-invalid` disparaissent.

## Utilisation en JavaScript

### Valeur et événements

`value`, `default-value` • [référence](#événements)

`<sf-input>` contient un `<input>` natif portant le `name` fourni. La valeur figure donc dans `FormData` et dans les données du formulaire. `value` est contrôlé par la page et restauré à chaque rendu. `default-value` fixe uniquement la valeur initiale, puis le champ conserve la saisie. La propriété `value` lit et définit la valeur actuelle.

| Événement | Déclenchement |
|:---|:---|
| `input` | à chaque modification pendant la saisie |
| `change` | l’utilisateur a validé la valeur en quittant le champ |
| `sf-field-reset` | l’utilisateur a demandé de rétablir la valeur héritée |

`input` et `change` sont les événements natifs du champ. Ils remontent via `<sf-input>` sans `detail`. Lisez la valeur dans `event.target.value`. Le journal de [exemple](#exemple) affiche les événements.

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()` place le focus dans le champ et `getInputElement()` renvoie le `<input>` interne pour appeler une méthode native telle que `checkValidity()`.

## Accessibilité

- Donnez au champ un libellé visible dans `label`. Ce libellé lui donne son nom accessible. `placeholder` seul ne le nomme pas. Si la page affiche déjà le libellé, fournissez `aria-label`.
- `aria-describedby` associe le message d’aide ou d’erreur au champ. Avec `invalid`, le champ reçoit `aria-invalid` et `aria-errormessage`. Sans cet état, `aria-invalid` est retiré.
- Les icônes de début et de fin sont décoratives. Reprenez leur sens dans le libellé ou l’aide.
- `Tab` place le focus dans le champ. L’édition suit les conventions d’un champ natif et le focus reste visible au clavier.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taille sur l’échelle des contrôles. La hauteur correspond à sf-button et sf-button-icon de même taille. sf-input et tous les champs (recherche, quantité, date, code, couleur, téléphone, texte multiligne ou enrichi, liste, fichiers et images) existent aux cinq tailles. |
| `width` | chaîne de caractères | vide | vide, `short`, `medium`, `long` | Largeur adaptée à la valeur attendue : `short` correspond à 20 caractères sur l’échelle de largeurs (`--sf-field--width-short`, pour une date, un nombre ou un code), `medium` à 28 (nom ou téléphone), `long` à 44 (chemin, adresse e-mail ou postale). Le champ ne dépasse ni cette largeur ni celle de son conteneur. Pour un texte de 16 px, les largeurs sont 160, 224 et 352 px. En densité compacte et sur téléphone, elles sont de 140, 196 et 308 px. Par défaut, le champ occupe toute la largeur disponible. |
| `radius` | chaîne de caractères | vide | vide, `default`, `square`, `rounded` | Arrondi comme pour `radius` sur un bouton. Une valeur vide et `default` utilisent le rectangle arrondi standard. `square` donne des angles droits et `rounded` une forme de capsule. `--sf-input-radius` est prioritaire. |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `filled`, `hidden`, `plain` | Champ avec cadre, fond plein ou présentation discrète. `plain` enlève cadre, fond et rayon et aligne le texte sur le bord. Au focus, un trait dans la couleur `primary` apparaît en bas. Convient à une recherche ou à la ligne de valeur d’un filtre. |
| `label` | chaîne de caractères | vide | — | Libellé visible au-dessus du champ, dans la couleur du texte et une taille en dessous de la valeur (14 pour une valeur à 16, également 14 sur téléphone ; C153 (1)). Il nomme le contrôle. Sans libellé, utilisez `aria-label`. |
| `required` | oui/non | non | — | Rend la valeur obligatoire. Le libellé reçoit un astérisque de sa couleur (C153 (2)) et le champ natif la contrainte `required`. Indiquez une fois dans le formulaire que l’astérisque signale les champs obligatoires. |
| `placeholder` | chaîne de caractères | vide | — | Exemple affiché en couleur atténuée dans le champ vide. Il disparaît à la première saisie et ne remplace pas le libellé. |
| `input-type` | chaîne de caractères | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | Type du `input` natif : `text`, `email`, `password`, `search`, `tel`, `url` ou `number` (avec `min`, `max` et `step`). Le champ numérique masque les flèches du navigateur et utilise des chiffres de largeur uniforme (C153 (7)). Pour un nombre précis avec unité ou pas, utilisez sf-input-quantity (`steppers="none"`). |
| `autocomplete` | chaîne de caractères | vide | — | Indication de remplissage automatique du navigateur, équivalente à `autocomplete` (email, tel, current-password, off). Si la valeur est vide, l’attribut est omis. |
| `inputmode` | chaîne de caractères | vide | vide, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Type de clavier proposé sur téléphone, équivalent à `inputmode` du navigateur (numeric, decimal, tel, email, url, search). Si la valeur est vide, le type de champ détermine le clavier. |
| `minlength` | chaîne de caractères | vide | — | Longueur minimale comme `minlength` dans le navigateur. Une valeur plus courte est invalide. Sans valeur, aucune limite. |
| `maxlength` | chaîne de caractères | vide | — | Longueur maximale (C153 (10), C141 (1)). Le compteur apparaît à 80 % de la limite, en fin de ligne du message. Au-delà, le bord et le compteur prennent la couleur d’erreur et l’état `too-long` bloque l’envoi. Le texte reste entier, contrairement à `maxlength` natif ; un champ à masque conserve toutefois sa limite native. Sans valeur, aucune limite et aucun compteur. |
| `counter` | oui/non | non | — | Avec `maxlength`, rend le compteur toujours visible, même sous les 80 % de la limite (C153 (10), C141 (1)). |
| `pattern` | chaîne de caractères | vide | — | Expression régulière à laquelle toute la valeur doit correspondre, comme `pattern` dans le navigateur. |
| `min` | chaîne de caractères | vide | — | Valeur minimale du champ numérique (`input-type="number"`). Un nombre inférieur est invalide. Sans effet pour les autres types. |
| `max` | chaîne de caractères | vide | — | Valeur maximale du champ numérique (`input-type="number"`). Un nombre supérieur est invalide. Sans effet pour les autres types. |
| `step` | chaîne de caractères | vide | — | Pas numérique. Par défaut `1` ; `any` autorise toute valeur. Un nombre qui ne correspond pas au pas est invalide. Sans effet pour les autres types. |
| `hint` | chaîne de caractères | vide | — | Texte d’aide sous le champ. En cas d’erreur, le message d’erreur le remplace. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par « ? » (sf-help-mark, style C133), après le libellé (C153 (8)). Le bouton mesure une taille de moins que la valeur, avec `--sf-space-1/4` après le dernier mot. Il conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans aide, il est masqué. |
| `default-value` | chaîne de caractères | vide | — | Valeur initiale rétablie à la réinitialisation du formulaire. Le champ reste ensuite librement modifiable. Sans valeur, utilise `value`. |
| `name` | chaîne de caractères | vide | — | Nom sous lequel le formulaire envoie la valeur, comme `name` dans le navigateur. |
| `icon-start` | chaîne de caractères | vide | — | Icône au début du champ devant la valeur, par exemple une loupe ou une enveloppe. Sans valeur, aucune icône. |
| `text-start` | chaîne de caractères | vide | — | Texte court avant la valeur, pendant de `text-end` (C153 (9)), par exemple `https://`, « @ » ou « +33 ». Le préfixe prend la couleur de l’aide et l’espacement du champ. Il décrit le contrôle natif sans faire partie de sa valeur. Sans texte, il est omis. |
| `text-end` | chaîne de caractères | vide | — | Texte court après la valeur : unité ou devise (kg, €, %). Sans texte, il est omis. |
| `shortcut` | chaîne de caractères | vide | — | Raccourci discret en fin de champ, avec les touches séparées par `+` : par exemple `mod+k` (⌘K sur Mac, Ctrl K ailleurs), `shift+mod+p`, `/` ou `escape`. `mod` représente Cmd sur Apple et Ctrl ailleurs. Les touches mesurent une taille de texte de moins que la valeur. Le raccourci apparaît aussi dans `aria-keyshortcuts` mais la page doit gérer la combinaison. Sans valeur, aucune touche. |
| `hint-icon` | chaîne de caractères | vide | — | Icône d’aide à la fin du champ (info, help). Sans valeur, aucune icône. |
| `disabled` | oui/non | non | — | Le champ désactivé ne reçoit ni saisie ni focus. Il est exclu des données envoyées et apparaît grisé. |
| `readonly` | oui/non | non | — | Le texte peut être lu, sélectionné et copié et sa valeur est envoyée avec le formulaire. Il ne peut pas être modifié. Un trait remplace le cadre du champ. |
| `clearable` | oui/non | non | — | Ajoute en fin de champ une croix « Effacer » dès qu’il contient une valeur (C123). Elle vide le champ, émet `input` et `change` et rend le focus au champ. Elle ne constitue pas un arrêt Tab : Échap permet d’effacer et, si le champ est déjà vide, poursuit sa propagation. Le champ de recherche (`input-type` `search`) intègre ce comportement à la place du bouton natif. |
| `invalid` | oui/non | non | — | Signale une valeur invalide pour la page : cadre d’erreur, `aria-invalid` sur le champ natif et `error-message` en dessous. Sans indication manuelle, le champ affiche ses propres erreurs (C153 (3)). Une tentative d’envoi les affiche sur tous les champs invalides et place le focus sur le premier. Les changements suivants sont validés à la sortie du champ. L’erreur disparaît dès que la valeur est valide, avec le texte du composant plutôt qu’une bulle native. |
| `error-message` | chaîne de caractères | vide | — | Message affiché dans la couleur d’erreur à la place de l’aide tant que la valeur est invalide. Les technologies d’assistance l’associent au champ. |
| `mask` | oui/non | non | — | Active le masque de saisie. Le texte saisi suit `mask-pattern` (ou `mask-options`) et le masque affiche les caractères fixes. |
| `mask-pattern` | chaîne de caractères | vide | — | Masque utilisé avec `mask`. `0` représente un chiffre, `a` une lettre, `*` un caractère quelconque, `{...}` une partie fixe conservée dans la valeur, `[ ]` un suffixe facultatif et `\` un échappement pour le caractère suivant. Les autres caractères sont uniquement affichés. Exemple : `+{33} 0 00 00 00 00`. |
| `mask-lazy` | chaîne de caractères | vide | — | Avec un masque, `true` (ou une valeur vide) affiche les caractères fixes progressivement. `false` affiche dès le départ le masque entier et les emplacements à remplir. |
| `mask-placeholder-char` | chaîne de caractères | vide | — | Avec un masque et `mask-lazy` à false, caractère des positions encore vides. Par défaut : le caractère du masque, `_`. |
| `mask-options` | chaîne de caractères | vide | — | Configuration complète du masque en JSON pour les réglages que `mask-pattern` ne peut pas exprimer. Elle a priorité sur `mask-pattern`. Un JSON invalide est ignoré. |
| `value` | chaîne de caractères | vide | — | Valeur actuelle. La page contrôle le champ en l’affectant. La propriété `value` lit la saisie. |
| `aria-label` | chaîne de caractères | vide | — | Nom destiné au lecteur d’écran en l’absence de libellé visible. |
| `inherited-value` | chaîne de caractères | vide | — | Valeur héritée du réglage parent, de la marque ou du thème en l’absence de valeur propre. Le champ l’affiche atténuée avec une marque d’héritage et la valeur du formulaire reste vide. Une fois une valeur propre définie, la réinitialisation rétablit cet état. Un champ numérique sf-input avec inputmode numeric ou decimal accepte aussi cet attribut. |
| `inherited-text` | chaîne de caractères | vide | — | Texte de l’indicateur affiché lorsque la valeur est héritée. Par défaut, le composant utilise le libellé de la langue de la page. |
| `reset-label` | chaîne de caractères | vide | — | Nom accessible du bouton qui rétablit la valeur héritée. Par défaut, le composant utilise le libellé de la langue de la page. |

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
| `getInputElement()` | objet ou valeur vide | Renvoie le champ interne ou `null` tant qu’il n’a pas été rendu. |
| `onInput(handler: function, options?: object\|boolean)` | Objet | Abonne un gestionnaire à `input` sur la balise. Renvoie la balise. |
| `onChange(handler: function, options?: object\|boolean)` | Objet | Abonne un gestionnaire à `change` sur la balise. Renvoie la balise. |
| `onKeyUp(handler: function, options?: object\|boolean)` | Objet | Abonne un gestionnaire à `keyup` sur la balise. Renvoie la balise. |
| `onKeyDown(handler: function, options?: object\|boolean)` | Objet | Abonne un gestionnaire à `keydown` sur la balise. Renvoie la balise. |
| `onFocus(handler: function, options?: object\|boolean)` | Objet | Abonne un gestionnaire à `focusin` sur la balise. Renvoie la balise. |
| `onBlur(handler: function, options?: object\|boolean)` | Objet | Abonne un gestionnaire à `focusout` sur la balise. Renvoie la balise. |
| `resetToInherited()` | oui/non | Rétablit la valeur héritée, comme le bouton de réinitialisation. Émet l’événement annulable `sf-field-reset`, efface la valeur propre et rend le focus au champ. Renvoie `false` si le champ n’a aucune valeur à effacer, s’il est désactivé ou en lecture seule, ou si l’événement a été annulé. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `null` | L’utilisateur a validé la valeur en quittant le champ. L’événement ne comporte pas de `detail`. |
| `input` | `null` | La valeur change pendant la saisie. L’événement ne comporte pas de `detail`. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utilisateur demande de rétablir la valeur héritée. Le formulaire peut écouter cet événement commun à tous les champs concernés et les distinguer par `detail.tag`. L’événement précède la suppression de la valeur : `preventDefault()` la conserve. Sinon, le champ efface sa valeur, émet l’événement habituel `change`, affiche de nouveau la valeur héritée et reprend le focus. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input>`, contrat `smart.input`, version `1.17.0` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un champ de texte. Fournissez un libellé ou `aria-label`. `Tab` donne le focus ; les commandes habituelles d’édition s’appliquent. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input` |

## Voir aussi

- [Zone de texte](/fr/smart/forms/textarea/) accepte du texte sur plusieurs lignes.
- [Calendrier](/fr/smart/forms/datepicker/) permet de choisir une date.
- [Champs de texte avec des classes CSS](/fr/components/forms/inputs/) présente le même champ en HTML statique.
- Recettes : [« Copier »](/fr/recipes/notify/copy/), [« Dialogue avec formulaire »](/fr/recipes/edit/dialog-form/), [« Barre d’outils au-dessus d’une liste »](/fr/recipes/find/list-toolbar/), [« Enregistrement et erreurs dans un formulaire »](/fr/recipes/edit/save-and-errors/), [« Liste d’enregistrements »](/fr/recipes/find/resource-list/), [« Suppression »](/fr/recipes/remove/delete/), [« Filtres dans un volet »](/fr/recipes/find/filter-drawer/) et [« Formulaire de réglages »](/fr/recipes/edit/settings-form/)
