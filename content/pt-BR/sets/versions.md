---
title: "Versões e compatibilidade"
description: "Cada versão de um conjunto informa qual versão do SIMAI Framework é necessária. O Loader consulta o catálogo compartilhado @simai-studio/sets para selecionar uma versão compatível com a página."
---

# Versões e compatibilidade

Os conjuntos têm versões próprias e são publicados independentemente do SIMAI Framework. Cada versão registra seus requisitos no catálogo compartilhado de versões. O Loader consulta esse catálogo para selecionar uma versão compatível.

## Onde as versões são publicadas

- Cada conjunto é publicado no npm como `@simai-studio/<conjunto>`, por exemplo `@simai-studio/effects`. Os arquivos da versão ficam disponíveis no jsDelivr em `https://cdn.jsdelivr.net/npm/@simai-studio/<conjunto>@<versão>/dist/smart/`.
- O pacote npm `@simai-studio/sets` reúne todas as versões de todos os conjuntos. Cada publicação acrescenta uma entrada automaticamente. As entradas já publicadas são imutáveis.

## Requisitos do Framework

O catálogo registra os seguintes dados sobre cada versão do conjunto:

- A versão do conjunto.
- A versão do SIMAI Framework usada para compilar e testar o conjunto.
- A versão mínima compatível do núcleo (`core.runtime`), por exemplo `>=1.25.0`.
- Outros conjuntos necessários em tempo de execução.
- As somas de verificação dos arquivos da versão.

O catálogo está disponível em `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`. Veja um exemplo de entrada:

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

A entrada completa também informa a revisão do código-fonte e as somas de verificação.

O conjunto funciona com a versão do SIMAI Framework usada na compilação e com as posteriores. Quando a página declara um conjunto sem especificar a versão, o Loader escolhe a mais recente compatível com o núcleo da página. As versões que exigem um núcleo mais recente ficam de fora.

## Como atualizar

- Omita a versão em `data-sf-sets` para que a página passe a usar cada nova versão compatível assim que ela for publicada. Essa opção é prática para rascunhos e demonstrações.
- Em produção, fixe a versão do conjunto (por exemplo, `data-sf-sets="effects@1.0.0"`) e registre-a no arquivo de bloqueio do projeto junto com a versão do Framework. Consulte [Versões](/pt-br/guide/connection/versions/).
- Ao atualizar o SIMAI Framework, verifique se os conjuntos fixados funcionam com a nova versão. Ao atualizar um conjunto, confira se a versão do Framework atende aos requisitos.
