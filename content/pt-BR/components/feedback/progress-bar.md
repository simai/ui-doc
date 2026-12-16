---
title: "Barra de progresso"
description: "Mostre a porcentagem concluída de uma operação."
profile: reference
---

# Barra de progresso

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

A barra de progresso mostra a parte concluída de uma operação em uma escala de 0 a 100%. Se a porcentagem for desconhecida, use [indicador giratório](/pt-br/components/feedback/spinner/). Para dividir o progresso em etapas, use [escala de progresso](/pt-br/components/feedback/progress-scale/).

## Exemplo

:::example {id="components/progress-bar/basic" label="Progresso com o valor à direita"}
:::

## Marcação

No exemplo, `sf-progress-bar` contém a trilha `sf-progress-bar-main` com o preenchimento `sf-progress-bar-progress`.

- Defina `data-value` como um número de 0 a 100. O script ajusta a largura do preenchimento e os atributos de acessibilidade. Sem o script, a barra permanece vazia.
- O bloco e a trilha ocupam toda a largura da linha. Se houver um número à direita, a trilha cede apenas o espaço que ele ocupa.
- Quando a posição do valor estiver definida, o script escreve a porcentagem em `sf-progress-bar-text`. Omita o número na marcação.
- Todas as espessuras usam a mesma trilha neutra com extremidades arredondadas.
- Use `data-meter="true"` para indicar uma quantidade com limite conhecido (`role="meter"`), como espaço de armazenamento ou cota consumida. Como o total do medidor é conhecido, `data-indeterminate` não produz efeito quando `data-meter="true"`.
- Nomeie a barra com `data-label`. Para anunciar uma expressão em vez do número, como “3 de 5 arquivos”, use `data-value-text`.

## Variantes

### Status

O status define a cor do preenchimento. Sem o atributo de status, a barra usa a cor primária do tema. `data-tone` aceita `neutral` (cinza, como nos pontos e selos), `info`, `success`, `warning` e `error`. O script aplica a classe `sf-progress-bar--<status>` correspondente e remove as demais. Altere o atributo para mudar o estado.

:::example {id="components/progress-bar/status" label="Estados da barra de progresso"}
:::

### Tamanho

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [referência da classe](#classes)

Os cinco passos `sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1`, `sf-progress-bar--size-2` e `sf-progress-bar--size-3` ajustam a espessura da trilha e a fonte do número. Sem classe de tamanho, o script aplica `1`.

:::example {id="components/progress-bar/sizes" label="Tamanhos da barra de progresso"}
:::

### Posição do valor

Use `data-position` para posicionar o texto. Com `top`, o nome e o número aparecem em extremidades opostas da linha acima da barra. Com `inline-end`, o número aparece depois da trilha. Com `none`, apenas a barra aparece. O texto sempre fica fora da trilha. Mostre o número quando o valor exato for importante.

:::example {id="components/progress-bar/position" label="Posição do valor"}
:::

## Estados

### Quantidade de trabalho desconhecida

`sf-progress-bar--indeterminate` • [referência da classe](#classes)

Enquanto o total for desconhecido, defina `data-indeterminate="true"`. O script aplica `sf-progress-bar--indeterminate` e move um segmento pela trilha, sem mostrar o número. Quando o total estiver disponível, remova o atributo e defina `data-value`. A mesma barra passa a mostrar o valor informado. Com movimento reduzido, o segmento permanece parado.

:::example {id="components/progress-bar/indeterminate" label="Quantidade de trabalho desconhecida"}
:::

### Estado de pausa

`sf-progress-bar--paused` • [referência da classe](#classes)

Quando o trabalho for pausado, defina `data-paused="true"`. O script aplica `sf-progress-bar--paused` e interrompe a animação do segmento na barra indeterminada. A barra pausada usa a cor de aviso, exceto quando existe um estado mais grave (`error` mantém a cor de erro). Sem `data-value-text` personalizado, o leitor de tela anuncia “35%, pausado”. Explique ao lado por que a operação parou e como retomá-la.

:::example {id="components/progress-bar/paused" label="Operação pausada"}
:::

## Acessibilidade

- O script define `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` e `aria-valuenow` no bloco e mantém esses atributos sincronizados com o valor.
- Informe um nome com `data-label`, como “Enviando relatório”, ou associe um rótulo visível com `aria-labelledby`. Sem nome, o leitor de tela anuncia apenas o número, o que dificulta distinguir várias barras.
- Se a porcentagem sozinha não for clara, use `data-value-text`. O script usa esse texto em `aria-valuetext`.
- Na região que aguarda o resultado, mantenha `aria-busy="true"` até a operação terminar.

## JavaScript

Ao carregar a página, o script encontra os blocos `.sf-progress-bar` e os renderiza com base nos atributos. Para atualizar uma barra já renderizada, chame `SF.ProgressBar.setState(element, state)`. Os campos `value`, `status`, `textPosition`, `size`, `label`, `valueText`, `indeterminate`, `paused` e `meter` correspondem aos atributos. `SF.ProgressBar.getState(element)` retorna os valores atuais. As duas funções aceitam o bloco ou um de seus descendentes.

:::example {id="components/progress-bar/update" label="Alteração do valor por script"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

O componente registra a classe `ProgressBar`, que cria a barra a partir dos parâmetros. `SF.Loader` já está disponível quando `sf-loader-init` ocorre em `window`. Depois do registro, `SF.Loader.ready('ProgressBar', callback)` passa a classe à função de retorno.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'Carregando relatório'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

Parâmetros: `value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused` e `meter`. O componente não dispara eventos.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-progress-bar` |
| Peças | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| Modificadores | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| Tamanhos | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-progress-bar`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-progress-bar-fill-color` | Cor do preenchimento. Sem valor explícito, usa a cor primária do tema ou a cor do status atual. | `var(--sf-primary)` (varia conforme estado) |
| `--sf-progress-bar-track-color` | Cor da trilha sob o preenchimento. | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | Espessura da trilha. | `var(--sf-a8)` (varia conforme tamanho) |
| `--sf-progress-bar-radius` | Raio dos cantos da trilha e do preenchimento. | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | Cor da porcentagem visível. | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | Espaço entre a trilha e a porcentagem. | `var(--sf-space-1/3)` (varia conforme tamanho) |
| `--sf-progress-bar-track-size` | Largura intrínseca da trilha no layout em linha (64 quando a variável não está definida). O número fica ao lado da trilha. | `var(--sf-d6)` (varia conforme layout inline) |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-progress-bar`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-progress-bar--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar--size-1`: `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar.sf-progress-bar--inline`: `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar--size-1 .sf-progress-bar-main`: `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | Sem valor padrão. Definida por modificadores, como `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## Veja também

- [Escala de progresso](/pt-br/components/feedback/progress-scale/)
- [Indicador giratório](/pt-br/components/feedback/spinner/)
- [Componente inteligente da barra de progresso](/pt-br/smart/feedback/progress-bar/)
