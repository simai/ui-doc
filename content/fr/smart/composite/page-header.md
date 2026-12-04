---
title: "En-tête de page"
description: "Réunissez le fil d’Ariane, le titre, les favoris, les actions et les onglets d’une page d’application."
---

# En-tête de page

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

L’en-tête indique quelle page de l’application est ouverte et quelles actions y sont disponibles. Dans une console d’administration, SIMAI Pro ou une messagerie, chaque page commence par cet en-tête dans l’espace de travail à côté du [menu d’administration](/fr/sets/admin/admin-menu/). Le menu situe la rubrique ; l’en-tête réunit le chemin, le titre, l’étoile des favoris, les actions et les onglets de la page. Pour la barre supérieure d’un site, utilisez l’[en-tête de site](/fr/smart/composite/site-header/).

## Exemple

:::example {id="smart-components/page-header/overview" label="En-tête d’une liste de fiches"}
:::

## Balisage

Renseignez le titre et placez le chemin et les actions dans leurs emplacements.

```html
<sf-header-page heading="Catalogue des solutions">
  <sf-breadcrumbs slot="path" aria-label="Fil d’Ariane de la page" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="Créer"></sf-button>
</sf-header-page>
```

`heading` fournit le titre de la page. Le composant l’affiche dans un `h1` au niveau typographique 4 (20/24, ou 16/18 sur téléphone). Si le titre dépasse, il reste sur une ligne et se termine par des points de suspension.

Renseignez `count` pour afficher le nombre de fiches dans une page dépourvue de pied de tableau, comme un dossier ou une rubrique de paramètres. Une page de liste affiche déjà la plage et le total dans le pied de son tableau, par exemple « 1 à 50 sur 448 ». Laissez `count` vide pour masquer le compteur.

Emplacements :

- `path` reçoit le chemin au-dessus du titre, généralement un [fil d’Ariane](/fr/smart/navigation/breadcrumbs/).
- `actions` reçoit les actions en fin de ligne, espacées de 8 px. Le bouton principal, le seul à fond plein sur la page, vient en dernier. Les boutons discrets ou à contour conservent l’ordre défini par la page. L’en-tête déplace les nœuds existants pour faire correspondre l’ordre visuel, la lecture et la tabulation.
- `start` reçoit une commande avant le titre, par exemple un bouton de retour (`sf-button-icon` avec `appearance="ghost"` et `arrow_back`) pour une fiche ouverte depuis une liste, ou le bouton ☰ sur téléphone.
- `tabs` reçoit les vues dans un `sf-tabs` avec `type="underline"`. Placez-le sans espace supplémentaire : la ligne des onglets forme le bord inférieur de l’en-tête.

La page définit l’apparence des boutons de `actions`. L’en-tête assure leur disposition et fournit les libellés localisés de l’étoile et de l’indicateur « pour tous les sites ».

## Variantes

### Actions en surnombre

