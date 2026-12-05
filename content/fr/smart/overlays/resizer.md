---
title: "Redimensionnement"
description: "Redimensionnez un panneau en faisant glisser sa poignée ou au clavier. Un double-clic rétablit sa largeur initiale."
---

# Redimensionnement

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

La poignée au bord du panneau permet de régler sa largeur à la souris, au stylet, au toucher ou avec les flèches du clavier. Un double-clic rétablit la largeur initiale. Elle convient à une colonne de navigation, un panneau latéral ou une liste à côté d’une fiche détaillée.

## Exemple

:::example {id="smart-components/resizer/overview" label="Largeur du menu"}
:::

## Balisage

La poignée se place sur le bord intérieur de fin (`inline-end`) de son parent. Pour cibler un autre panneau, indiquez le sélecteur de l’ancêtre le plus proche dans `target`. La poignée applique `relative` à un panneau en `position: static`.

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="Largeur du menu"></sf-resizer>
</nav>
```

- `min` et `max` bornent la largeur. Ils acceptent toute unité CSS, y compris les jetons. Les pourcentages se rapportent au parent du panneau. Valeurs par défaut : `12rem` et `40rem`.
- `property` nomme la variable CSS où écrire la largeur. Sans cette variable, la poignée écrit dans `inline-size` sur le panneau.
- `step` définit le déplacement par flèche en pixels (16 par défaut). `Shift` le multiplie par quatre. La zone de saisie centrée sur le bord mesure 24 px, ou 44 px au toucher. Au repos, seule la fine bordure du panneau est visible. Un trait de 2 px apparaît après un bref survol, immédiatement pendant le déplacement ou au focus. Le focus clavier trace aussi l’anneau habituel autour de la poignée.

Si le panneau défile ou masque son contenu (`overflow` différent de `visible`, comme dans `.sf-workspace`), la poignée est placée hors de la zone de découpage au bord mesuré ; elle ne défile pas avec les lignes. Son niveau 7 (`z-index: 70`) se situe au-dessus du contenu positionné, par exemple la racine [du menu d’administration](/fr/sets/admin/admin-menu/) au niveau 6, et sous les panneaux flottants de la page.

## Variantes

### Bord

`edge="inline-start"` place la poignée sur le bord de début. La valeur par défaut est `inline-end`.

:::example {id="smart-components/resizer/edge" label="Poignée au bord de début du panneau"}
:::

### Replier le panneau

`collapsible` autorise le repli. Tirez au-delà du minimum d’une distance égale à la moitié de ce minimum : seuls la bordure, la poignée et le bouton « Afficher » restent visibles. Faites glisser en sens inverse ou activez le bouton pour rouvrir. `Enter` sur la poignée bascule entre le repli et la largeur précédente. Le panneau replié porte `data-folded` et masque son contenu. L’état est conservé avec la largeur. Un site qui gère ses préférences reçoit `width: 0` et fournit `value="0"`.

:::example {id="smart-components/resizer/collapsible" label="Panneau repliable"}
:::

## États

### Indisponible

`disabled` laisse la poignée visible et bloque le redimensionnement.

:::example {id="smart-components/resizer/state-disabled" label="Poignée désactivée"}
:::

## Comportement

### Langue

Le nom et l’aide de la poignée utilisent la langue du `[lang]` le plus proche, sinon celle du document, puis l’anglais par défaut. Les deux langues intégrées sont présentées ci-dessous :

| Langue | Nom | Infobulle | Valeur | Replié | Bouton |
|:---|:---|:---|:---|:---|:---|
| `ru` (traduction française) | Modifier la largeur | Faites glisser ou utilisez les flèches. Un double-clic rétablit la largeur. | 27 % | Replié | Afficher |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

Clés des libellés : `label`, `hint`, `value` (`{n}` représente la proportion), `folded` et `show`.

`SF.language.use('en')` change la langue. Une poignée déjà affichée met aussitôt ses libellés à jour, sans rechargement. Enregistrez une autre langue dans le dictionnaire commun :

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

Un nom défini explicitement par le site avec `label` est conservé. Voir [Langue de l’interface](/fr/guide/size-and-type/language/) pour la gestion de la langue de la page.

### Conservation de la largeur

Le composant lui-même n’envoie aucune donnée au serveur. Trois stratégies sont possibles :

1. Sans `storage-key` ni `value`, le panneau conserve sa largeur jusqu’au rechargement de la page.
2. Avec `storage-key`, la largeur est une [affichage personnalisé](/fr/guide/smart-components/view-preferences/) à la clé `sf-resizer/<storage-key>`, enregistrée dans le navigateur. Si le site a connecté les préférences du compte (`SF.Preferences.useHost`), il la conserve aussi sur le serveur. Un double-clic efface la préférence.
3. Un site gérant les préférences du compte sans `SF.Preferences.useHost` écoute `sf-resizer-resize`, enregistre la largeur sur `phase: 'end'` et `'reset'`, puis la fournit à `value` au prochain affichage. `value` a priorité sur la préférence du navigateur : le compte retrouve ainsi la même largeur sur plusieurs ordinateurs.

Choisissez une stratégie. Un site connecté à `SF.Preferences.useHost` renseigne seulement `storage-key` sur la poignée et place la valeur `sf-resizer/<storage-key>` dans le bloc `data-sf-preferences`. Sans préférence enregistrée, utilisez `null` (voir [Relier le stockage de l’hôte](/fr/guide/smart-components/view-preferences/#connecter-un-magasin-hôte)).

`sf-resizer-resize` fournit `{width, phase}` : `move` pendant le déplacement, `end` après le déplacement ou une commande clavier et `reset` après le rétablissement. Si la fenêtre a rétréci, la largeur enregistrée est ramenée dans les limites disponibles.

La poignée applique la largeur enregistrée à la première image après son enregistrement par le chargeur. Avant cela, le panneau utilise la largeur CSS par défaut. Sur une connexion lente, son bord peut donc bouger. Pour afficher directement la largeur personnalisée, un serveur qui la connaît l’écrit dans le balisage du panneau :

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

Sans serveur, la page peut définir la variable juste après `core.js`. `SF.Preferences` est déjà disponible ; la clé `sf-resizer/<storage-key>` contient la valeur sous la forme `{v: 1, width}`, en pixels :

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

Placez le script après le balisage du panneau.

### Quand la poignée disparaît

Le contenu voisin garde au moins `min`. Sur un écran étroit, la largeur du panneau est limitée en conséquence puis rétablie dès que la place revient. La poignée est masquée si l’espace commun est inférieur à 40rem (comme pour `.sf-workspace`) ou si la zone `.sf-workspace` utilise sa disposition étroite.

L’espace disponible est mesuré sur le bloc englobant le plus proche dont la largeur ne dépend pas de celle des panneaux. Les conteneurs qui épousent simplement leurs colonnes (`display: contents`, bloc en ligne, `float`, largeur `max-content` ou `fit-content`, élément flex sans croissance dimensionné par son contenu) sont ignorés au profit de leur parent. Un bloc avec `container-type` constitue lui-même cet espace. Ainsi, un menu d’administration à deux colonnes conserve ses poignées sur écran large. Dans un espace étroit ou sur téléphone, un seul panneau apparaît sans poignée. La largeur et le repli personnalisés sont conservés pour le retour à une disposition large.

### Transformer le panneau en colonne sur téléphone

Sur téléphone, le menu latéral passe généralement au-dessus du contenu et prend toute la largeur. Dans le CSS du projet, appliquez la largeur de la variable à partir de `md` et masquez la poignée sous `md`. L’utilitaire `hidden` sur `<sf-resizer>` n’a pas d’effet : le `display` du composant appartient à la couche des composants, prioritaire sur celle des utilitaires (voir [Utilitaires et composants](/fr/guide/utilities/utilities-and-components/)).

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### Redimensionner d’autres bords avec `SF.Resizer.attach`

Lorsque la poignée ne peut pas être un enfant du panneau, utilisez `SF.Resizer.attach(root, {handles, session})` pour lui associer le même comportement. Les colonnes des tableaux en sont un exemple. `handles` sélectionne les poignées dans `root`, y compris après un nouveau rendu. `session(handle)` décrit ce qui doit être redimensionné :

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

Tous les bords suivent les mêmes règles de déplacement, de clavier, de double-clic, de curseur et de valeur accessible.

## Accessibilité

- La poignée est un séparateur (`role="separator"`) présent dans le parcours `Tab` et relié au panneau (`aria-controls`). Elle lui attribue un `id` s’il en manque un.
- La valeur du séparateur indique, de 0 à 100, la position entre `min` et `max`. Le lecteur d’écran peut annoncer « Largeur du menu, 27 % » ou « Replié ».
- `label` fournit le nom accessible. Par défaut, la poignée utilise le libellé de redimensionnement dans la langue de la page (voir [Langue](#langue)).
- Les flèches déplacent le bord d’un pas dans la direction indiquée, y compris en écriture de droite à gauche. `Home` et `End` atteignent les limites.
- Avec `collapsible`, `Enter` replie le panneau ou rétablit sa largeur précédente. Sinon, il rétablit la largeur du CSS de la page. Un double-clic rétablit toujours la largeur du CSS. La barre d’espace est sans effet.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `min` | chaîne de caractères | `12rem` | — | Largeur minimale du panneau, par exemple `12rem` ou `50%`. |
| `max` | chaîne de caractères | `40rem` | — | Largeur maximale exprimée par une longueur CSS. |
| `property` | chaîne de caractères | vide | — | Variable CSS du panneau recevant la largeur. À défaut, elle est écrite dans inline-size. |
| `target` | chaîne de caractères | vide | — | Sélecteur de l’ancêtre le plus proche qui représente le panneau. À défaut, le parent est utilisé. |
| `edge` | chaîne de caractères | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | nombre | `16` | à partir de 1 | Déplacement en pixels par pression sur une flèche. Avec Maj, il est multiplié par quatre. |
| `storage-key` | chaîne de caractères | vide | — | Conserve la largeur et le repli dans le navigateur comme préférence `sf-resizer/<key>` (`SF.Preferences`). Un double-clic efface cette préférence. |
| `label` | chaîne de caractères | — | — | Nom accessible. Par défaut, utilise le libellé de redimensionnement dans la langue de la page. |
| `disabled` | oui/non | non | — | — |
| `collapsible` | oui/non | non | — | Permet de replier le panneau en dépassant `min` de la moitié de `min`. Entrée replie le panneau ou rétablit sa largeur précédente. Le bouton « Afficher » le rouvre également. Désactivé par défaut. |
| `value` | nombre | — | — | Largeur en pixels fournie par l’hôte depuis les préférences du compte. Elle a priorité sur celle du navigateur. Avec `collapsible`, `0` représente un panneau replié. |
| `aria-label` | chaîne de caractères | vide | — | — |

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
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### Préférences d’affichage

Clé `sf-resizer/<storage-key>`, version de format `v: 1`. Dans la colonne « Premier rendu », « oui » indique que le serveur peut placer le champ dans le bloc `data-sf-preferences` de la page.

| Champ | Type | Écriture | Premier rendu | Contenu attendu |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | oui | Largeur définie par l’utilisateur, en pixels CSS. À l’application, elle est limitée par `min` et `max`. |
| `folded` | `boolean` | `sf-resizer` | non | Panneau replié (`collapsible`). `width` est sa largeur à la réouverture. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-resizer>`, contrat `smart.resizer`, version `1.5.2` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant fonctionne dans Studio. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Annoncé comme un séparateur. Fournissez un libellé ou `aria-label`. Commandes clavier : `←`, `→`, `Home`, `End`, `PageUp`, `PageDown` et `Enter`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/resizer` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-resizer` |

## Voir aussi

- [Glisser-déposer](/fr/smart/editor/sortable/)
- [Présentation des données](/fr/sets/view/table/)
