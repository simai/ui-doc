---
title: "Actions groupées"
description: "Barre d’actions pour une sélection : compteur, actions groupées, sélection de tous les résultats, confirmation des opérations à risque et bilan."
---

# Actions groupées

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

La barre apparaît dès qu’un élément de la liste est sélectionné. Elle indique le nombre d’éléments sélectionnés, affiche jusqu’à trois actions sous forme de boutons, regroupe les autres dans « ⋯ » et propose une croix pour effacer la sélection. Elle convient aux tableaux, aux cartes, aux albums, aux arbres et aux listes simples. La liste conserve la sélection et exécute les actions. La barre présente la sélection, demande confirmation avant les opérations à risque et annonce le résultat.

## Exemple

Sélectionnez plusieurs commandes et choisissez une action. La notification permet d’annuler l’archivage. L’action « Supprimer » du menu « ⋯ » demande d’abord confirmation. Consultez l’onglet JavaScript pour voir le code.

:::example {id="smart-components/bulk-actions/overview" label="Commandes : sélection et actions" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## Balisage

Placez la barre après la liste et transmettez-lui le nombre d’éléments sélectionnés :

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` indique le nombre d’éléments sélectionnés. Avec `0`, la barre disparaît. La liste actualise la valeur à chaque changement de sélection.
- `page-count` indique le nombre de lignes affichées et `total` le nombre total de résultats du filtre. Si toute la page est sélectionnée et que le filtre renvoie d’autres résultats, la barre propose par exemple « Sélectionner les 240 éléments ».
- `count-text` remplace le compteur standard par un texte personnalisé, par exemple « 3 éléments sélectionnés · 48 avec leurs descendants ».
- `actions` définit les actions. Renseignez cette propriété en JavaScript ou dans un bloc de paramètres `<script type="application/json" data-sf-settings>` :

```js
bar.actions = [
  {id: 'publish', text: 'Publier', icon: 'public', 'done-text': 'Publié'},
  {id: 'archive', text: 'Archiver', icon: 'archive', undo: true},
  {id: 'delete', text: 'Supprimer', icon: 'delete', status: 'danger'},
];
```

| Champ de l’action | Rôle |
|:---|:---|
| `id`, `text`, `icon` | Identifiant repris dans les événements, libellé et icône de l’action. Sur téléphone, le bouton affiche l’icône. Une action sans icône passe dans le menu « ⋯ ». |
| `status: 'danger'` | Une action à risque apparaît toujours en rouge, en fin de menu « ⋯ ». Elle demande confirmation, par exemple « Supprimer 2 éléments ? », et précise que l’opération est irréversible. |
| `confirm` | Confirmation avant l’action. `true` utilise le texte de la barre. Pour personnaliser la question, fournissez un objet avec `question`, `accept-text` et `consequence`. `false` désactive la confirmation pour une action à risque. |
| `undo: true` | Une action réversible s’exécute immédiatement. La notification propose « Annuler ». |
| `done-text` | Texte du résultat, par exemple « Éléments supprimés : 5 ». À défaut, la barre affiche « Terminé : 5 ». |
| `long` | `true` exécute l’action en arrière-plan. `false` la suit dans la barre, quel que soit le nombre d’éléments. |
| `min`, `max`, `reason` | L’action est disponible uniquement pour le nombre d’éléments sélectionnés indiqué. Une infobulle en précise la raison. |
| `disabled` | L’action est indisponible, mais peut recevoir le focus. |
| `priority` | Priorité des boutons. Les valeurs les plus faibles passent en premier et `pin` place toujours l’action en tête. Une action à risque reste dans le menu « ⋯ ». |

## Variantes

### Position

`place` • valeur par défaut : `dock` • [référence](#attributs)

| Valeur | Quand l’utiliser |
|:---|:---|
| `dock` | Sous la liste, sur toute sa largeur. Lors du défilement, la barre reste au bas de la zone visible. |
| `top` | À la place de la barre d’outils au-dessus de la liste, dans le conteneur principal. |
| `float` | Au centre du bord inférieur de la fenêtre, pour les galeries et les cartes dépourvues de ligne sous la liste. |
| `inline` | Sur une ligne normale dans le flux de la page. |

La liste place l’élément après elle pour `dock` et `inline`, et avant elle pour `top`.

:::example {id="smart-components/bulk-actions/place" label="Au-dessus de la liste, en dessous et dans le flux"}
:::

### Taille

`size` • valeur par défaut : `1` • [référence](#attributs)

`size` définit la taille des boutons et du compteur : `1/2`, `1` ou `2`. Sans cet attribut, la barre reprend la taille de son ancêtre dimensionné le plus proche, généralement la liste. Sa hauteur correspond à celle du bouton, augmentée de 4 px de chaque côté, en haut et en bas.

:::example {id="smart-components/bulk-actions/sizes" label="Trois tailles"}
:::

## États

### Tous les résultats du filtre

`all-selected` • [référence](#attributs)

Lorsque toute la page est sélectionnée (`count` égale `page-count`) et que `total` est supérieur, la barre propose « Sélectionner les 240 éléments ». Sur téléphone, cette commande passe dans « ⋯ » si elle ne tient pas sur une ligne. L’activation annonce la sélection des 240 éléments et définit `all-selected`. L’événement d’action suivant indique `scope: 'all'`. « Cette page uniquement (12) » limite de nouveau la sélection aux lignes affichées, comme toute modification de la sélection. Au-delà de 100 enregistrements, l’action s’exécute en arrière-plan. La barre le signale brièvement, puis une notification en affiche le résultat.

:::example {id="smart-components/bulk-actions/all" label="Sélectionner tout 240" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### Avancement et résultat

`progress()`, `result()` • [référence](#méthodes)

Pour une opération courte, `progress({done, total})` indique la progression dans la barre, par exemple « En cours : 4 sur 12 ». Les actions restent indisponibles jusqu’au résultat, transmis par `result({id, ok, failed})`. En cas de succès, le bilan remplace le compteur pendant quatre secondes (« Éléments supprimés : 5 »). En cas d’échec partiel, la barre affiche par exemple « 10 sur 12 terminés · 2 échecs ». « En savoir plus » ouvre la liste des échecs et de leurs causes. « Réessayer pour 2 » relance l’action pour les deux éléments concernés, qui restent sélectionnés dans la liste.

:::example {id="smart-components/bulk-actions/result" label="Publication avec deux pages en échec" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## Comportement

### Événement d’action

Quand l’utilisateur choisit une action et la confirme si nécessaire, `sf-bulk-actions-action` est émis avec `{id, scope, count, long}`. `scope` vaut `selection` pour les éléments sélectionnés ou `all` pour tous les résultats du filtre. `long` indique une exécution en arrière-plan. La liste exécute l’action et répond avec `result()` :

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

Annuler l’événement (`preventDefault()`) refuse l’action. La notification d’une action réversible ne s’affiche alors pas.

### Où consulter le résultat

- **Action rapide.** Le résultat remplace le compteur de sélection dans la barre.
- **Action longue** (plus de 100 éléments ou `long: true`). Elle s’exécute en arrière-plan. Une notification affiche le résultat. En cas d’erreur, elle reste visible jusqu’à sa fermeture et propose « En savoir plus ». Utilisez [Suivi d’une opération](/fr/smart/feedback/progress-run/) pour suivre la progression : `progress()` refuse les opérations portant sur plus de 100 éléments.
- **Action réversible.** Une seule notification annonce le succès et propose « Annuler ». Ce bouton émet `sf-bulk-actions-undo` pour que la liste rétablisse les éléments.
- **Échec.** Toute action qui échoue transmet via `SF.notify` un événement `sf-notification` avec `source: 'sf-bulk-actions'`. Le centre de notifications du produit enregistre l’échec.

### Effacer la sélection

La croix et `Escape` émettent `sf-bulk-actions-clear` avec `reason` (`button`, `escape` ou `api`). La liste efface sa sélection et définit `count="0"`. `Escape` fonctionne tant que le focus se trouve dans la liste ou la barre et qu’aucun menu, aucune fenêtre et aucun champ de saisie ne le retient. Appelez `clear()` pour obtenir le même résultat par programmation.

### Apparence

Variables publiques : `--sf-bulk-actions-background`, `--sf-bulk-actions-border-color`, `--sf-bulk-actions-color`, `--sf-bulk-actions-gap` et `--sf-bulk-actions-radius`.

## Accessibilité

- La barre constitue une région (`role="region"`) nommée « Actions sur les éléments sélectionnés ». Personnalisez ce nom avec `label`.
- L’ordre de tabulation (`Tab`) suit l’affichage : sélection de tous les éléments, actions, menu « ⋯ », puis croix. `Enter` et Espace activent le bouton.
- Cocher une ligne conserve le focus dans la liste. À sa fermeture, le dialogue rend le focus à l’élément qui l’a ouvert, et le menu le rend au bouton « ⋯ ».
- Une fois la sélection stabilisée, le lecteur d’écran annonce sans interrompre la lecture le nombre d’éléments sélectionnés, la sélection des 240 éléments ou l’effacement de la sélection, puis la progression et le résultat.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `count` | nombre entier | `0` | à partir de 0 | Nombre d’éléments sélectionnés. La valeur 0 masque la barre. Sa région d’annonce reste présente pour signaler que la sélection a été effacée. L’application conserve la sélection et met cette valeur à jour à chaque changement. |
| `page-count` | nombre entier | `0` | à partir de 0 | Nombre de lignes affichées sur la page. Lorsque `count` atteint ce nombre et que `total` est supérieur, la barre propose de sélectionner les N résultats. La valeur 0 signifie que le nombre est inconnu et masque la proposition. |
| `total` | nombre | — | à partir de 0 | Nombre total de résultats du filtre. Une valeur absente ou égale à 0 signifie « inconnu », notamment en cas de pagination par curseur. La sélection de tous les résultats n’est alors pas proposée. |
| `all-selected` | oui/non | non | — | Tous les éléments qui correspondent au filtre sont sélectionnés. Le compteur affiche « Les 240 éléments sont sélectionnés », l’option devient « Cette page uniquement (12) » et l’action utilise `scope: all`. En mode `row`, « Annuler la sélection » désélectionne tous les éléments. La barre active l’état avec « Sélectionner les N éléments » et le désactive avec « Cette page uniquement », quand la sélection est annulée ou quand `count` cesse de correspondre à `page-count`. |
| `count-text` | chaîne de caractères | vide | — | Texte personnalisé du compteur, par exemple « 3 éléments sélectionnés · 48 avec leurs descendants » dans un arbre. La valeur vide utilise le texte de la barre. |
| `place` | chaîne de caractères | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` occupe toute la largeur sous la liste et reste fixée en bas pendant le défilement. `top` remplace la barre d’outils dans le conteneur principal. `float` centre la barre au bas de la fenêtre. `inline` l’insère sur une ligne dans le flux normal. `row` occupe une ligne distincte sous la ligne des vues, de même hauteur et avec son propre fond. Le bouton de fermeture figure en premier, les actions suivent le compteur et l’option de sélection reste visible. Pendant le défilement, la barre reste fixée sous l’en-tête de l’application et le résultat apparaît dans une notification. Placez l’élément après la liste pour `dock` et `inline`, avant pour `top` et sous la ligne des vues de l’en-tête de liste ou juste avant la liste pour `row`. |
| `size` | chaîne de caractères | `1` | `1/2`, `1`, `2` | Taille des boutons et du compteur. La hauteur de la barre comprend le contrôle de cette taille et `space-1/4` en haut et en bas, soit 42 px pour `1/2` et 50 px pour `1`. Sans valeur explicite, elle reprend la taille de l’ancêtre dimensionné le plus proche (la liste qui héberge la barre), ou `1` à défaut. |
| `label` | chaîne de caractères | — | — | Nom de la région. À défaut : « Actions sur les éléments sélectionnés ». |
| `actions` | liste | `[]` | — | Actions disponibles pour la sélection. Selon l’espace disponible, jusqu’à trois boutons affichent un libellé et une bordure. Sur téléphone, un seul bouton à icône reste visible. Les autres actions se trouvent dans « ⋯ », le menu partagé de la page (`SF.menu.open`). L’action à risque vient toujours à la fin du menu. |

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
| `progress(args: object)` | objet | Progression d’une opération courte dans la barre : « En cours : 4 sur 12 » (ou « &lt;texte&gt; : 4 / 12 ») au-dessus de la barre de progression. Les actions restent désactivées tant que `done` n’a pas atteint `total` et que `result()` n’est pas arrivé. Au-delà de 100 éléments, l’appel est refusé avec `{reason: long}`. L’action se déroule alors en arrière-plan, son résultat apparaît dans une notification et `sf-progress-run` de l’application affiche sa progression. Sans `total`, l’appel est refusé avec `{reason: invalid}`. |
| `result(args: object)` | objet | Résultat de l’action avec la liste des échecs dans `[{id, text, reason}]`. Pour une action rapide réussie, le bilan remplace le compteur pendant quatre secondes, même si la sélection se vide entre-temps. Il utilise `done-text` de l’action (« Éléments supprimés : 5 ») ou la formule par défaut (« Terminé : 5 »). En cas d’échec partiel, la barre indique les réussites et les échecs, avec « En savoir plus » pour ouvrir la liste et « Réessayer pour 2 » pour relancer les éléments concernés. L’application conserve ces éléments dans la sélection. Le bilan disparaît quand celle-ci change. Pour une action longue (`long` dans l’événement d’action), une notification affiche le résultat. Une erreur reste visible avec « En savoir plus ». Le centre de notifications enregistre tous les échecs : entrée `sf-notification` de `SF.notify` avec `source` `sf-bulk-actions`. Une erreur d’action rapide reste dans la barre, sans seconde notification. Le succès d’une action réversible a déjà été annoncé par la notification « Annuler ». |
| `clear()` | objet | Émet `clear` avec `{reason: api}`, comme la croix de fermeture. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | L’utilisateur a choisi et, si nécessaire, confirmé une action. L’application l’exécute sur la sélection ou sur tous les résultats du filtre et communique le résultat avec `result()`. Annuler l’événement refuse l’action et supprime la notification prévue pour une action réversible. |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | L’utilisateur a choisi « Annuler » dans la notification. L’application restaure les éléments. |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | L’utilisateur a sélectionné les N résultats du filtre. `all-selected` est activé. |
| `sf-bulk-actions-select-page` | `{ count: number }` | L’utilisateur a choisi « Cette page uniquement ». La sélection porte de nouveau sur les éléments affichés et `all-selected` est désactivé. |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | L’utilisateur a activé la croix ou appuyé sur Échap, ou la page a appelé `clear()`. L’application efface la sélection et attribue 0 à `count`. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-bulk-actions>`, contrat `smart.bulk-actions`, version `1.4.1` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Accessibilité | Les lecteurs d’écran annoncent une région de la page. Fournissez un libellé ou `aria-label`. Tab atteint le composant, chacune de ses actions, le menu « ⋯ » et la croix. Entrée et Espace activent le bouton. Échap efface la sélection depuis la barre ou la liste, sauf si un menu, une fenêtre ou un champ de saisie retient le focus. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## Voir aussi

- [Liste](/fr/smart/content/list/) — lignes que l’utilisateur peut sélectionner.
- [Pagination](/fr/smart/navigation/pagination/) — pages entre lesquelles se répartit la sélection.
- [Confirmation](/fr/smart/actions/confirm/) — demande de confirmation avant une action.
- [Suivi d’une opération](/fr/smart/feedback/progress-run/) — suivi d’une action longue en arrière-plan.
