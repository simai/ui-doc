---
title: "Consultas de contêiner"
description: "Transforme um elemento em contêiner de consulta para adaptar os descendentes à largura dele."
---

# Consultas de contêiner

O `query-container` torna um elemento um contêiner de consulta. Os prefixos do `cq-sm:` a `cq-xl:` em descendentes respondem à sua largura independentemente da janela. Use-o para cartas, widgets e painéis que podem aparecer em colunas largas e estreitas.

## Exemplo

### Contêineres estreitos e largos

Ambos os contêineres usam o mesmo marcador `grid grid-col-1 cq-sm:grid-col-2`. No contêiner estreito (`max-w-g4`), a pilha de cartas. No contêiner largo, eles formam duas colunas. Numa tela estreita, ambos os contêineres são estreitos.

:::example {id="utilities/layout/query-container" label="query-container: narrow and wide"}
:::

### Container nomeado

O bloco externo é um `query-container/sidebar` de grande extensão que encerra um `query-container` estreito. O prefixo `cq-sm:` verifica o contêiner mais próximo, o estreito, para que os itens permaneçam empilhados. O prefixo `cq-sm/sidebar:` verifica o contêiner chamado `sidebar` e organiza os itens em uma linha.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar e cq-sm/sidebar:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### O contêiner e seus prefixos

Coloque `query-container` no envoltório e `cq-*`- prefixo classes em seus descendentes. Veja o [Layout por consulta de contêiner](/pt-br/utilities/layout/query-layout/) para as classes suportadas e limiares de largura.

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### Container nomeado

O `query-container/sidebar` nomeia o contêiner `sidebar`. O prefixo `cq-sm/sidebar:` e suas variantes `md`, `lg` e `xl` encontram o contêiner mais próximo com esse nome, pulando qualquer contêiner intervindo sem nome. Um prefixo sem nome como `cq-sm:` usa o contêiner mais próximo, incluindo um chamado `sidebar`.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### Largura do contêiner ou da janela

Os prefixos `sm:` até `xxl:` respondem à largura da janela, enquanto o `cq-*` responde à largura do contêiner. Use os pontos de quebra da janela para a disposição geral da página e as consultas do contêiner para um bloco que aparece em colunas de larguras diferentes.

## Limitações

- A largura do contêiner deve ser independente do seu conteúdo porque o `query-container` define o `container-type: inline-size`. Sem uma largura explícita, um bloco em linha, flutuante ou elemento absolutamente posicionado colapsa. Defina a largura do contêiner ou aplique a classe a um bloco que se estira para caber ao pai.
- Um elemento não pode consultar a sua própria largura. Uma classe pré- fixada em `cq-*` no próprio contêiner responde a um contêiner externo.
- Esta versão suporta um nome do contêiner, `sidebar`.
- Estas classes não têm ponto de parada ou variantes de estado da viewport.

## Veja também

- [Layout por consulta de contêiner](/pt-br/utilities/layout/query-layout/)
- [Contêiner](/pt-br/utilities/layout/container/)
- [Condições](/pt-br/guide/utilities/conditions/)
