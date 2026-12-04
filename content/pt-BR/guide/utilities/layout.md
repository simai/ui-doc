---
title: "Layout"
description: "Arranje elementos em linhas, colunas ou grades usando utilitários de layout na marcação."
---

# Layout

Use classes utilitárias na marcação para organizar elementos em linhas, colunas ou grades. Esta página apresenta flexbox, grid, contêineres de página, espaçamento e visibilidade.

## Organizar as partes do componente na marcação

**O componente CSS estiliza as peças. Os utilitários de layout posicionam-as.** Um componente fornece cor, tamanho, bordas e raios de canto. Para colocar as suas peças num contêiner flex, adicione utilitários ao marcador.

A mesma parte pode aparecer em composições diferentes. A pessoa que constroi a página escolhe o arranjo, enquanto o componente define a sua aparência.

Uma classe faltante não produz erro. Sem o contêiner ou classes de alinhamento, as peças podem acabar em um canto.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

Na primeira linha, o botão de rádio ponto está no canto do anel. Na segunda, ele está no centro.

Os componentes inteligentes geram seu próprio marcador (ver [Marcação e templates](/pt-br/guide/smart-components/markup/)). Verifique as classes de layout onde quer que você mesmo escreva marcador, incluindo modelos de projeto, exemplos e páginas.

**Dicas na fonte.** Na fonte CSS, um comentário `utility-hint` acima de uma regra de componente lista os utilitários que o design requer. Você pode omitir valores padrão como `flex-row`, `flex-nowrap` e `justify-start`. Inclua o próprio `flex` e quaisquer classes que ativem uma coluna, quebra de linha ou alinhamento longe do início. A dica usa o `.items-center` para o alinhamento do eixo cruzado. No marcado do componente, use o `items-cross-center`, como os exemplos de referência. A classe `items-center` define o `place-items: center` em ambos os eixos.

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**Verifique a página renderizada.** Os valores de layout podem vir de um utilitário, do projeto CSS, estilos inline ou um modificador de componentes. O CSS distribuído também ninha `@supports`, `@layer` e `:where()`. O navegador resolve os valores finais. Para verificá-los, carregue o script da documentação:

```html
<script src="/pt-br/assets/tools/layout-check.js"></script>
```

Você também pode colar o conteúdo do arquivo no console do navegador. A ferramenta exibe os resultados no console, e `sfLayoutCheck()` devolve um array com os problemas encontrados. Para restringir a verificação a uma parte da página, passe seu elemento raiz. O script não modifica a página nem envia dados. Use-o durante o desenvolvimento e deixe-o fora da compilação de produção.

O verificador reporta dois casos que pode estabelecer a partir da página renderizada:

- O elemento é um contêiner, mas o seu alinhamento ainda é padrão. Falta o alinhamento pretendido do projeto.
- O elemento tem um `gap` mas não é um contêiner de layout, por isso a diferença entre as suas partes não tem efeito.

Um modificador de componentes pode fornecer o layout pretendido. Por exemplo, o `sf-menu--horizontal` coloca um menu numa linha. O verificador remove temporariamente um modificador de parte e procura uma alteração no valor calculado. Se ele mudar, o modificador forneceu o valor. A página também pode alcançar o layout pretendido através do `text-align`, espaçamento ou da grade pai. O verificador ignora elementos ocultos e rótulos sem elementos filhos.

## Linhas e colunas com flexbox

Use um contêiner flex para organizar itens ao longo de um eixo.

| Tarefa | Utilitários |
|:---|:---|
| Habilitar flexbox | `flex`, `inline-flex` |
| Definir a direção | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| Definir o envolvimento | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| Itens espaciais | `gap-*`, `gap-x-*`, `gap-y-*` |
| Alinhar ao longo do eixo principal | `justify-start`, `justify-center`, `justify-between`… |
| Alinhar ao longo do eixo transversal | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| Alinhar ao longo dos dois eixos | `center-center`, `start-center`, `end-end`… |
| Definir o comportamento de dimensionamento do item | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| Alinhar um item | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>Título</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">Ação</span>
  </button>
</div>
```

**Eixos principais e cruzados.** O eixo `main` segue o fluxo dos itens. O eixo `cross` corre perpendicularmente a ele. Com o `flex-col`, o eixo principal corre verticalmente, por isso o `justify-center` centra os itens verticalmente. Nomes como `items-cross-*` e `self-cross-*` identificam explicitamente o eixo cruzado.

Use utilitários `justify-*` para o alinhamento do eixo principal.

Leia as abreviaturas de dois eixos como `center-center` em ordem de eixo principal, de eixo cruzado. Por exemplo, o `start-center` alinha os itens ao início do eixo principal e ao centro do eixo cruzado.

## Grid

Use a grade quando os itens precisam se alinear em ambos os eixos.

| Tarefa | Utilitários |
|:---|:---|
| Habilitar a grade | `grid`, `inline-grid` |
| Definir a contagem de colunas | `grid-col-1` até `grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| Colocar um item | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| Definir as faixas automáticas e o fluxo | `auto-cols-fr`, `auto-rows-min`, `grid-flow-*` |
| Definir as lacunas | `gap-*`, `col-gap-*`, `row-gap-*` |

