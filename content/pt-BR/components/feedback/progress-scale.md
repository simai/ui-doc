---
title: "Escala de progresso"
description: "Mostre o progresso em dez segmentos, um para cada dez pontos percentuais."
profile: reference
---

# Escala de progresso

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

A escala de progresso divide uma operação em dez segmentos, um por dez pontos percentuais. Use-a quando uma barra contínua for pouco informativa, por exemplo no preenchimento de um perfil ou nas etapas de configuração. Para um valor que muda continuamente, use [barra de progresso](/pt-br/components/feedback/progress-bar/). Com `data-steps`, a escala mostra um nível em 2 a 10 segmentos, como “4 de 5”.

## Exemplo

:::example {id="components/progress-scale/basic" label="Escala em 60%"}
:::

## Marcação

Comece com um bloco `sf-progress-scale` vazio e seus atributos. O script cria `sf-progress-scale-container` com dez segmentos `sf-progress-scale-block` e um rótulo `sf-progress-scale-text` para a porcentagem.

- Defina `data-value` entre 0 e 100. A contagem de segmentos preenchidos é arredondada para baixo: 31% preenche três segmentos e o quarto só é preenchido ao chegar a 40%.
- Para uma quantidade limitada (`role="meter"`), em vez do progresso de uma tarefa, use `data-meter="true"`.
- Defina o tamanho com `data-size` e o status com `data-tone`. O script aplica as classes `sf-progress-scale--size-*`, `sf-progress-scale--<status>` e `sf-progress-scale--<multiple-of-ten>` correspondentes e remove as demais. Deixe o script gerenciar essas classes.
- Para escolher quantos segmentos mostrar, defina `data-steps` entre 2 e 10. Consulte [Nível](#nível).
- `data-warning-at` e `data-error-at` definem limites percentuais. O primeiro aplica a cor de aviso e o segundo a cor de erro, exceto se `data-tone` especificar um status mais grave.
- `data-show-text="false"` oculta o rótulo numérico.
- Nomeie a escala com `data-label` e use `data-value-text` para fornecer um texto alternativo aos leitores de tela.

## Variantes

### Status

O status determina a cor dos segmentos preenchidos. Sem o atributo, eles usam a cor primária do tema. `data-tone` aceita `neutral` (cinza), `info`, `success`, `warning` e `error`.

:::example {id="components/progress-scale/status" label="Estados da escala de progresso"}
:::

### Nível

`sf-progress-scale--level` • [referência da classe](#classes)

Defina `data-steps` entre 2 e 10 para mostrar um nível em vez da porcentagem. Com `data-steps="5"` e `data-value="80"`, quatro segmentos são preenchidos, o rótulo mostra “4 de 5” e o leitor de tela anuncia esse valor. O número de segmentos é arredondado para baixo, assim como no modo percentual. Para uma descrição como “Boa” ao medir a força da senha, use `data-value-text`. O script aplica `sf-progress-scale--level` automaticamente.

:::example {id="components/progress-scale/level" label="Nível em cinco segmentos"}
:::

### Tamanho

Os cinco passos de `data-size` (`1/3`, `1/2`, `1`, `2` e `3`) alteram a altura dos segmentos e o tamanho da fonte do rótulo. O número de segmentos permanece o mesmo. O tamanho padrão é `1`.

:::example {id="components/progress-scale/sizes" label="Tamanhos da escala de progresso"}
:::

### Na linha de texto

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [referência da classe](#classes)

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1` e `sf-progress-scale--line-2` encaixam a escala em uma linha de texto do passo correspondente. O bloco assume a altura da linha e o rótulo fica à direita dos segmentos, preservando a altura das linhas em tabelas e listas.

:::example {id="components/progress-scale/line" label="Escala na linha de texto"}
:::

## Acessibilidade

- O script define `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` e `aria-valuenow` no bloco e oculta o contêiner dos segmentos com `aria-hidden="true"`.
- Defina o nome com `data-label` ou associe um rótulo visível com `aria-labelledby`. Sem nome, leitores de tela anunciam apenas o número.
- Se a porcentagem não for clara, use `data-value-text` para informar um valor como “3 de 10 etapas”. Esse texto é usado em `aria-valuetext`.

## JavaScript

O script encontra blocos `.sf-progress-scale` ao carregar a página e quando novos elementos são inseridos. Para atualizar uma escala já renderizada, use `SF.ProgressScale.setState(element, state)`. Os campos `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` e `errorAt` correspondem aos atributos. `SF.ProgressScale.getState(element)` retorna os valores atuais.

:::example {id="components/progress-scale/update" label="Alteração do valor por script"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

O componente registra a classe `ProgressScale`. `SF.Loader` já está disponível quando `sf-loader-init` ocorre em `window`. Depois do registro, `SF.Loader.ready('ProgressScale', callback)` passa a classe à função de retorno.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'Preenchimento do perfil'}});
  document.querySelector('#profile').append(scale.render());
}));
```

Parâmetros: `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` e `errorAt`. O componente não dispara eventos.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-progress-scale` |
| Peças | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| Modificadores | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| Tamanhos | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-progress-scale`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-progress-scale-fill-color` | Cor dos segmentos concluídos. Sem valor explícito, usam a cor primária do tema ou a cor do status atual. | `var(--sf-primary)` (varia conforme estado) |
| `--sf-progress-scale-track-color` | Cor dos segmentos vazios. | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | Espaço entre os dez segmentos. | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | Raio dos cantos de cada segmento. | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | Cor da porcentagem visível. | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | Espaço entre os segmentos e a porcentagem. | `var(--sf-space-1/4)` (varia conforme tamanho) |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-progress-scale`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-progress-scale--size-1/3`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | Sem valor padrão. Definida por modificadores, como `.sf-progress-scale--size-1/3`: `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-progress-scale--size-1/3`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | Sem valor padrão. Definida por modificadores, como `.sf-progress-scale--size-1/3 .sf-progress-scale-container`: `var(--sf-a4)` | `height` |

## Veja também

- [Barra de progresso](/pt-br/components/feedback/progress-bar/)
- [Componente inteligente da escala de progresso](/pt-br/smart/feedback/progress-scale/)
