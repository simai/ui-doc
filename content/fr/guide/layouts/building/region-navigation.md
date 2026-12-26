---
title: "Navigation entre les zones d’une page"
description: "Lors du suivi d’un lien, SF.RegionNavigation remplace la zone de contenu, conserve le cadre de la page et ajoute l’URL à l’historique. Si la réponse est incompatible, le navigateur recharge la page entière."
---

# Navigation entre les zones d’une page

Une page d’application comprend souvent un **cadre** autour de son contenu : menu, commandes du profil et en-tête. Lorsqu’un utilisateur suit un lien dans ce cadre, `SF.RegionNavigation` peut le conserver et remplacer uniquement la zone de contenu. L’objet est disponible dès l’exécution de `core.js`. La page doit l’activer explicitement. Le framework définit le contrat, le serveur de l’application fournit la réponse correspondant à la zone.

## Activer la navigation

Activer la navigation une fois sur la page. Spécifier la région, son élément sur la page, l'en-tête de la requête, et les métadonnées qui identifient la révision de shell :

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>...menu et profil...</header>
<main id="shop-content">
  <h1>Ordonnances</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| Option | Objet | Par défaut |
|:---|:---|:---|
| `region` | Nom de la région demandée. Le serveur fait écho à la réponse. | `content` |
| `root` | Sélecteur pour la région ou l'élément lui-même | Obligatoire |
| `header` | Nom de l’en-tête de requête. La valeur de l'en-tête est le nom de la région. | Obligatoire |
| `revisionMeta` | Nom de l'élément `<meta>` dont `content` contient la révision de shell | Obligatoire |
| `scope` | Préfixe de chemin. Seules les URL dont les chemins commencent par ce préfixe sont admissibles. | `/` |
| `onFullLoad` | Fonction appelée avec `(url, reason)` à la place d'une charge de page complète | — |

Omettre `root`, `header`, ou `revisionMeta` lance un `TypeError`. Appeler `enable()` remplace à nouveau les paramètres précédents. Le produit choisit ses propres noms d'en-têtes et métadonnées.

## Quels liens sont admissibles?

La navigation permet de faire des clics gauches non modifiés sur les liens `a[href]` lorsque tous les éléments suivants sont maintenus :

- L'URL a la même origine que la page.
- Son chemin est à l'intérieur de `scope`.
- Le lien ne cible pas une ancre sur la page actuelle.

Le navigateur conserve son comportement par défaut pour les clics avec Ctrl, Cmd, Shift ou Alt, des liens avec `download`, des liens avec un `target` autre que `_self`, et des liens à l'intérieur d'un élément marqué `data-full-load`. La navigation ignore aussi les clics d'un autre gestionnaire a déjà annulé avec `preventDefault()`.

```html
<a href="/admin/orders">Ordonnances</a>            <!-- only the region changes -->
<a href="/admin/reports" data-full-load>Rapports</a> <!-- load the full page -->
```

## Demande et réponse du serveur

La navigation envoie un `GET` vers l'URL du lien avec des cookies d'origine identique et deux en-têtes : le `header` configuré avec la valeur `region` et le `Accept: application/json`. Le serveur retourne HTTP 200 avec une réponse `application/json` :

