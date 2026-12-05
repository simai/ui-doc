---
title: "Assistant par étapes"
description: "Guidez l’utilisateur dans un parcours ponctuel avec une indication de progression, un formulaire ou une action par étape et une seule rangée de boutons."
---

# Assistant par étapes

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

Utilisez un assistant pour une opération ponctuelle où l’application intervient entre les étapes : configuration initiale d’un serveur, installation, importation CSV, ajout d’un paquet ou création d’un site. `sf-wizard` affiche la progression, le titre et la description de l’étape courante, son contenu et les boutons. Chaque enfant `sf-wizard-step` contient le corps d’une étape : champs Framework, image, état ou liste des modifications proposées.

L’application pilote le processus. Les attributs des étapes indiquent leurs états, `value` regroupe les réponses et les événements signalent les déplacements et les actions. Pour une opération sans intervention de l’utilisateur, utilisez [Progression d’une tâche](/fr/smart/feedback/progress-run/). Pour des étapes sans contenu propre, utilisez [Étapes](/fr/smart/navigation/steps/).

## Exemple

:::example {id="smart-components/wizard/overview" label="Créer un site : formulaire, modèle, vérification et résultat" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## Balisage

```html
<sf-wizard heading="Nouveau site">
  <sf-wizard-step name="name" label="Nom" type="form"
    description="Ce nom apparaît dans le panneau et le titre des pages.">
    <form>
      <sf-input name="title" label="Nom du site" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="Modèle" type="info">
    <p>Le modèle Boutique comprend un catalogue, un panier et un parcours de commande.</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="Terminé" type="result">
    <p>Le site a été créé.</p>
  </sf-wizard-step>
</sf-wizard>
```

Attributs d’une étape :

| Attribut de `sf-wizard-step` | Rôle |
|:---|:---|
| `name` | Clé utilisée dans `current`, les événements et `value`. Par défaut : `step-1`, `step-2`, etc. |
| `label` | Nom court dans l’indicateur de progression. |
| `heading` | Titre au-dessus du contenu. Par défaut : `label`. |
| `description` | Une ou deux phrases sous le titre pour expliquer l’objectif de l’étape. |
| `type` | `info`, `form`, `action`, `review` ou `result` (voir ci-dessous). |
| `optional` | Propose de passer l’étape. |
| `href` | URL de l’étape en mode `pages`. |
| `action-text` | Libellé personnalisé du bouton principal. |
| `message` | Résultat de l’action en une phrase. |
| `state` | `done`, `skipped`, `running` ou `error`. Une valeur vide désigne une étape à commencer. |

L’assistant construit le titre, la description, la progression, le résultat et les boutons à partir des attributs. Réservez le corps au contenu propre à l’étape. Si l’utilisateur doit consulter une autre rubrique, ouvrez un dialogue au-dessus de l’assistant ou prévoyez un lien lui permettant de revenir.

Types d’étapes et boutons principaux :

| `type` | Comportement | Bouton principal |
|:---|:---|:---|
| `info` | Affiche du texte ou une image. | Suivant |
| `form` | Valide les champs, affiche leurs erreurs et enregistre l’étape. | Suivant |
| `action` | Lance une opération longue. | Exécuter, indicateur d’activité, puis Suivant ou Réessayer |
| `review` | Récapitule les réponses avec une action Modifier pour chacune. | Appliquer |
| `result` | Affiche le résultat et la suite du parcours, sans bouton Retour. | Terminer |

À la dernière étape, quel que soit son type, le bouton principal devient « Terminer ». `action-text` peut nommer une opération particulière, par exemple « Délivrer le certificat » ou « Importer ». Après une action, les libellés « Réessayer » et « Suivant » sont conservés.

Construisez la vérification avec une liste `ul.sf-wizard-plan`, une ligne par modification. Placez les valeurs actuelle et proposée à gauche et un `sf-button` avec `data-wizard-step` à droite pour les modifier. Séparez les lignes par un trait fin, comme dans l’exemple.

## Variantes

### Indicateur de progression

Avec `progress="auto"`, jusqu’à sept étapes tiennent sur une ligne au-dessus du contenu. Si elles sont plus nombreuses ou ne tiennent plus, l’assistant affiche « Étape 4 sur 12 », une barre de progression et un bouton pour consulter toutes les étapes. L’assistant remesure la ligne quand sa largeur change et la rétablit dès qu’elle tient. Imposez une présentation avec `row` (défilement horizontal si nécessaire) ou `count`. Avec `column`, les étapes occupent une colonne à gauche à partir de 40rem. En dessous, un en-tête compact indique l’étape et la progression.

:::example {id="smart-components/wizard/count" label="Douze étapes avec compteur, barre de progression et liste" preview=sandbox}
:::

`navigation` fixe les étapes accessibles depuis l’indicateur. La valeur par défaut `linear` permet d’aller jusqu’à la première étape qui n’est ni terminée ni passée. `free` ouvre toutes les étapes ; `visited` permet de revenir aux étapes visitées ou à l’étape courante. Suivant et Retour suivent toujours l’ordre du parcours. Un élément avec `data-wizard-step="<name>"` ouvre l’étape nommée selon les mêmes règles.

### Placement

`place` · par défaut : `inline` · [référence](#attributs)

- `inline` intègre l’assistant à la page. Suivant valide les champs et émet `sf-wizard-submit`. Si la page laisse l’événement se poursuivre, l’étape est marquée comme terminée et la suivante s’affiche.
- `modal` ouvre une boîte de dialogue de 36rem (48rem avec une colonne d’étapes, plein écran sur téléphone). Déclenchez-la depuis un élément désigné par `for` ou via `open()`. Cette disposition convient à la plupart des parcours. Après la dernière étape, le dialogue se ferme et l’assistant émet `sf-wizard-completed`.
- `drawer` ouvre de la même façon un panneau de 30rem en fin de ligne, adapté aux parcours de deux à quatre étapes dans une fiche.
- `pages` confie chaque étape à une page rendue par le serveur sans stocker la progression dans le navigateur. Voir [Une page par étape](#une-page-par-étape).

:::example {id="smart-components/wizard/modal" label="Importation CSV dans une boîte de dialogue" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## États

### Action d’une étape

Une étape peut être à commencer, courante, terminée (`done`), passée (`skipped`), en cours (`running`) ou en échec (`error`). `current` désigne l’étape affichée indépendamment de son état. En modes `inline` et `modal`, l’assistant attribue `done` ou `skipped` quand l’utilisateur avance. Pour une action, l’application renseigne `state` et `message`.

Pendant l’action, l’étape affiche un indicateur avec `message` ou `running-text`. Le corps reçoit `aria-busy` et le bouton principal signale l’activité tout en empêchant un double envoi. Une alerte affiche ensuite le succès ou l’échec. Dans l’exemple, la première tentative échoue et la seconde réussit.

:::example {id="smart-components/wizard/action" label="Échec de l’importation, nouvelle tentative et résultat" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // L’application exécute l’action.
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', '124 contacts ajoutés.');
    step.setAttribute('state', 'done');  // Affiche le résultat et « Suivant ».
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // Affiche le résultat et « Réessayer ».
  }
});
```

## Comportement

### Validation des champs

Suivant applique la validation native du navigateur (`required`, `type`, `pattern`, `min`, `max` et contraintes des champs personnalisés). Chaque champ Framework invalide reçoit `invalid` et un message localisé, invitant à remplir le champ obligatoire ou à vérifier sa valeur. L’assistant place le focus sur le premier champ invalide, émet `sf-wizard-invalid` et reste à l’étape courante. Lors des corrections, il efface ses propres erreurs et conserve celles du serveur. Entrée dans un champ soumet l’étape comme le bouton principal.

### Boutons

Le pied de l’assistant présente une seule rangée : Retour au début (sauf sur la première étape et le résultat), Passer si l’étape est facultative, puis un unique bouton principal en fin de ligne. Tous utilisent `sf-button`. Avec un pointeur peu précis, par exemple un écran tactile, les boutons d’en-tête et de pied, les étapes en ligne et les entrées de liste mesurent au moins 44 px de haut.

Dans un dialogue ou un panneau de moins de 30rem, le pied reste fixé en bas pendant le défilement de l’étape. Retour et l’action principale occupent les deux extrémités. Cette disposition s’applique aussi dans un dialogue étroit sur grand écran. À partir de 30rem, l’assistant garde sa disposition habituelle.

### Reprendre plus tard et fermer

`later` ou `later-href` affiche « Reprendre plus tard ». Son activation émet `sf-wizard-close` avec `reason: later`, l’étape courante, les états et toutes les réponses. Le dialogue se ferme ou le navigateur suit `later-href`. La croix, Échap et le voile enregistrent également le brouillon avant de fermer sans confirmation.

En modes `inline`, `modal` et `drawer`, l’assistant sauvegarde après chaque transition et peu après chaque saisie. Il conserve l’étape, les états et les réponses dans les [préférences personnelles](/fr/guide/smart-components/view-preferences/) sous `sf-wizard/<key>`. `remember` définit la clé ; à défaut, l’assistant utilise son `id`. Sans clé ni identifiant, le brouillon ne dure que le temps de la page. L’assistant reprend ensuite à la même étape et indique sous les boutons l’heure de sauvegarde. La fin du parcours efface le brouillon.

### Valeur du parcours

`value` réunit les réponses, regroupées par nom d’étape puis par nom de champ.

```json
{"address": {"host": "panel.example.com"}, "backups": {"keep": "7", "daily": "1"}}
```

L’assistant collecte les champs nommés. Les champs du même nom donnent une liste. La propriété `value` est en lecture seule et accompagne les événements `change`, `submit`, `close` et `completed`. En mode `modal`, les étapes sont déplacées dans le dialogue : retrouvez une étape par son `id`.

## Utilisation

### Une page par étape

Avec `place="pages"`, le serveur rend une page par étape. Renseignez `name`, `label`, `href` et `state` pour chaque étape, mais uniquement le corps de l’étape indiquée par `current`.

```html
<sf-wizard place="pages" heading="Configuration du serveur" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="Adresse du panneau" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="Notifications" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="Sécurité" type="action" href="/setup/protection"
    action-text="Délivrer le certificat" state="error"
    message="Let’s Encrypt n’a pas répondu : le domaine ne pointe pas encore vers ce serveur.">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="Sauvegardes" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- Le bouton principal envoie le formulaire de l’étape. Ce `sf-button` porte `native-type="submit"`, `form` pointant sur le formulaire, `name="wizard-action"` et une valeur parmi `next`, `run`, `retry`, `apply`, `done`. Le navigateur transmet la valeur du bouton activé, sans champ masqué ajouté par l’assistant. Personnalisez le nom du paramètre avec `action-name`. L’assistant attribue un identifiant aux formulaires qui n’en ont pas.
- Passer envoie `skip` sans valider les champs.
- Retour et l’indicateur suivent les `href` des étapes.
- Sans formulaire, l’action suit le `href` de l’étape suivante, ou `done-href` à la dernière étape.
- Le serveur renvoie le même assistant avec les erreurs de champ (`invalid`, `error-message`), le résultat de l’action (`state`, `message`) ou l’étape suivante. `focus-title` place le focus sur le titre de l’étape.

Pour éviter le scintillement, le serveur rend le cadre, l’indicateur et les boutons en balisage statique (`data-sf-static`). Rendez les étapes une seule fois dans un conteneur `data-sf-live` à l’intérieur du cadre. L’assistant reprend ces étapes dans le cadre où il effectue son rendu : la page garde un seul formulaire avec ses valeurs et les erreurs du serveur. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code).

## Accessibilité

- L’assistant est une région (`role="region"`) nommée par `heading`, puis `label` ou par le nom localisé de la configuration par étapes.
- L’étape courante porte `aria-current="step"` dans la ligne et dans la liste. Le nom accessible de chaque étape inclut son état.
- Après une transition, le titre reçoit le focus. Une ligne d’état visuellement masquée annonce par exemple « Étape 3 sur 6 : Notifications ».
- Pendant une action, le corps de l’étape porte `aria-busy`.
- Les commandes utilisent `sf-button` avec des boutons et des liens natifs.

## Référence

### `<sf-wizard>`

#### Attributs

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `place` | chaîne | `inline` | `inline`, `modal`, `drawer`, `pages` | Disposition. `inline` intègre l’assistant à la page ; `modal` ouvre un dialogue de 36rem ou 48rem avec colonne, plein écran sur téléphone. `drawer` ouvre un panneau de 30rem en fin de ligne pour deux à quatre étapes. Un déclencheur ou `open()` ouvre le dialogue ou le panneau. En mode `pages`, le serveur rend l’étape, ses erreurs ou la suivante, sans stockage navigateur. |
| `navigation` | chaîne | `linear` | `linear`, `free`, `visited` | Accès par l’indicateur. `linear` permet d’atteindre la première étape non terminée et non passée ; `free` autorise toutes les étapes ; `visited` autorise les étapes terminées, passées, en échec ou courante. Suivant respecte toujours l’ordre. |
| `progress` | chaîne | `auto` | `auto`, `row`, `count`, `column` | Présentation. `row` place `sf-steps` sur une ligne ; `count` réunit compteur, barre et liste ouvrable ; `column` présente les étapes à gauche à partir de 40rem et un en-tête compact en dessous. `auto` mesure la ligne à chaque redimensionnement et la garde pour sept étapes au plus si elles tiennent, sinon passe au compteur. |
| `size` | chaîne | `1` | `1/2`, `1` | Taille de l’indicateur, des boutons, du texte et des espacements. |
| `heading` | chaîne | vide | — | Titre au-dessus de l’indicateur. Sans titre, la ligne est masquée. |
| `label` | chaîne | — | — | Nom accessible de la région. L’assistant utilise le titre si disponible, sinon son nom par défaut dans la langue de la page. |
| `level` | entier | `2` | 1–6 | Niveau du titre de l’étape, exposé avec le rôle de titre et `aria-level`. |
| `for` | chaîne | vide | — | Identifiants des déclencheurs extérieurs des modes `modal` et `drawer`, séparés par des espaces. |
| `later` | booléen | faux | — | Affiche « Reprendre plus tard ». Enregistre le brouillon, émet la fermeture avec le motif `later`, la progression et les réponses, puis ferme ou suit `later-href`. La croix sauvegarde aussi le brouillon. |
| `later-href` | chaîne | vide | — | Adresse suivie par « Reprendre plus tard ». Sa présence affiche le bouton. |
| `remember` | chaîne | vide | — | Clé du brouillon pour `inline`, `modal` et `drawer`. Les préférences conservent étape, états et réponses après les transitions et les saisies (clé navigateur `sf-pref:sf-wizard/<key>`). Les produits gérant les préférences reçoivent aussi le brouillon. La reprise affiche l’heure de sauvegarde ; la fin efface le brouillon. Par défaut, utilise l’identifiant de l’élément ; sans identifiant, garde la progression sur la page seulement. En mode `pages`, le serveur s’en charge. |
| `done-href` | chaîne | vide | — | Destination de Terminer sur une dernière étape sans formulaire. |
| `action-name` | chaîne | `wizard-action` | — | Nom du paramètre envoyé par le bouton en mode `pages` : `next`, `run`, `retry`, `apply`, `done` ou `skip`. |
| `running-text` | chaîne | — | — | Texte affiché pendant l’action si l’étape ne fournit pas de message. Le libellé par défaut suit la langue de la page. |
| `focus-title` | booléen | faux | — | En mode `pages`, place le focus sur le titre après rendu. Ajoutez cet attribut à la réponse du serveur au formulaire. |
| `current` | chaîne | vide | — | Nom de l’étape affichée. Par défaut, première étape non terminée et non passée, ou première étape du parcours si aucune ne correspond. Une navigation utilisateur met à jour `current` et émet `change`. |
| `open` | booléen | faux | — | Indique si le dialogue est ouvert. |
| `value` | objet | `{}` | — | Réponses en lecture seule, indexées par étape puis par champ, par exemple `{address: {host: "panel.example.com"}}`. L’assistant les actualise à la saisie et les joint à `change`, `submit`, `close` et `completed`. |

##### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `template` | chaîne | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne | vide | — | Classes CSS à appliquer à l’élément rendu. |
| `root-style` | chaîne | vide | — | Styles à appliquer à l’élément rendu, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété en camelCase. Ainsi, `icon-start` correspond à `iconStart`. La propriété de l’attribut `template` se nomme `templateName`.

#### Méthodes

| Méthode | Retour | Description |
|:---|:---|:---|
| `open()` | objet | Ouvre l’étape courante dans la superposition. L’ouverture peut être refusée selon le placement ou si la page annule `sf-wizard-open`. |
| `close()` | objet | Ferme avec le motif `api`. Refus si le dialogue est déjà fermé ou si la page annule `sf-wizard-close`. |
| `goToStep(args: object\|string)` | objet | Affiche l’étape désignée indépendamment des règles de navigation. Refus avec `missing` si son nom est inconnu ou `current` si elle est déjà affichée. N’émet pas de changement utilisateur. |
| `next()` | objet | Active l’action principale : valide, soumet et avance. Motifs de refus : `busy`, `invalid` ou `prevented` (envoi annulé). |

#### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes suivent le [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements de l’élément de base, consultez le [modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | Navigation avec Suivant, Retour, Passer, l’indicateur ou Modifier. `current` identifie la nouvelle étape. Un appel à `goToStep` ou une affectation de `current` ne déclenche pas cet événement. |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | Action principale ou passage d’étape. `values` contient les réponses de l’étape et `value` celles du parcours. Annulez pour exécuter l’action côté application, puis réglez `running` et `done` ou `error` avec un message. Par défaut, `pages` envoie le formulaire ; en modes intégrés ou modaux, l’assistant termine ou passe l’étape et avance, ou émet la fin du parcours. |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | Échec de validation : chaque champ erroné affiche son message, le premier reçoit le focus, `fields` fournit leurs noms. Aucun envoi. |
| `sf-wizard-navigate` | `{ id: string, href: string }` | En mode `pages`, l’utilisateur suit un lien avec Retour, l’indicateur ou Suivant/Terminer sans formulaire. `id` identifie l’étape. Annulez pour gérer la navigation vous-même, sinon le navigateur suit le lien. |
| `sf-wizard-open` | objet vide | Demande d’ouverture par un déclencheur ou `open()`. Annulez pour garder le dialogue fermé. |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | Sortie par Reprendre plus tard, la croix, Échap, le voile ou `close()`. L’assistant sauvegarde sans confirmation ; `steps` donne le nom et l’état des étapes, `value` toutes les réponses à conserver. |
| `sf-wizard-completed` | `{ steps: array, value: object }` | La dernière étape a été envoyée en mode intégré ou modal. En mode modal, le dialogue se ferme ensuite. |

#### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-wizard>`, contrat `smart.wizard`, version `1.5.5` |
| Distribution | Version `ui-22467e65a6a9` de SIMAI Framework. |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant a été documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider. |
| Avant le chargement du code | Un bloc réserve la place du composant. Le serveur ajoute `data-sf-skeleton="block"`. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Région nommée. Tab parcourt Reprendre plus tard, les étapes accessibles, les champs et les actions. Entrée soumet un champ. Échap en mode modal ou panneau ferme et sauvegarde, avec le motif `escape`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/wizard` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### Attributs

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `name` | chaîne | vide | — | Clé utilisée par `current`, les événements et `value`. Par défaut, position dans le parcours : `step-1`, `step-2`, etc. |
| `label` | chaîne | vide | — | Nom court dans l’indicateur, par exemple « Adresse du panneau ». |
| `heading` | chaîne | vide | — | Titre au-dessus du corps. Par défaut : `label`. |
| `description` | chaîne | vide | — | Une ou deux phrases qui expliquent l’objectif sous le titre. |
| `type` | chaîne | `info` | `info`, `form`, `action`, `review`, `result` | Type et bouton principal : `info` affiche le contenu (Suivant), `form` valide et enregistre (Suivant), `action` exécute une tâche (Exécuter, puis Suivant ou Réessayer), `review` récapitule et renvoie aux étapes (Appliquer), `result` présente le résultat (Terminer). |
| `optional` | booléen | faux | — | Affiche Passer et signale les étapes passées. |
| `href` | chaîne | vide | — | Adresse de l’étape en mode `pages`, utilisée par Retour et l’indicateur. |
| `action-text` | chaîne | vide | — | Libellé explicite, par exemple « Délivrer le certificat » ou « Importer ». Par défaut, dépend du type. Réessayer et la navigation suivante conservent leurs libellés. |
| `message` | chaîne | vide | — | Résultat en une phrase. `sf-alert` signale le succès pour `done` ou l’erreur pour `error`. Pendant l’exécution, le texte accompagne l’indicateur. |
| `state` | chaîne | vide | vide, `done`, `skipped`, `running`, `error` | Vide pour une étape non commencée. L’application règle `done`, `skipped`, `running` ou `error`. L’assistant gère `done` et `skipped` quand l’utilisateur avance en mode intégré ou modal. |

##### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `template` | chaîne | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne | vide | — | Classes CSS à appliquer à l’élément rendu. |
| `root-style` | chaîne | vide | — | Styles à appliquer à l’élément rendu, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété en camelCase. Ainsi, `icon-start` correspond à `iconStart`. La propriété de l’attribut `template` se nomme `templateName`.

#### Méthodes

Aucune méthode publique.

#### Événements

L’étape n’émet pas d’événements spécifiques. Pour les événements communs, consultez le [modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

#### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-wizard-step>`, contrat `smart.wizard-step`, version `1.0.9` |
| Distribution | Version `ui-22467e65a6a9` de SIMAI Framework. |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant a été documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider. |
| Avant le chargement du code | Un bloc réserve la place du composant. Le serveur ajoute `data-sf-skeleton="block"`. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Le composant fournit son nom et n’ajoute aucun rôle dédié pour les lecteurs d’écran. Navigation avec Tab. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/wizard-step` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-wizard-step` |


## Voir aussi

- [Étapes](/fr/smart/navigation/steps/)
- [Progression d’une tâche](/fr/smart/feedback/progress-run/)
- [Boîte de dialogue modale](/fr/smart/overlays/modal/)
