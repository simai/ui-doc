---
title: "Contexto de empilhamento"
description: "Crie um contexto de empilhamento para mesclar cores dentro do elemento sem interferência do fundo externo."
---

# Contexto de empilhamento

A classe `isolate` aplica `isolation: isolate` e cria um contexto de empilhamento. Nesse contexto, os descendentes podem mesclar cores e são ordenados no eixo `z`. Use-a com [`mix-blend-*`](/pt-br/utilities/filters/mix-blend-mode/) para restringir a mesclagem a um grupo ou manter os valores de `z-index` dos descendentes independentes das outras camadas da página.

## Exemplo

Ambos os exemplos colocam um bloco `mix-blend-multiply` dentro de um grupo em um fundo colorido. Os rótulos mostram a classe aplicada a cada grupo. Sem um contexto de empilhamento separado, o bloco mistura-se com o fundo externo. Com o `isolate`, a mistura permanece dentro do grupo.

:::example {id="utilities/layout/isolation" label="isolation-auto and isolate"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:isolate`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Limitar a mistura

Aplicar o `isolate` nas camadas de mesclagem mais próximas do pai comum. As camadas se misturam enquanto o fundo por trás do grupo mantém a sua cor original.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">A mesclagem ocorre apenas dentro do grupo</div>
  </div>
</div>
```

### Âmbito de escopo z- index

Dentro de um elemento com `isolate`, os valores descendentes do [`z-index`](/pt-br/utilities/layout/z-index/) são comparados apenas entre si. Uma camada dentro de uma carta isolada fica abaixo de um cabeçalho de página posicionado acima da carta, mesmo que a camada tenha um `z-index` maior.

### Restaurar o comportamento padrão

O `isolation-auto` restaura o valor padrão. Por exemplo, use-o nos pontos de paragem selecionados:

```html
<div class="isolate md:isolation-auto"></div>
```

## Limitações

- Outras propriedades também criam contextos de empilhamento, incluindo `opacity` abaixo de 1, `transform`, `filter` e `position` combinados com `z-index`. Nestes elementos, o `isolation-auto` deixa o contexto de empilhamento no lugar.
- `auto` é um nome falso para o `isolation-auto`. Prefere o `isolation-auto` para deixar a propriedade afetada clara.
- Esta família não tem prefixos de estado.

## Veja também

- [Modo de mesclagem](/pt-br/utilities/filters/mix-blend-mode/)
- [Posição no eixo Z](/pt-br/utilities/layout/z-index/)
