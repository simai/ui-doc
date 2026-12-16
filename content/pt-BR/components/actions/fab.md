---
title: "Botão de ação flutuante"
description: "Destaque uma ação principal da tela com um botão circular de ícone."
profile: reference
---

# Botão de ação flutuante

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

O botão de ação flutuante (FAB) é circular e usa um ícone para destacar uma ação principal e frequente da tela, como criar um registro ou escrever uma mensagem. Para uma ação comum sem rótulo, use um [botão de ícone](/pt-br/components/actions/icon-buttons/).

## Exemplo

:::example {id="components/fab/overview" label="Botão de ação flutuante"}
:::

## Marcação

A marcação mínima contém um `<button type="button">` nativo com a classe de bloco `sf-fab`, as classes de aparência e esquema (`sf-fab--default sf-fab--primary`), a classe de tamanho (`sf-fab--size-1`) e o ícone `<i class="sf-icon" aria-hidden="true">` dentro do botão.

- Como o botão não tem rótulo visível, descreva a ação em `aria-label`.
- Os utilitários de layout determinam a posição sobre o conteúdo (`fixed` e distâncias das bordas). A classe `sf-fab` cuida apenas da aparência.
- Use no máximo um botão de ação flutuante por tela.

## Variantes

### Aparência e esquema de cores

Aparência e esquema são definidos por um par de classes. O CSS oferece quatro combinações: `default primary` para a ação principal com fundo de destaque; `default on-surface` para um botão escuro de alto contraste (claro no tema escuro); `tonal primary` e `tonal on-surface` para um fundo mais discreto quando o conteúdo deve ter maior destaque.

:::example {id="components/fab/variants" label="Aparência e esquema de cores"}
:::

### Tamanho

Os tamanhos `1`, `2` e `3` ajustam o espaçamento interno e o ícone. `1` atende à maioria das telas. `2` e `3` servem para interfaces de toque maiores.

:::example {id="components/fab/sizes" label="Tamanhos dos botões de ação flutuantes"}
:::

## Estados

O botão trata a passagem do ponteiro e o pressionamento automaticamente. Ele não mantém um estado ligado ou desligado. A classe `active` e o atributo `aria-pressed` não alteram sua aparência e o Framework emite um aviso no console. Para alternar uma opção, use um [botão](/pt-br/components/actions/buttons/) ou um [botão de ícone](/pt-br/components/actions/icon-buttons/) na variante `outline` ou `ghost`.

### Desativado

O atributo nativo `disabled` deixa o fundo cinza em todas as variantes e impede que o botão receba foco ou seja acionado. A classe `disabled` apenas desativa os efeitos visuais do ponteiro e do pressionamento.

:::example {id="components/fab/state-disabled" label="Desativado"}
:::

### Foco

Ao navegar com Tab, `:focus-visible` exibe o contorno de foco. Um clique de mouse não exibe esse contorno. O exemplo usa a classe `focus-visible` para reproduzir o estilo de `:focus-visible`.

:::example {id="components/fab/state-focus" label="Botões de ação flutuantes com foco"}
:::

## Acessibilidade

- Em `aria-label`, descreva a ação: “Criar tarefa” identifica a finalidade melhor que “Mais”.
- O ícone é decorativo e recebe `aria-hidden="true"`.
- Reserve espaço junto à borda da página para que o botão flutuante não cubra textos ou campos.
- A posição na marcação determina a ordem de Tab. Coloque o botão perto do conteúdo ao qual a ação se aplica.

## JavaScript

A marcação `sf-fab` funciona sem script. Para a ação “Voltar ao topo”, o componente registra a classe `Fab`. Ela cria um botão fixo no canto inferior final, que aparece após uma rolagem superior a 200 px e leva a página de volta ao início. Se o usuário solicitar movimento reduzido, o retorno ocorre sem animação. Os parâmetros são `icon` (padrão `arrow_upward`, seta para cima), `size`, `type` e `scheme`. `attrs` é aplicado ao botão. Sem `aria-label`, o botão recebe o nome “Voltar ao topo” no idioma da página. O componente não emite eventos.

`SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('Fab', callback)` entrega a classe ao callback. Role o texto do exemplo para ver o botão no canto inferior. Na aba JavaScript, a primeira parte do código serve apenas para a demonstração: como o quadro não rola como uma página, um bloco de texto assume esse papel.

:::example {id="components/fab/back-to-top" label="Botão “Voltar ao topo”"}
:::

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-fab` |
| Modificadores | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| Tamanhos | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis usadas pelas partes do componente. Essas variáveis são internas e podem mudar. Para ajustar o visual do projeto, use os tokens gerais. Para personalizar em profundidade um componente inteligente, use o template dele (consulte [Variáveis do componente](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra base `.sf-fab`. Quando não há valor padrão, apenas os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-fab--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `none` | `box-shadow` |
| `--sf-fab--focus-ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## Veja também

- [Botões de ícone](/pt-br/components/actions/icon-buttons/)
