---
title: "Acordeão"
description: "Expanda e recolha seções de conteúdo pelos respectivos títulos."
profile: reference
---

# Acordeão

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

O acordeão permite expandir e recolher seções pelos respectivos títulos. Use-o para encurtar uma página com seções independentes, como perguntas frequentes, detalhes ou configurações. Mantenha visíveis as mensagens essenciais e a próxima ação quando houver apenas uma.

## Exemplo

:::example {id="components/accordion/overview" label="Acordeão com duas seções"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. Dentro de `article.sf-accordion`, coloque um título `sf-accordion-heading`. O título contém um botão `sf-accordion-trigger` com o rótulo `sf-accordion-title` e o ícone `sf-icon`. Logo após o título, coloque o painel `sf-accordion-content`.

- Use um título nativo de `<h2>` a `<h6>`, no nível adequado à estrutura da página. O CSS redefine suas margens e sua tipografia.
- Use um `<button type="button">` nativo com `aria-expanded`. O script liga o botão ao seu painel com `id` e `aria-controls` e adiciona `aria-labelledby` aos painéis com `role="region"`.
- Um painel recolhido tem o atributo `hidden` e a classe `hidden`. Ambos são removidos quando ele é expandido. A marcação define o estado inicial e o script cuida das mudanças seguintes.
- O script popula o ícone `sf-icon` com `chevron_right`, ou com `add` e `remove` para a variante mais/ menos.
- O script inicializa acordeões na carga da página e quando novos acordeões são inseridos.

## Variantes

### Superfície

`sf-accordion--outline`, `sf-accordion--flush` • [Referência](#classes)

Por padrão, o acordeão aparece como um cartão com fundo próprio. Use `sf-accordion--outline` em uma superfície existente para manter o fundo transparente e acrescentar uma borda. Em listas densas dentro de um contêiner comum, `sf-accordion--flush` remove o fundo e o arredondamento, deixando apenas uma linha na parte inferior.

:::example {id="components/accordion/appearance" label="Superfícies do acordeão"}
:::

### Tamanho

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [Referência](#classes)

Sem uma classe de tamanho, os títulos têm um espaçamento interno generoso adequado para páginas de texto. Em uma interface densa, como um painel de propriedades ou barra lateral, adicione `sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1`, `sf-accordion--size-2` ou `sf-accordion--size-3` a cada `.sf-accordion` para alinhar com a escala de tamanho do controle.

- O cabeçalho tem a altura de um campo ou botão do mesmo tamanho. Ele cresce apenas quando o título ocupa mais de uma linha.
- A fonte e a altura da linha seguem o tamanho escolhido. A seta tem a altura de uma linha.
- O espaçamento horizontal do cabeçalho segue a escala de tamanho. O texto do painel fica alinhado ao título.

Cada acordeão tem seu próprio tamanho. Um acordeão aninhado sem classe de tamanho mantém o padrão. Para personalizar as variáveis de espaçamento, declare-as depois da classe de tamanho.

:::example {id="components/accordion/sizes" label="Tamanhos do acordeão"}
:::

### Ícone

`sf-accordion--plus-minus` • [Referência](#classes)

A seta no final do cabeçalho aponta para baixo quando a seção está recolhida e para cima quando está expandida. Árvores usam uma seta para a direita. Aplique `sf-accordion-lead` ao ícone antes do título para que ele permaneça fixo. Antes da seta, use `sf-accordion-summary` para um resumo curto, como “2 selecionados” ou “Entrega expressa”, na cor do texto auxiliar. A seta funciona bem em menus, hierarquias e sequências de etapas. Para perguntas e detalhes, `sf-accordion--plus-minus` exibe um sinal de mais para expandir e um de menos para recolher.

:::example {id="components/accordion/icon" label="Setas e sinais de mais e menos"}
:::

### Uma seção expandida

Por padrão, cada seção abre de forma independente. Um contêiner `.sf-accordion-group` com `data-mode="single"` mantém uma seção aberta de cada vez. Abrindo outra fecha a seção anterior. Coloque cada acordeão diretamente dentro do contêiner.

:::example {id="components/accordion/single" label="Uma seção expandida"}
:::

### Acordeão aninhado

Dentro de uma seção, o acordeão sempre usa divisores. Os títulos e o texto ficam alinhados aos da seção externa, sem fundo, borda ou espaçamento lateral próprio. Limite o aninhamento a um nível. Para hierarquias mais profundas, use uma [árvore](/pt-br/components/navigation/tree/). No exemplo, as seções externas têm um ícone antes do título e um resumo no fim do cabeçalho.

:::example {id="components/accordion/nested" label="Seção com acordeão aninhado, ícone e resumo"}
:::

### Seção única

`sf-accordion--static` • [Referência](#classes)

Uma única seção `.sf-accordion` dentro de `.sf-accordion-group`, ou uma seção com `sf-accordion--single`, permanece expandida e exibe um título simples. Um elemento `span.sf-accordion-trigger` com `data-sf-accordion-static` substitui o botão, e a raiz recebe `sf-accordion--static`. O cabeçalho mantém a altura e o divisor inferior, sem seta, efeito ao passar o ponteiro ou parada de `Tab`. Ao adicionar outra seção, o botão reaparece e a primeira continua aberta. Ao remover as outras seções, o título simples retorna. Use `data-single-section="toggle"` quando a seção única precisar ser recolhível, por exemplo, em uma lista que receberá outros itens.

:::example {id="components/accordion/single-section" label="Seção única"}
:::

## Estados

O cabeçalho responde automaticamente ao ponteiro e ao pressionamento.

### Expandido

Quando uma seção é expandida, o botão tem `aria-expanded="true"` e o painel não tem `hidden`. O script adiciona `active` ao acordeão, gira o chevron e desenha um divisor entre o cabeçalho e o painel.

:::example {id="components/accordion/state-open" label="Seções recolhidas e expandidas"}
:::

### Foco

Ao chegar ao cabeçalho com Tab, o indicador de foco aparece dentro dele e continua visível junto ao painel. Apenas o cabeçalho recebe destaque. O exemplo usa `focus-visible`, que o CSS trata como `:focus-visible`.

:::example {id="components/accordion/state-focus" label="Cabeçalho do acordeão com foco"}
:::

## Acessibilidade

- O botão dentro do título fornece o papel, nome e estado `aria-expanded` da seção. Pressione Enter ou Space para comutar.
- Use um título curto que descreve o conteúdo da seção.
- Aplicar o `role="region"` aos painéis apenas quando houver poucas seções. Cada painel se torna um marco de página.
- Cada cabeçalho recebe foco separadamente com Tab. As teclas de direção não alternam entre seções.
- O chevron é espelhado em layouts de direita a esquerda. Sua rotação é instantânea quando o movimento reduzido está ativado. No modo de alto contraste, o anel de foco usa a cor do texto.

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-accordion` |
| Partes | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| Modificadores | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| Tamanhos | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-accordion`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-accordion-background-color` | Preencher a seção em repouso. Os contornos e as variantes de descarga não têm preenchimento em repouso. Hover e estados pressionados retêm seus próprios preenchimentos. | `var(--sf-surface-container)`, dependendo da variante |
| `--sf-accordion-border-color` | Cor da borda para a variante do contorno e cor do divisor inferior para a variante de flush. | `var(--sf-outline-variant)`, dependendo da variante |
| `--sf-accordion-border-width` | Largura dessa borda ou divisor e do divisor abaixo de um cabeçalho expandido. | `var(--sf-px)`, dependendo da variante |
| `--sf-accordion-radius` | Raio de canto da seção. As seções de flush retêm os cantos quadrados. | `var(--sf-radius--surface)`, dependendo da variante |
| `--sf-accordion-title-color` | Cor do título da seção no cabeçalho. | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | Cor do corpo do texto da seção. | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | Cor do indicador (chevron ou mais/ menos) e do ícone antes do título. Seções desativadas usam a sua própria cor. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | Cor do divisor abaixo de um cabeçalho expandido ou o cabeçalho de uma única seção. | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-accordion`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | Sem valor padrão. Definida por modificadores, como `.sf-accordion.sf-accordion--outline`: `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## Veja também

- [Divisor de conteúdo](/pt-br/components/content/content-divider/)
