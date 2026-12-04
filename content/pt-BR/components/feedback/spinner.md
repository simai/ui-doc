---
title: "Indicador giratório"
description: "Indique que uma operação está em andamento quando sua duração ou porcentagem concluída é desconhecida."
profile: reference
---

# Indicador giratório

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

O indicador giratório mostra que uma operação está em andamento quando a porcentagem concluída é desconhecida. Se ela for conhecida, use [barra de progresso](/pt-br/components/feedback/progress-bar/). Para um formulário ou cartão com layout previsível, use [esqueleto](/pt-br/components/feedback/skeleton/).

Este é o indicador de carregamento padrão do SIMAI Framework. Em cada passo de tamanho, ele tem as mesmas dimensões que o ícone de botão correspondente, podendo substituí-lo sem ajustes, como em [botão de carregamento](/pt-br/components/actions/buttons/#carregamento).

## Exemplo

:::example {id="components/spinner/basic" label="Indicador giratório com rótulo"}
:::

## Marcação

Comece com um bloco `sf-loader-container` vazio e seus atributos. O script cria `sf-loader--loading-indicator`, com o arco SVG, e o rótulo `sf-loader--text`.

- Defina `data-infinite="true"` para repetir a animação enquanto o indicador estiver na página. Sem o atributo, a animação ocorre uma vez e para. Use-o quando a duração da operação for desconhecida.
- `data-label` define o rótulo visível abaixo do indicador. Se `data-label` for omitido ou estiver vazio, o indicador fica oculto para leitores de tela.
- `data-label-hidden="true"` deixa o rótulo disponível apenas para leitores de tela. Consulte [rótulo somente para leitor de tela](#rótulo-apenas-para-leitores-de-tela).
- `data-delay` define o atraso em milissegundos. Consulte [Mostrar atraso](#atraso-de-exibição).
- O bloco centraliza o conteúdo horizontalmente.
- Defina o tamanho com a classe `sf-loader--size-…`. O passo padrão é `1`.

O indicador usa um arco de comprimento fixo que ocupa cerca de um terço do anel e dá uma volta por segundo. Os valores antigos de `data-variant` (`breathing`, `comet` e `dots`), a parte `sf-loader--circles` e o atributo `data-sf-spinner` continuam disponíveis até 1º de janeiro de 2027 e produzem o mesmo arco. Omita-os em novas marcações. A tela de abertura do SIMAI com logotipo durante o carregamento da página é um recurso separado.

## Variantes

### Tamanho

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [referência da classe](#classes)

Os cinco passos compartilhados são `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2` e `sf-loader--size-3`. Em cada um, o diâmetro e a espessura do traço correspondem ao ícone `sf-button` do mesmo passo. A classe também ajusta a fonte do rótulo.

| Passo de tamanho | Diâmetro em telas estreitas | Diâmetro em telas com mais de 60rem |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Escolha o tamanho do botão, campo ou linha de lista ao lado. Use `2` ou `3` quando uma região inteira estiver carregando.

:::example {id="components/spinner/sizes" label="Tamanhos do indicador"}
:::

### Cor

O indicador isolado e seu rótulo usam a cor discreta `on-surface-variant`. Alterar a cor do texto de um ancestral não muda essa cor. Dentro de um botão, botão de ícone, selo ou modal, o indicador assume a cor desse elemento. Para personalizar a cor no indicador, use um utilitário como `color-primary` ou a variável `--sf-spinner-color`. Em superfícies coloridas, aplique a cor de texto correspondente, por exemplo `color-on-primary`, para que o arco continue visível.

:::example {id="components/spinner/color" label="Cor do indicador"}
:::

## Estados

### Atraso de exibição

`data-delay` define o atraso de exibição, de 0 a 60000 milissegundos. O espaço permanece reservado para evitar que o indicador pisque durante esperas curtas. Um `data-delay` vazio aguarda um segundo. Com `data-delay="0"` ou sem o atributo, o indicador aparece imediatamente. No exemplo, o botão insere os dois indicadores na página ao mesmo tempo.

:::example {id="components/spinner/delay" label="Atraso de exibição"}
:::

### Rótulo apenas para leitores de tela

Combine `data-label-hidden="true"` e `data-label` para ocultar o rótulo visualmente e manter o indicador identificado para leitores de tela.

:::example {id="components/spinner/label-hidden" label="Rótulos visíveis e ocultos visualmente"}
:::

## Acessibilidade

- Na região que aguarda os dados, mantenha `aria-busy="true"` até o fim do carregamento.
- O rótulo do indicador é lido como texto comum. Para anunciá-lo assim que aparecer, defina `data-announce="true"`. O script acrescenta `role="status"` e `aria-live="polite"`.
- Um indicador sem rótulo fica oculto para leitores de tela. Informe o carregamento com texto adjacente ou `aria-busy`.
- Com movimento reduzido, o anel inteiro assume a cor do indicador a 32% de opacidade. O arco desaparece e a rotação para, evitando confundi-lo com uma fração concluída.

## JavaScript

O script encontra os blocos `.sf-loader-container` ao carregar a página e quando novos elementos são inseridos. Depois de alterar os atributos, atualize o indicador com `SF.Spinner.render(element)`.

O componente registra a classe `Spinner`. `SF.Loader` já está disponível quando `sf-loader-init` ocorre em `window`. Depois do registro, `SF.Loader.ready('Spinner', callback)` passa a classe à função de retorno.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: 'Carregando', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

Os parâmetros correspondem aos atributos `label`, `infinite`, `announce`, `labelHidden` e `delay`. Por padrão, um indicador criado dessa forma aparece após um segundo (`delay: 1000`). Para exibi-lo imediatamente, use `delay: 0`. O rótulo padrão acompanha o idioma da página, como “Carregando…”, e pode ser personalizado. A classe `sf-loader--size-…` define o diâmetro e a espessura do traço. O tamanho padrão é `1`. O componente não dispara eventos.

## Classes

| Função | Classes |
|:---|:---|
| Peças | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| Modificadores | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| Tamanhos | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-loader-container`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-spinner-color` | Cor do arco. Por padrão, o indicador isolado usa a cor de texto discreta da superfície. Dentro de um botão ou de outro elemento, assume a cor desse elemento. | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | Cor e opacidade do anel sob o arco. Não há uma opção separada para a opacidade desse anel. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | Dimensões do indicador. O padrão corresponde ao tamanho do ícone de botão no mesmo passo. | `var(--sf-text-height-1)` (varia conforme tamanho) |
| `--sf-spinner-stroke-width` | Espessura do traço do anel, nas unidades da grade de ícones de 24 unidades. | `2` |
| `--sf-spinner-gap` | Espaço entre o indicador e o rótulo. | `var(--sf-space-1/2)` (varia conforme tamanho) |
| `--sf-spinner-text-color` | Cor do rótulo abaixo do indicador. Usa a cor do indicador (`currentColor`): `on-surface-variant` em um indicador isolado ou a cor do controle que o contém. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-loader`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-loader--look-accent` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader--look-comet` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-dash` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `display` |
| `--sf-loader--look-motion` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | Sem valor padrão. Definida por modificadores, como `:where([data-sf-spinner]:not([data-sf-spinner=""]))`: `inline` | `display` |
| `--sf-loader-arc-duration` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | Sem valor padrão. Definida por modificadores, como `.sf-loader-container`: `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## Veja também

- [Barra de progresso](/pt-br/components/feedback/progress-bar/)
- [Esqueleto de carregamento](/pt-br/components/feedback/skeleton/)
- [Componente inteligente do Girador](/pt-br/smart/feedback/spinner/)
