---
title: "Modelos, inserções e variantes"
description: "O Recipe monta a página com modelos e fragmentos reutilizáveis e seleciona as variantes de acordo com as configurações."
---

# Modelos, inserções e variantes

O Recipe monta a página com modelos e fragmentos reutilizáveis e seleciona as variantes de acordo com as configurações. Esta página apresenta o vocabulário do Recipe e as regras de inserção, seleção e referência.

## Glossário de Recipe

O Recipe (`simai.composition.recipe`) utiliza cinco conceitos.

| Conceito | Significado |
|:---|:---|
| **Modelo** (template) | Estrutura comum de uma página ou seção, com parâmetros e pontos de inserção nomeados |
| **Fragmento** (fragment) | Parte reutilizável **sem** parâmetros nem pontos de inserção |
| **Ponto de inserção** (insertSlot) | Local no modelo que recebe o conteúdo fornecido na chamada |
| **Seleção** (select) | Escolha de uma ramificação pelo valor de uma configuração |
| **Entrada** (input) | Valor externo declarado: parâmetro, configuração do site ou conteúdo |

Se uma parte reutilizável aceitar parâmetros ou elementos aninhados, ela é um modelo, independentemente do nome usado na biblioteca. Passar parâmetros a uma referência de fragmento gera um erro. Assim, cada tipo de fonte tem uma única forma verificável.

## Entradas da árvore de Recipe

Cada entrada da árvore de Recipe tem um `id` e exatamente uma destas três formas:

- `node`: um nó comum do futuro Document.
- `ref`: uma referência a um modelo ou fragmento.
- `select`: uma seleção de ramificação.

Dentro do slot de um nó, também é possível usar `insertSlot`, um ponto de inserção do modelo (consulte o [glossário de Recipe](#glossário-de-recipe)). Essa entrada não pode ser a raiz do Recipe.

Cada valor do nó usa um único envoltório: `literal` para JSON pronto sem substituições internas, `input` para uma entrada declarada ou `parameter` para um parâmetro da chamada de modelo mais próxima. Não há conversão de tipos nem avaliação de expressões.

## Exemplo de artigo com dois cabeçalhos

O modelo do artigo declara os pontos de inserção `header` e `main`. O Recipe passa para `header` uma seleção entre cabeçalho compacto e expandido, e para `main` o texto do artigo:

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

Com `headerMode = expanded`, o Document contém uma página, uma seção com o título “Cabeçalho expandido” e o texto “Linha adicional do cabeçalho”, seguida de um parágrafo com o corpo do artigo. Com `compact`, a linha adicional é omitida. O Document **não contém uma instrução para selecionar a variante**: a escolha já foi feita.

Consulte o Recipe completo, as fontes e os resultados esperados dos dois modos no [JSON de validação](/pt-br/demos/guide/composition-recipe/header-switch.json). Veja o exemplo em funcionamento em [Exemplo de artigo com dois cabeçalhos](/pt-br/guide/layouts/introduction/recipe-document-html/#exemplo-de-artigo-com-dois-cabeçalhos).

## Regras de inserção

- O conteúdo fornecido para um slot **substitui** o conteúdo padrão do modelo.
- Quando o slot é omitido, **usa-se** o conteúdo padrão.
- Passar um array vazio `[]` **limpa explicitamente** o ponto de inserção.
- Um slot fornecido e não utilizado gera erro para que o conteúdo do autor não seja perdido.
- As restrições do slot são verificadas depois da expansão e novamente pelo manifesto do tipo final.

## Regras de seleção

- O valor de seleção deve ser uma string de um conjunto enumerado previamente. O Recipe não contém condições em JavaScript.
- Se a entrada não tiver sido fornecida, use primeiro o valor padrão e, em seguida, a ramificação explícita `missingCase`.
- Valores desconhecidos, acesso negado e falhas na fonte geram erro, sem desviar silenciosamente para a ramificação padrão.
- **A sintaxe é validada em todas as ramificações, mas apenas a fonte da selecionada é lida.** Por isso, alterar um cabeçalho não utilizado não exige reconstruir a página.

## Referências fixas e referências à versão publicada

Uma referência a um modelo ou fragmento informa o proprietário, o nome e a política:

- `pinned` (recomendada): fixa a revisão exata em `revision`. A divergência gera `revision_mismatch`.
- `follow-published`: acompanha a revisão publicada por meio de `pointer`. É uma escolha explícita e gera uma entrada própria na lista de dependências.

`policy` é obrigatório. Uma referência sem esse campo é rejeitada.

Uma referência que aponta direta ou indiretamente para si mesma gera `reference_cycle` com a cadeia completa de chamadas.

## Identificadores estáveis

Cada nó do Document recebe um identificador derivado do caminho de montagem: `n-` seguido do SHA-256 do identificador do Recipe e da sequência de etapas (nó, referência, seleção, slot e inserção). Com isso:

- Alterar a ordem entre irmãos **preserva** os identificadores.
- Mover um nó para outro lugar da árvore **muda** seu identificador.
- A revisão da fonte não faz parte do identificador. Atualizar um modelo não quebra referências aos nós.

## Um Recipe como conteúdo de uma página

O Recipe pode fornecer o conteúdo de uma página comum de documentação. No Docara, o arquivo Markdown guarda apenas o título e o caminho para a descrição em JSON:

```markdown
---
title: Catálogo de produtos
composition_recipe: composition/catalog/descriptor.json
---
```

Durante a montagem, o Docara gera o HTML com o módulo de composição da distribuição fixada do Framework e acrescenta a estrutura da documentação: menu, tema, pesquisa e navegação. O código-fonte do Framework não é necessário.

## Veja também

- [Como a página é montada](/pt-br/guide/layouts/introduction/document-flow/): etapas da montagem.
- [Entradas e fontes de dados](/pt-br/guide/layouts/content-and-data/data-sources/): entradas do Recipe.
- [Snapshots e cache](/pt-br/guide/layouts/content-and-data/snapshots-and-cache/): lista de dependências.
- [Diagnósticos](/pt-br/guide/layouts/reference/diagnostics/): detalhes dos erros.