O `grid-col-3` cria três colunas iguais com o `repeat(3, minmax(0, 1fr))`. O conteúdo não pode forçar uma coluna mais ampla do que a sua partilha. Com o `subgrid`, uma grade aninhada pode alinhar-se às suas colunas pai.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## Contêiner da página

O `container` preenche a largura disponível e adiciona espaçamento interno lateral. Sua largura máxima e o espaçamento interno lateral aumentam em pontos de interrupção sucessivos. Use-o para envolver o conteúdo da página principal. Para centralizá-lo, adicione o `m-inline-auto` porque o próprio contêiner não define margens.

Uma classe específica para o ponto de interrupção, como `sm:container` ou `md:container`, preenche a largura disponível abaixo desse ponto de interrupção. No ponto de interrupção, a sua largura é coberta no passo correspondente e permanece coberta em telas mais amplas.

Na área de trabalho, `max-container-1` até `max-container-8` em um antepassado limita a largura de cada `container`. Os limites usam escala de tamanho de passos de `--sf-h5` até `--sf-i4`, para que uma classe em um envoltório possa definir a largura do conteúdo para uma seção inteira.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

Para as layouts de página completos com cabeçalhos, barras laterais e regiões de conteúdo, consulte [Disposições e composição](/pt-br/guide/layouts/) e [Regiões da página](/pt-br/guide/layouts/building/slots/#regiões-da-página). Utilitários de layout fornecem os blocos de construção.

### Exemplo: cabeçalho, destaque e cartões

Você pode construir uma página simples diretamente a partir de utilitários e componentes existentes sem um documento de composição:

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">Nome do projeto</a>
    <nav aria-label="Menu principal">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">Catálogo</a></li>
        <li><a href="/contacts/">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">Título do destaque</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">Explique em uma frase o que o visitante encontrará.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">Começar</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">Primeiro cartão</h2>
      <p class="m-0 color-on-surface-variant">Descrição breve.</p>
    </li>
    <!-- demais cartões -->
  </ul>
</main>
```

O contêiner centralizado envolve o conteúdo. O cabeçalho permite que o menu se enrole em telas estreitas. No `md`, o herói ocupa dois terços da largura disponível. A grelha de cartão tem uma coluna nos telefones, dois do `md` e três do `lg`. O revestimento e as lacunas usam a escala da interface de usuário e crescem automaticamente na área de trabalho. A chamada para ação liga para outra página, por isso o markup usa um link com classes de botão. Veja o [Acessibilidade dos componentes](/pt-br/guide/components/surfaces-and-accessibility/).

Colocar o menu em um botão nas telas estreitas requer comportamento interativo. Use um script de componente ou projeto, como um [gaveta](/pt-br/smart/overlays/drawer/) contendo o menu.

## Espaçamento com `gap`, `space` e margens

Escolha o utilitário de espaçamento de acordo com onde o espaçamento pertence:

- **`gap-*`** é a opção habitual para flexbox e grid. Defina `gap-*`, `gap-x-*` ou `gap-y-*` no contêiner para espaçar seus filhos.
- **`space-x-*` e `space-y-*`**funcionam em fluxo normal fora da flexbox e grelha. Eles adicionam uma margem a cada criança após o primeiro.
- **`m-*`** adiciona uma margem a um elemento individual quando o espaçamento pertence a esse item.

## Visibilidade e impressão

O `hidden` remove um elemento do layout. O `invisible` o esconde enquanto preserva o seu espaço. Combinar utilitários de exibição com um ponto de parada para uma visibilidade responsiva. Por exemplo, o `hidden lg:block` mostra um elemento apenas na área de trabalho.

O `sr-only` oculta um elemento visualmente enquanto o mantém disponível para os leitores de tela. O `not-sr-only` torna-o visível novamente. Para impressão, use o `print-hidden`, `print-block` ou `print-flex`.

**Veja também:** [Anatomia dos componentes](/pt-br/guide/components/what-is/#anatomia-raiz-partes-modificadores-e-estados), [Marcação e templates](/pt-br/guide/smart-components/markup/) e [Regiões da página](/pt-br/guide/layouts/building/slots/#regiões-da-página).
