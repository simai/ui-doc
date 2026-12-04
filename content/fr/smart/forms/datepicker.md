---
title: "Calendrier"
description: "Choisissez une date, une date et une heure, une heure ou une période, dans un calendrier associé à un champ ou directement sur la page."
---

# Calendrier

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.1]{variant=outline scheme=on-surface size=1/2}

Le calendrier permet de passer d’un mois ou d’une année à l’autre pour choisir une date ou une période. Il permet aussi de choisir une heure, avec ou sans date. Utilisez-le lorsqu’il est plus facile de repérer une date dans un calendrier que de la saisir. Si la saisie au clavier est l’usage principal, un [champ de saisie](/fr/smart/forms/inputs/) suffit.

Pour reproduire le calendrier avec les classes CSS, consultez [Calendrier](/fr/components/forms/datepicker/). Le composant `<sf-input-date>` utilise ces mêmes styles.

## Exemple

:::example {id="smart-components/datepicker/overview" label="Résultat" preview=sandbox log="change" log_console=true log_open=false}
:::

## Balisage

Par défaut, le champ comporte un libellé et une icône de calendrier. Le calendrier s’ouvre au clic ou au clavier.

```html
<sf-input-date label="Date du rendez-vous" name="meeting" value="2026-09-03"></sf-input-date>
```

`label` affiche le libellé au-dessus du champ. Si la page fournit déjà un libellé, par exemple à côté du champ dans un panneau de réservation, omettez `label` et renseignez `aria-label`. Le champ natif aura ainsi un nom accessible et le libellé n’apparaîtra qu’une fois.

`value` définit la date sélectionnée au format `AAAA-MM-JJ`. La couleur principale signale le jour sélectionné. Par défaut, choisir un jour ferme le calendrier. `close-on-select="false"` le maintient ouvert.

### Aide associée au libellé

