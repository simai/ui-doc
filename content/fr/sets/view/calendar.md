---
title: "Calendrier"
description: "Placez les enregistrements sur leur date dans sf-view-calendar. Affichez un mois, une semaine, un jour ou une liste. Déplacez ou redimensionnez les entrées à la souris, au toucher ou au clavier."
---

# Calendrier

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

Le calendrier place les enregistrements à leur date. Il propose une grille mensuelle de six semaines, une vue hebdomadaire ou quotidienne par heure et une liste par jour. Déplacez un enregistrement ou ajustez sa durée par le bord à la souris, au toucher ou au clavier. Le calendrier affiche aussitôt la modification. L’application l’enregistre ou explique son refus. Utilisez cette vue lorsque la date détermine l’organisation des enregistrements.

**Preview component dans le jeu `view`.** Inclus dans le jeu [SIMAI View](/fr/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) sous le [Pro](/fr/sets/licence/). Voir [Vues de données](/fr/sets/view/#version-du-kit) pour la version du jeu.

## Exemple

Cet exemple montre les livraisons de commande pour le mois en cours. Déplacez une livraison à un autre jour ou ouvrez-le. Utilisez le commutateur au-dessus de la grille pour voir la semaine et listez les vues. L’application ne livre pas le dimanche. Si vous essayez de déplacer une livraison là-bas, il retourne à son jour d’origine.

:::example {id="smart-components/view-calendar/overview" label="Livraisons du mois" preview=sandbox}
:::

## Balisage

Le [vue de données](/fr/sets/view/view/) rend le calendrier avec `layout="calendar"`. Il demande les enregistrements pour les jours visibles et les passe au calendrier. Les paramètres du calendrier sont dans `options` ou `view_config.layouts.calendar` dans la réponse de l’application.

```html
<sf-view layout="calendar" aria-label="Livraisons">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| Réglage | Rôle |
|:---|:---|
| `date_field` | Champ de démarrage: `date` pour les événements d’une journée, `datetime` pour les événements chronométrés |
| `end_field` | Fin du champ du même type. Redimensionner change ce champ. |
| `mode`, `modes` | Modes initiaux et disponibles: `month`, `week`, `day`, `list` |
| `color_field` | Champ de choix dont l’option fournit la couleur de l’événement |
| `event_fields` | Jusqu’à trois champs dans la ligne de liste et le tooltip d’événement |
| `per_day` | Les événements maximums affichés par cellule mensuelle avant - |
| `hours`, `slot` | Heures visibles en modes semaine et jour et augmentation du déplacement en minutes |
| `weekends` | `show` ou `hide` |
| `undated` | `button`, `panel` ou `none` pour le traitement des enregistrements non datés |

## Requête et réponse

La requête `query.change` spécifie les jours et contextes visibles:

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Europe/Moscow', weekStart: 1, locale: 'ru'}
```

L’application renvoie les enregistrements pour ces jours et les règles du champ de date dans `rules`: `past`, `sunday` à `saturday`, `weekdays`, `min`, `max` et `dates`, chacun avec une raison `reason`. Déplacement ou redimensionnement émet `record.set` avec le champ de date `patch` et `revision`. L’événement est diminué en attendant. Rejet (`refused` avec `message`) restaure sa position et affiche la raison. Les enregistrements avec `can: {update: false, reason}` ne peuvent pas être déplacés.

## Accessibilité

La grille a un arrêt d’onglet. Utilisez les touches fléchées pour déplacer par jour ou semaine, Accueil et Fin pour le début et la fin d’une semaine, PageUp et PageDown pour changer la période (maintenez Maj pour changer l’année), et T pour aujourd’hui. Entrez les mouvements dans le jour , événements. Entrez sur un événement ouvre l’enregistrement, et Maj+F10 ouvre son menu. Ctrl+Shift+arrow touches déplacer un événement d’un jour ou d’un incrément. Chaque mouvement est annoncé pour écran de lecteurs.

## Voir aussi

- [Communication des données](/fr/sets/view/view/) — `layout="calendar"` et le port de données.
- [Calendrier de SIMAI Framework](/fr/smart/forms/datepicker/) — Sélectionnez une date dans un champ de formulaire.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `view`, version `view-b3726e054f88`, pour la version `ui-22467e65a6a9` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-view-calendar>` |
| Objet | Calendrier à partir du jeu `view`. Le mois, la semaine, le jour et les modes de liste affichent les enregistrements par leur champ de date. Déplacement ou redimensionnement d’un enregistrement met à jour ses champs de date sous réserve de l’acceptation de l’hôte. `<sf-view layout="calendar">` rend le calendrier à partir d’une fenêtre de jours. |
| Contrat | `smart.view-calendar`, version `1.3.3` |
| Distribution | paquet `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Placeholder avant le chargement du script | Le serveur affiche `data-sf-skeleton="block"` ; il ne possède pas son propre squelette lors du chargement des données ([Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

### Attributs

- `template` — `string`. Par défaut: `default`. Valeurs: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `size` — `string`. Par défaut: `1/2`. Valeurs: `1/2`, `1`. Taille de la barre d’outils, des numéros de jour, des boutons « + » et « +N » et des lignes de la liste.
- `title-field` — `string`. Par défaut: `title`. Enregistrer la clé pour le titre de l’événement, en revenant à `title`, `name` ou `id`.
- `mode` — `string`. Vide par défaut. Valeurs: `month`, `week`, `day`, `list`. Mode visible, en revenant à `mode` de `layouts.calendar`, puis `month`. Sur les téléphones la semaine s’étend sur trois jours et le mode jour est indisponible.
- `date` — `string`. Vide par défaut. Jour dans la période affichée, `yyyy-mm-dd`. Par défaut à aujourd’hui dans le fuseau horaire de la requête.
- `time-zone` — `string`. Vide par défaut. Interroger le fuseau horaire (`context.timeZone`) utilisé pour afficher et écrire les dates et les heures.
- `week-start` — `integer`. Gamme: 0–7. Premier jour de la semaine de la requête (`context.weekStart`): 0 ou 7 pour le dimanche à 6 pour le samedi. Par défaut à la page locale (lundi pour `ru`). Cette valeur n’est pas maintenue dans la vue.
- `locale` — `string`. Vide par défaut. Locale pour les noms de mois et de jour (Intl). Par défaut pour la page locale.
- `now` — `string`. Vide par défaut. Temps courant fixe pour une page qui représente un instant (`yyyy-mm-ddThh:mm`), utilisé pour la date d’aujourd’hui et la ligne de temps courant. Par défaut pour l’horloge.
- `selectable` — `boolean`. Par défaut: `true`. Ajoute les cases de sélection en mode liste. L’espace sélectionne une ligne.
- `creatable` — `boolean`. Par défaut: `false`. Affiche « + » au survol d’un jour ou lorsqu’il reçoit le focus. Sur écran tactile, ce bouton reste visible. Il émet `create` avec la date.
- `movable` — `boolean`. Par défaut: `true`. Autorise le déplacement et le redimensionnement. Avec `false`, toute tentative affiche « Vous n’avez pas le droit de modifier cet élément ».
- `truncated` — `boolean`, valeur par défaut : `false`. L’hôte a renvoyé les 1 000 premiers enregistrements de la période. Un avertissement invite à préciser le filtre pour afficher les autres.
- `undated-total` — `integer`. Minimum: 0. Nombre d’enregistrements filtrés sans date, indiqué en .. Pas de date N...
- `undated-open` — `boolean`. Par défaut: `false`. La colonne No date est ouverte. La vue enregistre cela par `save`.
- `current` — `string`. Vide par défaut. Enregistrement actuellement ouvert dans la carte d’enregistrement. Son événement est mis en évidence.
- `aria-label` — `string`. Vide par défaut.
- `records` — `array`, valeur par défaut : `[]`. Jusqu’à 1 000 enregistrements pour les dates visibles (fenêtre `{range}`). Chacun possède `id`, une révision, les champs de date et `can {update, reason}` si l’hôte impose cette restriction.
- `undated` — `array`. Par défaut: `[]`. Enregistrements non datés (fenêtre de requête de `{undated}`) pour la colonne No date.
- `fields` — `array`. Par défaut: `[]`. Définitions des champs (colonnes de `sf-view`), y compris les champs de date (`date` pour la journée entière, `datetime` pour le timed, `timeZone` pour le fuseau horaire source), les options de champ de couleur et les champs de résumé.
- `options` — `object`. Par défaut: `{}`. `layouts.calendar` dans `simai.view-config/1`: `date_field`, `end_field`, `all_day_field`, `mode`, `modes`, `color_field`, `event_fields` (jusqu’à trois), `per_day` (3), `hours` (`["08:00", "20:00"]`), `slot` (30), `weekends` `show|hide`, `undated` `button|panel|none`, `span_days` (31, jusqu’à 366 jours pour trouver des événements qui ont commencé avant la portée visible), et `rules` (déplacer les règles comme dans `rules`).
- `rules` — `array`. Par défaut: `[]`. Règles de déplacement de l’hôte (`describe().rules` sur le champ de date et `layouts.calendar.rules` dans `simai.view-config/1`): `[{code, reason}]` est `past`, `weekdays {days}` listes autorisées de début en semaine (ISO 1-7), `locked {field, in}` empêche le déplacement des enregistrements avec des valeurs de champ correspondantes, `ability {ability}` donne une réponse par enregistrement dans `can {update, code, reason}`, et d’autres règles comprennent `sunday` à `saturday`, `min {date}`, `max {date}` et `dates {dates}`. Pendant le dragage, un jour interdit est diminué et explique pourquoi. Règles sans raison et les refus d’hôte avec un code `storage_calendar_update_*` connu (`past`, `weekday`, `locked`, `denied`, `end_before_start`, `too_long`, `patch_invalid`) utilisent des messages de paquet de langage.
- `actions` — `array`. Par défaut: `[]`. Actions d’hôte pour les enregistrements sélectionnés en mode liste, après le Déplacement à date.
- `selected` — `array`. Par défaut: `[]`. `id` sélectionné en mode liste.

### Méthodes

- `settleMove(args: object)` — Retourne `object`. Réponse de l’hôte à un mouvement: `{answer: applied, record?}` le conserve, tandis que `refused` ou `conflict` (`{reason, message}`) restaure la position d’événement originale et rapporte pourquoi.
- `setMode(args: object)` — Retours `boolean`. Affiche un mode (`month`, `week`, `day`, `list`).
- `goTo(args: object)` — Retours `boolean`. Affiche la période contenant le jour (`yyyy-mm-dd`).
- `focusRecord(args: object)` — Retourne `boolean`. Concentre l’événement record. La fermeture de sa carte record restaure le focus ici.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-view-calendar-move` — `detail`: `{ id: any, patch: object, from: object, revision: string|null, how: string }`. Un événement a été déplacé ou redimensionné en utilisant glisser, toucher, clavier, menu, Déplacer à date, ou un transfert vers ou à partir de Non date. `patch` conserve les formats de champ de date native. L’événement apparaît immédiatement dans sa nouvelle position, diminué jusqu’à ce que l’hôte réponde avec `settleMove`.
- `sf-view-calendar-open` — `detail`: `{ id: any }`. L’utilisateur a sélectionné un événement ou Open (vocabulaire: `open`). L’hôte ouvre sa carte d’enregistrement (`sf-view-properties` à côté de la liste).
- `sf-view-calendar-create` — `detail`: `{ date: string, time?: string, field: string }`. L’utilisateur a activé « + ». L’hôte ouvre un nouvel enregistrement avec la date et, le cas échéant, l’heure choisies.
- `sf-view-calendar-range` — `detail`: `{ from: string, to: string, mode: string, window: object, context: object }`. Les jours visibles ont changé en raison de la navigation, d’un changement de mode ou d’une mise en page du téléphone. L’hôte répond par `window.range [from, to)` records.
- `sf-view-calendar-select` — `detail`: `{ ids: array }`. La sélection a changé (vocabulaire: `select`).
- `sf-view-calendar-save` — `detail`: `{ mode: string, undated_open: boolean }`. La colonne mode ou Non date a changé. La vue enregistre le choix de l’utilisateur (`mode` dans `layouts.calendar`).
- `sf-view-calendar-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Une action hôte a été sélectionnée pour les cartes cochées dans la barre d’action.

### Accessibilité

- Rôle: région (`region`).
- Nom accessible: fourni en interne.
- Clés: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Focus : La région prend le nom fourni par `aria-label` ou, par défaut, « Calendrier ». Tab parcourt la barre d’outils puis atteint la grille en une seule étape. Dans celle-ci, les touches suivent les conventions W3C de navigation dans une grille de dates. Une région dynamique annonce les déplacements et les refus. Après un déplacement accepté, le focus reste sur l’événement.

### Source

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