`overflow`, `priority` · par défaut : `more` · [référence](#attributs)

Quand l’espace manque, les dernières actions rejoignent un menu « Plus » (⋯) en fin de ligne. Son bouton discret à icône reprend la taille des actions. Les actions sans priorité passent dans le menu en premier, puis celles dotées de la valeur `priority` la plus élevée. La priorité `1` est la plus importante et `priority="pin"` maintient une action visible. L’action principale et les boutons bascule activés restent visibles. Ces actions se placent à côté du titre tant qu’elles tiennent, puis passent sur leur propre ligne. Sous 32rem, seules les actions principales, activées et épinglées restent visibles. Choisissez `overflow="wrap"` pour répartir les actions sur plusieurs lignes.

:::example {id="smart-components/page-header/overflow" label="En-têtes large et étroit"}
:::

### Bouton de retour et onglets

`start`, `tabs`

Sur une fiche ouverte depuis une liste, placez le bouton de retour avant le titre. Les onglets des différentes vues occupent `tabs`, au bord inférieur de l’en-tête.

:::example {id="smart-components/page-header/back-tabs" label="Fiche de commande avec retour et onglets"}
:::

### En-tête de conversation

`start`, `media`, `description`, `heading-level`

Placez le bouton de retour dans `start`, l’avatar dans `media`, le nom de l’interlocuteur dans `heading` et les commandes dans `actions`. `description` peut indiquer « En ligne » ou « Vu hier ». Sans taille explicite, l’avatar prend la taille `1` en présence d’une description ou `1/2` avec le titre seul. Pour une conversation intégrée dans une page ayant déjà un `h1`, choisissez `heading-level="2"` : l’apparence reste identique. L’emplacement `heading` peut aussi recevoir une commande, comme un sélecteur d’assistant.

:::example {id="smart-components/page-header/conversation" label="En-tête de conversation"}
:::

### Page commune à tous les sites

`level="install"` ajoute « pour tous les sites » près du titre. Utilisez-le pour les pages de l’installation, par exemple les utilisateurs, les paquets ou les mises à jour. La valeur par défaut `site` masque l’indicateur.

:::example {id="smart-components/page-header/install" label="Page commune à toute l’installation"}
:::

## États

### Favoris

Omettez `star` pour masquer l’étoile. Affichez-la uniquement sur les pages que l’utilisateur peut ajouter aux favoris. `off` ou `false` affiche une étoile désactivée, `on` ou `true` une étoile activée.

Le bouton bascule (`sf-button-icon appearance="toggle"`) est discret, sans fond au repos. Une fois activé, il reçoit un fond primaire léger et une bordure intérieure de 1 px. L’icône garde son contour. Le bouton porte un nom accessible et une infobulle ; `aria-pressed` communique l’état.

:::example {id="smart-components/page-header/state-star" label="Étoile des favoris inactive et active"}
:::

## Comportement

### En-tête fixe au défilement

`sticky` · désactivé par défaut · [référence](#attributs)

Avec `sticky`, l’en-tête reste en haut de son espace de défilement, avec un demi-pas d’espacement au-dessus et au-dessous. Lorsque le contenu défile dessous, une ombre souligne le relief et le chemin se replie pour laisser uniquement la ligne de titre.

### En-tête expressif

`expressive` · [référence](#attributs)

Choisissez `expressive` pour appliquer une teinte primaire légère qui s’estompe vers le bas. Sous 30rem, l’en-tête reste sobre. Sur un conteneur ou la racine, `data-sf-style="expressive"` active ce traitement pour tous les en-têtes descendants et `data-sf-style="strict"` le désactive.

### Placement et taille des actions

Alignez la taille des boutons de `actions` sur celle des autres commandes. À côté de champs `sf-input--size-1`, utilisez `size="1"` sur un bouton Smart ou `sf-button--size-1` sur un bouton à classes. Donnez un nom accessible aux boutons réduits à une icône : `label` sur `<sf-button-copy>`, `aria-label` sur un bouton à classes.

L’en-tête ne fournit pas d’espacement autour de son contenu. Placez-le dans le même conteneur avec espacement intérieur que le reste de la page pour aligner le chemin, le titre et les actions avec le contenu.

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="Paramètres de la solution">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="Copier le lien" label="Copier le lien vers la page" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### Favoris

`star`, événement `sf-header-page-toggle` · [référence](#attributs)

L’activation de l’étoile émet l’événement annulable `sf-header-page-toggle`. `event.detail.on` indique l’état demandé. Le composant modifie ensuite `star` si l’événement n’a pas été annulé. Si les favoris sont enregistrés sur le serveur, annulez l’événement et renseignez `star` d’après la réponse pour afficher l’état réellement enregistré.

:::example {id="smart-components/page-header/favourite" label="Favoris enregistrés sur le serveur" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

Si cette page figure dans les favoris du menu d’administration, appelez `refresh()` sur `<sf-admin-menu>` après la réponse du serveur pour recharger la liste.

## Accessibilité

- L’en-tête fournit le `h1` de la page. Évitez d’en ajouter un second.
- L’étoile est accessible par `Tab`. Son nom indique l’action et `aria-pressed` expose son état. `Enter` et la barre d’espace la font basculer.
- Le focus suit l’ordre du balisage : chemin, étoile, actions. Renseignez `aria-label` sur les actions à icône seule.
- Nommez le fil d’Ariane, par exemple avec `aria-label="Fil d’Ariane"`.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `heading` | chaîne | vide | — | Titre de la page d’application, au niveau typographique 4 (20/24), exception au niveau 6 du `h1` prévu par C21 (C161 (2)). Une page de site conserve son propre `h1`. |
| `heading-level` | entier | `1` | 1 à 6 | Niveau sémantique du titre. Utilisez `2` dans une conversation intégrée à une page possédant déjà son titre principal. Le style reste celui du niveau typographique 4. |
| `description` | chaîne | vide | — | Texte secondaire sous le titre, au niveau `1/3` (12/16). Le titre et la description occupent ensemble le niveau `1`. Une chaîne vide masque la ligne. |
| `count` | chaîne | vide | — | Total formaté par le site, par exemple « 448 » ou « environ 1 200 », pour une page sans pied de tableau. Laissez la valeur vide dans les listes dont le total figure déjà en bas. |
| `level` | chaîne | `site` | `site`, `install` | `install` signale une page commune à tous les sites. |
| `expressive` | booléen | faux | — | Ajoute un fond arrondi avec espacement intérieur, dégradé de la teinte primaire 50 avec une opacité de 16 (24 en thème sombre) vers le transparent. Reste sans effet sous 30rem. Un ancêtre peut l’activer avec `data-sf-style="expressive"` ou le désactiver avec `data-sf-style="strict"`. |
| `overflow` | chaîne | `more` | `more`, `wrap` | Quand l’espace manque, `more` transfère les actions de fin de ligne dans « Plus » selon `priority`. La priorité `1` est la plus élevée. Les actions épinglées, le bouton principal et les bascules activées restent visibles. `wrap` autorise plusieurs lignes. |
| `sticky` | booléen | faux | — | Fixe l’en-tête en haut du conteneur défilant le plus proche, ou de la fenêtre, avec un demi-pas au-dessus et au-dessous. Pendant le défilement, le relief apparaît et le chemin disparaît (état hôte `data-scrolled`). |
| `star` | booléen | faux | — | Absent : étoile masquée. `false` ou `off` : inactive. `true` ou `on` : active. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Description |
|:---|:---|:---|:---|:---|
| `template` | chaîne | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne | vide | — | Classes CSS à appliquer à l’élément rendu. |
| `root-style` | chaîne | vide | — | Styles à appliquer à l’élément rendu, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété en camelCase. Ainsi, `icon-start` correspond à `iconStart`. La propriété de l’attribut `template` se nomme `templateName`.

### Méthodes

Aucune méthode publique.

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes suivent le [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements de l’élément de base, consultez le [modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-header-page-toggle` | `{ on: boolean }` | Demande d’ajout aux favoris (`on`) ou de retrait (`off`). L’application peut annuler l’événement et définir elle-même `star`. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-header-page>`, contrat `smart.header-page`, version `1.12.0` |
| Distribution | Version `ui-da57c86bfa12` de SIMAI Framework. |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant a été documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider. |
| Avant le chargement du code | Un bloc réserve la place de l’en-tête. Le serveur ajoute `data-sf-skeleton="block"`. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Pas de rôle dédié pour les lecteurs d’écran. Le composant fournit son nom. `Tab` atteint l’étoile et les actions ; `Enter` ou Espace bascule l’étoile. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-page` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-page` |

## Voir aussi

- [Menu d’administration](/fr/sets/admin/admin-menu/) — navigation latérale de l’application.
- [Fil d’Ariane](/fr/smart/navigation/breadcrumbs/) — chemin à placer dans `path`.
- Recettes (en anglais) : [structure de l’administration](/fr/recipes/navigate/admin-frame/), [fiche](/fr/recipes/edit/record-card/), [tableau de bord à tuiles](/fr/recipes/notify/dashboard/), [rubrique vide](/fr/recipes/progress/empty-state/), [liste de fiches](/fr/recipes/find/resource-list/), [formulaire de paramètres](/fr/recipes/edit/settings-form/).
