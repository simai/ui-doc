---
title: "Controle deslizante"
description: "Selecione um valor ou os dois limites de um intervalo em uma escala."
profile: reference
---

# Controle deslizante

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Arraste o seletor pela escala para escolher um valor ou as extremidades de um intervalo. O controle serve para ajustes aproximados, como preço, volume ou distância entre limites conhecidos. Se a precisão for importante, inclua um [campo de quantidade](/pt-br/components/forms/quantity/) ou um [campo de texto](/pt-br/components/forms/inputs/) ao lado.

## Exemplo

:::example {id="components/range-slider/overview" label="Controle de volume" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## Marcação

A marcação mínima é um `<div class="sf-range-slider">` vazio com configurações nos atributos `data-*` e um nome acessível. O script localiza os controles por `.sf-range-slider` e cria o trilho, o preenchimento e os seletores.

- `data-min` e `data-max` definem os limites da escala (0 e 100 por padrão). Em `data-start`, informe o valor inicial ou dois números separados por vírgula para dois seletores.
- `data-step` define o incremento. Sem esse atributo, o valor varia continuamente.
- Forneça um nome acessível no bloco com `aria-label` ou `aria-labelledby`. O script transfere o nome aos seletores. Para dois seletores, defina `data-lower-label` e `data-upper-label`.
- O script registra o valor atual em `data-value` no bloco.
- O controle lê a direção da escrita na inicialização. Em layouts da direita para a esquerda, o mínimo fica à direita.

## Variantes

### Valor único ou intervalo

Sem `data-multiple`, há apenas um seletor. Para um intervalo, use `data-multiple="true"` com dois números em `data-start` para os limites inferior e superior. `data-margin` define a distância mínima entre os seletores.

:::example {id="components/range-slider/multiple" label="Um ou dois seletores"}
:::

### Rótulo do valor

Acima do controle, coloque um rótulo visível e, no fim da mesma linha, o valor atual, por exemplo, “R$ 5.000–20.000”. Use `sf-range-slider-group` como contêiner do campo. A linha `sf-range-slider-head` contém o rótulo `sf-range-slider-name` e o valor `sf-range-slider-output`, como no [controle deslizante inteligente](/pt-br/smart/forms/range-slider/). O atributo `data-labelledby` associa os seletores a esse rótulo. Acrescente unidades com `data-prefix` e `data-suffix`.

Defina `data-label` para configurar o rótulo do valor do seletor. Com `none` (padrão), não há rótulo. Com `tooltip`, uma dica aparece acima do seletor durante o arraste ou enquanto ele tem foco pelo teclado. A opção legada `text` mantém o rótulo abaixo do seletor. Os rótulos permanecem dentro da escala e se unem quando os seletores se aproximam.

:::example {id="components/range-slider/labels" label="Rótulo do valor"}
:::

### Posição do rótulo

Use `data-tooltip-position` para mostrar a dica acima do seletor (`top`, padrão) ou abaixo dele (`bottom`).

:::example {id="components/range-slider/label-position" label="Posição do rótulo"}
:::

### Preenchimento da faixa

Com um seletor, o preenchimento vai do mínimo até ele. Use `data-connect="upper"` para preencher do seletor até o máximo, por exemplo, ao indicar “pelo menos”. Com dois seletores, o preenchimento ocupa o intervalo entre eles.

:::example {id="components/range-slider/connect" label="Preenchimento da faixa"}
:::

### Passo e precisão

Defina o incremento com `data-step`, que aceita notação exponencial, como `1e-3`. O passo determina as casas decimais do rótulo. `data-precision` altera apenas a precisão exibida. Eventos e tecnologias assistivas recebem o valor completo. Os números seguem o idioma da página, salvo configuração de `data-locale`. Para omitir separadores de milhar em anos ou códigos, use `data-grouping="false"`.

:::example {id="components/range-slider/precision" label="Passo e precisão"}
:::

### Controles de teclado

Por padrão, o seletor recebe foco. As setas avançam ou recuam um passo, e Home e End levam aos limites. Page Up, Page Down e Shift com uma seta movem o seletor em dez passos ou no valor definido por `data-page-step`. Use `data-keyboard="false"` para retirá-lo da ordem de foco apenas quando a aplicação oferecer outra maneira de informar o mesmo valor pelo teclado, como um campo ao lado.

:::example {id="components/range-slider/keyboard" label="Controle com e sem navegação pelo teclado"}
:::

### Marcadores de passo

`data-ticks="true"` acrescenta um ponto a cada passo em escalas de até vinte passos. Esses marcadores decorativos ficam ocultos para tecnologias assistivas.

:::example {id="components/range-slider/ticks" label="Marcadores de passo"}
:::

## Estados

Um atributo no bloco controla o estado desabilitado. O componente trata o foco, o arraste e a passagem do ponteiro.

### Desabilitado

O atributo `disabled` ou a classe `disabled` no bloco reduz o destaque do trilho e dos seletores. Os seletores recebem `aria-disabled="true"` e saem da ordem de foco. O script lê esse estado na inicialização. Para alterá-lo depois, reinicialize o controle com `SF.RangeSlider.unbind` e `SF.RangeSlider.bind`.

:::example {id="components/range-slider/state-disabled" label="Controles deslizantes desabilitados"}
:::

### Somente leitura

Defina o atributo `readonly`, a classe `readonly` ou `data-readonly="true"` no bloco para permitir o foco e impedir mudanças pelo mouse ou teclado. Os seletores recebem `aria-readonly="true"`.

:::example {id="components/range-slider/state-readonly" label="Somente leitura"}
:::

### Foco

Ao navegar até o seletor com Tab, `:focus-visible` exibe o contorno de foco. Como o componente gera o seletor, o script do exemplo acrescenta a ele a classe `focus-visible`.

:::example {id="components/range-slider/state-focus" label="Seletor em foco"}
:::

## Acessibilidade

- Cada seletor tem `role="slider"` com `aria-valuemin`, `aria-valuemax`, `aria-valuenow` e `aria-valuetext`, que inclui o prefixo e o sufixo. Quando há dois seletores, os limites de cada um consideram o outro e `data-margin`.
- Dê ao controle um nome acessível usando `aria-label` ou `aria-labelledby` no bloco. Para dois seletores, use `data-lower-label` e `data-upper-label`.
- As setas alteram o valor em um passo. Em layouts da direita para a esquerda, as setas horizontais invertem o sentido. Home e End levam o seletor a um dos limites.
- Disponibilize um campo ao lado para digitar o valor exato.
- Com `prefers-reduced-motion`, os seletores mudam de posição sem animação. No modo de cores forçadas, seletores e trilho usam as cores do sistema.

## JavaScript

O controle dispara no bloco eventos que se propagam. `detail` contém `value` (um número ou uma lista de dois números), `values` (sempre uma lista), `handle` (índice do seletor) e `component` (o bloco).

| Evento | Quando é disparado |
| :--- | :--- |
| `sf-range-slider-start` | O seletor começa a se mover. |
| `sf-range-slider-update` | O valor muda durante o movimento do seletor. |
| `sf-range-slider-end` | O movimento termina. |
| `sf-range-slider-set`, `sf-range-slider-change` | O valor é definido. |
| `change` | O usuário define o valor. `setValue` não dispara esse evento. |

No exemplo, a página filtra os projetos por orçamento quando o usuário solta o seletor.

:::example {id="components/range-slider/change" label="Filtro de orçamento" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

Use `SF.RangeSlider` para acionar o controle por código.

| Função | Comportamento |
| :--- | :--- |
| `SF.RangeSlider.getValue(root)` | Retorna um número ou um array com dois números. |
| `SF.RangeSlider.setValue(root, value)` | Define o valor a partir de um número, um array ou uma string, como `"20,80"`. |
| `SF.RangeSlider.bind(root)` | Reinicializa o controle, por exemplo, após `unbind`, e retorna a instância. |
| `SF.RangeSlider.unbind(root)` | Desconecta o controle e remove sua marcação. |

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-range-slider` |
| Partes | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| Tamanhos | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-range-slider` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-range-slider-track-color` | Preenchimento da parte do trilho fora da seleção. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | Preenchimento da parte selecionada do trilho. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | Cor do círculo do seletor em repouso. O seletor desabilitado usa uma cor própria. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | Cor do centro do seletor vazado. Deixe a variável sem valor para obter um círculo sólido ou defina uma cor para o centro. | `transparent` |
| `--sf-range-slider-value-color` | Cor do valor exibido como texto ou em uma dica. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-range-slider`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-range-slider--hit` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-range-slider .sf-range-slider-touch-area`: `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))` | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-range-slider--row` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-range-slider-group--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-range-slider-group--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-range-slider--text-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-range-slider-group--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |

## Veja também

- [Componente inteligente de controle deslizante](/pt-br/smart/forms/range-slider/)
