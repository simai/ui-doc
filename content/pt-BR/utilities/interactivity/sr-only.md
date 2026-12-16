---
title: "Conteúdo visualmente oculto"
description: "Esconder o texto visualmente enquanto o mantém disponível para os leitores de tela, ou restaurá-lo para visualizar."
---

# Conteúdo visualmente oculto

O `sr-only` oculta um elemento visualmente enquanto o mantém na árvore de acessibilidade para que os leitores de tela possam lê-lo. O `not-sr-only` restaura a sua exibição normal. Use estas classes para etiquetas de botão de ícones, títulos de seções visualmente distintas e instruções para usuários de leitor de tela.

## Exemplo

O primeiro botão mostra apenas o . Sua janela . Fechar texto é visualmente oculta com o `sr-only`. O segundo botão restaura o mesmo texto com o `not-sr-only`.

:::example {id="utilities/interactivity/sr-only" label="sr-only e not-sr-only"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-px` | `1px` |

## Como usar

O `sr-only` reduz o elemento a um pixel, corta o conteúdo e o remove do fluxo para que não ocupe espaço. O elemento permanece na ordem DOM e leitura.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">Fechar janela</span>
</button>
```

`not-sr-only` reverte o `sr-only` no mesmo elemento, incluindo quando um modelo compartilhado aplica o `sr-only`.

| Tarefa | Classe |
| :--- | :--- |
| Ocultar o texto visualmente e mantê-lo disponível para os leitores de tela | `sr-only` |
| Esconder conteúdo de todos | [`hidden`](/pt-br/utilities/layout/display/) ou o atributo `hidden` |
| Mantenha o conteúdo visível, mas esconda-o dos leitores de tela | O atributo `aria-hidden="true"` |

## Limitações

- Esta família não tem prefixos de ponto de quebra ou estado, incluindo `focus:not-sr-only`. Use uma regra personalizada do `:focus` para um link .Skip to content .
- Evite esconder elementos que os usuários podem alcançar com a Aba. O foco se moveria para um elemento invisível.
- Um rótulo com `sr-only` permanece visualmente escondido dentro do `sf-button`. Sua declaração `position: absolute !important` tem precedência sobre a declaração comum `position: relative` em `.sf-button > *`. O rótulo ainda nomeia o botão para leitores de tela. Se o botão não tiver rótulo de texto, dê-lhe um nome acessível com o `aria-label`.

## Veja também

- [Modo de exibição](/pt-br/utilities/layout/display/)
- [Visibilidade](/pt-br/utilities/layout/visibility/)
- [Foco](/pt-br/guide/size-and-type/focus/)
