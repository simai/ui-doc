---
title: "Slots e ordem"
description: "Os slots determinam onde os nós filhos podem ser inseridos e em que ordem aparecem dentro de um nó."
---

# Slots e ordem

Os slots determinam onde os nós filhos podem ser inseridos e em que ordem aparecem dentro de um nó. Este capítulo descreve as regras dos slots e as regiões da página.

## O que é um slot

Um **slot** é uma posição nomeada dentro de um nó que pode receber nós filhos. O manifesto do tipo define os slots disponíveis. Não é possível deduzir um nome de slot pela aparência do HTML.

O exemplo a seguir mostra duas colunas, cada uma com um parágrafo:

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Filtros"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Produtos"}]}}
  ]}
}
```

Para um contêiner simples, `default` costuma ser suficiente. As colunas de `layout.columns` usam o slot `columns`. Cada filho nesse slot corresponde a uma coluna. Para agrupar vários nós na mesma coluna, use `layout.section` (consulte [O que os renderizadores integrados geram](/pt-br/guide/layouts/introduction/levels/#tipos-integrados)).

## Ordem

**A ordem dos elementos é a ordem do array do slot.** Não existe um campo de ordenação separado. Essa sequência também determina a ordem do DOM, da leitura e da navegação pelo teclado.

## Regras dos slots

O manifesto descreve cada slot:

- `min` e `max` definem o número mínimo e máximo de filhos;
- `types` define os tipos permitidos (por exemplo, `layout.regions` só aceita `layout.region`);
- `categories` define as categorias de tipos permitidas: `layout`, `content`, `component` e `smart`.

Um tipo `leaf` (folha) não tem slots. Por isso, títulos e parágrafos não contêm outros nós. Um tipo `composite` (composto) declara slots.

Cada violação tem um código específico:

| Código | Causa |
|:---|:---|
| `slot_unknown` | O slot não existe no manifesto |
| `slot_cardinality` | Número de filhos inválido |
| `slot_required` | Falta um slot obrigatório |
| `slot_child_type_forbidden` | Tipo de nó filho não permitido |
| `slot_child_category_forbidden` | Categoria de nó filho não permitida |
| `leaf_slots_forbidden` | Um nó folha contém slots |

## Regiões da página

Quando a página tem várias áreas permanentes, como cabeçalho, conteúdo principal, barra lateral e rodapé, use os tipos `layout.regions` e `layout.region` para descrevê-las.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "Conteúdo relacionado"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

Essa estrutura segue estas regras:

- **Quem cria o documento escolhe o nome da região.** `header`, `main` e `aside` são exemplos, não um vocabulário fixo do Framework. **Quem define a semântica é `landmark`**: `banner` gera `<header>`, `navigation` gera `<nav>`, `main` gera `<main>`, `complementary` gera `<aside>`, `contentinfo` gera `<footer>`, `region` gera `<section>` e `none` gera `<div>`.
- **`placement` define a posição.** Em um contêiner com largura suficiente, `start`, `center` e `end` ficam lado a lado. `block` ocupa toda a linha. As posições das colunas seguem a direção da escrita e se invertem da direita para a esquerda.
- **A região pode restringir o conteúdo.** `accepts` limita as categorias permitidas. `min_items` e `max_items` limitam o número de itens.
- **A validação também verifica a acessibilidade.** Um documento pode ter no máximo uma região principal. Pontos de referência do mesmo tipo precisam ter rótulos distintos. `banner`, `main` e `contentinfo` só são permitidos fora de `layout.page` e de qualquer outro ponto de referência. Uma região com `landmark: "region"` exige um `label`.

`SF.Composition.describeRegions()` retorna uma assinatura da subárvore de cada região. Assim, o produto pode reconstruir apenas o que depende da região alterada.

## Veja também

- [Tipos integrados](/pt-br/guide/layouts/introduction/levels/#tipos-integrados): tipos e slots fornecidos pelo Framework.
- [Regras de inserção](/pt-br/guide/layouts/building/recipe-templates-and-variants/#regras-de-inserção): como inserir conteúdo nas posições de um template.
- [Onde encontrar a especificação](/pt-br/guide/layouts/reference/specification/): pacote Composition Regions.
