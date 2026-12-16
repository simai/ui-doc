---
title: "Selos"
description: "Mostre um status breve, uma categoria ou uma contagem ao lado de um item."
profile: reference
---

# Selos

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

O selo exibe um status curto, uma categoria ou uma contagem ao lado de um item. Ele complementa o conteúdo principal. Para ações ou seleção, use um botão, filtro ou [alerta](/pt-br/components/feedback/alerts/). Para indicar um status sem texto, use [ponto de estado](/pt-br/components/feedback/dot/).

## Exemplo

:::example {id="components/badges/basic" label="Selo de status"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. Coloque `sf-badge-text` dentro de `sf-badge-text-container`, e este dentro de `sf-badge`. Para acrescentar um ícone, coloque `sf-icon` dentro de `sf-badge-icon-container`.

- Aplique a `sf-badge` uma classe de aparência, uma de cor e uma de tamanho. Sem as classes de aparência e cor, o fundo usa a cor secundária do texto. O tamanho padrão é `1/3`.
- Coloque o texto em `sf-badge-text`. Ele ocupa uma linha e é abreviado com reticências quando falta espaço.
- O ícone opcional pode aparecer antes ou depois do texto.

Outras classes dos selos:

- `sf-badge--line-text` ajusta o selo ao texto ao redor. O selo assume a altura da linha, e o número herda o tamanho da fonte. Um dígito forma um círculo com a altura da linha.
- `sf-badge--disabled` aplica as cores de estado desativado ao selo dentro de um controle desativado, como um cartão de seleção ou um item de menu. Funciona em todas as variantes de aparência.
- `sf-badge--dot` mostra um ponto sem número sobre o elemento de referência. Seu tamanho acompanha o passo de tamanho desse elemento.
- `sf-badge-spinner` substitui o ícone por um indicador giratório durante a operação e preserva o tamanho do selo.

## Variantes

### Aparência

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [referência da classe](#classes)

Por padrão, o selo tem um fundo cinza discreto `neutral`, mesmo sem classe de aparência. Use `sf-badge--tonal` com uma função de cor ou um status para colorir o fundo. Para um selo com apenas borda ao lado de um título, como a versão ou o tipo, use `sf-badge--outline`. O preenchimento sólido `sf-badge--main` é reservado para uma contagem que exige atenção, com status de erro (`sf-badge--main sf-badge--error`). Nas demais cores, `main` usa tom suave.

:::example {id="components/badges/types" label="Aparências do selo"}
:::

### Cor

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [referência da classe](#classes)

Escolha uma função do tema (`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary` ou `sf-badge--on-surface`) ou um status (`sf-badge--info`, `sf-badge--success`, `sf-badge--warning` ou `sf-badge--error`). O significado determina a escolha do status. A função `on-surface` não oferece variante de tom suave.

:::example {id="components/badges/overview" label="Cores do selo por aparência"}
:::

### Cores da paleta

`sf-badge--<matiz>` • [referência](#classes)

Para categorias de catálogo ou rótulos de projeto cuja cor vem dos dados, use apenas a [paleta estática](/pt-br/guide/colour/palettes/#paleta-estática), com a classe do matiz: `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet`, para qualquer um dos dezesseis nomes de `red` a `gray`. A classe define o fundo, o tom 50 com passo de preenchimento 24 (`--sf-teal-50--alfa-24`), e o texto `--sf-on-surface`, então o selo permanece legível nos temas claro e escuro. Evite códigos próprios como `#00838f`. Use classes de status quando a cor indicar sucesso ou erro: com uma classe de status, o matiz não tem efeito. A aba HTML mostra a marcação.

:::example {id="components/badges/palette" label="Selos com cores da paleta"}
:::

### Tamanho

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [referência da classe](#classes)

Os três tamanhos `sf-badge--size-1/3`, `sf-badge--size-1/2` e `sf-badge--size-1` têm 24, 28 e 32 px de altura, tanto no computador quanto no celular. A fonte, o espaçamento interno e o ícone mudam juntos. No mesmo tamanho, as variantes `tonal`, `outline` e `main` têm a mesma altura. Acompanhe os controles ao redor. Para um contador de um dígito, aplique `sf-badge--figure` para igualar a largura à altura e formar um círculo.

:::example {id="components/badges/sizes" label="Tamanhos de selo"}
:::

O texto fica a `--sf-space-1/2` da borda: 12 px no computador e 8 px no celular, conforme a escala de espaçamento. A variante compacta `sf-badge--tight` tem espaçamento próprio.

:::example {id="components/badges/tight" label="Selos compactos e comuns"}
:::

### Na linha de texto

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [referência da classe](#classes)

`sf-badge--line-1/2`, `sf-badge--line-1` e `sf-badge--line-2` alinham o selo ao passo de tamanho do texto. O selo assume a altura da linha e o rótulo usa a fonte um passo menor, sem espaço vertical extra. Assim, linhas de tabelas e de campos mantêm sua altura.

:::example {id="components/badges/line" label="Selo na linha de texto"}
:::

### Ícones

Em `sf-badge-icon-container`, o ícone fica no início ou no fim lógico do selo e acompanha seu tamanho e sua cor. Em selos que exibem só o ícone ou uma contagem abreviada, inclua o texto completo em `sr-only`. Com `sf-badge--icon-only`, o selo fica quadrado e mostra apenas o ícone. O texto oculto fornece o nome acessível.

:::example {id="components/badges/icons" label="Selos com ícones"}
:::

### Selo ancorado

Coloque o contador ou ponto dentro do elemento de referência. O Framework o posiciona automaticamente, sem utilitários de posição. Use `sf-avatar`, `sf-icon-button` ou um contêiner `sf-badge-anchor` ao redor de um ícone ou outro elemento. O selo deve ser filho direto do elemento de referência:

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

O centro do selo fica na extremidade superior do elemento de referência: à direita em textos da esquerda para a direita e à esquerda no sentido inverso. Em um elemento circular, o centro fica na circunferência a 45°. Em cantos arredondados, fica no ponto equivalente do arco. Em um elemento quadrado, fica no canto. O selo se sobrepõe ao elemento e ultrapassa seu limite em até metade do próprio tamanho. No avatar, o indicador de status permanece embaixo.

:::example {id="components/badges/anchored" label="Selo ancorado"}
:::

Envolva o ícone em `sf-badge-anchor`. Como o texto do glifo é sua ligadura, mantenha o selo fora de `sf-icon`. Escolha o tamanho `sf-badge-anchor--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` ou `--size-3` (padrão `1`). Escolha o formato `sf-badge-anchor--square` (padrão), `--rounded` (raio dos controles) ou `--round`. O mesmo contêiner pode servir de referência para um elemento de pacote.

:::example {id="components/badges/anchor-wrapper" label="Contêiner do ícone"}
:::

| Atributo | Comportamento |
|:---|:---|
| `data-count` | Número inteiro. O selo fica oculto quando o valor é zero (`0`), vazio ou negativo. |
| `data-dot` | Um ponto sem número indica novidade. Aparece na ausência de `data-count`. |
| `data-cap` | O limite padrão é `99`. Contagens maiores aparecem como `99+`. |
| `data-label` | Texto personalizado. Para um ponto, informe a descrição equivalente. Para uma contagem, separe as formas de singular e plural com `\|` e use `{count}` no lugar do número, como em `{count} solicitação\|{count} solicitações`. |

O script `SF.AnchoredBadge` observa os selos, inclusive os adicionados ou alterados posteriormente. Basta atualizar os atributos. Para processar uma subárvore imediatamente, use `SF.AnchoredBadge.init(scope)`. Para um selo isolado, use `update(badge)`. Há um único script por página, independentemente do número de elementos. Ele atualiza o nome do elemento associado apenas quando necessário, sem duplicar o anúncio.

O passo de tamanho do elemento de referência determina o tamanho do selo:

| Passo de tamanho do elemento de referência | Contador | Ponto | Anel |
|:---|:---|:---|:---|
| `1/4`, `1/3` | exibido como ponto | 6px | 1px |
| `1/2` | exibido como ponto | 8px | 2px |
| `1` | 16 px de altura | 12px | 2px |
| `2` | 16 px de altura | 12px | 2px |
| `3` | 16 px de altura | 16px | 2px |

Os valores consideram uma fonte raiz de 16 px. Botões de ícone e contêineres usam o passo `--size-N`. Avatares nos tamanhos `1/4`, `1/3`, `--line-1/2` ou `--line-1` usam o passo `1/3`. Avatares `1/2` e `--line-2` usam `1/2`. Nos passos `1/3` e `1/2`, um ponto substitui o número, e a contagem exata permanece no nome acessível e na dica. Os algarismos têm largura tabular: um forma um círculo, e dois ou três alargam o selo.

Contadores e pontos ancorados sempre usam a cor de erro para chamar a atenção. Nos dois temas, o fundo usa `--sf-error` e os dígitos usam `--sf-on-error`. Classes de cor do selo não alteram selos ancorados.

Um anel da cor da superfície separa o selo de seu elemento de referência. Um valor explícito de `--sf-badge-ring-color` tem prioridade. Caso contrário, o anel assume a cor das superfícies elevadas do Framework, como menus suspensos, contextuais e administrativos, submenus, gavetas, popovers, modais e notificações. Na ausência dessas superfícies, usa a cor da página, `--sf-surface-page`. Isso vale para os temas claro e escuro.

Os elementos inteligentes [Avatar](/pt-br/smart/content/avatar/), [Ícones](/pt-br/smart/content/icons/) e [Botões de ícone](/pt-br/smart/actions/icon-buttons/) geram selos ancorados com `badge-count`, `badge-dot`, `badge-cap` e `badge-label`. Em [barra de menu](/pt-br/components/navigation/menu/#contadores-e-barra-de-ícones), o contador da linha passa para o ícone.

## Acessibilidade

- O selo é texto não interativo. Não recebe foco nem exige um papel de acessibilidade.
- Expresse o significado em texto e use a cor como reforço.
- Oculte ícones decorativos com `aria-hidden="true"`. Para um selo que exibe apenas um ícone ou uma contagem como “99+”, coloque o texto completo em `sr-only` e oculte a parte visível dos leitores de tela.
- Dê contexto à contagem, como “3 mensagens novas”. Use texto ao lado do selo ou `sr-only`.
- O selo ancorado fornece seu próprio rótulo. Os dígitos e o ponto ficam ocultos para leitores de tela. O script acrescenta a frase ao `aria-label` do elemento de referência ou do link ou botão que o contém, como “Ana, 3 mensagens não lidas”. Um ponto anuncia “novo”. O nome acessível preserva a contagem exata mesmo quando o selo mostra `99+`.
- Se o valor mudar enquanto a pessoa estiver na página, use `aria-live` ou `role="status"` na região ao redor para anunciar a mudança.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-badge` |
| Peças | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| Modificadores | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| Tamanhos | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-badge`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-badge-background-color` | Cor de fundo do selo. Tem prioridade sobre a classe de matiz `sf-badge--<hue>`, que usa o tom 50 no passo de preenchimento 24. | `var(--sf-surface-container)` (varia conforme aparência, esquema, status e tonalidade) |
| `--sf-badge-color` | Cor do texto e do ícone. Tem prioridade sobre a classe de matiz `sf-badge--<hue>`, que usa `--sf-on-surface`. | `var(--sf-on-surface)` (varia conforme aparência, esquema, status e tonalidade) |
| `--sf-badge-border-color` | Cor da borda, visível quando a espessura é diferente de zero. Em repouso, o selo de tom suave usa a cor gráfica apenas em superfícies que exigem contorno, como uma superfície inversa. A espessura padrão é zero. | `var(--sf-on-neutral-container-graphic)` (varia conforme aparência, esquema e status) |
| `--sf-badge-border-width` | Espessura da borda nos quatro lados. A borda ocupa parte do espaçamento interno, preservando a altura de selos do mesmo tamanho com ou sem borda. | `0` (varia conforme aparência) |
| `--sf-badge-radius` | Raio dos cantos. | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | Espaçamento lateral do texto. O padrão é `--sf-space-1/2` em todos os tamanhos. A variante `sf-badge--tight` (`sf-badge tight`) usa `--sf-space-1/3`. Dígitos isolados e contadores definidos por classe usam `--sf-space-1/4` para preservar a forma circular. Em um selo com apenas um ícone (`sf-badge--icon-only`), todos os lados usam o espaçamento vertical para formar um quadrado. | `var(--sf-space-1/2)` (varia conforme tamanho e densidade) |
| `--sf-badge-padding-block` | Espaçamento acima e abaixo do texto. | `var(--sf-ui-1/3--space-y-tightness-low)` (varia conforme tamanho) |
| `--sf-badge-gap` | Espaço entre o ícone e o texto. Em um selo com nome e valor, corresponde ao espaço de cada lado do separador, definido como `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | Cor do anel que separa o selo do avatar, ícone ou botão de ícone em que está ancorado. Use a cor da superfície subjacente. As superfícies do Framework, como menus, listas, gavetas, modais e notificações, fornecem o valor automaticamente. Em superfícies próprias, defina a variável. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | Cor da linha de um pixel entre nome e valor (por exemplo, versão \| 1.5.3). Selos com contorno usam a cor da borda. Selos com fundo usam `--sf-outline`. | `var(--sf-outline)` (varia conforme a aparência, o esquema e o status) |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-badge`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-badge--anchor-border` | Sem valor padrão. Definida por modificadores, como `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | Sem valor padrão. Definida por modificadores, como `.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | Sem valor padrão. Definida por modificadores, como `.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | Sem valor padrão. Definida por modificadores, como `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | Sem valor padrão. Definida por modificadores, como `.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | Sem valor padrão. Definida por modificadores, como `.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## Veja também

- [Indicador de status](/pt-br/components/feedback/dot/)
- [Avisos](/pt-br/components/feedback/alerts/)
- [Componente inteligente de placas](/pt-br/smart/feedback/badges/)
