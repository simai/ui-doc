---
title: "Estilo da borda"
description: "Defina uma borda sólida, traçada, pontilhada ou dupla em todo o elemento, um eixo ou um lado."
---

# Estilo da borda

As classes `border-{style}` definem o `border-style` para cada lado, um eixo ou um único lado. Escolha linhas sólidas, pontilhadas, pontilhadas, duplas ou de inserção. Use uma borda distinta para uma zona de queda, um esboço ou um ponto de inserção.

## Exemplo

### Estilos

Cada amostra lista a sua classe de estilo abaixo. As classes `border-4` e `border-outline` definem a largura e a cor.

:::example {id="utilities/border/border-style" label="Estilos de linha"}
:::

### Lados e eixos

Uma classe lateral muda o estilo de um lado. Os outros lados permanecem sólidos.

:::example {id="utilities/border/border-style-sides" label="Estilos laterais e eixos"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `border-{value}` | `border-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{value}` | `border-inline-start-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{value}` | `border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{value}` | `border-top-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{value}` | `border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{value}` | `border-inline-start-style: {value}; border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{value}` | `border-top-style: {value}; border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um utilitário

| Classe | Linha |
| :--- | :--- |
| `border-solid` | Solid, o padrão para todos os elementos |
| `border-dashed` | Desenhar |
| `border-dotted` | Pontilhado |
| `border-double` | Linha dupla, visível a partir do `border-3` |
| `border-inset` | Borda de entrada com lados superior e esquerdo mais escuros |
| `border-hidden`, `border-none` | Sem fronteira |

O núcleo define o `border-style: solid` em todos os elementos, por isso uma classe de largura só desenha um borda sólida. Use uma classe de estilo para uma linha diferente ou para restaurar uma linha sólida após aplicar outro estilo.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  Solte os arquivos aqui
</div>
```

### Lados

| Padrão | Lados afetados |
| :--- | :--- |
| `border-top-{style}`, `border-bottom-{style}` | Lado superior ou inferior |
| `border-inline-start-{style}`, `border-inline-end-{style}` | Lado no início ou fim da linha |
| `border-x-{style}` | Ambos os lados do eixo horizontal |
| `border-y-{style}` | Lados superior e inferior |

## Limitações

- Os lados horizontais usam nomes lógicos. Na escrita de direita a esquerda, os lados de interrupção `inline-start` e `inline-end`.
- A diferença entre `border-hidden` e `border-none` aparece nas tabelas com bordas colapsadas: O `hidden` também suprime a borda adjacente da célula.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Largura da borda](/pt-br/utilities/border/border-width/)
- [Cor da borda](/pt-br/utilities/border/border-color/)
- [Estilo do divisor](/pt-br/utilities/divider/divider-style/)
