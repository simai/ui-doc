---
title: "Fragment de page distant"
description: "Charge un fragment HTML depuis une URL, immédiatement ou à l’approche de la zone visible. Un contenu provisoire s’affiche pendant le chargement et un bouton permet de réessayer en cas d’erreur."
---

# Fragment de page distant

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

Utilisez ce composant pour afficher du contenu que votre serveur fournit séparément : un bloc d’actualités, une liste générée côté serveur ou un pied de page à charger au défilement.

## Exemple

:::example {id="smart-components/include/overview" label="Actualités"}
:::

Le premier bloc charge des actualités depuis une URL. Le second charge un fragment contenant des composants, qui s’initialisent automatiquement.

## Balisage

Seule l’URL du fragment est nécessaire.

```html
<sf-include src="/parts/news/"></sf-include>
```

`src` indique l’adresse du fragment. Une adresse relative est résolue par rapport à la page, comme pour un lien. Modifier `src` remplace le fragment. Si `src` est vide, le composant conserve le contenu provisoire sans envoyer de requête. Placez votre propre contenu provisoire dans le slot `placeholder`.

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>Chargement des actualités…</p></div>
</sf-include>
```

## États

### Chargement

`lines` • valeur par défaut : `3` • [référence](#attributs)

Pendant le chargement, le composant affiche un [squelette de chargement](/fr/smart/feedback/skeleton/). `lines` règle le nombre de lignes de 1 à 20 (3 par défaut). La dernière est plus courte. Sans URL, le squelette reste affiché. Le contenu du slot `placeholder` le remplace.

Le contenu provisoire réapparaît à chaque chargement. Si vous connaissez la hauteur du fragment, réservez-la avec `--sf-include-min-block-size` pour éviter que la page ne se décale à son arrivée.

:::example {id="smart-components/include/state-loading" label="Squelette de quatre lignes"}
:::

### Erreur

En cas de panne réseau, de refus CORS ou de statut HTTP hors de l’intervalle 200–299, une ligne affiche une icône, un message d’échec et un bouton « Réessayer » qui appelle `refresh()`.

:::example {id="smart-components/include/state-error" label="Échec de la requête"}
:::

## Comportement

### Déclenchement du chargement

`load` détermine à quel moment envoyer la requête.

- `now` (par défaut) : dès l’insertion du composant dans la page.
- `view` : une seule fois, lorsque le bloc se trouve à moins de 200 px de la zone visible. Si le navigateur ne gère pas la détection de visibilité, le chargement commence immédiatement.

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### Contenu inséré

La réponse est lue comme du texte et insérée sous forme de HTML. Pour un document complet, seul `<body>` est utilisé.

- **Les scripts ne s’exécutent pas.** Le composant retire le code de `<script>`, les gestionnaires tels que `onclick` et les URL `javascript:`. Il conserve les paramètres JSON (`<script type="application/json" data-sf-settings>`) que lisent les composants du fragment. Implémentez les interactions dans ces composants.
- **Les composants s’initialisent automatiquement.** Les composants Smart, les composants à base de classes et les utilitaires du fragment sont chargés et rendus comme dans le reste de la page.
- **Utilisez une source de confiance.** Le fragment est conçu pour le HTML fourni par votre site. Pour du contenu de provenance inconnue, utilisez [`SF.sanitizeHtml`](/fr/guide/functions/text/sanitize-html/) pour l’assainir.

### Requête

Le composant effectue une requête `fetch(src)` avec `credentials: 'same-origin'` et l’en-tête `Accept: text/html`. Les cookies de la page sont transmis pour la même origine. Une autre origine doit autoriser la requête par CORS et ne reçoit aucun cookie. Une seule requête est active : modifier `src`, appeler `refresh()` ou retirer l’élément annule la précédente. Le serveur contrôle l’accès au fragment en renvoyant le HTML ou un statut de refus.

### Réessayer

`refresh()` recharge le fragment et renvoie une promesse. Le résultat vaut `{outcome: 'applied'}` en cas de réussite, `{outcome: 'refused', reason}` avec comme motif `no-src`, `network` ou `http` en cas d’échec, ou `{outcome: 'cancelled'}` si un nouveau chargement prend le relais ou si l’élément est retiré. Pour le déclencher avec un bouton sans écrire de JavaScript, utilisez `data-sf-action="<id>.refresh"`.

### Événements

- `sf-include-loaded` — `{src, status}`. Le fragment vient d’être inséré. Le gestionnaire peut le rechercher dans l’élément.
- `sf-include-load-failed` — `{src, status, reason}`. `reason` vaut `network` (`status` vaut `null`) ou `http` (`status` contient le statut HTTP).

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('Échec du chargement des actualités', event.detail.status);
});
```

## Accessibilité

- Pendant le chargement, la zone porte `aria-busy="true"`.
- Le message d’erreur figure dans une zone de statut dont le lecteur d’écran annonce les mises à jour à la prochaine pause.
- Si le bouton « Réessayer » avait le focus, celui-ci reste dans le composant pendant la nouvelle tentative.
- Les titres et points de repère du fragment prolongent la structure du document, car le HTML est inséré directement dans la page.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `src` | chaîne de caractères | vide | — | URL d’un fragment fourni au format HTML par le serveur. Une autre origine doit autoriser la requête par CORS. Changer d’URL lance un nouveau chargement. Une URL vide conserve le contenu provisoire sans émettre de requête. |
| `load` | chaîne de caractères | `now` | `now`, `view` | Moment du chargement : `now` dès l’insertion dans la page ; `view` une seule fois, à moins de 200 px de la zone visible (avec IntersectionObserver, ou immédiatement à défaut). |
| `lines` | entier | `3` | de 1 à 20 | Nombre de lignes du squelette affiché pendant le chargement, sauf si la page fournit son propre contenu provisoire. |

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
| `refresh()` | objet | Recharge `src` immédiatement, quelle que soit la valeur de `load`. Renvoie `applied` en cas de réussite, `refused {reason: no-src \| network \| http}` si l’adresse manque ou si le chargement échoue, et `cancelled` si une autre requête le remplace (nouveau `src` ou nouvel appel à `refresh`) ou si l’élément est retiré. Le bouton « Réessayer » appelle cette méthode. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-include-loaded` | `{ src: string, status: number }` | Émis après l’insertion du fragment. `src` contient l’adresse telle qu’elle a été fournie et `status` le statut HTTP. Le gestionnaire peut accéder au contenu inséré dans l’élément. |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | Échec du chargement. `reason` vaut `network` en cas de panne réseau ou de refus CORS (`status` vaut alors `null`), ou `http` pour une réponse HTTP hors de l’intervalle 200–299 (`status` contient le statut). Le composant affiche le message d’erreur et le bouton « Réessayer ». |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-include>`, contrat `smart.include`, version `1.2.4` |
| Distribution | version `ui-da57c86bfa12` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Pendant le chargement du code, un bloc provisoire occupe la place du composant (le serveur émet `data-sf-skeleton="block"`). Ensuite, le composant affiche son propre contenu provisoire le temps de recevoir les données. Voir [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code). |
| Accessibilité | Aucun rôle spécifique. Le composant définit son nom accessible. En cas d’erreur, `Tab` atteint le bouton « Réessayer » et `Enter` ou `Espace` l’active. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/include` |
| Convention de nommage des classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-include` |

## Voir aussi

- [Squelette de chargement](/fr/smart/feedback/skeleton/) — contenu provisoire par défaut.
- [Type d’animation](/fr/utilities/animation/animation-type/) — apparition progressive d’un bloc à son entrée dans la zone visible.
