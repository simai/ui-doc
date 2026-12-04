---
title: "Etapas de uma instrução"
description: "Apresente instruções em etapas numeradas, cada uma com seu próprio conteúdo."
profile: reference
---

# Etapas de uma instrução

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Um procedimento mostra uma sequência de ações de cima para baixo, como instalação, configuração ou migração. Cada passo pode conter parágrafos, listas, código ou outro conteúdo. Um marcador de número circular alinha-se com a primeira linha de cada passo, com uma linha conectando-o ao marcador seguinte. Um contador CSS fornece os números e um pseudo- elemento desenhe a linha. Não é necessário o JavaScript.

## Exemplo

:::example {id="components/procedure/overview" label="Sequência com uma etapa concluída"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<ol class="sf-procedure">` contendo um `<li class="sf-procedure-step">` por passo com `sf-procedure-title` e `sf-procedure-content`.

- Use o `.sf-procedure` em um `ol` nativo. O componente remove os marcadores padrão da lista e numera os passos de 1.
- Use o `.sf-procedure-step` em um `li` nativo para cada passo. O marcador fica na primeira coluna e o título e conteúdo ocupam o segundo.
- `.sf-procedure-title` é um título curto e opcional, centralizado ao lado do marcador. Sem ele, a primeira linha do conteúdo aparece ao lado do marcador.
- `.sf-procedure-content` organiza o conteúdo de cada etapa em uma coluna com o espaçamento do texto e redefine as margens dos blocos.

A linha de conexão chega ao início do próximo passo, mantendo os marcadores conectados a qualquer altura do passo.

Para mostrar qual tela um usuário alcançou em um fluxo de trabalho, use o [`sf-steps`](/pt-br/components/navigation/step/). Um procedimento apresenta instruções legíveis. Seu número se parece com um marcador `sf-steps`: um círculo oco tão alto como uma linha de texto (24 px, ou 20 nos telefones e em regiões compactas).

O bloco de conteúdo `content.steps` usa este componente. O `props.current` marca os passos anteriores como completos e o passo especificado como atual. Defina o `props.layout` para `timeline` ou `list`. Veja o [Blocos de conteúdo](/pt-br/guide/layouts/content-and-data/content-types/).

## Variantes

### Sem um conector

`sf-procedure--list` • [Referência](#classes)

Use o `sf-procedure--list` para remover a linha de conexão em uma lista curta.

:::example {id="components/procedure/list" label="Lista curta de etapas"}
:::

## Estados

Um procedimento pode rastrear o local do leitor. Use o `sf-procedure-step--complete` para preencher um marcador de passos completo com a cor primária e o `sf-procedure-step--current` para delinear o passo atual. Sem estas classes todos os marcadores são neutros.

:::example {id="components/procedure/states" label="Etapas concluídas, atual e futuras"}
:::

## Acessibilidade

Marque também o passo atual com `aria-current="step"` para que os leitores de tela possam identificá-lo. No modo de cores forçadas, os contornos dos marcadores e a linha de conexão usam `CanvasText`.
## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-procedure` |
| Partes | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| Modificadores | `sf-procedure--list` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-procedure`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-procedure-marker-background-color` | Preenchimento do marcador de passo. O padrão é um círculo não preenchido como um marcador de passos sf. Concluído e os passos atuais têm seus próprios preenchimentos. O legado -- sf- processo- marcador- fundo permanece disponível como um retalho até 2027-01-01. | `transparent` |
| `--sf-procedure-marker-color` | Número em um marcador de passos próximo, na mesma cor de texto de dica que um marcador de passos sf. Um passo completo mostra uma marca de seleção. O passo atual mostra o seu número na cor primária. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | Cor da linha para o próximo marcador. | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | Largura da linha entre os marcadores. | `var(--sf-px)` |
| `--sf-procedure-gap` | Lacuna entre os passos. | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | Lacuna entre o marcador e o conteúdo do passo: 12 em todas as larguras e densidades, combinando a lacuna entre o marcador e a etiqueta em sf- passos. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-procedure`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
