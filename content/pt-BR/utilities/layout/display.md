---
title: "Modo de exibição"
description: "Defina como o elemento participa do layout, por exemplo como bloco, elemento em linha, contêiner flex ou grade, parte de uma tabela ou elemento oculto."
---

# Modo de exibição

As classes de exibição definem `display`. O elemento pode ser um bloco, permanecer na linha, formar um contêiner flex ou uma grade, fazer parte de uma tabela ou ficar oculto. Use essas classes para mudar o comportamento de uma tag no layout ou mostrar e ocultar elementos de acordo com a largura da janela.

## Exemplo

### Bloquear e inlinear

O mesmo elemento é colocado dentro de um parágrafo com uma largura e um espaçamento interno especificados. A etiqueta acima de cada amostra identifica a sua classe.

:::example {id="utilities/layout/display" label="inline, inline-block, and block"}
:::

### Flex e grade

`flex` e `grid` estabelecem elementos filhos diretas. Suas variantes `inline-` fazem o mesmo enquanto o próprio contêiner participa em uma linha de texto.

:::example {id="utilities/layout/display-flex-grid" label="Flex e contêineres de grade"}
:::

### Flotações e embrulhos

O `flow-root` contém um flutuador. O `content` remove a caixa do wrapper Ìs para que seus filhos participem no layout do pai. O bordar vermelho identifica um wrapper que, de outra forma, permaneceria um item flex.

:::example {id="utilities/layout/display-flow" label="flow-root and content"}
:::

### Tabela

As classes de exibição da tabela organizam blocos comuns em linhas e colunas. A célula mais ampla determina a sua largura da coluna.

:::example {id="utilities/layout/display-table" label="Layout da tabela"}
:::

### Visibilidade pela largura da janela

O `hidden` remove o elemento do layout. Um prefixo da janela aplica-se a partir da largura especificada para cima. Redimensiona a viewport: a partir do `md`, algumas amostras aparecem, outras desaparecem e as últimas alterações para uma linha.

:::example {id="utilities/layout/display-responsive" label="prefixos ocultos e de visualização"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{value}` | `display: inline-{value}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{value}` | `display: table-{value}` | `caption`, `cell`, `column`, `row` |
| `table-{value}-group` | `display: table-{value}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:block`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Bloquear e inlinear

O `block` inicia uma nova linha e preenche a sua largura. O `inline` flui com texto, ignora a largura explícita e não expande o espaçamento de linhas para o espaçamento interno vertical. O `inline-block` flui em linha ao aceitar dimensões de blocos e espaçamento. O `list-item` cria um bloco com um marcador de lista.

```html
<span class="inline-block p-1">Na mesma linha, com espaçamento interno</span>
```

### Flex e grade

As famílias de utilitários separadas configuram a direção, o envolvimento, o alinhamento e as colunas. `flex` e `grid` habilitam suas respectivas layouts.

```html
<div class="flex gap-1">
  <span class="flex-1">Elemento 1</span>
  <span class="flex-1">Elemento 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- itens da grade -->
</div>
```

### Layout da tabela

`table`, `table-row-group`, `table-row`, `table-cell`, e classes relacionadas arranjam elementos comuns como uma tabela. `display-table` é um nome falso para `table`. Use o `<table>` para dados tabulares porque estas classes de exibição mudam a aparência sem adicionar semântica de tabela.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Célula 1</div>
      <div class="table-cell">Célula 2</div>
    </div>
  </div>
</div>
```

### Enrolador sem uma caixa

O `content` configura o `display: contents`. O envoltório não gera mais sua própria caixa, e seus filhos participam diretamente no layout dos pais.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### Mostrar e esconder em um ponto de paragem

Combinar uma classe base com uma classe prefixada por viewport para alterar a visibilidade em um ponto de parada.

```html
<nav class="hidden md:block">Visível a partir de md</nav>
<button type="button" class="md:hidden">Visível abaixo de md</button>
```

## Limitações

- Um elemento com `content` não tem caixa, por isso seu fundo, borda e espaçamento interno não são desenhados. Evite aplicá-lo a elementos semânticos como botões, listas e cabeçalhos de tabela, porque a tecnologia assistiva pode perder seus papéis.
- O `hidden` também esconde o elemento dos leitores de tela. Para esconder apenas o texto visual, use o [`sr-only`](/pt-br/utilities/interactivity/sr-only/).
- Esta família não tem prefixos de estado, como `hover:hidden`.

## Veja também

- [Flexificar o dimensionamento](/pt-br/utilities/flex/flexibility/)
- [Colunas de modelos de grade](/pt-br/utilities/grid/grid-template-columns/)
- [Embrulho flutuante](/pt-br/utilities/layout/float/)
- [Visibilidade](/pt-br/utilities/layout/visibility/)
- [Conteúdo visualmente oculto](/pt-br/utilities/interactivity/sr-only/)
