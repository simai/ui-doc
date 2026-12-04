---
title: "Onde encontrar a especificação"
description: "Onde encontrar os pacotes normativos de Composition Recipe, regiões, rotas e campos do editor e como usá-los para verificar sua montagem."
---

# Onde encontrar a especificação

Este guia ensina a usar os layouts. As regras exatas estão nos **pacotes normativos** do Framework:

- **Recipe** (padrão `simai.composition-recipe`): algoritmo, esquemas de Recipe, de entradas e de dependências, limites, casos de teste e resultados esperados, além de um arquivo de bloqueio com os hashes de todos os arquivos normativos.
- **Composition Regions**, **Composition Routing** e **campos do editor**: pacotes independentes para regiões, rotas e campos de propriedades. Na edição 1.1.0 de Composition Routing, os tipos de valor recebem nomes sem versão. A etiqueta anterior com versão é aceita até 2026-12-01 (consulte [Nome do tipo](/pt-br/guide/layouts/reference/value-types/#nome-do-tipo)).

Os pacotes estão na distribuição `ui` (`distr/core/contracts/composition-*`) e no catálogo de documentação para IA (`/ai/standards/composition-recipe/<versão>/`). O índice raiz os identifica por `urn:simai:framework:composition-recipe:specification`. O catálogo fornece informações. O projeto controla o acesso aos dados e a publicação.

Arquivos do pacote Recipe no site de documentação:

| Arquivo | O que verifica |
|:---|:---|
| [Descrição do algoritmo](/ai/standards/composition-recipe/1.1.0/README.md) | Algoritmo completo de montagem. Comece por aqui |
| [Esquema do Recipe](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | O plano de montagem |
| [Esquema das entradas](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | Snapshot dos dados e configurações autorizados do projeto |
| [Arquivo de bloqueio](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | Hashes exatos de todos os arquivos normativos |
| [Exemplo de cabeçalhos](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | Document e lista de dependências esperados para cada variante de cabeçalho |
| [Nomes dos formatos](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | As duas formas de nome dos formatos e do perfil de canonicalização e o hash da forma sem versão |

A edição 1.1.0 aceita nomes de formatos sem versão. Os esquemas de Recipe, de manifesto de modelo, de entradas e de dependências aceitam as duas formas:

- A etiqueta anterior `simai.composition.<nome>.v1`, sem `schema_version` ou com `"schema_version": 1`.
- O nome sem versão `simai.composition.<nome>`, sempre com `"schema_version": 1`.

O perfil de canonicalização pode ser identificado por `simai.recipe.canonical-json.v1` ou `simai.recipe.canonical-json`. Ambos indicam o mesmo algoritmo e geram os mesmos bytes e hash. O montador aceita ambos em `executionContract.canonicalization` e repete o nome recebido na lista de dependências. Se omitido, usa o anterior. Um nome diferente gera `incompatible_profile`.

A forma do Recipe determina a forma do resultado. No formato anterior, o Document continua com os mesmos bytes e hashes da edição 1.0.1. O exemplo dos cabeçalhos permanece nessa forma. Com o nome sem versão, tanto o Document (`simai.composition.document`) quanto a lista de dependências (`simai.composition.dependencies`) usam nomes sem versão. Os hashes só mudam porque o campo `schema` mudou. Os novos valores estão no exemplo de nomes dos formatos. Por isso, `sf-upgrade` não reescreve Recipes, manifestos de modelo ou entradas já salvos: cabe ao proprietário migrá-los quando estiver preparado para os novos hashes. O algoritmo, os limites e os esquemas de valor da edição 1.1.0 são os mesmos da 1.0.1.

Use o caso de referência para testar seu próprio montador ou conferir se uma IA utilizou apenas campos, tipos de nó e formas de obter dados previstos no padrão. No exemplo do cabeçalho, `headerMode` seleciona o modelo e a fonte da outra variante não é lida:

| Valor de `headerMode` | Modelo usado | Fonte não utilizada |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

Compare a saída com o Document e a lista de dependências esperados antes de integrar a montagem ao site. Consulte o pacote ao criar um Recipe, escrever um adaptador do produto ou delegar a tarefa a uma IA (consulte [Trabalhar com IA](/pt-br/guide/standards/ai/)).

A relação entre Recipe e os demais padrões do Framework, bem como os requisitos que dele dependem, estão em [Recipe (`simai.composition-recipe`)](/pt-br/guide/standards/map/#recipe-simai-composition-recipe).
