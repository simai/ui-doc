---
title: "Menu d’administration"
description: "Présentez les rubriques de l’administration, le volet de navigation, la recherche, les favoris, les notifications et le profil à partir des réponses de l’application."
---

# Menu d’administration

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.17.2]{variant=outline scheme=on-surface size=1/2}

`<sf-admin-menu>` affiche la navigation fournie par l’application : barre des rubriques, volet de la rubrique ouverte, recherche, favoris, notifications et profil. Le port `simai.admin-navigation-port` détermine les éléments à afficher et les actions autorisées. Le menu interroge le port et présente ses réponses. Le titre, le nombre d’enregistrements et les actions de la page figurent dans [En-tête de page](/fr/smart/composite/page-header/).

**Composant du kit `admin`.** Il est distribué avec le kit [`admin`](/fr/sets/admin/) du dépôt `simai/ui-admin` sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Le site [admin.simai.io](https://admin.simai.io/ru/components/admin-menu/) décrit le kit, la structure de l’administration et ses notifications.

## Exemple

Sélectionnez une rubrique dans la barre latérale. Ouvrez la recherche avec la loupe ou avec `Cmd+K` / `Ctrl+K`. Ajoutez une ligne aux favoris avec l’étoile, changez de serveur avec le sélecteur en haut ou ouvrez le profil en bas. Le journal sous l’exemple indique les demandes que le menu adresse à l’application.

:::example {id="smart-components/admin-menu/overview" label="Menu relié au port" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

Dans les exemples, un hôte de démonstration répond en mémoire. En production, les réponses proviennent du serveur de l’application.

## Utilisation

### Charger le kit

Pour charger le composant, déclarez le kit `admin` sur le script du noyau :

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Pour fixer une version, ajoutez-la après le nom : `data-sf-sets="admin@1.2.2"`. Pour servir votre propre copie, définissez son adresse dans `SF_BOOT_CONFIG.packages.admin` avant de charger le noyau. Voir [Charger le kit](/fr/sets/connect/).

### Port de navigation

Le port est un objet comportant les champs `port`, `version`, `capabilities` et la méthode `raise(intent, payload)`, qui renvoie la réponse de l’application. Le menu accepte le port `simai.admin-navigation-port` dans les versions `1.0.0` à `1.2.0` via l’action `connectPort(port)`. Il refuse les autres ports. Tant qu’aucun port n’est connecté, il affiche un squelette de navigation.

`capabilities` énumère les fonctions prises en charge par l’application. Le menu affiche les commandes correspondantes.

| Fonction | Élément affiché | Intentions |
|:---|:---|:---|
| — | menu et navigation entre les entrées | `navigation.load`, `item.open` |
| `site-switch` | sélecteur de site lorsque plusieurs sites sont disponibles | `site.switch`, `sites.search` |
| `search` | recherche [`sf-search`](/fr/smart/composite/search/) ouverte avec `Cmd+K` ou `Ctrl+K` : rubriques, enregistrements et commandes, filtres fournis par l’application, requêtes récentes et raccourcis via [`sf-kbd`](/fr/components/content/kbd/) | `search.query`, `search.choose` |
| `favourites` | étoiles à côté des entrées et rubrique des favoris | `favourite.toggle` |
| `menu-profiles` | profils du menu et mode de personnalisation | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | cloche indiquant le nombre de notifications non lues | `notifications.load`, `notifications.read` |
| `preferences` | thème et langue dans les préférences utilisateur ; le thème apparaît sous l’entrée [`sf-settings`](/fr/smart/navigation/settings/) du menu de profil | `preference.theme`, `preference.language` |
| `sign-out` | commande de déconnexion dans le menu de profil | `session.sign-out` |

La réponse à une intention est un objet dont le champ `answer` vaut `applied`, `refused` ou `unavailable`. Si `raise` lève une exception, le menu la traite comme une réponse `unavailable`. La réponse `applied` à `navigation.load` contient le menu complet : `revision`, `current`, `items`, `favourites`, `profiles`, `rights` et `person`. Pour un objet ouvert, elle inclut également le menu `context`. Une entrée de `items` prend la forme `{key, kind, level, label, icon, href, children}`. Les valeurs de `kind` sont `root`, `section`, `page`, `divider`, `heading` ou `link`. Le champ `level="install"` distingue les entrées communes à tous les sites. Les compteurs de ligne indiquent uniquement les éléments non lus ou en attente. Le nombre d’enregistrements figure dans [En-tête de page](/fr/smart/composite/page-header/).

Lorsqu’une entrée est sélectionnée, le menu transmet `item.open`. Après une réponse `applied`, il émet `sf-admin-menu-navigate` avec `{key, href}`. L’application peut alors naviguer avec son routeur. Si des modifications restent à enregistrer, elle peut annuler l’événement avec `preventDefault` pour conserver l’entrée, l’écran et le focus actuels. Chaque intention émet aussi un événement correspondant à son verbe, par exemple `sf-admin-menu-open`, `-toggle`, `-save` ou `-query`. La page peut observer la demande. Seul le port y répond.

Si les favoris ou les rubriques changent en dehors du menu, par exemple via l’étoile de l’en-tête, appelez `refresh()` pour que le menu interroge à nouveau `navigation.load`.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### Menu de l’objet

Lorsqu’un serveur ou un site est ouvert, l’application renvoie son menu dans `context`. Ce menu remplace la rubrique dans la deuxième colonne.

:::example {id="smart-components/admin-menu/object" label="Menu du serveur ouvert"}
:::

### Première réponse intégrée à la page

Le serveur peut inclure la première réponse à `navigation.load` dans un bloc `data-sf-settings` (option `first-answer`). Les rubriques s’affichent immédiatement et le port prend le relais. L’exemple suivant fonctionne sans port.

:::example {id="smart-components/admin-menu/first-answer" label="Menu issu de la première réponse"}
:::

Sur grand écran, le squelette occupe le nombre de colonnes indiqué par le serveur dans `expected-columns` : `1` si aucune rubrique n’est ouverte, `2` si une rubrique est ouverte. Un nombre exact évite un changement de largeur à la réception de la réponse.

### Volet de rubrique

L’utilisateur peut masquer ou afficher le volet. Le raccourci `Ctrl/Cmd+B` a le même effet. Le choix est conservé dans [vue personnelle](/fr/guide/smart-components/view-preferences/) sous la clé `sf-admin-menu/main`. La page dispose des actions `showColumn()`, `hideColumn()` et `toggleColumn()`. L’événement `sf-admin-menu-column-change` indique via `{open}` si le volet est ouvert ou fermé.

Sur un petit écran, le menu reste replié jusqu’à ce que la page définisse `open`, par exemple depuis son propre bouton d’ouverture.

## Accessibilité

- Le menu est une région `navigation`. Donnez-lui un nom dans la langue de la page au moyen de `aria-label`, par exemple « Rubriques de l’administration ». Le nom par défaut est en anglais.
- Les entrées sont des liens et des boutons dans l’ordre normal de `Tab`. `Enter` et `Space` ouvrent l’entrée ou la rubrique.
- À l’ouverture du menu contextuel, le focus se place sur le premier élément disponible. `Escape` le ramène au bouton d’ouverture.
- `Cmd+K` ou `Ctrl+K` (`search-shortcut`) ouvre la recherche au-dessus de la page. `Escape` ferme successivement la recherche, le sélecteur de site et le menu de profil.
- « Terminé », `Escape` et « Terminer la personnalisation » quittent le mode de personnalisation et rendent le focus au bouton d’ouverture.

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `admin`, version `admin-dfdf718c8ae4`, pour la version `ui-da57c86bfa12` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-admin-menu>` |
| Objectif / Destination / But | Navigation d’administration fournie par le port de l’application : barre d’icônes, volet des rubriques, recherche, favoris, notifications et personnalisation. |
| Contrat | `smart.admin-menu` , version `1.17.2` |
| Distribution | paquet `admin` (`SF_BOOT_CONFIG.packages.admin`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |
| Préparation avant l’arrivée du code. | Le serveur affiche `data-sf-skeleton="menu"` ; il ne possède pas son propre squelette lors du chargement des données ([Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code)). |

### Attributs

- `template` – `string`, par défaut `default`, valeurs : `default`. Nom du modèle d’affichage ; `default` – intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `search-shortcut` — `string`, valeur par défaut : `mod+k`. Raccourci qui ouvre la recherche depuis n’importe quel endroit de la page. Une valeur vide le désactive.
- `current` — `string`, vide par défaut. Clé de l’entrée qui correspond à la page. Si elle est vide, le menu utilise l’adresse de la page.
- `expected-columns` — `integer`, valeur par défaut : `2`, valeurs de 1 à 2. Nombre de colonnes réservées au squelette sur grand écran avant la réponse de l’application : `1` si aucune rubrique n’est ouverte (tableau de bord, par exemple), `2` si une rubrique est ouverte. Ce réglage évite un changement de largeur à la réception de la réponse, sans limiter le menu final.
- `open` — `boolean`, valeur par défaut : `false`. La page peut régler cette valeur depuis son propre bouton d’ouverture. Sur un écran étroit, le menu est replié tant que la valeur est fausse (`data-open`). En l’absence de valeur explicite, son comportement reste identique.
- `aria-label` — `string`, valeur par défaut : `Admin menu`. Longueur minimale : 1.
- `first-answer` — `object`. Première réponse de l’application à `navigation.load` intégrée au HTML (JSON dans `data-sf-settings`). Le menu s’affiche immédiatement, puis le port prend le relais.

### Propriétés du document de mise en page

Un nœud de type `smart.admin-menu` dans le [document de mise en page](/fr/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepte les éléments suivants :

- propriétés : `template`, `search-shortcut`, `current`, `expected-columns`, `open`, `aria-label`.

Les propriétés reprennent les valeurs et les types des attributs correspondants. Fournissez une chaîne pour un attribut de type chaîne (`"size": "1"` et non `1` ; un nombre est rejeté avec le diagnostic `schema_enum` ou `schema_type`). Utilisez `true` ou `false` pour un booléen.

### Méthodes

- `refresh()` renvoie `object`. Relit le menu auprès de l’application après une modification externe, par exemple via l’étoile de l’en-tête. Sans port, cette méthode reste sans effet.
- `toggle(args: object)` renvoie `object`. Ajoute ou retire une entrée des favoris de l’utilisateur (`favourite.toggle`). La demande est refusée en l’absence de port.
- `showColumn()` renvoie `object`. Rouvre le volet et affiche le menu de l’objet ou la rubrique contenant la page. Si le volet n’a rien à afficher, il reste fermé. Le bouton « Afficher le volet » appelle cette méthode.
- `hideColumn()` renvoie `object`. Masque le volet des rubriques. La barre d’icônes reste visible et l’espace du volet est libéré.
- `toggleColumn()` renvoie `object`. Affiche ou masque le volet, comme Ctrl/Cmd+B.
- `setHostPort(host: object)` renvoie `object`. Connecte l’application qui répond sur le port `simai.admin-navigation-port`. Le premier résultat remplace le squelette de navigation.
- `connectPort(port: object)` renvoie `object`. L’action de base `connect-port {port}` transmet le port de navigation, enregistré sous `sfPort`. Elle renvoie `refused other-port` pour un autre type de port et `port-unsupported` pour une version incompatible. `setHostPort` produit le même effet.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `sf-admin-menu-query` — `detail` : `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. Requête de type site ou search.
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. kind view.
- `sf-admin-menu-navigate` — `detail` : `{ id: any, key: string, href: string|null, region?: boolean }`. L’application a accepté `item.open` et l’entrée correspond maintenant à la page. Cet événement permet à l’application de naviguer avec son routeur. Une page comportant des modifications non enregistrées peut appeler `preventDefault` pour annuler la navigation : l’entrée, l’écran et le focus restent en place et le lien de l’objet ne s’ouvre pas. Après confirmation, la page navigue elle-même et définit l’entrée via `current`. Si l’événement aboutit, l’entrée devient l’entrée courante.
- `sf-admin-menu-refresh` — `detail` : `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. Demande `navigation.load` ou `notifications.load` à l’application.
- `sf-admin-menu-open` — `detail` : `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. Demande `item.open`, `site.switch`, `view.profile` ou `search.choose`.
- `sf-admin-menu-toggle` — `detail` : `{ kind: string, intent: string, payload: object, id: any, on: boolean }`. Demande `favourite.toggle`.
- `sf-admin-menu-save` — `detail` : `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. Demande l’enregistrement d’une préférence ou `view.save`.
- `sf-admin-menu-create` — `detail` : `{ kind: string, intent: string, payload: object }`. Demande `view.create`.
- `sf-admin-menu-rename` — `detail` : `{ kind: string, intent: string, payload: object, id: any, title: string }`. Demande `view.rename`.
- `sf-admin-menu-delete` — `detail` : `{ kind: string, intent: string, payload: object, ids: array }`. Demande `view.delete`.
- `sf-admin-menu-read` — `detail` : `{ kind: string, intent: string, payload: object, ids: array }`. Demande `notifications.read`. `ids` contient les clés des éléments lus (liste vide pour tous) et `payload` correspond à `{keys, all}` dans le port.
- `sf-admin-menu-sign-out` — `detail` : `{ kind: string, intent: string, payload: object }`. Demande `session.sign-out`.
- `sf-admin-menu-column-change` — `detail` : `{ open: boolean }`. L’utilisateur ou la page a ouvert ou fermé le volet des rubriques. `open` précise le nouvel état. Le choix est mémorisé pour l’utilisateur (`SF.Preferences` `sf-admin-menu/main` `second`).
- `sf-host-port-request` — `detail` : `{ component: object, context: object }`. À la connexion, le menu demande son port à la page. Si elle renvoie un port `simai.admin-navigation-port`, le menu s’affiche. Sinon, il conserve son squelette jusqu’à la connexion du port. Dans l’ancien mécanisme, la page transmettait le port via `connectPort({port})`. Cet événement est émis jusqu’au 1er décembre 2026.

### Accessibilité

- Rôle : navigation (`navigation`).
- Un nom accessible est obligatoire.
- Touches : `Tab`, `Enter`, `Space`, `Escape`.
- À l’ouverture d’un menu contextuel, le premier élément disponible reçoit le focus. Échap le rend au bouton d’ouverture. Tab et Maj+Tab ferment le menu et poursuivent la navigation depuis ce bouton. Le focus situé hors du menu reste en place. « Terminé », Échap et « Terminer la personnalisation » quittent le mode de personnalisation et rendent le focus au bouton qui l’a ouvert.

### Balisage minimal

```html
<sf-admin-menu aria-label="Admin menu" expected-columns="2"></sf-admin-menu>
```

### Source

- `simai/ui-admin@dfdf718c8ae48bb95fbfb9483422225d7bedd0b1:package/src/smart/admin-menu`
- `simai/ui-admin@dfdf718c8ae48bb95fbfb9483422225d7bedd0b1:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## Voir aussi

- [En-tête de page](/fr/smart/composite/page-header/) présente l’en-tête affiché à côté du menu.
- [Fiche d’enregistrement](/fr/sets/view/properties/) présente la fiche du kit `view`.
- [Administration](/fr/sets/admin/) décrit les composants du kit `admin`, sa version et son chargement.
- [Documentation du kit `admin`](https://admin.simai.io/) décrit la structure de l’administration, les notifications et le menu.
- [Admin Menu](/fr/components/internal/admin-menu/) répertorie les classes de SIMAI Framework sur lesquelles repose le menu.