`help` • [référence](#attributs)

`help` ajoute un bouton « ? » à côté du libellé sans modifier sa hauteur. Le bouton ouvre une explication à la demande. Son nom accessible reprend le libellé, par exemple « En savoir plus : Date de livraison ». Pour afficher une aide permanente sous le champ, utilisez `hint`.

:::example {id="smart-components/datepicker/help" label="Bouton « ? » à côté du libellé"}
:::

## Variantes

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` règle la taille du champ sur l’un des paliers `1/2`, `1` ou `2`.

:::example {id="smart-components/datepicker/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Période

`range`, `start-value`, `end-value` • [référence](#attributs)

Avec `range`, le premier clic fixe le début de la période et le second sa fin. Si vous sélectionnez d’abord la date la plus tardive, le calendrier remet les bornes dans l’ordre. Un seul champ affiche la période, par exemple « 01/09/2026 – 07/09/2026 ». `start-value` et `end-value` définissent la période initiale. Pour séparer les dates d’arrivée et de départ, utilisez deux calendriers.

:::example {id="smart-components/datepicker/range" label="Période du rapport"}
:::

### Jours de week-end

`weekend` • selon la langue de la page par défaut • [référence](#attributs)

Les jours de week-end apparaissent en rouge et leur nom accessible comprend la mention « week-end ». La langue de la page détermine les jours concernés : samedi et dimanche pour `ru`, vendredi et samedi pour `ar-EG`. Si le week-end est travaillé, `weekend="none"` supprime cette distinction. Pour indiquer d’autres jours, utilisez leurs numéros de `0` (dimanche) à `6` (samedi), par exemple `6,0`.

:::example {id="smart-components/datepicker/weekend" label="Week-end selon la langue et calendrier sans week-end"}
:::

### Jours particuliers

`holidays` • vide par défaut • [référence](#attributs)

Le site fournit les jours fériés et les changements de calendrier dans `{date, kind, name}`, par une propriété ou un attribut JSON. `holiday` et `day-off` (jour de repos reporté) prennent la couleur du week-end. `working-day` (jour de week-end travaillé) prend celle des jours ouvrés. Un point apparaît sous le numéro du jour et le nom accessible inclut son intitulé. Une ligne sous la grille précise le jour survolé, sélectionné ou qui a le focus. Le site fournit son propre calendrier de jours fériés.

:::example {id="smart-components/datepicker/holidays" label="Jour férié, repos reporté et jour travaillé"}
:::

### Date et heure

`mode`, `date`, `min-time` • [référence](#attributs)

`mode` détermine ce que le champ permet de choisir.

- `date` (par défaut) : une date dans le calendrier, au format `AAAA-MM-JJ`.
- `datetime` : une date et une heure. La ligne de réglage de l’heure se trouve sous le calendrier. La valeur a le format `AAAA-MM-JJThh:mm`.
- `time` : une heure seule. La fenêtre affiche la ligne de réglage de l’heure, la valeur a le format `hh:mm` et le champ utilise l’icône `schedule`.

`min-time` et `max-time` (`hh:mm`) limitent les heures autorisées chaque jour. `minute-step` règle le pas en minutes à partir de l’heure pleine, de 1 à 60 (1 par défaut). Avec `15`, les minutes autorisées sont 00, 15, 30 et 45. `range` sert à choisir une période et fonctionne uniquement en mode `date`.

:::example {id="smart-components/datepicker/datetime" label="Date et heure"}
:::

### Périodes prédéfinies

`presets`, `min-date`, `max-date` • [référence](#attributs)

En mode période, `presets` affiche une liste de périodes prédéfinies à côté de la grille. L’attribut accepte les identifiants intégrés séparés par des virgules : `today`, `yesterday`, `last-7-days`, `last-30-days`, `this-week`, `this-month` et `last-month`. Pour ajouter vos propres périodes, affectez à `presets` un tableau d’objets `{id, label, relative}` ou `{id, label, range: [from, to]}`. Les périodes relatives se calculent à partir de la date du jour dans le fuseau horaire de l’utilisateur. Le début de la semaine est celui de la grille. `min-date` et `max-date` bornent les périodes : une période entièrement hors limites est indisponible. « Période personnalisée », en fin de liste, annule la sélection prédéfinie et place le focus dans la grille.

Faute de place à côté de la grille, la liste s’affiche sur une ligne au-dessus. La liste constitue un seul arrêt de tabulation. Les flèches permettent de parcourir les options.

:::example {id="smart-components/datepicker/presets" label="Périodes prédéfinies"}
:::

### Calendrier intégré à la page

`input` • [référence](#attributs)

`input="false"` affiche directement le calendrier, par exemple dans le panneau latéral d’un planning. Il n’y a alors ni champ de saisie ni fenêtre à ouvrir.

:::example {id="smart-components/datepicker/inline" label="Calendrier sans champ de saisie"}
:::

### Grilles des mois et des années

`context` • [référence](#attributs)

`context="month"` ou `context="year"` ouvre le calendrier sur la grille des mois ou des années. En JavaScript, utilisez `setContext()`.

:::example {id="smart-components/datepicker/context" label="Sélection du mois et de l’année"}
:::

## États

### Erreur

`invalid`, `error-message` • [référence](#attributs)

`invalid` signale une erreur par la bordure du champ et applique `aria-invalid="true"` au champ natif. `error-message` s’affiche sous le champ en cas d’erreur. Lorsque vous retirez `invalid`, la bordure d’erreur, `aria-invalid` et le message disparaissent. C’est l’application qui vérifie les règles métier, par exemple « à partir de la date de début du contrat ». Lors de `change`, elle ajoute ou retire l’attribut, par exemple avec `picker.toggleAttribute('invalid', wrong)`.

:::example {id="smart-components/datepicker/invalid" label="Champ de date en erreur"}
:::

### Indisponible

`disabled` • [référence](#attributs)

`disabled` désactive le champ et le calendrier.

:::example {id="smart-components/datepicker/state-disabled" label="Champ désactivé"}
:::

### Lecture seule

`readonly`, `range` • [référence](#attributs)

`readonly` affiche la date et la transmet avec le formulaire tout en empêchant sa modification. La saisie et l’ouverture du calendrier sont désactivées. Une période (`range`) se sélectionne toujours dans la grille, même sans `readonly`.

:::example {id="smart-components/datepicker/state-readonly" label="Champ en lecture seule"}
:::

## Comportement

### Saisir une date au clavier

Pour une date unique, le champ accepte le format `format` ainsi que le format ISO. `14/10/2026` et `2026-10-14` donnent la même valeur. La saisie doit contenir une seule date complète : `YYYY` correspond à quatre chiffres, `YY` à deux, le jour et le mois à un ou deux chiffres. Les séparateurs admis sont `.`, `/`, `-`, `,` et l’espace. L’année doit être comprise entre 1000 et 9999. Deux dates collées (`20/11/202630/10/2026`), une année à cinq chiffres, du texte après la date, un jour inexistant ou une date hors des bornes `min-date` et `max-date` rétablissent la valeur précédente. Une saisie incomplète conserve donc la date enregistrée. Effacer le champ supprime la valeur et déclenche `change`. `Enter` valide la saisie, `Space` insère une espace et `ArrowDown` ouvre le calendrier. Le champ vide indique le format dans la langue de la page, par exemple « JJ/MM/AAAA ».

Dans l’exemple, saisissez `20/11/2026` et appuyez sur `Enter`. Essayez ensuite une date hors limites, par exemple `01/01/2027` : la valeur précédente réapparaît. Le journal affiche l’événement `change`.

:::example {id="smart-components/datepicker/keyboard" label="Saisie au clavier et bornes" preview=sandbox log="change" log_console=true log_open=false}
:::

La même règle s’applique à `start-value` et `end-value` pour une période : deux dates accolées ne forment pas une date valide.

### Masque de saisie

`mask` ainsi que les attributs `mask-pattern`, `mask-lazy`, `mask-placeholder-char` et `mask-options` sont transmis au champ interne. Ils s’appliquent lorsqu’une date unique peut être saisie, sans `readonly`. Le masque n’affecte ni les périodes ni les champs en lecture seule.

Sans `mask-pattern`, le masque découle de `format` : chaque lettre représente un chiffre. Pour `DD.MM.YYYY`, le masque est `__.__.____`. Saisissez les chiffres : le masque insère les séparateurs. `mask-lazy` fait apparaître les caractères de remplacement au fil de la saisie.

:::example {id="smart-components/datepicker/mask" label="Masque de saisie de date" preview=sandbox log="change" log_console=true log_open=false}
:::

### Valeur, format et bornes

`format` détermine l’affichage de la date à l’aide des marqueurs `DD`, `MM`, `YYYY` et `YY`. Par défaut, la langue de la page fixe l’ordre et les séparateurs : `DD.MM.YYYY` pour `ru` et `de`, `MM/DD/YYYY` pour `en-US` et `YYYY-MM-DD` pour `sv-SE`. `min-date` et `max-date` limitent la sélection. Les jours, mois et années entièrement hors limites sont indisponibles. Les bornes sont des dates ISO fixes. Pour une borne relative telle que « à partir de demain », la page calcule la date puis la place dans l’attribut.

L’attribut `value` fixe la valeur initiale, comme pour un champ natif. Lorsque l’utilisateur efface le texte ou que le code affecte `value = ''`, le composant conserve la valeur vide sous la forme `date=""`. L’attribut `value` garde sa valeur initiale. La valeur courante provient de `date` : si l’attribut `date` existe, même vide, il est prioritaire. Le composant lit `value` uniquement en son absence.

### Heure

Le réglage de l’heure comporte deux compteurs, heures et minutes, munis de boutons « − » et « + ». Essayez-les dans [Date et heure](#date-et-heure). `↑` et `↓` avancent ou reculent d’une heure ou d’un pas de minutes, en boucle (de 23 à 00). `Home` et `End` placent le compteur à la première ou à la dernière valeur permise. Les touches numériques permettent de saisir la valeur ; après deux chiffres pour les heures, le focus passe aux minutes. `←` et `→` passent d’un compteur à l’autre. `Enter` ferme la fenêtre et rend le focus au champ. Les boutons « − » et « + » sont exclus de l’ordre de `Tab`, car les flèches remplissent la même fonction.

En mode `datetime`, choisir un jour conserve l’heure affichée ou, si elle est indisponible, sélectionne la première heure autorisée ce jour-là. La fenêtre reste ouverte et le compteur des heures reçoit le focus. `Enter` ou `Escape` ferme la fenêtre.

En mode `datetime`, saisissez la date au format de la langue de la page suivie de ` HH:mm` (pour `ru` : `DD.MM.YYYY HH:mm`). En mode `time`, utilisez `HH:mm`, où `HH` représente les heures de 00 à 23 et `mm` les minutes. Les saisies ISO (`2026-11-05T10:30`, `2026-11-05 10:30`, `10:30`) sont également acceptées. Saisissez la valeur entière : omettre l’heure ne revient pas à saisir minuit. Une heure hors limites ou incompatible avec le pas rétablit la valeur précédente.

La valeur représente l’heure locale fournie par l’application, qui gère elle-même le fuseau horaire. Pour une valeur enregistrée avec des secondes, des fractions de seconde ou un décalage horaire (`2026-11-15T10:30:15+03:00`), le composant lit le jour, l’heure et la minute tels qu’ils sont écrits. Une modification enregistre la valeur à la minute (`2026-11-15T18:05`). En mode `datetime`, une date enregistrée sans heure est lue comme minuit. En mode `datetime`, `min-date` et `max-date` peuvent inclure une heure (`2026-11-05T09:00`), qui s’applique uniquement à cette date. Le formulaire transmet directement la valeur, comme un champ natif `datetime-local` ou `time`.

### Mois affiché à l’ouverture

Le calendrier s’ouvre sur le mois de la date sélectionnée, saisie ou fournie dans la propriété ou l’attribut `value`. Une date saisie peut avoir été validée avec `Enter` ou se trouver encore dans le champ au moment du clic ou de l’appui sur `ArrowDown`. Pour une période, le calendrier affiche le mois du début. Sans valeur, il affiche le mois en cours. Dans tous les cas, le mois reste dans les bornes `min-date` et `max-date`. Après fermeture, le calendrier oublie le mois parcouru manuellement. En l’absence de valeur, `month` (de `0` pour janvier à `11`) et `year` permettent de fixer le mois et l’année affichés.

### Période prédéfinie dans l’événement

Choisir une période prédéfinie définit ses bornes et affiche son dernier mois. Dans `detail` de l’événement `change`, `preset` vaut `{id, relative}` pour une période relative, `{id}` pour une période fixe et `null` pour une sélection dans la grille. L’application peut ainsi mémoriser « les sept derniers jours » indépendamment des dates du jour. Pour rétablir le choix, affectez l’identifiant à `preset`. Il a priorité sur `start-value` et `end-value`. La période est recalculée au rendu, sans émettre d’événement.

### Langue et premier jour de la semaine

Les noms des mois et des jours ainsi que les libellés de navigation suivent la langue de l’ancêtre le plus proche portant `lang`. Pour préciser la langue, utilisez `locale`, par exemple `ru-RU`. Par défaut, le navigateur détermine le début de la semaine avec `Intl` : lundi pour `ru`, dimanche pour `en-US` et samedi pour `ar-EG`. `week-start` permet de le fixer quelle que soit la langue, de `0` (dimanche) à `6` (samedi), `1` désignant le lundi. Sans `format`, la langue détermine aussi le format affiché dans le champ.

:::example {id="smart-components/datepicker/locale" label="Calendriers en français et en anglais et semaine commençant le dimanche"}
:::

### Valeur du formulaire

`input-name` (ou `name` en l’absence de `input-name`) nomme le champ dans le formulaire. Le formulaire reçoit la date ISO `AAAA-MM-JJ`, une période sous forme d’intervalle ISO 8601 `début/fin` ou une date et une heure sous la forme `AAAA-MM-JJThh:mm`. Un champ désactivé est exclu de l’envoi.

```html
<form action="/orders">
  <sf-input-date label="Date de livraison" name="delivery_date"></sf-input-date>
</form>
```

### Sélectionner une période sur téléphone

Sous le palier `lg`, un panneau s’ouvre en bas de l’écran. Les mois défilent verticalement sous une ligne fixe indiquant les jours de la semaine. La période sélectionnée et le bouton de validation figurent en bas. Deux appuis et un défilement suffisent pour une période couvrant plusieurs mois. Seul le bouton de validation applique le choix. La croix, un appui sur l’arrière-plan, `Escape` ou un glissement vers le bas conservent la période précédente. Dans [Période](#période), utilisez le bouton de largeur de l’aperçu pour essayer ce mode.

### Événement de changement

Le choix d’un jour émet sur le composant l’événement `change`, qui remonte dans le DOM. Son objet `event.detail` contient les informations suivantes.

| Champ | Contenu |
|:---|:---|
| `value` | date `AAAA-MM-JJ` ou, pour une période, tableau `[début, fin]` |
| `formattedValue` | date ou période au format `format` affiché dans le champ |
| `range` | `true` pour la sélection d’une période |
| `preset` | pour une période : choix prédéfini, `{id, relative}`, `{id}` ou `null` |
| `format` | valeur de l’attribut `format` |
| `startValue`, `endValue` | pour une période : bornes sous la forme `AAAA-MM-JJ` |
| `formattedStartValue`, `formattedEndValue` | pour une période : bornes au format `format` |
| `mode` | mode du champ : `date`, `datetime` ou `time` |
| `time` | dans les modes `datetime` et `time` : heure `hh:mm` ou `''` en l’absence de sélection |
| `date`, `isoValue` | valeur ISO : pour une date, identique à `value` ; pour une période, intervalle ISO 8601 `début/fin` (uniquement le début tant que la fin reste à choisir) |

Le choix d’une période émet deux événements : un premier au choix du début, avec `endValue` vide, et un second au choix de la fin. Chaque `change` contient `formattedValue`.

Seul le composant émet `change` sur l’élément, une fois par modification. Les événements natifs `change` et `input` du champ interne, dont la valeur suit le format `format`, ne remontent pas. Ainsi, `event.target.value` conserve bien la date ISO. Un gestionnaire sur un ancêtre, comme le formulaire, reçoit aussi les événements `change` des autres champs et doit donc vérifier `event.target`.

### Lire la valeur et piloter le calendrier en JavaScript

`value` permet de lire ou d’affecter une date ou les deux bornes d’une période. Le calendrier n’a pas de bouton d’effacement. Effacer le texte d’une date unique déclenche `change`. Pour effacer par programmation, affectez `value = ''` : cette opération n’émet pas `change`. `formattedValue` renvoie la date sélectionnée au format `format`. Pour une période, utilisez `formattedStartValue` et `formattedEndValue`. Ces propriétés sont lisibles à tout moment. `openPanel()`, `closePanel()` et `togglePanel()` pilotent la fenêtre. `openPanel({options: {focusCalendar: true}})` place le focus sur le jour actif et `closePanel({options: {restoreFocus: true}})` le rend au champ.

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## Accessibilité

- Renseignez `label` pour donner un libellé visible et un nom accessible au champ. Le calendrier intégré (`input="false"`) tire son nom du mois et de l’année affichés.
- Dans le champ, `ArrowDown` ouvre le calendrier et place le focus sur le jour actif. Dans un champ en lecture seule ou de période, `Enter` et `Space` ouvrent également le calendrier. Dans un champ de saisie, `Enter` valide le texte et `Space` insère une espace.
- Sans libellé visible, le champ tire son nom de `aria-label`. Un seul jour figure dans l’ordre de `Tab`.
- Les flèches déplacent le focus d’un jour ou d’une semaine. En écriture de droite à gauche, les flèches horizontales sont inversées. `Home` et `End` vont au début et à la fin de la semaine. `PageUp` et `PageDown` reculent ou avancent d’un mois.
- `Escape` ferme d’abord la grille des mois ou des années, puis le calendrier, et rend le focus au champ. La touche n’est pas transmise au conteneur : le panneau latéral, la fenêtre ou le panneau de réservation reste ouvert et le texte saisi est conservé.
- Chaque jour est un bouton dont le nom accessible contient la date complète. Le jour courant porte `aria-current="date"` et la sélection porte `aria-pressed`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `date` | chaîne de caractères | vide | — | Valeur sélectionnée au format ISO du mode : yyyy-mm-dd (date), yyyy-mm-ddThh:mm (datetime) ou hh:mm (time). Le composant lit value uniquement en l’absence de date. Ainsi, `date=""` représente une valeur effacée. |
| `start-value` | chaîne de caractères | vide | — | Pour une période : date de début au format ISO. |
| `end-value` | chaîne de caractères | vide | — | Pour une période : date de fin au format ISO. |
| `max-date` | chaîne de caractères | vide | — | Dernière date autorisée, au format ISO. Les jours suivants sont désactivés. En mode datetime, une heure peut préciser la limite de ce jour (yyyy-mm-ddThh:mm). |
| `min-date` | chaîne de caractères | vide | — | Première date autorisée, au format ISO. Les jours précédents sont désactivés. En mode datetime, une heure peut préciser la limite de ce jour (yyyy-mm-ddThh:mm). |
| `mode` | chaîne de caractères | `date` | `date`, `datetime`, `time` | Sélection d’une date dans le calendrier, d’une date avec l’heure sous le calendrier, ou d’une heure seule. La valeur est respectivement yyyy-mm-dd, yyyy-mm-ddThh:mm ou hh:mm. L’heure est celle fournie par l’application. |
| `min-time` | chaîne de caractères | vide | — | Modes datetime et time : première heure autorisée de chaque jour, au format hh:mm. |
| `max-time` | chaîne de caractères | vide | — | Modes datetime et time : dernière heure autorisée de chaque jour, au format hh:mm. |
| `minute-step` | entier | `1` | de 1 à 60 | Modes datetime et time : pas des minutes à partir de l’heure pleine, de 1 à 60. Une heure saisie entre deux pas est refusée. |
| `range` | oui/non | non | — | Sélection du début et de la fin d’une période, uniquement en mode date. |
| `month` | entier | — | de 0 à 11 | Mois affiché à l’ouverture, de 0 à 11. Par défaut, le mois de la sélection ou, en l’absence de valeur, le mois en cours. |
| `year` | entier | — | — | Année affichée à l’ouverture. Par défaut, celle de la sélection ou, en l’absence de valeur, l’année en cours. |
| `context` | chaîne de caractères | vide | vide, `month`, `year` | Grille affichée à l’ouverture : jours (valeur vide), month ou year. |
| `week-start` | entier | — | de 0 à 6 | Premier jour de la semaine, de 0 (dimanche) à 6 (samedi), 1 désignant le lundi. Sans attribut, la langue de la page détermine ce jour : lundi pour `ru`, dimanche pour `en-US` et samedi pour `ar-EG`. |
| `weekend` | chaîne de caractères | vide | — | Jours signalés en rouge avec la mention « week-end » dans leur nom accessible. Une valeur vide suit les conventions de la langue selon Intl. Si ces données manquent, samedi et dimanche sont utilisés, sauf pour ar-EG (vendredi et samedi). La valeur none désactive le marquage. Pour choisir les jours, séparez leurs numéros par des virgules (0 ou 7 pour dimanche, 6 pour samedi), par exemple 6,7 ou 5,6. |
| `locale` | chaîne de caractères | vide | — | Langue des noms de mois et de jours. Par défaut, celle de la page. |
| `format` | chaîne de caractères | vide | — | Format de saisie et d’affichage, par exemple DD.MM.YYYY. La saisie entière doit constituer une seule valeur, avec une année à quatre chiffres de 1000 à 9999. HH représente les heures (00–23), mm les minutes. Sans format explicite, la langue fixe l’ordre et les séparateurs : DD.MM.YYYY en ru et de, MM/DD/YYYY en en-US, YYYY-MM-DD en sv-SE. Le mode datetime ajoute «  HH:mm » au format de date. Le mode time utilise HH:mm. La valeur transmise reste au format ISO. |
| `close-on-select` | oui/non | oui | — | Ferme le calendrier après le choix d’une date ou de la fin d’une période. |
| `input` | oui/non | oui | — | Affiche le champ de saisie. Sans ce champ, seul le calendrier apparaît. |
| `portal` | oui/non | oui | — | Place le calendrier en fin de document pour éviter qu’un conteneur ne le coupe. |
| `appearance` | chaîne de caractères | `bordered` | `bordered`, `filled` | Aspect du champ parmi les variantes communes (`sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-quantity`…). `bordered`, la valeur par défaut, affiche une bordure. `filled` affiche un fond et un trait inférieur. Toute valeur inconnue utilise `bordered`. |
| `size` | chaîne de caractères | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Palier de taille du champ, comme pour sf-input (1/3, 1/2, 1, 2, 3). Le champ utilise sf-input à cette taille. |
| `width` | chaîne de caractères | vide | vide, `short`, `medium`, `long` | Largeur adaptée à la valeur attendue : `short` correspond à 20 caractères sur l’échelle de largeurs (`--sf-field--width-short`, pour une date, un nombre ou un code), `medium` à 28 (nom ou téléphone), `long` à 44 (chemin, adresse e-mail ou postale). Le champ ne dépasse ni cette largeur ni celle de son conteneur. Pour un texte de 16 px, les largeurs sont 160, 224 et 352 px. En densité compacte et sur téléphone, elles sont de 140, 196 et 308 px. Par défaut, le champ occupe toute la largeur disponible. |
| `input-name` | chaîne de caractères | vide | — | Nom de la valeur dans le formulaire. Prioritaire sur name. |
| `placeholder` | chaîne de caractères | vide | — | Indication affichée dans le champ vide. Par défaut, un champ modifiable indique le format dans la langue de la page (JJ/MM/AAAA en français, MM/DD/YYYY en en-US, TT.MM.JJJJ en de). Les périodes et les champs en lecture seule n’affichent aucune indication par défaut. |
| `label` | chaîne de caractères | vide | — | Libellé visible du champ. |
| `disabled` | oui/non | non | — | Désactive le champ et le calendrier. |
| `required` | oui/non | non | — | Rend le champ obligatoire dans le formulaire. |
| `invalid` | oui/non | non | — | Signale une erreur par une bordure de couleur et par une annonce au lecteur d’écran. Retirer l’attribut rétablit l’apparence normale. |
| `error-message` | chaîne de caractères | vide | — | Message affiché sous le champ uniquement lorsqu’il est en erreur. |
| `hint` | chaîne de caractères | vide | — | Aide sous le champ, comme pour `sf-input`. Le lecteur d’écran l’annonce avec le champ. En cas d’erreur, `error-message` la remplace. |
| `help` | chaîne de caractères | vide | — | Aide ouverte par le bouton « ? » (sf-help-mark, style C133) après le texte du libellé (C153 (8)). Comme le libellé, le bouton mesure une taille de moins que la valeur et conserve la hauteur de ligne. Son nom reprend le sujet (« En savoir plus : &lt;libellé&gt; »). Sans texte, le bouton n’apparaît pas. |
| `icon-start` | chaîne de caractères | vide | — | Icône en début de champ pour préciser la nature de la date, comme la loupe d’un champ de recherche. Indiquez un nom canonique de `left-icon`. Par défaut, aucune icône supplémentaire : le calendrier (ou l’horloge en mode heure) apparaît déjà en fin de champ après la commande d’effacement (C197). |
| `hint-icon` | chaîne de caractères | vide | — | Badge en fin de champ, comme pour sf-input. Il reste visible en cas d’erreur. |
| `input-root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires du champ. |
| `mask` | oui/non | non | — | Limite la saisie au masque de format. |
| `mask-pattern` | chaîne de caractères | vide | — | Masque de saisie. Par défaut, il découle de format en remplaçant chaque lettre par un chiffre : DD.MM.YYYY donne 00.00.0000 et MM/DD/YYYY (en-US) donne 00/00/0000. |
| `mask-lazy` | oui/non | non | — | Fait apparaître les caractères de remplacement à mesure de la saisie. |
| `mask-placeholder-char` | chaîne de caractères | `_` | — | Caractère matérialisant une position encore vide. |
| `mask-options` | chaîne de caractères | vide | — | Options JSON supplémentaires transmises au masque du champ. |
| `name` | chaîne de caractères | vide | — | Nom de la valeur dans le formulaire. Si input-name est également défini, il est prioritaire. |
| `preset` | chaîne de caractères | vide | — | Identifiant de la période prédéfinie sélectionnée. Si l’application le renseigne, il prime sur start-value et end-value. Une période relative est calculée au rendu, à partir de la date du jour dans le fuseau horaire de l’utilisateur. Aucun événement n’est émis. |
| `readonly` | oui/non | non | — | Affiche et transmet la valeur tout en empêchant sa modification. La saisie et l’ouverture du calendrier sont désactivées et un calendrier intégré (input=false) ignore les tentatives de sélection. Une date unique peut normalement être saisie au clavier. Une période se sélectionne toujours sur la grille et peut être modifiable même sans saisie au clavier. |
| `value` | chaîne ou liste | vide | — | Valeur ISO du mode : yyyy-mm-dd, yyyy-mm-ddThh:mm (datetime) ou hh:mm (time). Pour une période, la propriété renvoie `[start, end]` (deux dates ISO, avec une chaîne vide si la fin reste à choisir). L’attribut fixe la valeur initiale. Effacer la sélection la laisse vide. |
| `open` | oui/non | non | — | Indique si le calendrier est ouvert. |
| `aria-label` | chaîne de caractères | vide | — | Nom accessible du champ de date ou d’heure sans libellé visible. |
| `presets` | liste | `[]` | — | Périodes prédéfinies disponibles, uniquement en mode période. L’attribut accepte une liste d’identifiants intégrés séparés par des virgules. |
| `holidays` | liste | `[]` | — | Jours particuliers du site (C198), fournis dans `{date: 'YYYY-MM-DD', kind, name?}` par propriété ou par attribut JSON. `holiday` et `day-off` (repos reporté) prennent la couleur du week-end ; `working-day` (jour normalement chômé mais travaillé) prend celle d’un jour ouvré. Un point marque le jour et son intitulé est ajouté au nom accessible. La ligne sous la grille nomme le jour survolé, sélectionné ou qui a le focus. Sans liste, seuls les week-ends habituels sont indiqués. Le site fournit son calendrier national. |
| `day-marks` | objet | `{}` | — | Marqueurs des jours. La propriété accepte une fonction `(isoDate) -> {count?, tone?, label?} \| null` appelée pour chaque jour affiché ou un dictionnaire `{'YYYY-MM-DD': {count?, tone?, label?}}`. L’attribut accepte ce dictionnaire en JSON. Avec `count` égal à 1 ou sans nombre, un point apparaît sous le jour. À partir de 2, un petit nombre apparaît, plafonné à « 99+ ». La couleur est `tone` (par défaut `primary`). Si `count` est inférieur à 1, aucun marqueur n’apparaît. La hauteur du jour reste fixe. Le nom accessible se termine par `label`, à défaut par le nombre d’événements dans la langue de la page, ou par une mention de leur présence. Si les données de la fonction changent, appelez `refresh()`. Affecter un nouveau dictionnaire ou modifier l’attribut actualise la grille automatiquement. Sans marqueurs, les jours restent sans annotation. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Modèle utilisé pour le rendu de l’élément. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires du composant. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `openPanel(args: object)` | objet | Ouvre le calendrier et peut placer le focus dans la grille. |
| `closePanel(args: object)` | objet | Ferme le calendrier et peut rendre le focus au champ. |
| `togglePanel()` | objet | Ouvre ou ferme le calendrier en conservant la sélection. |
| `choosePreset(args: object)` | objet | Applique une période prédéfinie, affiche son dernier mois et émet un seul événement change. |
| `chooseCustomRange()` | objet | Quitte la liste des périodes prédéfinies et place le focus dans la grille des jours. |
| `refresh()` | objet | Actualise les marqueurs après modification des données utilisées par la fonction `day-marks`. Renvoie `applied`. |
| `setContext(context: string)` | objet | Ouvre la grille des jours, des mois ou des années. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | Émis sur l’élément lors du choix d’une date, d’une heure ou d’une borne de période. Nom à utiliser pour l’abonnement. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-input-date>`, contrat `smart.input-date`, version `1.18.1` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Déjà utilisé dans des produits, il peut encore évoluer dans les prochaines versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc réserve l’emplacement du composant. Le serveur écrit `data-sf-skeleton="block"`. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme une boîte de dialogue. Fournissez un libellé ou `aria-label`. Touches prises en charge : `Tab`, `Shift+Tab`, `Enter`, `Espace`, `Esc`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `PageUp` et `PageDown`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-date` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-date` |

## Voir aussi

- [Champ de texte](/fr/smart/forms/inputs/) — pour privilégier la saisie au clavier.
- [Calendrier avec les classes CSS](/fr/components/forms/datepicker/) — styles du calendrier en HTML statique.
- Recettes : [« Passer une commande »](/fr/recipes/edit/checkout/), [« Période d’un rapport »](/fr/recipes/find/report-period/)
