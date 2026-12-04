---
title: "Anel de progresso"
description: "Mostre o progresso em um anel do tamanho de um controle usando apenas CSS."
profile: reference
---

# Anel de progresso

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

O anel de progresso mostra um valor entre 0 e 100 no espaço de um controle, em uma barra de ferramentas, numa linha de lista ou ao redor de um avatar. O componente usa apenas CSS. Defina o valor com uma variável no bloco. Para acompanhar o avanço de uma operação, use [Componente inteligente do anel de progresso](/pt-br/smart/feedback/progress-ring/), que gera a mesma marcação e gerencia o valor, o papel e o nome acessível. Para uma tarefa longa no corpo da página, use [barra de progresso](/pt-br/components/feedback/progress-bar/).

## Exemplo

:::example {id="components/progress-ring/basic" label="Anel com porcentagem"}
:::

## Marcação

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="Carregando arquivos"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring` define as dimensões do anel. Atribua a `--sf-progress-ring--value` um número de 0 a 100.
- `sf-progress-ring-indicator` desenha a trilha e o preenchimento. Atribua ao elemento o papel, o valor e o nome acessível para leitores de tela.
- `sf-progress-ring-content` contém a porcentagem ou uma imagem no centro. Oculte a porcentagem dos leitores de tela, pois o próprio anel já anuncia o valor. Insira um espaço inseparável antes do sinal de porcentagem, como em “62 %”.
- Aplique `sf-progress-ring-content--long` a valores de quatro caracteres, como “100 %”, para reduzir a fonte em um passo.
- Quando o valor mudar, atualize a variável e `aria-valuenow` na página.

## Variantes

### Tamanho

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [referência da classe](#classes)

Os tamanhos seguem a escala de avatares. Em cada passo, o anel ocupa as mesmas dimensões do avatar correspondente e se alinha com o avatar ou o botão de ícone na mesma linha. A partir do tamanho `2`, o centro exibe a porcentagem. Nos tamanhos menores, fica vazio, e o nome acessível do anel informa o valor.

:::example {id="components/progress-ring/sizes" label="Seis passos de tamanho"}
:::

### Status

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [referência da classe](#classes)

O status usa as cores da paleta compartilhada. Sem status, o preenchimento usa a cor primária do tema. Defina os limites na página, por exemplo “aviso a partir de 80%”. O anel não deduz o status pelo valor.

:::example {id="components/progress-ring/status" label="Cor padrão e cinco estados"}
:::

## Estados

### Valor desconhecido

`sf-progress-ring--indeterminate` • [referência da classe](#classes)

Enquanto a parte concluída for desconhecida, um arco gira sobre a trilha. Omita `aria-valuenow` e a porcentagem central. Com movimento reduzido, o arco para e o anel exibe uma trilha estática colorida.

:::example {id="components/progress-ring/indeterminate" label="Preparação de relatório"}
:::

## Como usar

### Avatar no centro

Um anel ao redor de um avatar pode indicar o uso de cota ou o preenchimento do perfil sem deslocar a imagem. Use o avatar um passo menor que o anel (`sf-avatar--size-1` dentro de um anel de tamanho `2`) para deixar 2 px entre a imagem e a linha. Para uma quantidade limitada, como o armazenamento utilizado, use o papel `meter`. Para o andamento de uma tarefa, use `progressbar`.

:::example {id="components/progress-ring/avatar" label="Avatar e uso de armazenamento"}
:::

## Acessibilidade

- Em `sf-progress-ring-indicator`, use o papel `progressbar` para o progresso de uma tarefa ou `meter` para uma quantidade limitada. Defina `aria-valuemin="0"`, `aria-valuemax="100"` e o valor atual `aria-valuenow`. Enquanto o valor for desconhecido, omita `aria-valuenow`.
- Dê ao anel um nome com `aria-label`, como “Enviando arquivos”, ou associe um rótulo visível com `aria-labelledby`. Para anunciar “3 de 5 arquivos” em vez da porcentagem, use `aria-valuetext`.
- Oculte a porcentagem central com `aria-hidden="true"` para que leitores de tela anunciem o valor uma única vez.
- Anuncie a conclusão e os erros separadamente, em texto numa região `role="status"`. Leitores de tela não anunciam todas as mudanças de valor.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-progress-ring` |
| Peças | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| Modificadores | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| Tamanhos | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-progress-ring`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-progress-ring-size` | Dimensões do anel. Por padrão, ele tem a altura de um controle do tamanho correspondente. | `var(--sf-ui-1--control-height)` (varia conforme tamanho) |
| `--sf-progress-ring-line-width` | Espessura da linha. Aceita zero sem unidade. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | Espaço entre a linha e o conteúdo central. Aceita zero sem unidade. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | Cor do preenchimento. Sem valor explícito, usa a cor do status. | `var(--sf-primary)` (varia conforme estado) |
| `--sf-progress-ring-track-color` | Cor da trilha sob o preenchimento. | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | Cor da porcentagem no centro. | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-progress-ring`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-progress-ring--content-size` | Sem valor padrão. Definida por modificadores, como `.sf-progress-ring .sf-progress-ring-content`: `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | Sem valor padrão. Definida por modificadores, como `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
      (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## Veja também

- [Componente inteligente do anel de progresso](/pt-br/smart/feedback/progress-ring/)
- [Barra de progresso](/pt-br/components/feedback/progress-bar/)
- [Indicador giratório](/pt-br/components/feedback/spinner/)
- [Avatares](/pt-br/components/content/avatars/)
