---
title: "Etapas"
description: "Mostre as etapas de um processo em sequência e indique a posição atual."
profile: reference
---

# Etapas

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

O componente de etapas mostra o progresso em uma compra, publicação, configuração ou outro processo, distinguindo as etapas concluídas, a atual e as próximas. Use-o para três ou mais etapas em ordem fixa. Para seções sem ordem obrigatória, use [abas](/pt-br/components/navigation/tabs/). Para instruções numeradas como “1. Abra as configurações, 2. Clique em…”, use [procedimento](/pt-br/components/content/procedure/). Os números têm a aparência dos marcadores sem exigir a marcação de `sf-steps`.

## Exemplo

:::example {id="components/step/overview" label="Etapas de uma compra"}
:::

## Marcação

O [Componente inteligente `sf-steps`](/pt-br/smart/navigation/steps/) renderiza os passos. O servidor pode gerar o mesma marcação baseado em classes. Dentro do `sf-steps`, a lista `ol.sf-steps-container` contém itens `li.sf-step`. Cada `sf-step-body` contém um `sf-step-marker` e `sf-step-content` com um rótulo `sf-step-container`.

- Defina o estilo de marcador (`sf-steps--marker-number` ou `sf-steps--marker-dot`) e a disposição (`sf-steps--layout-row`, `-column` ou `-count`) na raiz `sf-steps`.
- Use um `ol` com `role="list"` e um `aria-label` que nomeie o processo.
- Cada passo carrega a sua classe `sf-step--state-<state>`. Adicione o `sf-step--passed` aos passos antes do atual para colorir os seus conectores que saem. Dê o passo atual `aria-current="step"`.
- Cada etapa desenha seu próprio conector, dispensando divisores separados.
- Marque a marcação decorativo com `aria-hidden="true"` e repita o estado como texto `sr-only` dentro da etiqueta.

## Variantes

### Estado da etapa

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [referência](#classes)

Os formatos de marcadores distinguem estados mesmo sem cor. Os passos completados usam uma marca de checkmark preenchida, o passo atual um marcador preenchido com um anel separado, os passos próximos um contorno vazio, erros uma marca de exclamação na cor do erro e pulam os passos um contorno traçado. O componente inteligente desenhar um indicador de carga dentro da marcação para um passo em execução. Uma linha de cor primária de 2 px conecta os passos até o atual, seguido por uma linha fina.

:::example {id="components/step/stages" label="Etapas concluídas, ignoradas, com erro, atual e futuras"}
:::

### Marcador

`sf-steps--marker-number`, `sf-steps--marker-dot` • [referência](#classes)

Por padrão, as etapas são numeradas. Use pontos para indicar o andamento de forma simples ou em um cartão compacto. Eles preservam os mesmos estados visuais: preenchido, com anel ou apenas contornado.

:::example {id="components/step/markers" label="Números e pontos"}
:::

### Layout

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [referência](#classes)

Use uma linha para três a seis etapas curtas. No layout em coluna, `sf-step-text` acrescenta abaixo do rótulo uma data, um horário ou a explicação de um erro. Quando o espaço é estreito, o layout de contagem mostra “Etapa 2 de 5 · Entrega” sobre uma barra de progresso. O componente inteligente escolhe o layout conforme a largura com `layout="auto"`.

:::example {id="components/step/state-current" label="Coluna com uma segunda linha"}
:::

No layout de contagem, a raiz contém `sf-steps-count` acima da lista oculta de etapas. O elemento `sf-steps-count-line` mostra a posição (“Etapa 2 de 4 ·”) e o rótulo da etapa atual. Abaixo, aparece [barra de progresso](/pt-br/components/feedback/progress-bar/) de tamanho 1/3.

:::example {id="components/step/count" label="Etapa 2 de 4"}
:::

### Tamanho

`sf-steps--size-1/2`, `sf-step--size-1/2` • [referência](#classes)

O tamanho 1 é o padrão e usa um marcador de 24 px. Use o `1/2` para um painel estreito ou uma interface densa, com um marcador de 20 px e texto menor. Os marcadores correspondem à altura da linha para o seu tamanho, pelo que o tamanho 1 também usa um marcador de 20 px na densidade compacta e nos telefones. Aplique a classe tanto na raiz como em cada passo.

:::example {id="components/step/sizes" label="Tamanhos 1/2 e 1"}
:::

## Estados

### Desativado

Use o `sf-step--disabled` para diminuir o passo e adicionar o `aria-disabled="true"`.

:::example {id="components/step/state-disabled" label="Etapas desativadas"}
:::

### Retorno a uma etapa

Represente uma etapa que o usuário pode revisitar com um `button.sf-step-body.sf-step-control` nativo. Ele ganha destaque sob o ponteiro e um indicador de foco via teclado. A etapa atual permanece como conteúdo simples.

:::example {id="components/step/state-focus" label="Etapa concluída como botão"}
:::

## Acessibilidade

- Use uma lista ordenada `ol` com `aria-label` e marque a etapa atual com `aria-current="step"`.
- Informe o estado em texto `sr-only` dentro do rótulo para que a informação também esteja disponível sem o formato da marcação.
- Mantenha ao lado das etapas o título da tela e os botões “Voltar” e “Avançar”.
- O componente inteligente `sf-steps` permite selecionar etapas pelo teclado e dispara `sf-steps-change`.

## Classes

**`sf-steps`**

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-steps` |
| Peças | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| Modificadores | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| Tamanhos | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-step` |
| Peças | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| Modificadores | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| Tamanhos | `sf-step--size-1`, `sf-step--size-1/2` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Renomeações e remoções exigem aviso prévio no histórico de alterações, assim como as mudanças em atributos. Você pode defini-las no componente (`.sf-steps`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-steps-gap` | Lacuna entre passos em uma linha. O conector para muito antes da marcação seguinte, combinando com a lacuna após o rótulo de passos. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | Conector entre os passos após o atual. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | A cor da etiqueta e do número para os passos próximos ou que não se encontram. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | Esboço de um marcador vazio para um passo próximo ou pulado. | `var(--sf-outline)` |
| `--sf-steps-step-radius` | Passo raio de canta marcação. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | Anel de marcação de passo atual (2 px com um gap de 2 px). | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | Cor de progresso para marcadores completados e atuais e o conector até o passo atual. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### Implementação

As demais variáveis são internas. Os modificadores definem seus valores e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-steps`, `.sf-step`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | Desativar. Definir por modificadores como `.sf-steps--marker-number .sf-step`: `var(--sf-step--marker)` | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## Veja também

- [Abas](/pt-br/components/navigation/tabs/)
- [Passos componentes inteligentes](/pt-br/smart/navigation/steps/)
