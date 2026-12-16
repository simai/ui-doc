---
title: "Conversion de texte, modifications et historique"
description: "Comment convertir un Document en Markdown et Editor.js et inversement, le modifier par des opérations pures et annuler les modifications."
---

# Conversion de texte, modifications et historique

[Editor.js](https://editorjs.io) est un éditeur de blocs tiers et open source ;
il ne fait pas partie de SIMAI Framework. `fromEditorJs` et `toEditorJs`
convertissent son format JSON en composition SIMAI et inversement.

Le Document d’une composition peut être obtenu à partir de Markdown ou de la
sortie d’Editor.js et réécrit dans ces formats, modifié par des opérations pures,
et ses modifications peuvent être annulées. Ces parties se trouvent dans la
distribution `ui` à côté du module principal (`distr/core/js/composition/`),
chacune dans son propre module ESM ; elles ne figurent pas dans `SF.Composition`
et se chargent par leur adresse :

| Module | Contenu |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown` : Markdown vers Document et inversement |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs` : sortie d’Editor.js vers Document et inversement |
| `operations.mjs` | opérations de modification et session `createSession` |
| `history.mjs` | historique des modifications `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## Pertes

Aucune conversion ne perd de données en silence. Chacune renvoie
`{value, losses}` : `value` est le résultat, `losses` la liste de ce que l’autre
côté ne peut pas enregistrer. Une perte est `{code, path, what}`, où `path` est
l’emplacement dans le Document (`$.root.slots.default[2]`) :

| `code` | Quand |
|:---|:---|
| `not_expressible` | l’autre côté n’a pas de place pour cela : identifiants de blocs, mise en forme, type sans écriture dans ce format |
| `form_normalized` | la source a écrit la même chose autrement (liste avec `*`, ligne vide en trop) ; à l’écriture, une seule forme sera utilisée |
| `docara_alert_title_required` | `content.alert` sans titre : Docara exige un titre, la conversion ne l’invente pas |
| `foreign_hash_mismatch` | l’empreinte d’un bloc `content.foreign` ne correspond pas à sa source ; un tel bloc n’est pas écrit |

## Markdown

`fromMarkdown(text, {id})` lit le Markdown au format Docara : CommonMark avec
les tableaux et le barré de GFM et les directives Docara (`:::alert {type=warning}`,
`:kbd[K]`). `toMarkdown(document, {ids})` réécrit un Document ou un seul nœud
(un champ de texte). Les deux fonctions sont asynchrones.

```js
const {value: document, losses} = await fromMarkdown(
  '# Actualités\n\nPremier *paragraphe* avec un [lien](https://example.com).\n\n* élément\n* deuxième\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# Actualités\n\nPremier *paragraphe* avec un [lien](https://example.com).\n\n- élément\n- deuxième\n'
```

Markdown est une projection du Document, et non un format d’échange : les
identifiants de blocs n’y sont pas écrits (perte `not_expressible`), et
`{ids: true}` ne les écrit que pour les blocs-directives (`{#id}`). Les noms
Docara sont traduits en noms SIMAI Framework : pour `content.alert`,
`type` ↔ `status`, `variant` ↔ `appearance`, `clear` sans statut,
`danger` ↔ `error`, premier titre ↔ `data.title`.

Un bloc Markdown que le Document ne peut pas conserver exactement est enregistré
comme `content.foreign` avec ses propres octets. Ainsi, un texte revenu de
`fromMarkdown` sans perte `form_normalized` est réécrit avec les mêmes octets.

## Editor.js

`fromEditorJs(output, {id})` accepte la sortie d’Editor.js (`{blocks}`),
`toEditorJs(document)` la renvoie. Les deux fonctions sont asynchrones.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'Bonjour, <b>le monde</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'Acheter', checked: true}]}},
]}, {id: 'post'});
// p1 : content.paragraph, x1 : content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// les deux blocs sont revenus tels qu’ils étaient arrivés, avec les mêmes id
```

- Les outils standard (`paragraph`, `header`, `list`, `quote`, `code`,
  `delimiter`, `table`, `image`, `warning`, `raw`) deviennent des types de
  contenu.
- Un nœud du Document part vers un outil standard uniquement si celui-ci le
  renvoie sans modification, identifiant compris. Sinon, il part vers l’outil
  `sf-<type>` (le type sans `content.`), dont les données sont le nœud lui-même.
  Ainsi, le chemin Document → Editor.js → Document renvoie la même chose.
- Tout autre bloc Editor.js est conservé comme `content.foreign` et renvoyé
  avec la même valeur.
- Dans le texte d’un bloc, sont reconnus `b`, `strong`, `i`, `em`, `s`, `strike`,
  `del`, `code`, `a href`, `br` et les entités HTML. Une autre balise garde son
  texte et figure dans les pertes.

## Bloc étranger `content.foreign`

`content.foreign` conserve ce que la conversion ne peut pas analyser :
`data.source` indique l’origine du bloc (`markdown`, `editorjs`), `data.raw` la
source sous forme de chaîne, `data.hash` son empreinte (`sha256:…`). Le bloc
n’est réécrit que tant que l’empreinte correspond à `raw` ; un bloc modifié
n’est pas écrit et figure dans les pertes comme `foreign_hash_mismatch`. Un
bloc d’une autre source part vers Editor.js avec l’outil `sf-foreign`.

Dans l’éditeur, un bloc étranger est un îlot : il se déplace, se copie et se
supprime en entier, sans curseur ni mise en forme à l’intérieur.

## Opérations de modification

`operations.mjs` modifie le Document par des fonctions pures. L’état de
l’éditeur est `{document, selection}`, où `selection` est `{block, text}` : le
bloc sélectionné et la position du curseur dans le champ de texte
(`{id, key, offset}`). Une opération reçoit l’état et renvoie le nouveau,
`{ok: true, state}`, ou un refus `{ok: false, reason}` ; l’ancien état n’est
jamais modifié.

| Opération | Ce qu’elle fait |
|:---|:---|
| `select(state, id, key, offset)` | sélectionne un bloc ou place le curseur dans un champ |
| `setText(state, id, key, content)` | remplace le texte d’un champ |
| `insertBreak(state, id, key, offset)` | saut de ligne dans le texte |
| `toggleMark(state, id, key, start, end, mark)` | active ou désactive une marque de texte (`strong`, `em`, …) |
| `setLink(state, id, key, start, end, href)` | ajoute ou retire un lien |
| `splitBlock(state, id, offset)` | divise un bloc de texte à la position du curseur |
| `joinBack(state, id)` | fusionne le bloc avec le précédent |
| `setBlockType(state, id, type, {level})` | transforme un paragraphe en titre et inversement |
| `insertNode(state, node, place)` | insère un nœud |
| `removeNode(state, id)` | supprime un nœud |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | déplace un nœud vers un autre emplacement ou vers une position voisine |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | copie, coupe et colle des nœuds |
| `duplicateNode(state, id)` | duplique un nœud juste à côté |

Le dernier argument facultatif de chaque opération est le contexte : `registry`
(registre des types, par défaut les types intégrés), `lockOf(id)` et
`placeLock(parentId)` (nœud et emplacement que la personne ne peut pas
modifier), `idPrefix` (début des nouveaux identifiants). Les motifs de refus,
avec leur explication, se trouvent dans `REFUSALS` : `place` (l’emplacement
n’accepte pas le type ou est plein), `required` (l’emplacement passerait sous le
minimum), `island` (un îlot ne se modifie qu’en entier), `would-lose` (le bloc
contient plus que son texte : supprimez-le explicitement), `edge`, `first`,
`empty` et d’autres.

## Session et historique

`createSession({document, selection, context, history})` relie l’état, un seul
historique et les opérations. `session.apply(nom, ...arguments)` exécute une
opération avec le contexte de la session et enregistre une étape d’historique
avant la modification ; un refus ne change rien. `undo()` et `redo()` rétablissent
l’état précédent en entier, avec les mêmes nœuds et identifiants.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'Nouveau texte.'}]);
session.apply('removeNode', 'm1');
session.undo();            // le titre est revenu
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'} : impossible de monter plus haut
```

L’historique de `history.mjs` est commun à la saisie de texte et à la structure :

- une modification de structure ou de format est une étape ;
- la saisie dans un même champ forme une étape par série : une nouvelle étape
  commence quand le champ change ou après une pause (`pause`, par défaut
  `TYPING_PAUSE`, 800 ms) ; `undo` et `redo` terminent la série ;
- au plus `depth` étapes sont conservées (par défaut `HISTORY_DEPTH`).

`createHistory({depth, pause})` renvoie un historique avec les méthodes
`record(state, {group})`, `undo(current)`, `redo(current)`, `amend(state)` (deux
modifications de la personne en une seule étape), `endRun()`, `clear()` et les
propriétés `canUndo`, `canRedo`. Un historique propre n’est nécessaire que si
l’éditeur n’utilise pas `createSession`.

## Voir aussi

- [API de construction et de rendu](/fr/guide/layouts/reference/api/) : `validate`, `normalize`, `render`.
- [Texte structuré](/fr/guide/layouts/content-and-data/structured-text/) : comment le texte est organisé dans un Document.
- [Déplacer et insérer des blocs](/fr/guide/layouts/editor/moving-blocks/) : les mêmes opérations dans l’éditeur.
