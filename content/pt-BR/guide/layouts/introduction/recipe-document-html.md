---
title: "Recipe, Document e HTML"
description: "Uma página tem três representações: as regras de montagem, a árvore resultante e a marcação final."
---

# Recipe, Document e HTML

Uma página tem três representações: as regras de montagem, a árvore resultante e a marcação final. Esta página explica o que cada representação armazena e qual delas deve ser salva.

## Por que existem três representações

Cada representação tem uma função.

| Representação | O que armazena | Quem usa |
|:---|:---|:---|
| **Recipe** | Regras de montagem: modelos, pontos de inserção, variantes e referências a configurações e conteúdo | Autor, editor e produto |
| **Document** | Árvore final validada, com variantes selecionadas, dados inseridos e identificadores estáveis para os nós | Framework, cache e publicação |
| **HTML** | Marcação final | Navegador |

Em resumo, **o Recipe contém as instruções, o Document é o resultado da montagem e o HTML é a saída para o navegador**.

Para escolher o que salvar:

- Use um Recipe se a página puder ter mais de uma apresentação.
- Se não houver variantes, você pode salvar o Document diretamente.
- Não use o HTML como descrição de origem da página.

O Recipe não precisa ser escrito à mão. O produto pode gerá-lo a partir de seus próprios arquivos. Por exemplo, um gerador de site estático armazena Markdown e configurações e os converte em um Recipe durante a montagem. O autor edita as fontes, e o Document e o HTML são gerados de novo, sem criar mais duas cópias para edição manual.

## Exemplo de artigo com dois cabeçalhos

No exemplo, o Recipe instrui o Framework a usar o modelo comum, escolher o cabeçalho pela configuração e inserir o texto do artigo. `headerMode` aceita `compact` ou `expanded`. O texto “O mesmo texto principal.” vem da mesma fonte nos dois casos.

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

Após a montagem, o Document já contém o cabeçalho escolhido e o texto. Com `expanded`, a árvore contém uma página, uma seção com o título “Cabeçalho expandido” e a explicação “Linha adicional do cabeçalho”, seguida pelo parágrafo “O mesmo texto principal.”. Com `compact`, a explicação é omitida. A escolha da variante já foi feita. No navegador, as duas variantes aparecem como artigos normais.

Alterne a configuração no exemplo e abra “Document gerado” ou “HTML gerado” para comparar as três representações com os mesmos dados.

:::internal_preview {size="tall" title="Configuração do cabeçalho do artigo"}
[Abrir o exemplo interativo](/pt-br/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.pt-BR.js" lang="javascript" title="index.js"}
:::

O Recipe completo, as fontes, os dois conjuntos de configurações e os Documents esperados estão no [JSON de validação](/pt-br/demos/guide/composition-recipe/header-switch.json). Um desenvolvedor ou uma IA pode reproduzir a montagem e conferir o resultado. O projeto fornece os dados e as referências às fontes. O Framework monta a árvore e gera o HTML.

## Documento de layout

O Document usa o formato `simai.composition.document`. Todas as árvores compartilham a mesma estrutura externa:

| Campo | Significado |
|:---|:---|
| `schema` | Nome do formato `simai.composition.document`, como no exemplo abaixo. `schema_version` indica a versão. Também é aceita a forma que inclui a versão no nome (consulte [Nomes e versões](/pt-br/guide/standards/map/#nomes-e-versões)) |
| `schema_version` | Versão do formato: `1` |
| `id` | Identificador do documento |
| `profile` | `ui-layout` para uma interface ou `structured-content` para conteúdo estruturado independente |
| `locale` | Idioma opcional do documento |
| `root` | Único nó raiz |
| `extensions` | Extensões opcionais com namespace |

Cada nó da árvore tem os campos `id`, `type`, `data`, `props`, `slots`, `presentation`, `bindings` e `extensions`. Outros campos são rejeitados.

- `type`: [tipo de nó registrado](/pt-br/guide/layouts/introduction/levels/#tipo-de-nó).
- `data`: conteúdo, como o texto de um título.
- `props`: configurações da estrutura, como o número de colunas.
- `slots`: posições nomeadas para os nós filhos (consulte [Slots e ordem](/pt-br/guide/layouts/building/slots/)).
- `presentation`: escolhas de apresentação de uma lista fechada: `view`, `preset` e `modifiers`.
- `bindings`: relação de um campo com uma [fonte de dados externa](/pt-br/guide/layouts/content-and-data/data-sources/#vínculos-com-uma-fonte-de-dados).

O exemplo mostra uma página informativa mínima:

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "pt-BR",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "Sobre a empresa"}]}}
      ]}}
    ]}
  }
}
```

Todos os valores de `id` devem ser únicos dentro do documento. Os limites são 1 MiB em UTF-8, 32 níveis de aninhamento, 2.000 nós e 500 filhos por slot. Confira os campos e os limites ao criar um gerador, armazenar um layout ou investigar erros de nível superior.

Página informativa mínima incluída nos exemplos do inspetor:

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.pt-BR.json" lang="json" title="Página informativa mínima"}
:::

**Extensões.** A chave de uma extensão segue o formato `namespace:nome`. Uma extensão opcional desconhecida é preservada sem ser executada. Se a extensão indicar `required: true` e o processador não declarar suporte, o processamento é interrompido.

O documento de referência do catálogo reúne todas as partes da estrutura: texto estruturado com um link, vínculo com dados externos, apresentação da seção e uma extensão com namespace. É o exemplo de referência `tests/fixtures/composition/catalog-page.json` do Framework. A documentação compara sua cópia byte a byte com o original.

## Veja também

- [Como a página é montada](/pt-br/guide/layouts/introduction/document-flow/): do Recipe ao Document e ao HTML.
- [Níveis de um layout](/pt-br/guide/layouts/introduction/levels/): tipos de nó.
- [Versões e hashes](/pt-br/guide/layouts/reference/versions/): versões e hashes do conteúdo.
