---
title: "Avisos"
description: "Destaque uma dica, um aviso, um erro ou uma confirmação no fluxo da página."
profile: reference
---

# Avisos

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

O aviso aparece no fluxo da página para dar uma dica, alertar sobre um problema, informar um erro ou confirmar um resultado relativo à página ou à seção. Para informar o estado do produto inteiro, use [Barra de alerta](/pt-br/smart/feedback/alert-bar/). Para uma resposta breve a uma ação, use [tostada](/pt-br/components/feedback/toast/). Para solicitar uma decisão, use [diálogo de confirmação](/pt-br/smart/actions/confirm/).

## Exemplo

:::example {id="components/alerts/basic" label="Aviso informativo"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. Dentro de `sf-alert`, coloque o ícone `sf-icon` e `sf-alert-wrap`. O contêiner recebe `sf-alert-content`, que contém `sf-alert-text` e `sf-alert-supporting-text`.

- Aplique uma classe de status e uma classe de aparência ao bloco `sf-alert`.
- Use `sf-alert-text` para o título e `sf-alert-supporting-text` para a explicação. Ambos têm o mesmo tamanho de fonte, mas o título usa peso médio.
- O ícone é opcional e decorativo. Oculte-o dos leitores de tela com `aria-hidden="true"`.
- Coloque os botões de ação em `sf-alert-buttons` dentro de `sf-alert-wrap`. O botão de fechar deve ser o último filho do bloco.

## Variantes

### Status

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [referência da classe](#classes)

O status define as cores do fundo, da borda, do texto e do ícone. O Framework oferece cinco opções: `sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning` e `sf-alert--error`. Use `neutral` para uma dica comum. Para as demais mensagens, escolha o status conforme o significado.

:::example {id="components/alerts/overview" label="Estados dos avisos"}
:::

### Aparência

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [referência da classe](#classes)

Use `sf-alert--default` para um aviso independente, com fundo e borda. Para um aviso discreto no fluxo da página, use `sf-alert--outlined`, que exibe apenas a borda. Use `sf-alert--flat` quando o aviso precisar de fundo e a superfície ao redor já tiver borda própria. Mantenha a mesma aparência ao longo de um fluxo.

:::example {id="components/alerts/appearance" label="Aparência dos avisos"}
:::

### Ações

Para a primeira ação, use um botão cinza de tom suave (`sf-button--tonal sf-button--on-surface`), no tamanho `1`, com `sf-button--height-low`. Para uma segunda ação, use `sf-button--ghost sf-button--on-surface` na mesma altura. Os botões mantêm a superfície independentemente do status. O botão de fechar usa `sf-icon-button--close` na mesma altura reduzida, com `sf-close--size-1`. O ícone × mede 16 px (14 px no celular) e usa a cor do texto a 64% de opacidade: preto no tema claro, branco no escuro. Ele mantém essa cor em todas as variantes e assume a cor do texto do aviso quando o ponteiro passa sobre ele.

Quando há espaço, os botões ficam ao lado do texto: um botão a partir de 36rem (576 px) e dois a partir de 48rem (768 px). Em avisos mais estreitos, ficam abaixo. Para mantê-los abaixo em todas as larguras, especialmente em mensagens longas, use `sf-alert--actions-under`. Nesse layout, o espaço abaixo do último botão é igual ao espaço acima do ícone de status.

:::example {id="components/alerts/actions-layout" label="Posição dos botões de ação"}
:::

### Explicação antes de uma ação

Para explicar uma ação que o usuário está prestes a executar, use `sf-alert--info sf-alert--outlined` apenas com borda, sem botões de ação ou de fechar. Reserve os links no texto para ajuda, como “Saiba mais”. Eles herdam a cor do texto. Coloque outras ações em `sf-alert-buttons`.

:::example {id="components/alerts/callout" label="Explicação antes de uma ação"}
:::

### Anatomia

Apenas o título é obrigatório. Acrescente explicação, ícone, ações e botão de fechar conforme necessário. O ícone assume a cor do status, ou a cor secundária do texto em `neutral`. O aviso usa o tamanho de texto padrão e não tem variantes de tamanho.

:::example {id="components/alerts/composition" label="Partes de um aviso"}
:::

## Acessibilidade

- Em avisos inseridos dinamicamente, use `role="status"` para mensagens de rotina e `role="alert"` para erros urgentes. Um aviso presente no carregamento inicial dispensa o papel de região dinâmica.
- Explique a mensagem com palavras. A cor e o ícone reforçam o significado.
- Dê ao botão de fechar um nome acessível, por exemplo `aria-label="Fechar aviso"`.
- Se o foco estiver dentro do aviso ao fechá-lo, o aplicativo deve movê-lo para o próximo elemento lógico. Ao remover o aviso, o elemento que tinha foco também é removido.

## JavaScript

O script trata os cliques dentro de `.sf-alert`:

| Atributo do botão | Comportamento |
|:---|:---|
| `data-action="value"` | O bloco dispara `sf-alert-action` e o aviso permanece visível. |
| `data-close` | O bloco dispara `sf-alert-close` e é removido. |

No exemplo, “Baixar” informa a ação escolhida e mantém o aviso aberto. O botão × remove o aviso. É possível restaurá-lo no próprio exemplo depois de fechá-lo.

Ambos os eventos se propagam. Em `sf-alert-action`, o objeto `detail` contém `action` (valor do atributo), `alert` e `trigger`. Em `sf-alert-close`, contém `alert` e `trigger`. Botões desativados (`disabled` ou `aria-disabled="true"`) não disparam nenhum dos eventos. Ao ser removido, o bloco recebe `closing` e desaparece gradualmente, seguindo os tokens de movimento. Se o sistema estiver configurado para reduzir movimento, o bloco desaparece imediatamente.

:::example {id="components/alerts/actions" label="Aviso com botão para baixar" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

Para responder a uma ação:

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-alert` |
| Peças | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| Modificadores | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-alert`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-alert-background-color` | Cor de fundo do aviso. | `var(--sf-surface-container)` (varia conforme aparência e status) |
| `--sf-alert-border-color` | Cor da borda. | `var(--sf-outline)` (varia conforme aparência e status) |
| `--sf-alert-color` | Cor do texto. | `var(--sf-on-surface)` (varia conforme aparência e status) |
| `--sf-alert-border-width` | Espessura da borda nos quatro lados. | `var(--sf-px)` |
| `--sf-alert-radius` | Raio dos cantos. | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | Espaçamento antes e depois do conteúdo no eixo em linha. | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | Espaçamento acima e abaixo do conteúdo. A primeira linha cabe na altura de um controle baixo. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | Espaço entre o ícone, o texto e os botões. | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-alert`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-alert--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | Sem valor padrão. Definida por modificadores, como `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | Sem valor padrão. Definida por modificadores, como `.sf-alert.closing`: `0` | `opacity` |
| `--sf-alert-buttons--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-buttons`: `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-content`: `transparent` | `background-color` |
| `--sf-alert-content--gap` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-content`: `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-supporting-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-wrap`: `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | Sem valor padrão. Definida por modificadores, como `.sf-alert .sf-alert-wrap`: `var(--sf-space-1/2)` | `gap` |

## Veja também

- [Notificação temporária](/pt-br/components/feedback/toast/)
- [Alerta componente inteligente](/pt-br/smart/feedback/alert/)
