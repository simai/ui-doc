---
title: "Recherche sur le site"
description: "Ouvrez la recherche depuis l’en-tête ou avec un raccourci clavier. Filtrez les résultats par groupe, consultez leur aperçu et lancez des actions rapides."
---

# Recherche sur le site

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

Un bouton de l’en-tête, `Commande/Ctrl+K` ou la touche `/` ouvre la recherche. Un grand champ arrondi et une carte de résultats apparaissent sur un voile léger. Sur téléphone, le dialogue occupe tout l’écran, avec une flèche de retour à côté du champ. Le site fournit les résultats par un index JSON statique, une fonction ou une source connectée.

## Exemple

:::example {id="smart-components/search/overview" label="Bouton de recherche"}
:::

## Balisage

Placez le déclencheur dans `<sf-search>` et fournissez les résultats avec `index` ou `provider`.

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="Rechercher" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- Les enfants sans attribut `slot` servent de déclencheurs (emplacement `trigger`). La page affiche elle-même le bouton, si bien que l’en-tête a la même apparence avant et après le chargement du code.
- Pour utiliser un ou plusieurs boutons situés ailleurs, indiquez leurs identifiants séparés par des espaces dans `for`.
- `index` reçoit l’URL d’un index statique ; `provider` est une fonction de recherche. Voir [Données](#données).

Exemple de déclencheur extérieur :

```html
<sf-button-icon id="search-button" icon="search" aria-label="Rechercher"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## Variantes

### Bouton d’aspect champ

Un [bouton](/fr/smart/actions/buttons/) de palette `on-surface-variant`, avec le texte au début (`text-position="start"`) et le raccourci à la fin (`shortcut="mod+k"`), ressemble à un champ de recherche.

:::example {id="smart-components/search/field" label="Bouton d’aspect champ de recherche"}
:::

### Icône sur petit écran

Un bouton à icône seule libère de la place dans un en-tête mobile. Avec `keys="false"`, les indications clavier du pied du dialogue sont masquées ; `popular="false"` masque les recherches populaires.

:::example {id="smart-components/search/icon" label="Icône de recherche"}
:::

### Résultats seuls

Toutes les rubriques sont activées par défaut. Sur un petit site, désactivez celles qui ne servent pas. L’exemple masque les filtres de groupe (`scopes`), l’historique (`recent`), les actions rapides (`actions`) et le chemin des résultats (`path`).

:::example {id="smart-components/search/quiet" label="Dialogue limité aux résultats"}
:::

### Source connectée

La source déclare les fonctions qu’elle prend en charge. Cet exemple fournit une proposition de correction et un volet d’aperçu. Modifiez la largeur du cadre de démonstration pour voir le volet apparaître. Voir [Source de résultats personnalisée](#votre-propre-source-de-résultats).

:::example {id="smart-components/search/host" label="Source de recherche connectée"}
:::

## Comportement

### Contenu du dialogue

Le dialogue forme une surface arrondie avec une ombre sur le voile commun. Un trait sépare le champ sans bordure des filtres et des résultats. Les indications clavier apparaissent à la première pression sur une flèche. Chaque ligne présente une icône de 20 px ou, pour une personne, un [avatar](/fr/smart/content/avatars/) de taille `1/2`. Le type et l’heure figurent en fin de ligne. Les correspondances sont en gras, de la couleur du texte et sans fond.

Un champ vide affiche les recherches récentes, les recherches populaires et les actions rapides. Dès la saisie, les filtres apparaissent au-dessus des résultats répartis par groupe.

| Réglage | Rubrique |
|:---|:---|
| `scopes` | Filtre global et filtre pour chaque groupe avec son nombre de résultats |
| `recent` | Recherches récentes, bouton de suppression individuel et effacement de l’historique |
| `popular` | Requêtes populaires lorsque le champ est vide ou qu’aucun résultat ne correspond |
| `actions` | Commandes et indications de raccourci |
| `path` | Chemin sous le titre du résultat |
| `keys` | Aide en pied de dialogue : ↑↓ pour choisir, Entrée pour ouvrir, Échap pour effacer ou fermer |

Pendant la recherche, les résultats précédents restent visibles avec un contraste réduit. Après une seconde, une ligne « Recherche en cours… » avec indicateur animé apparaît au-dessus. Une réponse rapide les remplace directement. Sans correspondance, le dialogue affiche un message avec la requête, puis les recherches populaires. Si la source est indisponible, il propose de réessayer. Un refus de la source affiche un message d’accès refusé.

Ouvrez la recherche dans l’exemple et tapez un mot : « медленно » (lent) répond
au bout de trois secondes, « пусто » (vide) ne trouve rien, « ошибка » (erreur)
affiche une source indisponible avec « Réessayer », « закрыто » (fermé) affiche
l’état « accès refusé ». Le journal montre chaque appel à la source et sa réponse.

:::example {id="smart-components/search/states" label="Attente, réponse vide et erreur" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

Sous 60rem, sur téléphone ou dans un conteneur étroit, le dialogue occupe toute la place et un bouton de retour précède le champ.

### Données

`index` désigne un fichier JSON lu une seule fois. Chaque mot de la requête doit figurer dans le titre, le chemin ou le texte, sans distinction de casse. Les titres commençant par la requête arrivent en premier, puis ceux qui la contiennent, puis les autres résultats.

```json
{
  "groups": [
    {"id": "pages", "label": "Pages"},
    {"id": "components", "label": "Composants"},
    {"id": "actions", "label": "Actions"}
  ],
  "popular": ["tableau", "thème", "bouton"],
  "items": [
    {"group": "pages", "title": "Tableau avec bordure", "path": "Utilitaires › Tableaux", "href": "/utilities/table/", "icon": "table", "text": "bordure défilement"},
    {"group": "components", "title": "sf-button", "path": "Composant Smart", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "Changer le thème", "path": "Commande", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

L’index peut aussi être un tableau d’enregistrements. `url` est accepté comme synonyme de `href`. Les segments d’un tableau `path` sont séparés par ›.

Autre possibilité, utilisée dans les exemples : attribuez à `provider` une fonction de recherche, généralement asynchrone.

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- À l’ouverture, la requête est vide. Renvoyez les commandes rapides (entrées avec `action`) et les propositions `popular`.
- La recherche attend 120 ms après la dernière saisie. Le `signal` annule l’appel précédent.
- `scope` indique le filtre sélectionné. Renvoyez tous les groupes pour conserver les bons décomptes ; le composant filtre localement.
- Les entrées comprennent `id`, `group`, `title`, `path`, `href` ou `action`, `icon` (nom Material Symbols), `shortcut` (raccourci de commande) et `text` (texte indexé, masqué dans le dialogue).

### Recherche depuis une source de données

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

Avec l’attribut `data-sf-source`, la recherche interroge elle-même la source sur le serveur si la page n’a pas branché son propre port : les mots partent comme requête de recherche, les enregistrements deviennent des résultats selon les rôles de la source, `data-sf-scope-field` nomme le champ des groupes-filtres (si la source prend en charge `aggregate`), et `data-sf-more` l’adresse de la page de tous les résultats. La source conserve les requêtes récentes dans les réglages personnels si elle prend en charge `settings`. Une telle recherche ne propose ni requêtes fréquentes, ni correction des fautes de frappe, ni aperçu, ni commandes. Pour en savoir plus, voir [Recherche depuis une source](/fr/guide/smart-components/data/#recherche-depuis-une-source).

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### Votre propre source de résultats

La recherche demande les résultats par le port `simai.search-port` 1.0.0. `index` et `provider` sont deux sources intégrées de ce même port. Une recherche côté serveur se branche avec la méthode `connectPort` : la source connectée remplace les deux.

L’exemple en direct se trouve dans la section [Source connectée](#source-connectée).

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise` renvoie une enveloppe `{answer, reason?, text?, data?, sequence?}` ; `answer` vaut `applied`, `refused` ou `unavailable`. Les lectures (`query.change`, `result.preview`) portent un numéro `sequence` pour écarter les réponses obsolètes. Chaque demande et sa réponse font l’objet d’un événement `sf-search-intent`.

| Intention | Déclenchement | Capacité requise |
|:---|:---|:---|
| `query.change` | Saisie, changement de filtre, sélection d’une requête ou d’une correction, ouverture sans requête | Aucune |
| `result.open` | Sélection d’une page. En cas de refus, le dialogue reste ouvert et en explique la raison. | Aucune |
| `action.run` | Sélection d’une commande | `actions` |
| `recent.forget`, `recent.clear` | Suppression d’une entrée ou effacement de l’historique | `recent` |
| `result.preview` | Mise en évidence d’une ligne si le volet d’aperçu tient à l’écran | `preview` |

Pour afficher une rubrique, la source doit annoncer sa capacité et la page activer le réglage correspondant.

L’aperçu et la correction orthographique n’ont aucun réglage côté page. La source les active avec `preview` et `spelling`. Le volet d’aperçu élargit le dialogue à partir de 60rem. La correction ne modifie pas la saisie tant que l’utilisateur ne la choisit pas pour lancer une nouvelle recherche.

| Source | Capacités | Historique |
|:---|:---|:---|
| `index` | `scopes`, `recent`, `popular`, `actions` | Préférences de l’utilisateur |
| `provider` | `scopes`, `recent`, `popular`, `actions` | Préférences de l’utilisateur |
| Aucune | Le champ, les résultats et la navigation au clavier restent disponibles | Aucun stockage |
| Source connectée | Déclarées par la source | Géré par la source ; `recent-key` est ignoré |

### Sélection d’un résultat

Cliquez sur un résultat ou appuyez sur `Enter` pour ouvrir celui qui est sélectionné. Le dialogue se ferme, mémorise la requête et émet `sf-search-navigate` avec `{id, href, action, query, group}`. Par défaut le navigateur suit `href` ; annulez l’événement pour gérer la navigation. Une commande fournit `action` sans `href` et la page l’exécute. Les exemples affichent le choix sous le bouton sans quitter la page.

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### Raccourcis clavier

Dans `shortcut`, séparez les raccourcis par des espaces. `mod` représente Commande sur Mac et Ctrl sur les autres systèmes ; les deux modificateurs sont acceptés. Une touche imprimable seule, par exemple `/`, agit uniquement hors des champs de texte. La valeur par défaut est `mod+k /`. Une valeur vide désactive les raccourcis, comme dans ces exemples afin de laisser disponible la recherche de la documentation. Attribuez des raccourcis distincts aux recherches présentes sur une même page.

### Recherches récentes

L’ouverture d’un résultat ajoute la requête à l’historique. Les sources intégrées le stockent dans `SF.Preferences` sous `sf-search/<recent-key>`. Par défaut, `recent-key` vaut `site`, d’où la clé de `localStorage` `sf-pref:sf-search/site`. Quand un serveur gère les préférences, il conserve l’historique. Utilisez une clé distincte par recherche. Avec une clé vide ou un stockage navigateur bloqué, l’historique dure uniquement le temps de la page.

### Dialogue et superpositions

La recherche utilise la même pile que les [boîtes de dialogue modales](/fr/smart/overlays/modal/) et les [panneaux latéraux](/fr/smart/overlays/drawer/). Seule la couche supérieure traite `Escape` et `Tab`. Tant que le dialogue est ouvert, le défilement de la page est verrouillé. Dans un `[data-sf-overlay-container]`, il reste confiné au conteneur pour que le reste de la page demeure utilisable, comme dans les exemples.

Utilisez `open()`, `close({reason})` et `toggle()` pour piloter le dialogue. Les événements `sf-search-open` et `sf-search-close` sont annulables ; `sf-search-opened` et `sf-search-closed` signalent la fin de l’opération. À la fermeture, `detail.reason` indique notamment `close`, `escape`, `outside` ou `api`.

### Apparence

| Variable | Rôle |
|:---|:---|
| `--sf-search-inline-size` | Largeur du dialogue (36rem, ou 48rem avec aperçu) |
| `--sf-search-inset-block-start` | Distance depuis le haut de la fenêtre (4rem) |
| `--sf-search-background-color` | Fond du dialogue |
| `--sf-search-scrim-color` | Couleur du voile, identique par défaut à celui des autres dialogues |
| `--sf-search-mark-color` | Fond du texte correspondant à la recherche ; par défaut, seul le gras distingue les correspondances |
| `--sf-search-radius` | Rayon des angles |
| `--sf-search-list-max-block-size` | Hauteur maximale de la liste de résultats |

Les sites SIMAI utilisent les valeurs par défaut. Ces variables servent aux thèmes du Framework et aux réglages par région.

## Accessibilité

- Le dialogue modal prend son nom dans `label` ; le nom par défaut correspond à la recherche sur le site dans la langue de la page.
- Le champ est une `combobox`. Les flèches déplacent la sélection sans lui retirer le focus. Les résultats sont les options d’une `listbox` regroupées sous des titres ; une région dynamique polie annonce leur nombre.
- Le déclencheur reçoit `aria-haspopup="dialog"`, `aria-expanded`, `aria-keyshortcuts` et, lorsque le dialogue est ouvert, `aria-controls`.
- Le bouton d’effacement agit comme Échap : il vide un champ renseigné et y maintient le focus, ou ferme le dialogue si le champ est vide. Un clic sur le voile ferme aussi le dialogue.

| Touche | Action |
|:---|:---|
| `Commande/Ctrl+K`, `/` | Ouvre le dialogue ou sélectionne le texte du champ s’il est déjà ouvert |
| `↓` `↑` | Déplace la sélection |
| `Enter` | Ouvre le résultat ou reprend la recherche récente sélectionnée |
| `Escape` | Efface le champ ou, s’il est vide, ferme le dialogue et restitue le focus |
| `Tab` | Parcourt les boutons du dialogue |

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `index` | chaîne | vide | — | URL d’un index JSON : tableau ou objet `{groups, items, popular}`. Chargé une fois, il recherche sans distinction de casse et fournit `scopes`, `recent`, `popular` et `actions`. Ignoré en présence d’un fournisseur ou d’un port connecté. |
| `for` | chaîne | vide | — | Identifiants des déclencheurs extérieurs, séparés par des espaces. Autre possibilité : l’emplacement `trigger`. |
| `shortcut` | chaîne | `mod+k /` | — | Raccourcis séparés par des espaces. `mod` accepte Commande ou Ctrl. Une touche imprimable seule agit hors des champs de texte. Une valeur vide désactive les raccourcis. |
| `label` | chaîne | — | — | Nom accessible du dialogue dans la langue de la page. |
| `placeholder` | chaîne | — | — | Texte indicatif du champ. Par défaut, invitation à rechercher sur le site dans la langue de la page. |
| `scopes` | booléen | vrai | — | Affiche un `sf-tag-group` à sélection unique avec un filtre global et des groupes avec décompte. Un seul arrêt de tabulation, déplacement avec les flèches et coche sur le filtre sélectionné. Requiert `scopes`. |
| `recent` | booléen | vrai | — | À vide, affiche jusqu’à cinq requêtes et trois pages récemment ouvertes. Chaque entrée peut être supprimée. Effacer supprime les deux listes (`recent.forget`, `recent.clear`). Requiert `recent`. |
| `recent-key` | chaîne | `site` | — | Clé de l’historique des sources intégrées : `sf-search/<recent-key>` dans les préférences, `sf-pref:sf-search/<recent-key>` dans `localStorage`. Utilisez une clé par recherche ; une clé vide limite l’historique à la page. Les sources connectées gèrent leur historique. |
| `popular` | booléen | vrai | — | Affiche les suggestions de `popular` pour une requête vide ou sans résultat. Requiert `popular`. |
| `actions` | booléen | vrai | — | Affiche les commandes avec leurs éventuels raccourcis. Elles figurent parmi les actions rapides à vide ou dans leur groupe de résultats. La sélection émet `action.run`. Requiert `actions`. |
| `path` | booléen | vrai | — | Affiche le chemin fourni dans les données sous le titre. Aucune capacité de la source n’est requise. |
| `keys` | booléen | vrai | — | Après ↑ ou ↓, affiche au plus trois indications (sélection, Entrée, Échap). La troisième disparaît sur écran étroit ; toutes sont masquées sur écran tactile. Aucune capacité requise. |
| `provider` | objet | `null` | — | Propriété uniquement : fonction asynchrone `(query, {scope, signal})` renvoyant `{groups: [{id, label}], items: [{id, group, title, path, href \| action, icon, shortcut}], popular: [text]}`. Elle traite aussi les requêtes vides. L’adaptateur intégré déclare `scopes`, `recent`, `popular`, `actions`. Un port connecté est prioritaire. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `template` | chaîne | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne | vide | — | Classes CSS à appliquer à l’élément rendu. |
| `root-style` | chaîne | vide | — | Styles à appliquer à l’élément rendu, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété en camelCase. Ainsi, `icon-start` correspond à `iconStart`. La propriété de l’attribut `template` se nomme `templateName`.

### Méthodes

| Méthode | Retour | Description |
|:---|:---|:---|
| `open()` | objet | Ouvre le dialogue avec un champ vide si la page n’annule pas `sf-search-open`. |
| `close(args: object)` | objet | Ferme le dialogue s’il est ouvert et que la page n’annule pas `sf-search-close`. |
| `toggle()` | objet | Ouvre ou ferme le dialogue selon son état. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes suivent le [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements de l’élément de base, consultez le [modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-search-open` | objet vide | Demande d’ouverture annulable. |
| `sf-search-opened` | objet vide | Le dialogue est ouvert et le champ a le focus. |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Avant fermeture. Le motif distingue le bouton de fermeture ou de retour (`close`), Échap dans le champ vide (`escape`), le voile (`outside`), un appel de code ou la sélection d’un résultat (`api`). |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Après fermeture, avec le motif. |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | Sélection par clic ou Entrée. Le dialogue a déjà fermé et mémorisé la requête. Annulez pour gérer la navigation ou traiter une commande. Sinon le navigateur suit `href`. Une commande fournit `action` sans `href`. |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | Chaque demande au port et sa réponse, y compris `applied`, `refused`, `unavailable` et les réponses du dialogue. Permet une observation sans intervention. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-search>`, contrat `smart.search`, version `1.14.0` |
| Distribution | Version `ui-87018fb0417e` de SIMAI Framework. |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer. |
| Avant le chargement du code | Aucun emplacement réservé. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Annoncé comme un dialogue nommé. Ctrl/Commande+K ou / hors champ ouvre la recherche. Les flèches choisissent un résultat, Entrée l’ouvre et Échap efface la requête ou ferme le dialogue vide en restituant le focus. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| Convention de nommage des classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## Voir aussi

- [En-tête de site](/fr/smart/composite/site-header/) — le déclencheur de recherche se place dans `tools`.
- [Boutons](/fr/smart/actions/buttons/) — afficher un raccourci sur le déclencheur.
- Recette : [en-tête de site](/fr/recipes/navigate/site-header/).
