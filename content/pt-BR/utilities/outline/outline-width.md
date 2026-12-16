---
title: "Largura do contorno"
description: "Defina uma largura de contorno de 0 a 4 pixels."
---

# Largura do contorno

As classes `outline-{n}` configuram `outline-width`. Parem uma com `outline` ou uma classe de estilo de contorno. As larguras padrão são `outline-0`, `outline-1` e `outline-2`. Use `3` e `4` para contornos mais amplos. O Framework desenhar o foco do teclado automaticamente (ver [Foco](/pt-br/guide/size-and-type/focus/)). Use as classes `focus-visible:` apenas para elementos com um contorno personalizado.

## Exemplo

### Escala

Cada amostra lista a sua classe de largura abaixo. As classes `outline-primary outline-offset-2` definem a cor e o desvio.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### Foco

O contorno fica mais espesso no foco. Clique no primeiro botão, em seguida, pressione Aba para focar o segundo. O prefixo `focus:` responde a ambos os métodos, enquanto `focus-visible:` responde ao foco do teclado aqui.

:::example {id="utilities/outline/outline-width-states" label="focus: e focus-visible:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `focus-visible:`, `focus:`. Exemplo: `focus-visible:outline-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## Como usar

| Classe | Largura em `1rem = 16px` |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

Uma classe de largura precisa de um estilo de contorno, uma vez que o padrão é `none`. Adicione a classe central `outline` ou uma classe [estilo de contorno](/pt-br/utilities/outline/outline-style/).

### Classes de contorno e delineamento Core

| Classe | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

O `outline` define a largura, cor e estilo juntos, criando um contorno sólido de um pixel na cor da borda da superfície. As classes de largura e cor podem então sobrepor as suas respectivas propriedades. O `outline-none` limpa a largura do contorno. Estas classes não têm prefixos de visor ou estado.

O núcleo desenhar o foco do teclado com uma regra `:focus-visible` que lê as variáveis de foco. Veja [Foco](/pt-br/guide/size-and-type/focus/). Em um elemento focalizável, o `outline-none` também remove este anel. A classe `outline` substitui-o com seu próprio contorno fino. Para manter o foco visível, adicione classes de estado como o `focus-visible:outline-2 focus-visible:outline-primary`.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">Enviar</button>
```

## Limitações

- O `outline-0` define a largura do contorno para zero, removendo o indicador de foco visível em um elemento focado.
- Esta família suporta `focus:` e `focus-visible:`. Não tem prefixos de visualização.

## Veja também

- [Estilo do contorno](/pt-br/utilities/outline/outline-style/)
- [Cor do contorno](/pt-br/utilities/outline/outline-color/)
- [Afastamento do contorno](/pt-br/utilities/outline/outline-offset/)
- [Foco](/pt-br/guide/size-and-type/focus/)
