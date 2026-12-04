---
title: "Formulaire"
description: "Construit un formulaire à partir de définitions de champs et gère les libellés, l’aide, les erreurs, les groupes, les boutons, la consultation et les réponses."
---

# Formulaire

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

La page fournit les définitions et les valeurs. Le formulaire affiche pour chaque champ son libellé, les marques « * » et « ? », l’aide et l’erreur. Il gère aussi les groupes, la disposition, le récapitulatif des erreurs et les boutons. Le module de champs de SIMAI Framework assure le rendu, comme dans les fiches, les tableaux et les filtres. Utilisez-le pour modifier une fiche, régler un site ou un bloc, ou recueillir une demande. Pour des lignes de menu de réglages, consultez [Réglages](/fr/smart/navigation/settings/). Pour assembler un formulaire à la main, consultez [Champs du formulaire](/fr/guide/components/form-fields/).

## Exemple

Effacez le texte et le lien, puis cliquez sur « Enregistrer ». Chaque champ affiche son erreur et un récapitulatif permet d’y accéder. Le code figure dans l’onglet JavaScript.

:::example {id="smart-components/form/overview" label="Bouton dans un e-mail" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## Balisage

Le bloc de configuration `<script type="application/json" data-sf-settings>` ou les propriétés JavaScript définissent les champs, les groupes et les valeurs. `label` donne au formulaire son nom accessible.

```html
<sf-form label="Bouton">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "Texte", "propertyType": "string", "required": true}],
     "value": {"text": "En savoir plus"}}
  </script>
</sf-form>
```

Une définition associe un type et ses paramètres du registre (`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency` pour les montants, `currencies` et `currencyDisplay`) aux clés du formulaire.

| Clé | Rôle |
|:---|:---|
| `key` | Nom de la valeur dans `value`. |
| `label` | Libellé visible qui nomme aussi le contrôle. |
| `hint` | Aide sous le champ, remplacée par l’erreur si nécessaire. Le lecteur d’écran la lit avec le champ. |
| `help` | Explication accessible via le bouton « ? » après le libellé. |
| `width` | `short` limite la largeur à 20 caractères, `medium` à 28 et `full` occupe toute la ligne. Sans réglage, le champ peut partager sa ligne avec le suivant. |
| `group` | Clé de groupe dans `groups`. |
| `when` | Pour les conditions de visibilité, d’obligation et de disponibilité, consultez [Champs conditionnels](#champs-conditionnels). |

`groups` contient les groupes `{key, label}` dans leur ordre d’affichage. À partir de deux groupes, chacun a son titre et un trait sépare les groupes. Jusqu’à cinq choix apparaissent comme des boutons radio ou des cases à cocher ; au-delà, le formulaire utilise une liste déroulante. `readonly: true` affiche la valeur sous forme de texte. Les types que le module ne sait pas rendre sont omis.

## Variantes

### Libellés

`labels` • valeur par défaut : `top` • [référence](#attributs)

| Valeur | Quand l’utiliser |
|:---|:---|
| `top` | Libellé au-dessus du champ, pour une demande, la modification d’une fiche ou un formulaire en boîte de dialogue. |
| `start` | Pour les pages de réglages et les fiches d’administration, les libellés s’alignent en colonne à côté des champs si la fenêtre mesure au moins 44rem de large et le formulaire plus de 20rem. Sinon, le libellé s’affiche au-dessus du champ. |

La disposition dépend de la largeur du formulaire. À partir de 44rem, les champs sans `width` peuvent partager une ligne par deux ; en dessous, ils s’empilent.

:::example {id="smart-components/form/labels" label="Libellés au-dessus des champs ou à gauche"}
:::

## États

### Consultation

`mode` • valeur par défaut : `edit` • [référence](#attributs)

`mode="view"` présente les valeurs comme du texte et place « Modifier » en dessous. « Modifier » ouvre les champs. « Enregistrer » et « Annuler » ramènent à la consultation. Une valeur vide apparaît comme non renseignée.

:::example {id="smart-components/form/view" label="Contact : consultation et modification" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### Réponse envoyée

`apply="answer"`, `state` • [référence](#attributs)

Pour un questionnaire à réponse unique dans un message ou un fil d’actualité, les boutons sont « Envoyer » et « Annuler ». L’envoi valide les champs, passe à `pending`, verrouille les champs, affiche l’état d’envoi et émet `sf-form-answer`. L’application définit le résultat avec `state` : `accepted` affiche les valeurs envoyées, `declined` masque le formulaire, `expired` signale l’expiration du délai et `open` rouvre les champs en cas d’échec. `size="1/2"` réduit la taille des champs et boutons pour une insertion dans un message.

:::example {id="smart-components/form/answer" label="Évaluer une réponse dans une discussion" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## Comportement

### Enregistrement et erreurs

« Enregistrer » reste accessible. Ce bouton et `Enter` dans un champ sur une ligne lancent la validation. Si les champs sont valides, `sf-form-submit` fournit `{value}`, les valeurs de tous les champs visibles. Sans annulation de l’événement, ces valeurs deviennent l’état enregistré. Si l’application annule l’événement, le formulaire attend sa réponse. Pour afficher les erreurs renvoyées par le serveur, appelez `setErrors`.

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // attendre la réponse du serveur
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // nouvel état enregistré
});
```

Après une tentative d’enregistrement, chaque champ invalide affiche son erreur. Les champs modifiés sont ensuite vérifiés à la perte de focus et l’erreur disparaît dès que la valeur est valide. À partir de deux erreurs, un récapitulatif avec des liens reçoit le focus. Avec une seule erreur, le focus passe au champ concerné. La première modification fait apparaître un avis de modifications non enregistrées sous les boutons. « Annuler » restaure les valeurs enregistrées et émet `sf-form-cancel`.

### Application immédiate des modifications

`apply="instant"` applique chaque changement immédiatement et masque les boutons. Utilisez-le pour un panneau de réglages ou les paramètres d’un bloc. Le changement émet `sf-form-change` avec `{key, value}`. Le choix oui/non utilise un interrupteur par défaut.

:::example {id="smart-components/form/instant" label="Paramètres du bloc" log="sf-form-change" log_console=true log_open=false}
:::

### Champs conditionnels

`when` dans la définition du champ détermine sa visibilité (`visible`), son caractère obligatoire (`required`) et sa disponibilité (`enabled`). Les conditions lisent les valeurs actuellement affichées dans les autres champs.

| Condition | Condition vraie lorsque |
|:---|:---|
| `{"field": "k", "op": "eq", "value": v}` | la valeur de `k` est égale à `v` ; `ne` teste l’inégalité |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | la valeur figure dans la liste ; `not_in` teste son absence |
| `{"field": "k", "op": "empty"}` | le champ est vide ; `not_empty` vérifie qu’il est renseigné |
| `{"field": "k", "op": "gt", "value": 1000}` | le nombre ou la date est supérieur ; `gte`, `lt` et `lte` testent respectivement une valeur supérieure ou égale, inférieure, ou inférieure ou égale |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | toutes les conditions sont vraies, au moins une est vraie ou la condition est fausse |

Un champ masqué n’est ni validé ni envoyé. Sa valeur est conservée au cas où il redeviendrait visible. Un champ désactivé est affiché sous forme de texte, comme avec `readonly`.

:::example {id="smart-components/form/conditions" label="Adresse uniquement pour une livraison par coursier" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### Valeurs en JavaScript

- `value` contient les valeurs par clé. Une affectation par script définit l’état enregistré, efface les erreurs et rend le formulaire à nouveau intact. Une lecture renvoie les valeurs actuelles.
- `valid` indique que tous les champs visibles sont valides et `dirty` qu’il existe des modifications non enregistrées. Ces deux propriétés sont en lecture seule.
- `checkValidity()` vérifie et affiche les erreurs sans envoyer. `reset()` rétablit les valeurs enregistrées sans émettre d’événement.
- `fieldHost` permet à une fiche de fournir la recherche paginée de ses enregistrements et le téléversement de ses fichiers. La fiche transmet cette propriété au formulaire lors de la modification d’un groupe.

### Apparence

Variables disponibles : `--sf-form-field-gap`, `--sf-form-group-gap`, `--sf-form-label-color`, `--sf-form-summary-background-color` et `--sf-form-footer-background-color`. `footer="sticky"` place les boutons dans une barre qui reste en bas de la zone de défilement sur un long formulaire, par exemple une page de réglages.

## Accessibilité

- Le formulaire est un point de repère nommé par `label`. Utilisez de préférence le titre placé au-dessus du formulaire.
- Le libellé nomme le champ. L’aide et l’erreur lui sont associées et sont annoncées en même temps. Chaque groupe constitue un ensemble de champs avec un titre.
- `Tab` parcourt les champs dans l’ordre puis « Enregistrer » et « Annuler », ou « Modifier » en consultation.
- Avec une seule erreur, l’envoi place le focus dans le champ. Avec deux ou plus, le récapitulatif (`role="alert"`) reçoit le focus. Chaque lien mène au champ correspondant.
- « Modifier » place le focus dans le premier champ. Le retour en consultation rend le focus au bouton « Modifier ».

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `apply` | chaîne de caractères | `submit` | `submit`, `instant`, `answer` | `submit` affiche « Enregistrer » et « Annuler » sous les champs, utilise une case pour un oui/non obligatoire et signale les modifications non enregistrées. `instant` applique les changements champ par champ sans boutons et utilise un interrupteur pour un oui/non obligatoire. `answer` présente un questionnaire à réponse unique dans un message ou un fil. « Envoyer » ou « Annuler » déclenche la réponse (état `pending`, envoi en cours) et l’application fixe son résultat. `accepted` affiche les valeurs envoyées, sans bouton permettant de les modifier. `mode` est ignoré. |
| `size` | chaîne de caractères | `1` | `1`, `1/2` | Taille des champs et boutons : `1` ou `1/2` pour un formulaire dans un message. Le libellé, l’aide et l’erreur utilisent dans les deux cas la taille de texte `1/2`. |
| `state` | chaîne de caractères | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | Uniquement avec `apply="answer"`. Étape de la réponse selon le vocabulaire de confirmation (`sf-confirm`). `open` affiche les champs et les boutons d’envoi et d’annulation. `pending` verrouille les champs et place le bouton actionné en attente pendant l’envoi ou l’annulation. `accepted` affiche les valeurs avec la mention d’envoi. `declined` masque le formulaire et `expired` affiche uniquement l’expiration du délai. L’application définit le résultat ou revient à `open` en cas d’échec, avec `setErrors` pour les champs à corriger. |
| `labels` | chaîne de caractères | `top` | `top`, `start` | `top` place le libellé au-dessus (par défaut). `start` place les libellés du groupe dans une colonne qui prend la largeur du plus long, jusqu’à 40 % de la ligne, et aligne les champs à droite. Convient aux réglages et à la modification d’une fiche. Comme `layout="auto"` sur `sf-list-description`, les libellés passent à côté lorsque le formulaire est plus large que 20rem et reviennent au-dessus dans un espace plus étroit ou sur téléphone (sous `md`). |
| `footer` | chaîne de caractères | `static` | `static`, `sticky` | `static` place les boutons après le dernier champ, l’action principale en premier. `sticky` les conserve dans une barre au bas de la zone défilante si le formulaire est plus long, par exemple sur une page de réglages. |
| `label` | chaîne de caractères | vide | — | Nom accessible du formulaire (`aria-label`). Le lecteur d’écran l’utilise pour le point de repère « formulaire ». Reprenez de préférence le titre qui le précède. |
| `guard` | oui/non | non | — | Protège les modifications non enregistrées. Fermer ou recharger l’onglet ouvre l’avertissement du navigateur. Suivre un lien qui quitte la page ou change de route sans viser un élément existant émet `leave`, annulable, avant la navigation. Le formulaire demande de confirmer le départ. L’action de suppression des modifications, rouge et en premier, restaure les valeurs puis suit le lien. L’action de poursuite, qui reçoit le focus, conserve la page et le menu. Les liens internes au formulaire, vers un autre onglet ou un téléchargement et les clics avec modificateur sont exclus. |
| `readonly` | oui/non | non | — | Formulaire en lecture seule. Les valeurs suivent la présentation `view`. Les boutons de modification et d’enregistrement sont remplacés par la raison (`readonly-reason`). Ignoré avec `apply="answer"`. |
| `readonly-reason` | chaîne de caractères | vide | — | Avec `readonly`, explique pourquoi la modification est impossible, par exemple lorsqu’elle est réservée à l’administrateur du site. Ce texte remplace les boutons. Par défaut : « Lecture seule ». |
| `mode` | chaîne de caractères | `edit` | `edit`, `view` | `edit` affiche les champs ; `view` affiche les valeurs selon le rendu de consultation du module de champs, avec « Modifier » sous la fiche. Ce bouton ouvre l’édition. « Enregistrer » et « Annuler » ramènent à la consultation. |
| `busy` | oui/non | non | — | Signale qu’un enregistrement est en cours : l’action principale indique le chargement, l’annulation attend, les champs passent en lecture seule et un second clic ou Entrée reste sans effet. Le formulaire porte `aria-busy`. Si l’application annule `submit` pour gérer la requête, elle active cet état. `saved`, `set-errors`, une nouvelle valeur ou `busy` à false y mettent fin. |
| `saved-at` | chaîne de caractères | vide | — | Date et heure ISO du dernier enregistrement. La ligne d’état affiche l’heure locale du lecteur jusqu’à la modification suivante, qui signale les changements non enregistrés. `submit` non annulé et `saved` définissent la valeur, que l’application peut aussi affecter par script. |
| `fields` | liste | `[]` | — | Définitions de champs dans l’ordre, au même format que `sf-view-properties` : type du registre, modèle et paramètres (`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency`, `currencies`, `currencyDisplay`, `holder` pour le numéro fiscal russe avec `any`, `organization` à 10 chiffres ou `person` à 12 chiffres, `defaultCountry` pour le pays initial d’un téléphone au format ISO 3166 alpha-2, sinon celui de la page ; voir `SF.fieldRenderers.registry`). S’y ajoutent les clés `key`, `label`, `hint`, `help`, `width` et `group`. `width` accepte `short` (20 caractères, 160 px avec du texte de 16 px), `medium` (28 caractères, 224 px) ou `full`. Sinon, le champ peut partager une ligne à partir de 44rem. Les types sans rendu sont omis. |
| `groups` | liste | `[]` | — | Groupes mentionnés par `group` sur les champs, dans l’ordre : `{key, label}`. À partir de deux groupes, chacun forme un ensemble avec un titre. Un espacement de 24 px et un trait séparent les groupes. Les champs sans groupe connu apparaissent dans un groupe supplémentaire à la fin. |
| `field-host` | Objet | `null` | — | Partie de l’interface de gestion des champs fournie par la fiche, disponible uniquement comme propriété. `getFieldOptionsPage`, `getFieldOptionSearch`, `setFieldOptionSearch` et `loadFieldOptions` recherchent et paginent les enregistrements, relations ou collaborateurs (modèle `reference_picker`). `getFieldUploads`, `startFieldUpload` et `retryFieldUpload` transmettent les fichiers (modèle `upload`, le champ d’envoi affiche ses propres erreurs). `getFieldText` et `formatFieldValue` fournissent les libellés et le format. `renderField(field, value, host, {editing, size})` rend un type du jeu de composants (`items`, `complex`, `ru.requisites`). Chaque fonction reçoit les arguments du module et, en dernier, le gestionnaire du champ. Sa méthode `setFieldValue` inscrit une valeur dans le formulaire, par exemple le fichier enregistré. Le formulaire conserve validation et envoi. Sans cette propriété, les sélections parcourent leurs propres `options` et les fichiers sont conservés dans la valeur (`{name, size, mime, file}` : l’application envoie le `File` avec les autres valeurs). |
| `origin` | Objet | `{}` | — | Libellés expliquant l’origine des valeurs. `own` nomme la valeur propre (par exemple « Propre à simai.ru », par défaut « Valeur propre »). `above` précède la valeur du niveau supérieur (par exemple « tous les sites », par défaut « commun »). `inherited` indique discrètement l’héritage, par exemple « Comme les autres sites » ; sans ce libellé, seules les valeurs propres ou verrouillées sont signalées. `locked` indique la raison du verrouillage au niveau supérieur. Les libellés du champ ont priorité. |
| `value` | Objet | `{}` | — | Valeurs par clé : `{text: "En savoir plus", tone: "accent"}`. Une affectation par script définit l’état enregistré, efface les erreurs et réinitialise l’état de modification. Une lecture fournit les valeurs actuelles à envoyer. Un champ masqué par `when.visible` est exclu, mais retrouve sa valeur s’il redevient visible. Une valeur jamais définie est absente. |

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
| `checkValidity()` | Objet | Vérifie tous les champs visibles et affiche leurs erreurs, comme « Enregistrer » sans envoi. Renvoie `applied` si tout est valide, sinon rejette avec `{reason: invalid}`. Ne déplace pas le focus. |
| `reset()` | Objet | Rétablit les valeurs enregistrées sans événement et efface les erreurs ainsi que leur récapitulatif. |
| `refreshFields()` | Objet | Actualise le rendu après un changement de réponse du gestionnaire des champs : nouvelle page d’options, progression ou fichier enregistré. Si le gestionnaire renvoie une promesse, le formulaire se redessine automatiquement à sa résolution. |
| `setErrors(args: object)` | Objet | Réponse de l’application à l’envoi : `{clé : message}`. Chaque champ nommé affiche son erreur jusqu’à modification. À partir de deux erreurs, le récapitulatif reçoit le focus. Un objet vide efface les erreurs. Un formulaire en consultation passe en édition. Rejet `{reason: missing}` si aucune clé ne correspond à un champ visible. |
| `saved(args?: object)` | Objet | Après un enregistrement pris en charge par l’application (annulation de `submit`), les valeurs actuelles deviennent l’état enregistré. `dirty` et `busy` passent à false, `saved-at` à l’heure ISO fournie ou à l’heure actuelle. L’état affiche l’heure locale et une fiche ouverte depuis la consultation y revient. Rejet `{reason: mode}` en consultation, avec `apply="instant"` ou `apply="answer"`. |
| `confirmLeave()` | Objet | Autorise une navigation gérée par l’application. Sans changement non enregistré, elle peut être immédiate. Sinon, une question propose d’abandonner les modifications ou de poursuivre l’édition. Le premier choix restaure les valeurs et autorise le départ. Le second rejette avec `{reason: stayed}`. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-form-input` | `{ key: string, value: any }` | Valeur modifiée par l’utilisateur : clé du champ et nouvelle valeur (`undefined` si le champ refuse une saisie incomplète). Émis sous `sf-form-input` et non `input`. Les événements `input` propres aux champs continuent de remonter. |
| `sf-form-change` | `{ key: string, value: any }` | Avec `apply="instant"` uniquement, valeur appliquée une fois par validation : un texte saisi est appliqué quand le contrôle le valide (`change` à la perte de focus ou avec Entrée), ou lorsque l’utilisateur quitte le champ. Choix, cases et fichiers sont appliqués immédiatement. Seules les modifications par rapport à la dernière valeur appliquée sont émises. L’événement est `sf-form-change` et non `change` ; les `change` natifs remontent normalement. |
| `sf-form-submit` | `{ value: object, inherited: array }` | Avec `apply="submit"`, tous les champs visibles sont valides après « Enregistrer » ou Entrée sur une seule ligne. `value` contient leurs valeurs par clé et exclut les champs masqués. Sans annulation, les valeurs sont enregistrées (`dirty` à false) et une fiche ouverte depuis la consultation y revient. Si l’événement est annulé, le formulaire attend `set-errors` ou une nouvelle valeur `value`. L’enregistrement automatique affiche l’heure locale (`saved-at`). Pour gérer l’enregistrement, l’application active `busy` puis appelle `saved`. |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | Avec `apply="answer"`, « Envoyer » a validé tous les champs (`accepted` à true, avec valeurs) ou « Annuler » a été actionné (`accepted` à false). Émis dans l’état `pending`. L’application fixe ensuite `accepted`, `declined` ou de nouveau `open`. Annuler l’événement rouvre le formulaire pour une nouvelle réponse. |
| `sf-form-invalid` | `{ fields: array }` | L’envoi ou `checkValidity()` a détecté des champs invalides. Leurs clés sont données dans l’ordre. Chaque champ affiche son erreur. Dès deux erreurs, un récapitulatif avec liens reçoit le focus. Une erreur applicative (`setErrors`) sur un champ masqué apparaît sans lien sous son libellé, sans bloquer le prochain envoi. |
| `sf-form-cancel` | `{ value: object }` | « Annuler » a restauré les valeurs enregistrées (`value`) et effacé les erreurs. Si le formulaire venait de la consultation, il y revient. |
| `sf-form-reset-field` | `{ key: string, value: any }` | L’utilisateur a demandé de reprendre la valeur commune pour un champ modifié : clé du champ et valeur supérieure. Sauf annulation, ce choix est traité comme un changement utilisateur : `dirty` jusqu’à l’enregistrement, ou application immédiate avec `apply="instant"` (`change`). Le champ récupère le focus. En cas d’annulation, rien ne change. |
| `sf-form-leave` | `{ href: string }` | Avec `guard`, un lien quitte la page malgré des changements non enregistrés. `href` contient la destination. Le clic est intercepté avant les autres gestionnaires. Sans annulation, le formulaire demande confirmation puis suit de nouveau le lien si l’utilisateur abandonne ses modifications. En cas d’annulation, l’application prend en charge la question ou utilise `reset` et sa propre navigation. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-form>`, contrat `smart.form`, version `1.16.0` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Rôle `form`. Fournissez un libellé ou `aria-label`. Tab parcourt les champs, puis les boutons. Entrée dans un champ sur une seule ligne envoie le formulaire. Après un envoi avec au moins deux erreurs, le récapitulatif reçoit le focus. Tab atteint ses liens et Entrée passe au champ lié. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/form` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-form` |

## Voir aussi

- [Réglages](/fr/smart/navigation/settings/) présente les lignes d’un menu de réglages.
- [Champs du formulaire](/fr/guide/components/form-fields/) présente les formulaires assemblés à la main.
- [Champ de texte](/fr/smart/forms/inputs/) est le champ utilisé pour une valeur textuelle sur une ligne.
- [Confirmation](/fr/smart/actions/confirm/) convient à une question avec réponse immédiate, sans champs.
