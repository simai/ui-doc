---
title: "Snapshots e cache"
description: "Cada montagem usa um snapshot consistente das entradas e devolve a lista exata de dependências que o cache precisa considerar."
---

# Snapshots e cache

Esta página apresenta o snapshot das entradas usado na montagem e a lista de dependências usada pelo produto para manter o cache.

## Snapshot das entradas

Antes da montagem, o produto verifica as permissões e fornece um **snapshot das entradas** (`simai.composition.inputs`). Cada entrada contém o tipo, o valor, seu hash e a origem: escopo do site, proprietário, nome e revisão.

O Framework confere o tipo, o esquema, o escopo e a origem e recalcula o hash. O hash apenas confirma que o valor não mudou no caminho. **Cabe ao produto garantir a autenticidade da fonte e a permissão de acesso.**

Regras do snapshot:

- O snapshot é fixado para toda a montagem. Assim, a mesma página não mistura um modelo antigo com conteúdo novo.
- Cada entrada é lida uma única vez. Consultas posteriores reutilizam o mesmo valor.
- **Acesso negado é um erro (`access_denied`), e não um valor ausente.** Um valor padrão não encobre a recusa nem uma fonte corrompida.

O Framework obtém o escopo do site (`scope`) do contexto confiável do produto, fora do Recipe.

## Lista de dependências e cache

Além do Document, a montagem retorna uma **lista de dependências** (`simai.composition.dependencies`) para o cache. A lista registra apenas o que participou do resultado:

- Os modelos e fragmentos lidos, com a revisão e o hash.
- As entradas usadas e como foram obtidas: valor recebido ou padrão.
- O hash do Document gerado.
- Os hashes de execução: contrato, registro de tipos e renderizador.

Com o cabeçalho compacto, a página depende do modelo do artigo, do fragmento `header.compact`, da configuração `headerMode` e do texto do artigo. `header.expanded` não entra na lista, portanto uma alteração nesse fragmento não afeta a página. Referências repetidas à mesma entrada reutilizam o valor já lido na montagem.

Trecho da lista para o cabeçalho compacto:

```json
{
  "references": [
    {"kind": "template", "ref": "article", "revision": "r1"},
    {"kind": "fragment", "ref": "header.compact", "revision": "r1"}
  ],
  "inputs": [
    {"name": "headerMode", "resolution": "provided"},
    {"name": "body", "resolution": "provided"}
  ]
}
```

A lista completa com os hashes está nos resultados esperados do [JSON de validação](/pt-br/demos/guide/composition-recipe/header-switch.json).

Se uma entrada estiver ausente e o valor padrão for usado, a lista ainda identificará a **fonte ausente**. Assim o produto poderá detectar quando ela estiver disponível.

A chave de cache do produto considera o hash do Document e os hashes de execução. O Framework informa as dependências. O produto determina o armazenamento, o tempo de vida e a ativação do cache.
