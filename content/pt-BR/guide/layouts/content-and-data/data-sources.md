---
title: "Entradas e fontes de dados"
description: "O Recipe declara entradas e vínculos com fontes de dados. O acesso ao banco de dados ou à API é feito pelo projeto."
---

# Entradas e fontes de dados

Esta página explica como o Recipe declara suas entradas e como um nó do Document registra sua relação com uma fonte de dados.

## Entradas do Recipe

O Recipe **declara** as entradas sem acessar o banco de dados ou a API. Existem três tipos de entrada:

- `parameter`: um valor simples sem fonte externa.
- `setting`: uma configuração do site, da seção ou da página.
- `content`: conteúdo.

Cada entrada possui um esquema para o valor. As configurações e o conteúdo também possuem uma origem esperada em `expectedOrigin`: proprietário, nome e, quando necessário, revisão.

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

O valor padrão de uma entrada deve ser um literal pronto para uso.

Use entradas para textos, cartões e configurações vindos de um banco de dados, da API do projeto ou de um sistema de gestão de conteúdo. O projeto verifica as permissões e envia ao Framework um [snapshot das entradas](/pt-br/guide/layouts/content-and-data/snapshots-and-cache/#snapshot-das-entradas) confiável. Mantenha tokens, SQL, endereços privados e consultas prontas fora do Recipe.

## Vínculos com uma fonte de dados

Um nó que recebe conteúdo de uma fonte externa registra um **vínculo** (`bindings`). No Recipe, a forma abreviada é `{input, target}`. No Document resultante, ela se transforma em um registro completo da origem:

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

O vínculo identifica o conjunto de dados associado ao nó: proprietário (`owner`), nome do conjunto (`ref`), campo do nó (`target`) e revisão. O vínculo por si só não carrega dados nem concede acesso. `normalize()` reúne os vínculos do documento em uma lista de dependências.

O projeto só transmite o valor após verificar o acesso. O Framework confere o escopo, a origem, a revisão e o hash. Uma recusa de acesso gera um erro: não é tratada como ausência de valor e não produz um Document parcial.
