---
title: "Contêiner"
description: "Limite a largura do conteúdo de acordo com o ponto de quebra e adicione espaçamento interno nas laterais."
---

# Contêiner

A classe `container` ocupa a largura disponível até o limite definido para cada ponto de quebra e adiciona espaçamento interno nas duas laterais. Use-a na coluna principal, no cabeçalho e no rodapé para limitar a largura do conteúdo em telas grandes e afastá-lo das bordas em telas pequenas.

## Exemplo

### Contêiner e centralização

O tracejado indica a largura disponível. A área clara mostra o contêiner com seu espaçamento interno, e a área escura mostra o conteúdo. Redimensione a janela para ver a largura máxima e o espaçamento mudarem em cada ponto de quebra. Sem `m-inline-auto`, o contêiner fica alinhado ao início da linha.

:::example {id="utilities/layout/container" label="container e m-inline-auto"}
:::

### Ativar o contêiner em um ponto de quebra

O prefixo entra em vigor a partir da largura indicada. Redimensione a janela. Abaixo de `md`, o elemento ocupa a largura disponível, sem o espaçamento interno do contêiner. A partir de `md`, ele passa a funcionar como contêiner.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); a partir de sm: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); a partir de md: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); a partir de lg: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); a partir de xl: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); a partir de xxl: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

[Condições](/pt-br/guide/utilities/conditions/). Prefixos de largura da janela: `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhum prefixo de estado. Exemplo: `sm:container`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam tokens do tema. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-container-gutter` | Definido pelo tema |
| `--sf-space-1` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir de lg: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `a partir de sm: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); a partir de lg: var(--sf-c2)` |
| `--sf-breakpoint-md` | `a partir de md: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); a partir de lg: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `a partir de lg: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); a partir de lg: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `a partir de xl: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); a partir de lg: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `a partir de xxl: var(--sf-i0)` |
| `--sf-container-breakout-page` | Definido pelo tema |

## Como usar

### Pontos de quebra do contêiner

A classe `container` sempre usa `width: 100%` e respeita a largura do elemento pai. As outras medidas dependem do ponto de quebra:

| Largura da janela | Largura máxima | Espaçamento interno no início e no fim da linha |
|:---|:---|:---|
| Abaixo de `sm` | Nenhum | `--sf-space-1` |
| A partir de `sm` | `--sf-breakpoint-sm` | `--sf-space-2` |
| A partir de `md` | `--sf-breakpoint-md` | `--sf-space-3` |
| A partir de `lg` | `--sf-breakpoint-lg` | `--sf-space-4` |
| A partir de `xl` | `--sf-breakpoint-xl` | `--sf-space-5` |
| A partir de `xxl` | `--sf-breakpoint-xxl` | `--sf-space-6` |

Com o tamanho de fonte padrão do navegador, a largura máxima de cada faixa é igual ou superior à largura da janela no início da faixa. O contêiner ocupa toda a janela até atingir esse limite.

### Centralização

Por padrão, o contêiner não tem margens externas. Para centralizá-lo, adicione `m-inline-auto`:

```html
<main class="container m-inline-auto">
  <!-- conteúdo da página -->
</main>
```

### Contêiner com prefixo de largura da janela

As classes de `sm:container` a `xxl:container` entram em vigor na largura indicada e fixam a largura máxima e o espaçamento daquela faixa. Em faixas maiores, os valores continuam os mesmos. Por exemplo, em `xl`, a classe `md:container` ainda usa o limite `--sf-breakpoint-md`. Use um prefixo quando o conteúdo precisar ocupar a tela de ponta a ponta em larguras menores, como em uma galeria.

```html
<section class="md:container m-inline-auto">
  <!-- ocupa toda a largura abaixo de md -->
</section>
```

### Espaçamento interno personalizado

Defina `--sf-container-gutter` no tema do projeto ou em um ancestral comum para usar o mesmo espaçamento interno em todo o site. Todos os contêineres, inclusive os com prefixo, usam esse valor para alinhar cabeçalho, conteúdo e rodapé. Se a variável não estiver definida, valem os espaçamentos da tabela acima.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

A variável define um valor para todas as larguras de janela. Para aumentar o espaçamento em telas maiores, defina valores específicos nos pontos de quebra do tema ou deixe a variável sem definição.

### Contêiner aninhado

O contêiner externo já separa o conteúdo das bordas. Adicione `container-flush` a um contêiner interno para remover o espaçamento dele, por exemplo dentro de um bloco de conteúdo ou de uma faixa que ocupe toda a largura. Os contêineres em níveis mais profundos mantêm seu próprio espaçamento.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- conteúdo do bloco alinhado ao restante da página -->
    </div>
  </section>
</main>
```

### Alterar o limite de largura

Para aplicar outro limite de largura em telas grandes, adicione [`max-container-{1–8}`](/pt-br/utilities/layout/max-container/) a um elemento ancestral.

## Limitações

- O espaçamento interno usa lados lógicos e continua no início e no fim da linha em textos escritos da direita para a esquerda.
- A classe `container` define `max-width` e o espaçamento interno. Classes de largura ou espaçamento aplicadas ao mesmo elemento podem substituir esses valores.
- As faixas do contêiner dependem da largura da janela. Para adaptar um bloco ao espaço que ocupa no elemento pai, use [consultas de contêiner](/pt-br/utilities/layout/query-container/).

## Veja também

- [Largura máxima do contêiner](/pt-br/utilities/layout/max-container/)
- [Consultas de contêiner](/pt-br/utilities/layout/query-container/)
- [Margem](/pt-br/utilities/indents/margin/)
