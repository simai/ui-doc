---
title: "Conversão de texto, edições e histórico"
description: "Como converter um Document para Markdown e Editor.js e de volta, editá-lo com operações puras e desfazer edições."
---

# Conversão de texto, edições e histórico

O [Editor.js](https://editorjs.io) é um editor de blocos de terceiros de código aberto e não faz parte do SIMAI Framework. `fromEditorJs` e `toEditorJs` convertem seu formato JSON em uma composição SIMAI e de volta.

Um Document de composição pode ser obtido a partir de Markdown ou da saída do Editor.js e gravado de volta, editado com operações puras e ter as edições desfeitas. Essas partes ficam na distribuição `ui`, ao lado do módulo principal (`distr/core/js/composition/`), cada uma como um módulo ESM próprio; elas não estão em `SF.Composition` e são importadas pelo endereço:

| Módulo | O que contém |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown`: Markdown para Document e de volta |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs`: saída do Editor.js para Document e de volta |
| `operations.mjs` | Operações de edição e a sessão `createSession` |
| `history.mjs` | Histórico de edições `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## Perdas

Nenhuma conversão perde dados silenciosamente. Cada uma retorna `{value, losses}`: `value` é o resultado, e `losses` é a lista do que o outro lado não consegue gravar. Uma perda é `{code, path, what}`, em que `path` é a posição no Document (`$.root.slots.default[2]`):

| `code` | Quando |
|:---|:---|
| `not_expressible` | O outro lado não tem lugar para isso: identificadores de blocos, aparência, um tipo sem representação nesse formato |
| `form_normalized` | A origem gravou o mesmo de outra forma (lista com `*`, linha vazia extra); na gravação haverá uma única forma |
| `docara_alert_title_required` | `content.alert` sem título: o Docara exige um título, e a conversão não o inventa |
| `foreign_hash_mismatch` | A impressão digital de um bloco `content.foreign` não corresponde à origem; esse bloco não é gravado |

## Markdown

`fromMarkdown(text, {id})` lê Markdown no formato Docara: CommonMark com tabelas e tachado do GFM e diretivas Docara (`:::alert {type=warning}`, `:kbd[K]`). `toMarkdown(document, {ids})` imprime de volta um Document ou um nó (um campo de texto). Ambas as funções são assíncronas.

```js
const {value: document, losses} = await fromMarkdown(
  '# Notícias\n\nPrimeiro *parágrafo* com [link](https://example.com).\n\n* item\n* segundo\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# Notícias\n\nPrimeiro *parágrafo* com [link](https://example.com).\n\n- item\n- segundo\n'
```

O Markdown é uma projeção do Document, não um formato de troca: os identificadores de blocos não são gravados nele (perda `not_expressible`), e `{ids: true}` os grava apenas em blocos de diretiva (`{#id}`). Os nomes do Docara são convertidos em nomes do SIMAI Framework: em `content.alert`, `type` ↔ `status`, `variant` ↔ `appearance`, `clear` é sem status, `danger` ↔ `error`, o primeiro título ↔ `data.title`.

Um bloco Markdown que o Document não consegue guardar com exatidão é mantido como `content.foreign` com seus próprios bytes. Por isso, um texto que voltou de `fromMarkdown` sem a perda `form_normalized` é impresso de volta com os mesmos bytes.

## Editor.js

`fromEditorJs(output, {id})` aceita a saída do Editor.js (`{blocks}`), e `toEditorJs(document)` a retorna. Ambas as funções são assíncronas.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: 'Olá, <b>mundo</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: 'Comprar', checked: true}]}},
]}, {id: 'post'});
// p1 é content.paragraph, x1 é content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// os dois blocos voltaram como chegaram, com os mesmos id
```

- As ferramentas padrão (`paragraph`, `header`, `list`, `quote`, `code`, `delimiter`, `table`, `image`, `warning`, `raw`) viram tipos de conteúdo.
- Um nó do Document vai para uma ferramenta padrão somente se ela o devolver sem alterações, junto com o identificador. Caso contrário, vai para a ferramenta `sf-<tipo>` (o tipo sem `content.`), cujos dados são o próprio nó. Assim, o caminho Document → Editor.js → Document devolve o mesmo resultado.
- Qualquer outro bloco do Editor.js é guardado como `content.foreign` e devolvido com o mesmo valor.
- No texto do bloco são reconhecidos `b`, `strong`, `i`, `em`, `s`, `strike`, `del`, `code`, `a href`, `br` e entidades HTML. Outra tag mantém seu texto e entra nas perdas.

## Bloco externo `content.foreign`

`content.foreign` guarda o que a conversão não consegue interpretar: `data.source` indica a origem do bloco (`markdown`, `editorjs`), `data.raw` é o original como string, e `data.hash` é sua impressão digital (`sha256:…`). O bloco só é gravado de volta enquanto a impressão digital corresponde a `raw`; um bloco alterado não é gravado e entra nas perdas como `foreign_hash_mismatch`. Um bloco de outra origem vai para o Editor.js com a ferramenta `sf-foreign`.

No editor, um bloco externo é uma ilha: ele é movido, copiado e excluído por inteiro, sem cursor nem formatação dentro dele.

## Operações de edição

`operations.mjs` edita o Document com funções puras. O estado do editor é `{document, selection}`, em que `selection` é `{block, text}`: o bloco selecionado e a posição do cursor no campo de texto (`{id, key, offset}`). Uma operação recebe o estado e retorna um novo, `{ok: true, state}`, ou uma recusa `{ok: false, reason}`; o estado anterior nunca muda.

| Operação | O que faz |
|:---|:---|
| `select(state, id, key, offset)` | Seleciona um bloco ou posiciona o cursor em um campo |
| `setText(state, id, key, content)` | Substitui o texto do campo |
| `insertBreak(state, id, key, offset)` | Quebra de linha no texto |
| `toggleMark(state, id, key, start, end, mark)` | Ativa e desativa uma marca de texto (`strong`, `em`, …) |
| `setLink(state, id, key, start, end, href)` | Define ou remove um link |
| `splitBlock(state, id, offset)` | Divide um bloco de texto na posição do cursor |
| `joinBack(state, id)` | Junta o bloco ao anterior |
| `setBlockType(state, id, type, {level})` | Transforma um parágrafo em título e vice-versa |
| `insertNode(state, node, place)` | Insere um nó |
| `removeNode(state, id)` | Remove um nó |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | Move um nó para outro lugar ou para a posição vizinha |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | Copia, recorta e cola nós |
| `duplicateNode(state, id)` | Duplica um nó ao lado |

O último argumento opcional de cada operação é o contexto: `registry` (registro de tipos; por padrão, os integrados), `lockOf(id)` e `placeLock(parentId)` (nó e lugar que a pessoa não pode alterar), `idPrefix` (início dos novos identificadores). Os motivos das recusas, com explicação, estão em `REFUSALS`: `place` (o lugar não aceita o tipo ou está cheio), `required` (o lugar ficaria abaixo do mínimo), `island` (uma ilha só muda por inteiro), `would-lose` (o bloco guarda mais do que o seu texto; exclua-o explicitamente), `edge`, `first`, `empty` e outros.

## Sessão e histórico

`createSession({document, selection, context, history})` une o estado, um histórico e as operações. `session.apply(nome, ...argumentos)` executa uma operação com o contexto da sessão e grava um passo do histórico antes da alteração; uma recusa não muda nada. `undo()` e `redo()` restauram o estado anterior por inteiro, com os mesmos nós e identificadores.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: 'Novo texto.'}]);
session.apply('removeNode', 'm1');
session.undo();            // o título voltou
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'}: não há para onde mover acima
```

O histórico de `history.mjs` é comum para a digitação e para a estrutura:

- uma alteração de estrutura ou de formato é um passo;
- a digitação em um campo é um passo por sequência: um novo passo começa quando o campo muda ou após uma pausa (`pause`, por padrão `TYPING_PAUSE`, 800 ms); `undo` e `redo` encerram a sequência;
- são guardados no máximo `depth` passos (por padrão, `HISTORY_DEPTH`).

`createHistory({depth, pause})` retorna um histórico com os métodos `record(state, {group})`, `undo(current)`, `redo(current)`, `amend(state)` (duas edições da pessoa como um passo), `endRun()`, `clear()` e as propriedades `canUndo` e `canRedo`. Um histórico próprio é necessário se o editor não usa `createSession`.

## Veja também

- [API de montagem e renderização](/pt-br/guide/layouts/reference/api/): `validate`, `normalize`, `render`.
- [Texto estruturado](/pt-br/guide/layouts/content-and-data/structured-text/): como o texto é organizado no Document.
- [Mover e inserir blocos](/pt-br/guide/layouts/editor/moving-blocks/): as mesmas operações no editor.
