---
title: "Seletor de datas"
description: "Estilize dias, datas selecionadas, intervalos, meses e anos na superfície do calendário."
profile: reference
---

# Seletor de datas

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

O calendário exibe os dias do mês e destaca a data ou o intervalo selecionado. Use as classes para estilizar um calendário gerado pelo seu código ou pelo servidor. O [componente inteligente do seletor de datas](/pt-br/smart/forms/datepicker/) usa a mesma apresentação e acrescenta navegação, seleção de datas e controle pelo teclado.

## Exemplo

:::example {id="components/datepicker/overview" label="Mês com um dia selecionado"}
:::

## Marcação

Dentro de `sf-datepicker`, coloque o cabeçalho `sf-datepicker-top`, uma linha `sf-datepicker-row` com os dias da semana em `sf-datepicker-weekday` e `sf-datepicker-main` com uma linha de dias `sf-datepicker-row`.

- `sf-datepicker` define a superfície do calendário, com fundo elevado, sombra, cantos arredondados e espaço para sete dias por linha. Use `role="group"` e identifique o mês em `aria-label`.
- `sf-datepicker-top` com os utilitários `grid items-cross-center` divide o cabeçalho em três colunas: botão anterior, `sf-datepicker-period` com o mês e botão seguinte. Use `sf-icon-button--size-1/2` nas setas, como no seletor inteligente, para que o cabeçalho tenha a altura de uma linha de dias.
- Coloque os rótulos `sf-datepicker-weekday` em uma linha `grid grid-col-7`. Oculte a linha das tecnologias assistivas, pois cada botão de dia já anuncia a data completa.
- Use `<button type="button" class="sf-datepicker-day">` para cada dia, com o número em `sf-datepicker-day-date` e a data completa em `aria-label`.
- Para selecionar mês ou ano, coloque `sf-datepicker-context` com botões `sf-datepicker-text` sobre a grade de dias.

## Variantes

### Aparência dos dias

`sf-datepicker-day-off` colore os números dos fins de semana sem impedir a seleção. `sf-datepicker-another-month` reduz o destaque dos dias dos meses vizinhos na primeira e na última semana. Use `sf-datepicker-day-info` abaixo do número para indicar, por exemplo, vagas disponíveis, quantidade de eventos ou preço. Use `sf-datepicker-day-special` para marcar com um ponto um feriado ou dia com evento.

:::example {id="components/datepicker/day-kinds" label="Aparência dos dias"}
:::

### Células de mês e ano

Use `sf-datepicker-text` para selecionar mês ou ano sem mostrar os dias. As células aceitam os mesmos estados dos dias: `active`, `disabled` e as classes de intervalo `sf-datepicker-text-start`, `sf-datepicker-text-selected` e `sf-datepicker-text-end`. Use uma grade sem espaçamento (`grid grid-col-3` sem `gap-*`) para manter contínuo o destaque do intervalo. Todas as células do intervalo, inclusive as internas, recebem `aria-pressed="true"`.

:::example {id="components/datepicker/text-cells" label="Células de mês e ano"}
:::

## Estados

As classes e o atributo nativo `disabled` do botão controlam os estados dos dias. O componente trata os estados de ponteiro e pressionamento automaticamente.

### Selecionado

A classe `active` preenche o dia selecionado com a cor primária, inclusive nos fins de semana. Informe a seleção também em `aria-pressed="true"` ou `aria-label`.

:::example {id="components/datepicker/state-active" label="Dia selecionado"}
:::

### Intervalo de datas

Aplique `sf-datepicker-day-start` ao primeiro dia, `sf-datepicker-day-selected` aos dias intermediários e `sf-datepicker-day-end` ao último. As extremidades usam a cor primária e têm cantos externos arredondados. Os dias intermediários recebem um tom mais claro.

:::example {id="components/datepicker/state-range" label="14 a 18 de setembro"}
:::

### Desabilitado

O atributo nativo `disabled` ou a classe `disabled` reduz o destaque do número e do rótulo. Um fim de semana desabilitado perde a cor de fim de semana. O atributo nativo `disabled` também retira o dia da ordem de foco.

:::example {id="components/datepicker/state-disabled" label="Dias desabilitados"}
:::

### Foco

Ao navegar até um dia com Tab, `:focus-visible` exibe o contorno de foco. O exemplo usa a classe `focus-visible` para reproduzir o estilo de `:focus-visible`.

:::example {id="components/datepicker/state-focus" label="Dia em foco"}
:::

## Acessibilidade

- Informe a data completa do botão em `aria-label`, por exemplo, “15 de setembro de 2026”. Somente o número não informa o mês e o ano a quem usa leitor de tela.
- Além da cor, indique seleção, intervalos, fins de semana e indisponibilidade com `aria-pressed`, `disabled` e texto em `aria-label`. Na marcação estática baseada em classes, o dia é um botão com `aria-pressed`. O [seletor de datas inteligente](/pt-br/smart/forms/datepicker/) usa uma tabela com `role="grid"`. Cada dia recebe `role="gridcell"` e `aria-selected`, e o dia atual recebe `aria-current="date"`.
- Marque o dia atual com `aria-current="date"` ou a classe `sf-datepicker-day-today`. O calendário desenha uma borda ao redor dele.
- Para navegar entre dias e meses com as setas, Home, End e as teclas de mudança de mês, use o seletor inteligente ou implemente a navegação na aplicação. As classes cuidam apenas da apresentação.
- No modo de cores forçadas, dias selecionados e desabilitados usam as cores do sistema.

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-datepicker` |
| Partes | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| Modificadores | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-datepicker` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-datepicker-background-color` | Fundo do calendário e das listas de meses e anos. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | Cor do número do dia em repouso. Dias de meses vizinhos, fins de semana, dias desabilitados e dias selecionados usam cores próprias. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | Dia selecionado e extremidades do intervalo selecionado. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | Número do dia selecionado. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | Dias intermediários do intervalo selecionado. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | Nomes dos dias da semana acima da grade. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | Cor dos fins de semana. Os números usam um vermelho da paleta independente da cor de erro. Nos meses vizinhos, esse vermelho é aplicado a 80%. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-datepicker`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-datepicker--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`: `1` | `opacity` |
| `--sf-datepicker-context--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-context`: `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`: `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-main`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker.sf-datepicker--presets`: `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-row`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-text`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker-text`: `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-top`: `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`: `var(--sf-datepicker--day-off-color)` | `color` |

## Veja também

- [Componente inteligente do seletor de datas](/pt-br/smart/forms/datepicker/)
