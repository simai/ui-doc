---
title: "Tags"
description: "Mostre categorias, filtros, valores selecionados ou estados com tags que podem ser selecionadas ou removidas."
---

# Tags

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

Uma tag identifica brevemente uma categoria, um valor selecionado, um filtro ou um status. Pode ser estática, alternar o estado quando ativada ou incluir um botão de remoção separado. Para uma identificação sem interação ao lado de um objeto, use [distintivo](/pt-br/smart/feedback/badges/).

O componente usa [classes de tag](/pt-br/components/content/tags/), disponíveis também em marcação estática sem JavaScript.

## Exemplo

:::example {id="smart-components/tags/overview" label="Filtros" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## Marcação

A tag precisa de um rótulo:

```html
<sf-tag text="Design"></sf-tag>
```

O `text` fornece a etiqueta visível. Substitua as peças individuais com marcação nas slots `leading`, `text`, `count`, `avatar` e `close`. O conteúdo decorativo deve ficar fora da ordem `Tab`. O slot `close` contém exatamente um botão nativo com um nome acessível.

## Variantes

### Conteúdo

`kind`, `count`, `icon` • [referência](#atributos)

O `kind` define conteúdo e comportamento:

- O `default` mostra uma etiqueta e um `count` opcional. Um `<sf-tag>` nu é uma etiqueta regular como a sua contraparte baseada em classes.
- O `checkbox` mostra uma opção explícitamente ativada com uma marca de seleção.
- `icon` coloca o `icon` antes da etiqueta.
- O `color` adiciona um swatch estiloado por um utilitário de fundo no `color-class`.
- O `avatar` mostra uma imagem do `avatar-image-url` ou iniciais do `avatar-text`.

:::example {id="smart-components/tags/kinds" label="Cinco tipos de tag"}
:::

### Status

`status` • [referência](#atributos)

O `status` usa o vocabulário compartilhado: `info`, `success`, `warning` ou `error`. Omiti-lo deixa a etiqueta neutra.

:::example {id="smart-components/tags/status" label="Status"}
:::

### Aparência

`appearance` • padrão `default` • [referência](#atributos)

Use o `appearance` para estilizar uma etiqueta neutra em um fundo: `default`, `surface` para preencher uma luz com uma borda, ou o `ghost` para preencher apenas no painel. As etiquetas de estado usam a sua cor semântica sem sobrepor a aparência.

:::example {id="smart-components/tags/appearance" label="Variantes padrão, com superfície e transparente"}
:::

### Tamanho

`size` • padrão `1/2` • [referência](#atributos)

O `size` aceita o `1/3`, o `1/2`, o `1`, o `2` ou o `3` e o padrão para o `1/2`. O botão fechar alinha-se com a linha de etiqueta sem aumentar a altura da etiqueta. Seu alvo permanece 24 × 24 px, enquanto o ícone fechar escala com a etiqueta.

:::example {id="smart-components/tags/sizes" label="Tamanhos de 1/3 a 3"}
:::

### Densidade

`spacing` • padrão `normal` • [referência](#atributos)

O `spacing` (`compact`, `normal`, `comfortable`, `spacious`) ajusta o acolchoamento vertical como nos botões.

:::example {id="smart-components/tags/spacing" label="Quatro opções de espaçamento"}
:::

### Contagem e remoção

`count`, `closable`, `icon` • [referência](#atributos)

O `count` mostra um número após a etiqueta `default`. O `closable` adiciona um botão de remoção separado. As etiquetas do tipo `icon`, `color` e `avatar` o têm por padrão. Defina o `closable="false"` para escondê-lo. Para o `checkbox` e `default`, defina explicitamente o `closable` para mostrá-lo.

:::example {id="smart-components/tags/count-close" label="Contagem e remoção"}
:::

### Na linha de texto

`inline`, `line` • [referência](#atributos)

`inline` coloca a etiqueta em outra linha de texto do controle, sem acolchoamento vertical. Em uma célula de tabela, definir o `line` (`1/2`, `1`, `2`). A etiqueta se torna um passo menor para caber uma linha de texto desse tamanho sem aumentar a altura da linha.

:::example {id="smart-components/tags/inline" label="Tag no texto"}
:::

## Estados

### Selecionado

`active`, `kind` • [referência](#atributos)

O `active` define o estado selecionado para o `kind="checkbox"`.

:::example {id="smart-components/tags/state-active" label="Tags de seleção com e sem active"}
:::

### Desativado

`disabled` • [referência](#atributos)

O `disabled` suprime a ativação, a transposição, a remoção e os seus eventos.

:::example {id="smart-components/tags/state-disabled" label="Tags desativadas"}
:::

## Comportamento

### Seleção

Uma tag `kind="checkbox"` é um botão de comutação. Ativando-o muda o `active` e envia um evento bubulante `change`. O `event.detail.active` dá o novo estado e o `event.target` é a tag.

:::example {id="smart-components/tags/filter" label="Filtro de artigos" preview=sandbox log="change" log_open=false}
:::

### Remoção

Ativando o botão remover envia um evento bubulante `sf-tag-close` com o `event.detail` vazio e a etiqueta como `event.target`. O aplicativo remove a etiqueta após aceitar o pedido.

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

A segunda linha do [exemplo](#exemplo) usa este padrão. Fechar uma etiqueta remove-a e move o foco para a tag mais próxima com um botão.

Os métodos `onToggle()` e `onClose()` executam as mesmas operações do script: comutar a etiqueta ou pedir remoção.

### Abrir um item a partir de uma tag

Em qualquer tipo, exceto `checkbox`, o `interactive` transforma a etiqueta em um botão e mantém o botão remover separado. Um chip de filtro pode usar a etiqueta para abrir o menu de condições e o botão fechar para remover o filtro. Um manipulador de tagŞs `click` recebe cliques de etiqueta, enquanto o botão fechar envia o `sf-tag-close`.

## Acessibilidade

- Uma etiqueta estática é texto simples e não recebe foco. Apenas os botões nativos digitam a ordem `Tab`: uma opção, uma etiqueta interativa ou um botão remover.
- A comutação informa o seu estado com o `aria-pressed`. Sua etiqueta visível fornece o nome. Defina o `aria-label` para esclarecer uma abreviatura.
- Dê a cada botão de remoção um `close-label` específico, como “Remover Boston”. O valor padrão localizado (“Remover” em inglês) não identifica a etiqueta.
- `Enter` e Espaço ativam o botão focado. O indicador de foco do teclado preserva as dimensões da etiqueta.
- Após a remoção, concentre uma etiqueta vizinha ou o campo onde o valor foi selecionado.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `kind` | string | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | Conteúdo da tag. O padrão, `default`, exibe apenas o rótulo, como na versão baseada em classes (C280). Defina `checkbox` explicitamente para alternar um filtro. As outras opções exibem ícone, cor ou avatar. O valor legado `quantity` equivale a `default`. Até 2027-01-01, uma tag sem `kind` ainda alterna de estado se a página escutar o evento de alteração ou se a tag estiver em um `sf-tag-group` que admite seleção. O Framework registra esse uso em `SF.deprecations`. |
| `status` | string | vazio | vazio, `info`, `success`, `warning`, `error` | O que a etiqueta reporta, no vocabulário de status compartilhado, para uma etiqueta uma pessoa pressiona ou remove (interativo ou encerrável): a mesma tonalidade do distintivo desse status. Em uma etiqueta que não é nenhuma, o status desenhará o distintivo tonal desse status em vez disso (decisão do proprietário C140 (6)). Deixe-o vazio para uma etiqueta que não reporta nada. |
| `appearance` | string | `default` | `default`, `outline`, `ghost`, `surface` | A aparência visual, lida da rampa alfa neutra e separada do tipo: o contorno mantém um preenchimento fraco e uma borda de cabelo, o fantasma não guarda nada até que seja pendurado. a superfície é o nome anterior do contorno até 2027-01-01 (valor- etiqueta de jornal- aparecimento- superfície- para- linha; C15 retirou a palavra) e desenhar o mesmo. Apenas os tipos neutros o pegam, porque uma etiqueta de estado carrega o seu significado na sua cor. |
| `size` | string | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | Token de tamanho Framework: define o texto da etiqueta e o espaçamento padrão. |
| `line` | string | vazio | vazio, `1/2`, `1`, `2` | Toma a linha de texto deste tamanho do formulário como uma etiqueta inline de um tamanho para baixo, para uma célula da tabela, para que a linha mantenha a sua altura de controle. Sobrepõe o tamanho e a linha. |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | Altura da etiqueta, como para o `sf-button`. A densidade passa por baixo, padrão, alto e maior selecione o tamanho normal e os seus vizinhos na escala de altura através do `sf-tag--height-`&lt; height&gt;. O padrão não usa nenhuma classe. Valores não reconhecidos usam o padrão. |
| `inline` | booleano | não | — | Sente- se na linha de texto de outro controle: sem acolchoamento de blocos, um rótulo de flush e um botão remover a altura da linha. O hospedeiro pode publicar o `--sf-tag--line`. |
| `text` | string | vazio | — | rótulo de etiqueta visível. |
| `href` | string | vazio | — | O endereço a que a etiqueta leva: a etiqueta é um link nativo, sem marca de seleção e sem cruz, o seu rótulo sublinhado no hover (decisão do proprietário C145 (6)). É mantido um endereço relativo; com um esquema apenas http, https, mailto e tel |
| `key` | string | vazio | — | O id da etiqueta no `sf-tag-group` (os seus ids selecionados e selecionados); vazio: o texto da etiqueta |
| `count` | string | vazio | — | Texto de contagem após a etiqueta: um número ou valor de teclado como 99+. |
| `icon` | string | vazio | — | Nome de ícone decorativo Framework. |
| `color-class` | string | vazio | — | Utilitário de fundo semântico Framework para o marcador de cores. |
| `color` | string | vazio | — | Uma cor a partir de dados para tipo de cor: um tom da paleta estática por nome (vermelho, teal, vinho...) ou uma cor em hex, representada no tom mais próximo da paleta, nunca como a cor bruta. O rótulo exibe como um ponto no passo anterior ao rótulo (8 no padrão 1/2 de rótulo) e permanece neutro (decisão do proprietário C145 (7)) |
| `avatar-image-url` | string | vazio | — | URL da imagem Avatar; o texto visível permanece a etiqueta acessível. |
| `avatar-text` | string | vazio | — | Retrocesso inicial do Avatar. |
| `avatar-status` | string | vazio | — | Valor de status reservado do avatar para modelos compatíveis. |
| `disabled` | booleano | não | — | Desativar a interação comutar e fechar as ações. |
| `closable` | booleano | não | — | Quando omitida, as etiquetas ícone, cor e avatar são removíveis, enquanto a caixa de seleção e as etiquetas padrão não são removíveis. Quando ativada, qualquer tipo de marca é removível. |
| `interactive` | booleano | não | — | Render o rótulo como um botão ao lado da ação remover, para as etiquetas que abrem algo (por exemplo, um menu de filtros); ignorado para as etiquetas das caixas de seleção. Uma etiqueta interativa sem tipo nunca é uma opção, também em um `sf-tag-group` que seleciona ou com um ouvinte de mudança. |
| `close-label` | string | — | — | Nome acessível para remoção. Por padrão, o componente combina a legenda localizada "sf-input-lookup chip" (`remove-named`) com o nome do elemento, como em "Remover Boston". Um elemento sem texto ou `aria-label` utiliza "Remover". |
| `active` | booleano | não | — | Marca da caixa de seleção selecionada. Ativação ativa e envia o `change`. |
| `aria-label` | string | vazio | — | Openal reevaluar nome acessível para uma etiqueta selecionável. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo. |
| `root-class` | string | vazio | — | Classes de utilidade Framework para a raiz visível. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Devolve | Comportamento |
|:---|:---|:---|
| `onToggle()` | — | Comutar uma marca de caixa de seleção habilitada e emitir o novo estado ativo. |
| `onClose()` | — | Emite a intenção de remoção para uma etiqueta de fechamento ativada. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `change` | `{ active: boolean }` | O estado ativo de uma marca de caixa de seleção mudou. |
| `sf-tag-close` | objeto vazio | — |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-tag>`, contrato `smart.tag`, versão `1.13.2` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Usado em produtos e sujeito a alterações em futuras versões. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Forneça um rótulo ou `aria-label`. Teclado: `Tab`, `Enter`, `Space`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tag` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tag` |

## Veja também

- [Tags baseadas em classes](/pt-br/components/content/tags/) — tags em HTML estático.
- [Selos](/pt-br/smart/feedback/badges/) — indicadores de status e contadores sem interação.
- Recipe: [Filtros em uma gaveta](/pt-br/recipes/find/filter-drawer/).
