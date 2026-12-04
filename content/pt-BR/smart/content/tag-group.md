---
title: "Grupo de tags"
description: "Organize tags com uma única parada de Tab, navegação por setas, remoção com Delete, indicação de itens excedentes e filtros de seleção única ou múltipla."
---

# Grupo de tags

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.1]{variant=outline scheme=on-surface size=1/2}

O grupo organiza [tags](/pt-br/smart/content/tags/) para seleções removíveis, filtros de lista, células de tabela, cartões ou artigos. Ele gerencia o espaçamento, o indicador “+N” para itens que não cabem em uma linha, a navegação pelo teclado e a semântica de lista. A página fornece as tags. Para escolher entre duas e cinco opções, use [Controle segmentado](/pt-br/smart/actions/segmented/).

## Exemplo

Remova uma cidade com o botão de fechar ou com `Delete`. O grupo informa a ação e a página remove a tag. A aba JavaScript mostra o código.

:::example {id="smart-components/tag-group/overview" label="Cidades selecionadas" log="sf-tag-close" log_console=true log_open=false}
:::

## Marcação

Coloque elementos comuns `<sf-tag>` dentro do grupo. Os nomes dos grupos e organizam a linha sem mover nem recarregar seus rótulos.

```html
<sf-tag-group aria-label="Cidades">
  <sf-tag kind="default" closable text="Moscou" close-label="Remover Moscou"></sf-tag>
  <sf-tag kind="default" closable text="Campinas" close-label="Remover Campinas"></sf-tag>
</sf-tag-group>
```

- Defina `aria-label` para descrever as tags para leitores de tela.
- A página trata a remoção. O botão de fechar e `Delete` envia `sf-tag-close` do rótulo, e a página remove o elemento:

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## Variantes

### Layout

`layout` • padrão `row` • [referência](#atributos)

| Valor | Quando usar |
|:---|:---|
| `row` | Filtros, células de tabela ou cartões: mantenha uma linha. Etiquetas preservam sua largura. Itens que não cabem movem-se para trás do controle de " +N " final. A primeira etiqueta permanece sempre visível. |
| `wrap` | Formulários: enrole em linhas adicionais para que todas as etiquetas fiquem viáveis. |

Os rótulos estão separados horizontal e verticalmente por 4 px. “+N” abre um painel com os rótulos ocultos. Os botões de fechamento e os checkboxes funcionam da mesma forma que nos itens da linha.

:::example {id="smart-components/tag-group/layout" label="Linha única ou quebra de linha"}
:::

### Seleção de filtros

`selection` • padrão `none` • [referência](#atributos)

Para rótulos de filtro (`kind="checkbox"`), o grupo gerencia a seleção:

| Valor | Quando usar |
|:---|:---|
| `none` | Cada tag atua de forma independente. O grupo não rastreia a seleção. |
| `one` | Permitir um filtro selecionado. Selecionar uma etiqueta elimina os outros. Se carregar na etiqueta selecionada novamente a elimina. |
| `many` | Permitir qualquer combinação de filtros. |

A tag é identificada por seu `key` ou, se omitida, por seu texto. `selected` fornece a chave selecionada (a primeira no modo `many`). `selectedIds` fornece todas as chaves selecionadas em ordem. Uma seleção do usuário dispara `sf-tag-group-select` com `detail` de `{ids, id, selected}`: a seleção inteira, a tag ativada e seu novo estado de seleção.

:::example {id="smart-components/tag-group/selection" label="Filtro de seleção única ou múltipla" log="sf-tag-group-select" log_console=true log_open=false}
:::

## Comportamento

### Teclado

A linha ocupa um parada `Tab`. O foco retorna para a última tag focada.

| Chave | Comportamento |
|:---|:---|
| `←`, `→` | Mova entre tags adjacentes e “+N.” As direções invertem em páginas de direita para esquerda. |
| `Home`, `End` | Mova para a primeira ou última etiqueta. |
| `Delete`, `Backspace` | Remova a etiqueta focada se removível, e então concentre um vizinho. |
| `Enter`, `Space` | Ative a etiqueta para selecionar um filtro ou abrir “+N.” |
| `Escape` | Feche o painel de overflow e retorne o foco para “+N.” |

## Acessibilidade

- O grupo é uma lista (`role="list"`) com cada etiqueta como um item. Dê-lhe o nome com `aria-label`, por exemplo “Cidades selecionadas” ou “Filtros de pedido.”
- Por padrão, os botões de fechamento são nomeados "Remove" sem o nome do rótulo. Defina um `close-label` distinto, como "Remove Boston", para cada rótulo.
- `Delete` e `Backspace` removem uma tag e focam seu vizinho.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `layout` | string | `row` | `row`, `wrap` | `row` mantém uma linha para filtros, uma célula de tabela ou um cartão. Etiquetas que não cabem aparecem em um popover aberto pelo “+N”. `wrap` exibe todas as etiquetas em quantas linhas forem necessárias, adequado para formulários. |
| `selection` | string | `none` | `none`, `one`, `many` | Para as etiquetas de filtro (`kind="checkbox"`), `none` deixa cada etiqueta independente, `one` permite uma seleção que pode ser eliminada, e `many` permite qualquer combinação. Em `one` e `many`, o grupo reporta a seleção com `sf-tag-group-select`. |
| `selected` | string | vazio | — | A tecla da etiqueta escolhida (a chave, senão o texto; §18.2); com a seleção de muitos, a primeira escolhida. Escreve: escolhe a tag e nenhuma outra |
| `aria-label` | string | vazio | — | Nome acessível para a linha anunciada com a lista, como “Cidades” ou “Filtros”. Recomendado. Alternativamente, use `aria-labelledby` para referenciar um título. |
| `selected-ids` | lista | `[]` | — | As teclas das etiquetas escolhidas na ordem da linha (§18.2). Escrevi: escolhe essas etiquetas e nenhuma outra (com a seleção um, o primeiro) |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | Um usuário selecionou ou eliminou uma etiqueta de filtro no modo `one` ou `many`. O `ids` contém toda a seleção, o `id` identifica a etiqueta ativada e o `selected` dá o seu novo estado. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-tag-group>`, contrato `smart.tag-group`, versão `1.2.1` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como uma lista. Forneça um rótulo ou `aria-label`. Tecla Tab entra na linha uma vez. Teclas Esquerda e Direita navegam entre tags e “+N”. Casa e Fim alcançam os extremos. Exclusão ou Backspace remove uma tag removível focada e foca a vizinha. Enter ou Space abre “+N” e Escape o fecha. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag-group` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag-group` |

## Veja também

- [Tags](/pt-br/smart/content/tags/) — variantes e tamanhos de tags, seleção e remoção.
- [Controle segmentado](/pt-br/smart/actions/segmented/) — permite escolher uma de duas a cinco opções.
- [Painel flutuante](/pt-br/smart/overlays/popover/) — exibe as tags ocultas ao acionar o botão “+N”.
