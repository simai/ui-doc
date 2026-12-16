---
title: "Éléments à traiter"
description: "Affichez les problèmes à traiter par ordre de gravité, chacun avec son état, une explication et une action."
---

# Éléments à traiter

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Utilisez cette liste dans une vue d’ensemble pour signaler les incidents du serveur, les contrôles du site, les erreurs d’importation ou de migration, la préparation d’une mise à jour, l’intégrité du stockage ou les erreurs d’un formulaire. Le titre résume les problèmes ; chaque ligne présente un état, un nom, une précision et une action. Les plus graves figurent en premier. Une liste vide peut afficher une confirmation discrète ou disparaître entièrement.

Indiquez une situation urgente commune à toutes les pages avec un [bandeau de notification](/fr/smart/feedback/alert-bar/), et un message dans le corps de la page avec une [Notification](/fr/smart/feedback/alert/).

## Exemple

:::example {id="smart-components/list-attention/overview" label="État du système" preview=sandbox log_console=true log_open=false}
:::

## Balisage

Fournissez la liste dans un bloc JSON généré par le serveur ou dans la propriété `items`. Placez le composant directement sur la page. Sa présentation par défaut fournit déjà la carte ; une liste configurée pour se masquer ne réserve aucun espace une fois vide.

```html
<sf-list-attention label="État du serveur">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.ru ne répond pas",
       "text": "12 minutes, code 502", "action": {"label": "Redémarrer", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "Le certificat expire dans 6 jours",
       "action": {"label": "Renouveler", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

Champs d’un problème :

| Champ | | Valeur |
|:---|:---|:---|
| `id` | Il est nécessaire. | Identifiant du problème dans l’application, repris dans les événements. |
| `title` | Il est nécessaire. | Brève description du problème. |
| `status` | | `error`, `warning`, `info` ou `success`. `danger` est interprété comme `error` et toute autre valeur comme `info`. |
| `text` | | Une ligne de détails sous le titre. |
| `action` | | `{label, href}` crée un lien ; `{label, event}` crée un bouton qui émet un événement. |

Un problème sans `id` ou sans `title` est ignoré. Le composant trie, compte et affiche les problèmes. L’application assure les vérifications, exécute les actions et remplace toute la liste lorsqu’un problème apparaît ou disparaît.

## Variantes

### Titre

`label`, `heading-level` • titre localisé par défaut, niveau `3` • [référence](#attributs)

`label` définit le titre, accompagné du nombre de problèmes. Par défaut, la langue de la page fournit le libellé des éléments à traiter. `heading-level` fixe le niveau du titre entre `2` et `6`.

:::example {id="smart-components/list-attention/heading" label="Titre par défaut et titre personnalisé" preview=sandbox}
:::

### Densité

`data-sf-density` sur le conteneur • [densité](/fr/guide/size-and-type/density/)

La liste hérite de la densité de son emplacement. Utilisez la densité normale dans la colonne principale et `data-sf-density="compact"` sur le conteneur d’un panneau latéral ou d’une synthèse. Le texte, l’icône, le bouton et la hauteur des lignes diminuent avec les composants voisins.

:::example {id="smart-components/list-attention/sizes" label="Densité normale ou compacte" preview=sandbox}
:::

## États

### Aucun problème

`empty`, `empty-text` • valeur par défaut : `none` • [référence](#attributs)

Avec `empty="none"`, une liste vide ne rend aucun contenu. Avec `empty="line"`, elle affiche une ligne discrète avec une coche et le message « Tout va bien » ou le texte de `empty-text`.

:::example {id="smart-components/list-attention/empty" label="Aucun problème" preview=sandbox}
:::

## Comportement

### Ordre des problèmes

Les erreurs précèdent les avertissements, puis les informations et les réussites. À état égal, les problèmes datés sont triés du plus ancien au plus récent, puis l’ordre fourni par l’application s’applique. `data-status` sur l’élément indique la gravité la plus élevée et `data-empty` signale une liste vide.

Dans une colonne de moins de 360 px, l’action passe sous le texte.

### Actions et événements

Activer le lien d’action émet `sf-list-attention-navigate` avec `{id, status, href}`. Une application avec routeur peut annuler la demande pour effectuer la navigation. Sinon, le navigateur suit `href`. Un clic avec modificateur ou un clic du milieu ouvre le lien séparément sans émettre cette demande.

Le bouton d’action émet `sf-list-attention-apply` avec `{action, scope, ids, id, status}` : `action` correspond à `event` de l’action, `scope` à `entry` et `ids` à `[id]`. L’application agit puis réaffecte la liste. Dans le premier exemple, les deux navigations sont annulées et consignées dans le journal. « Redémarrer » retire le problème.

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## Accessibilité

- La liste forme une région nommée par son titre. Les problèmes sont présentés sous forme de liste.
- Chaque ligne indique son état en mots avant le titre, par exemple « Erreur : … ». L’icône n’est pas le seul indice.
- `Tab` parcourt les actions dans l’ordre ; `Enter` suit un lien et `Enter` ou `Espace` active un bouton.
- Le composant ne prend pas le focus et n’annonce pas de lui-même les nouveaux problèmes. L’application peut les annoncer lorsque cela est nécessaire.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `label` | chaîne de caractères | — | — | Titre de la liste. À défaut, la langue de la page fournit le libellé des éléments à traiter. Les badges voisins résument les problèmes par gravité. |
| `heading-level` | nombre entier | `3` | De 2 à 6 | Niveau du titre dans la structure de la page. |
| `frame` | chaîne de caractères | `card` | `card`, `none` | `card` (par défaut) affiche une carte à bordure fine et angles arrondis dont l’en-tête et le pied forment deux bandes. `none` aligne les lignes sur le texte de la page sans encadrement. |
| `triage` | oui/non | non | — | Menu « … » pour chaque problème : reporter d’un jour ou d’une semaine, et, avec l’autorisation requise, ne plus rappeler le problème. Le choix demande `snooze {id, until}` ou `dismiss {id}`, puis masque le problème et propose d’annuler dans une notification. « Annuler » émet `undo`. Un élément avec `help` dispose aussi d’un menu sans ce réglage, limité aux détails de la vérification. |
| `dismissible` | oui/non | non | — | L’application autorise cet utilisateur à ignorer les problèmes avec « Ne plus rappeler ». `dismissible: false` peut retirer cette autorisation pour un élément. `dismissible: true` ne peut pas la lui accorder. |
| `checked-at` | chaîne de caractères | vide | — | Date du dernier contrôle, au format ISO ou en millisecondes. Le pied indique par exemple « Vérifié il y a 5 minutes », « à 14 h 05 » ou « le 9 novembre à 14 h 05 ». « Vérifier à nouveau » émet `recheck`. La ligne vide affiche « Tout va bien · vérifié … ». |
| `limit` | nombre entier | `5` | à partir de 0 | Nombre maximal de lignes. Pour les autres, utilisez « Tous les problèmes (N) » avec `more-href` ou « Tout afficher (N) » sur place. `0` affiche tout. En mode groupé, toutes les lignes sont visibles. |
| `more-href` | chaîne de caractères | vide | — | Adresse de la page complète des problèmes. Le lien « Tous les problèmes (N) » émet la demande annulable `all {href}`. |
| `group` | chaîne de caractères | `none` | `none`, `severity` | `severity` organise une page complète de contrôles en groupes repliables. Erreurs, avertissements et recommandations sont déployés, le groupe des contrôles réussis est replié. Une colonne alignée indique le nombre d’objets concernés et l’heure des contrôles apparaît dans l’en-tête. |
| `empty` | chaîne de caractères | `line` | `none`, `line` | Sans problème, `line` (par défaut) affiche un en-tête et une ligne discrète avec coche et `empty-text`. `checked-at` ajoute l’heure de vérification et un bouton pour recommencer. `none` masque entièrement la liste. |
| `empty-text` | chaîne de caractères | — | — | Texte de la ligne discrète en mode `empty="line"`. Sa valeur par défaut est une confirmation localisée indiquant que tout va bien. |
| `items` | Liste | `[]` | — | Chaque problème suit le format `{id, status error\|warning\|info\|success, title, text?, object?: {label, href?}, since?, source?, affected?, help?, dismissible?, action?: {label, href} ou {label, event}}`. `object` identifie l’objet concerné (lien via `href`) ; `since` donne le début du problème, en ISO ou millisecondes, pour en afficher la durée. `source` indique la rubrique ou le contrôle d’origine, `affected` le nombre d’objets concernés en mode groupé, `help` le lien vers les détails dans le menu « … ». `dismissible: false` retire la commande « Ne plus rappeler » pour cet élément ; seule l’application peut l’autoriser via `dismissible`. Passez la liste complète par propriété ou dans un bloc JSON généré par le serveur et renouvelez-la à chaque changement. Les états sont triés dans l’ordre `error`, `warning`, `info`, `success`. À état égal, les plus anciens selon `since` passent en premier lorsque la date est fournie, puis l’ordre de l’application s’applique. Un élément sans `id` ou `title` est ignoré. Tout état inconnu est lu comme `info`. |
| `passed` | Liste | `[]` | — | Contrôles réussis en mode groupé, sous forme de chaînes ou de `{id?, title, text?}`. Le groupe est replié après les problèmes. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | Lien activé : action de la ligne (`action`), objet concerné (`object`) ou détails de la vérification dans le menu (`help`). L’événement fournit `{id, href}`. Le routeur peut annuler la navigation ; sinon le navigateur suit `href`. Un clic avec modificateur ou un clic du milieu ouvre le lien séparément sans demande. |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | Activation d’un bouton d’action sans `href`. `action` contient `event` de l’action et `ids` contient `id` du problème. L’application traite la demande (redémarrer une tâche ou ouvrir une fenêtre, par exemple), puis remplace la liste. |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | Report d’un jour ou d’une semaine demandé depuis le menu. `until` indique la fin du report au format ISO. Si la demande est annulée, rien ne change ; sinon, le problème est reporté et une notification propose « Annuler ». L’application mémorise le report et omet le problème jusqu’à son terme. |
| `sf-list-attention-dismiss` | `{ id: string }` | Demande « Ne plus rappeler », disponible uniquement si `dismissible` l’autorise. Si la demande est annulée, rien ne change ; sinon, une notification confirme le retrait et propose « Annuler ». L’application conserve le choix. |
| `sf-list-attention-undo` | `{ id: string, action: string }` | L’utilisateur a annulé le report ou le retrait depuis la notification (`action` vaut `snooze` ou `dismiss`). L’élément revient dans la liste et l’application efface le choix enregistré. |
| `sf-list-attention-recheck` | objet vide | « Vérifier à nouveau » a été activé. Ce bouton est visible avec `checked-at`. L’application relance les contrôles puis met à jour `items` et `checked-at`. |
| `sf-list-attention-all` | `{ href: string }` | « Tous les problèmes (N) » a été activé. Avec `more-href`, le lien émet d’abord une demande que le routeur peut annuler. Sinon, « Tout afficher (N) » révèle les lignes sur place si la demande est acceptée. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-list-attention>`, contrat `smart.list-attention`, version `1.4.5` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Région nommée par le composant. Tab parcourt le lien de l’objet, l’action et le menu « … » de chaque ligne, puis les commandes « Vérifier à nouveau » et « Tous les problèmes ». Entrée suit un lien ; Entrée ou Espace active un bouton. Dans le menu, les flèches déplacent la sélection, Entrée valide et Échap ferme le menu en rétablissant le focus. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-attention` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-attention` |

## Voir aussi

- [Bandeau de notification](/fr/smart/feedback/alert-bar/) pour une situation urgente au-dessus de l’en-tête.
- [Alerte](/fr/smart/feedback/alert/) pour un message dans le corps de la page.
- [État vide](/fr/smart/feedback/empty-state/) pour expliquer l’absence de données.
- Recettes : [Tableau de bord à tuiles](/fr/recipes/notify/dashboard/)
