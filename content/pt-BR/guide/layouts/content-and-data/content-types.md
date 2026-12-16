---
title: "Blocos de conteúdo"
description: "Uma página de artigo usa o perfil structured-content. Conheça os tipos de bloco, sua renderização e o ponto em que a página entra no layout."
---

# Blocos de conteúdo

O texto de uma página, seja um artigo, uma instrução ou uma notícia, é armazenado no mesmo tipo de documento do layout, mas com o perfil `structured-content`. Ambos usam o mesmo esquema Document v1, os mesmos identificadores, validação, forma canônica e hash. Os novos tipos de bloco foram adicionados ao registro de tipos do Framework na versão 1.0.0 de cada tipo. O contrato de Recipe e seu hash permanecem iguais.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "Primeiros passos"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "Antes de começar"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Salve seu trabalho."}]}}]}}
    ]}
  }
}
```

Um bloco é uma chamada: o conteúdo fica em `data` e os parâmetros em `props`. Um parâmetro só é registrado se for diferente do padrão. Se o componente do SIMAI Framework já tiver um nome para o parâmetro, o bloco o reutiliza. Nos outros casos, usa o nome adotado pelo Docara.

Você pode criar essas páginas no [editor de páginas](/pt-br/sets/editor/editor/).

## Tipos de bloco

| Tipo | Conteúdo (`data`) | Parâmetros (`props`) | Slots | Renderização |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article` com o título em `h1` |
| `content.paragraph`, `content.heading` | `content` (texto) e, para o título, `level` (1–6) | | | `p`, `h1` a `h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` / `ol` |
| `content.list-item` | `content` (texto) | | `default`: blocos aninhados | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | Componente `highlight` |
| `content.divider` | | | | Componente [divisor](/pt-br/components/content/content-divider/) |
| `content.table` | `rows` (células de texto), `caption` | `header` (row, column, both, none), `align` (start, center, end, por coluna), `widths` (peso relativo de cada coluna, para saídas paginadas) | | Utilitário `table-frame` |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit` (cover, contain) | | Componente [figura](/pt-br/components/content/figure/) |
| `content.file` | `href`, `label`, `mime`, `size` (bytes), `value` (chave de armazenamento) | | | Linha [`sf-file-download`](/pt-br/smart/actions/download-file/) com ícone por tipo, nome e tamanho; sem endereço e sem nome, nada é exibido |
| `content.alert` | `title` (texto) | `status` (neutral, info, success, warning, error), `appearance` (default, outlined, flat) | `default` | Classes `sf-alert` |
| `content.details` | `summary` (texto) | `open`, `layout` (surface, lines) | `default` | `details`, que se expande sem script |
| `content.tabs` | `label` | | `tabs`: `content.tab` | Componente `tabs` |
| `content.tab` | `label` | | `default` | Painel da aba |
| `content.steps` | | `current`, `layout` (timeline, list) | `steps`: `content.step` | Componente de [etapas de um procedimento](/pt-br/components/content/procedure/) |
| `content.step` | `title` (texto) | | `default` | Etapa do procedimento |
| `content.grid` | | `columns` (1–4), `gap` (0–4) | `default` | Utilitários `grid`, com uma coluna no celular; um bloco que não renderiza nada não recebe célula |
| `content.card` | `title` (texto), `action_icon`, `action_label`, `action_href`. O cabeçalho contém o título e um botão de ícone no final. O botão só aparece se os três campos da ação estiverem definidos | `variant` (default, plain) | `default` | Componente [cartão](/pt-br/components/content/card/) |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (left, right), `ratio` | `default` | Utilitários `grid` e componente `figure` |
| `content.html` | `markup` | | | Subconjunto html@1 |
| `content.diagram` | `source` | `engine` (mermaid), `title` | | Renderizador registrado pelo host |
| `content.math` | `source` (TeX) | `label` | | Renderizador registrado pelo host |
| `content.outlet` | | | | Ponto em que o layout renderiza a página |

Os campos de texto (`content`, `title`, `summary`, `caption` e as células da tabela) usam [texto estruturado](/pt-br/guide/layouts/content-and-data/structured-text/). Links e URLs de imagens seguem a política de endereços do documento. Endereços fora dessa política geram `unsafe_url`.

Um bloco sem dados não exibe nada. Um arquivo sem endereço e sem nome não é renderizado na página, assim como um parágrafo vazio: ele não ocupa espaço, não vira célula da grade e não desloca o espaçamento dos vizinhos. O endereço de armazenamento (`media:<id>`) nunca é exibido no lugar do nome. No editor, esse arquivo continua como uma linha com ícone e nome vazio, para mostrar o que falta preencher. As grades (`content.grid` e `layout.grid`) não dão célula a um bloco que não renderiza nada.

## Regras adicionais ao esquema do tipo

- `content.list-item`, `content.tab` e `content.step` só podem aparecer no pai correspondente. Em outra posição, geram `content_parent_invalid`.
- Um layout pode conter no máximo um `content.outlet` (`outlet_duplicate`). Esse tipo só é permitido em layouts.
- `content.html` permite inserir marcação pronta de forma explícita. Na saída, a política html@1, compartilhada com `sf-input-rich`, mantém apenas `p h2 h3 h4 strong em a[href] ul ol li blockquote br` e um único atributo, `href`, com endereço seguro. A chave é `markup`. A chave `html` é proibida em todo o documento. O conversor só cria esse bloco quando o autor pede expressamente.

## Testes de conformidade do renderizador

O renderizador do Framework (`SF.Composition.validate` e `SF.Composition.render`) é a implementação de referência. Para verificar um renderizador escrito em outra linguagem, como um renderizador de servidor, use `contracts/conformance/structured-content/` de `simai/ui-source`. Cada caso contém o documento de entrada, o HTML e os diagnósticos esperados, além da regra para comparar o HTML. Renderizadores que passam nos testes produzem a mesma página.

## Diagramas e fórmulas

O Framework não inclui um mecanismo de diagramas nem um sistema de composição de fórmulas. Por isso, `content.diagram` e `content.math` são tipos registráveis. O host fornece o renderizador e carrega seus arquivos. A lista `assets` do resultado incluirá `composition/diagram` e `composition/math`.

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

Sem o renderizador, `render` informa `renderer_unavailable` e deixa o espaço do bloco vazio.

## Inserir uma página em um layout

`layout.region` representa uma região com blocos próprios do layout. Uma página externa entra em `content.outlet`. Assim, várias páginas podem usar um único layout sem que o autor de cada uma precise alterá-lo.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

O documento da página deve ter o perfil `structured-content`, caso contrário o resultado será `outlet_content_invalid`. A página é validada e renderizada com o mesmo registro. Seus diagnósticos aparecem sob `$.content` e seus arquivos são adicionados aos do layout. Uma página inválida não é renderizada no ponto de inserção.

## Parâmetros no editor

Cada tipo com parâmetros possui um manifesto do editor com um campo por parâmetro: `key`, `choices`, `default` e condição de visibilidade. Os campos usam um dos tipos publicados: seleção, inteiro, texto ou interruptor. Com essas informações, o editor gera o formulário de parâmetros do bloco.

Em `content.table`, o alinhamento `align` e as larguras `widths` são definidos por coluna: no manifesto, são campos com `each: "column"`, e o editor os altera diretamente na tabela. Um único valor em vez de uma lista (`"align": "center"`, `"widths": 40`) vale para cada coluna, e a validação não reescreve o documento. Os campos de endereço da imagem e do arquivo são marcados com `property.format: "media"`: o editor pode oferecer upload ali, e um endereço comum continua válido. Mais detalhes em [Manifesto do editor](/pt-br/sets/editor/blocks/#manifesto-do-editor).