```json
{
  "region": "content",
  "html": "<h1>Orders</h1><shop-order-list></shop-order-list>",
  "title": "Commandes — Boutique",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| Zone | Signification |
|:---|:---|
| `region` | Nom de la région. Il doit correspondre à la configuration de `region`. |
| `html` | Marquement régional comme chaîne |
| `title` | Titre du document facultatif après la navigation |
| `assets` | Liste facultative des ressources de la région. Chacune a un `href`, un `kind` (`css` ou `javascript`) et un `key` optionnel utilisé pour l'attribut `data-sf-asset`. |
| `shell_revision` | La chaîne de révision de Shell. Il faut correspondre à la révision de l'élément `<meta>` de la page. |
| `url` | URL à enregistrer dans l'historique. Si elle est omise ou sur une autre origine, la navigation utilise l'URL du lien. |

Sans l'en-tête de région, la même URL sert la page HTML ordinaire. Puisque HTML et JSON partagent une URL, définissez `Vary` sur le nom de l'en-tête de région pour que les caches gardent les réponses séparées. Préservez les redirections de connexion. La navigation détecte la redirection et effectue une charge de page complète.

## Lorsque la navigation charge la page complète

La navigation évite d'afficher une page partiellement remplacée. Elle retombe à pleine charge lorsque :

- La révision de la shell de la réponse diffère de la révision de la page, indiquant que la shell elle-même a changé.
- Le statut n'est pas 200, la requête a été redirigée, ou le type de contenu n'est pas `application/json`.
- Le nom de région diffère, `html` n'est pas une chaîne, `shell_revision` est absent, ou `assets` est présent mais n'est pas un tableau.
- La requête échoue ou prend plus de 15 secondes.
- La page manque de l'élément région ou de révision `<meta>`.

Avant une pleine charge, `document` reçoit `sf-region-fallback` avec `detail: {url, reason}`. Si `onFullLoad` est configuré, la navigation l'appelle et laisse la page en place.

## Ce qui se passe pendant la navigation

1. Navigation expédie l'événement `sf-region-navigate` annulable sur `document` avec `detail: {url, region}`. Appelez `preventDefault()` pour annuler la navigation.
2. Il abolit toute demande antérieure en attente et n'applique que la dernière.
3. Après 150 ms sans réponse, la région reçoit `aria-busy` et un squelette `data-sf-region-loading`. La coque reste en place.
4. Les feuilles de style de région chargent avant le remplacement afin que le nouveau contenu apparaît avec ses styles.
5. La navigation enregistre l'URL dans l'historique et remplace le contenu de la région. Elle utilise une Transition de vue si le navigateur le prend en charge et que l'utilisateur n'a pas demandé de mouvement réduit. Éléments supprimés déconnectent et libèrent les routes, les auditeurs et les minuteries. Le titre du document vient de `title`.
6. Les scripts régionaux chargent après remplacement et initialisent leurs éléments en place.
7. La page défile vers le haut, et focus se déplace vers le premier `h1` de la région. La navigation ajoute `tabindex="-1"` si le titre n'a pas de `tabindex`.
8. Navigation expédie `sf-region-load` sur `document` avec `detail: {url, region, title}`.

## Chargement des actifs une fois

La navigation collecte les ressources indiquées dans la liste `assets` de la réponse et dans les éléments `<link rel="stylesheet">` et `<script src>` de `html`. Elle extrait ces éléments du balisage et charge chaque URL une seule fois pendant la durée de vie de la page. Les ressources déjà présentes sont réutilisées. Deux zones qui demandent le même fichier partagent la même requête. Les éléments `<script>` en ligne sans `src` sont supprimés sans exécution. Fournissez les scripts de zone sous forme de fichiers.

Si un fichier ne se charge pas, la région apparaît toujours. Le composant qui a besoin du fichier signale son propre état.

## Retour et avant

La navigation marque chaque entrée historique, y compris la initiale. Retour et Rejet demandez la région pour l'URL de l'entrée et la remplacer par le même processus. Retour restaure également la position de défilement enregistrée pour cette entrée. Navigation gère la restauration de défilement avec `history.scrollRestoration = 'manual'`.

## Contrôler la navigation à partir du code

| Membre | Comportement |
|:---|:---|
| `enable(options)` | Active la navigation et renvoie `true`. |
| `navigate(url)` | Navigue comme si l'utilisateur avait suivi un lien. La promesse se résolve à `true` si la région a été remplacée ou `false` si la navigation a été annulée ou est retombée à une pleine charge. Lorsque la navigation est désactivée, il suffit d'ouvrir l'URL. |
| `disable()` | Supprime les gestionnaires de clic et d'historique et avorte toute requête en suspens. |
| `enabled` | `true` pendant que la navigation est activée. |

| Événement | `detail` | Quand il s'enflamme |
|:---|:---|:---|
| `sf-region-navigate` | `{url, region}` | Avant la demande. Annulable. |
| `sf-region-load` | `{url, region, title}` | Une fois la région remplacée, les scripts ont été chargés et le titre a été mis au point. |
| `sf-region-fallback` | `{url, reason}` | Avant une charge de page complète. |

Tous les trois événements incendie sur `document`.

## Voir aussi

- [Fragments d’interface](/fr/guide/layouts/building/interface-fragments/) explique ce qu'une région contient et comment les fragments libèrent les ressources.
- [Types des valeurs de route](/fr/guide/layouts/reference/value-types/) décrit le type de valeur `navigation` pour la navigation régionale.
- [Comment fonctionne Loader](/fr/guide/connection/loader/) explique quand chaque API `SF.*` devient disponible.
- [Norme relative aux fragments d'interface](/fr/guide/standards/map/#fragment-d-interface-simai-interface-fragment) énumère les exigences `region-navigation` et `full-load-fallback`.
