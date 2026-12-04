---
title: "Trilha de navegação"
description: "Mostre o caminho da página inicial até a atual e recolha os níveis intermediários quando faltar espaço."
---

# Trilha de navegação

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

A trilha mostra a posição da página na hierarquia do site, com links para os níveis superiores e o nome da página atual no fim. Caminhos longos são recolhidos automaticamente. Forneça o caminho como texto ou dados estruturados. Use a trilha a partir do terceiro nível quando o usuário precisar retornar a uma seção.

Para marcação estática sem JavaScript, use [trilha de navegação baseada em classes](/pt-br/components/navigation/breadcrumbs/).

## Exemplo

:::example {id="smart-components/breadcrumbs/overview" label="Caminho até um produto" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## Marcação

Defina o caminho com o `items`.

```html
<sf-breadcrumbs aria-label="Caminho até o produto" items="Catálogo::href=/catalog|Lâmpadas"></sf-breadcrumbs>
```

O shorthand é uma cadeia com `|` entre itens e campos separados por vírgula após `::`, como em `Catalog::href=/catalog|Lamps`. Os campos incluem `href`, `icon`, `target`, `rel`, `aria-label`, e a bandeira `disabled`. Alternativamente, passe um array JSON com os mesmos campos e o texto em `label`, ou adicione crianças `<sf-breadcrumbs-item>` com os mesmos atributos.

O último item representa a página atual. Ele renderiza como texto com `aria-current="page"`. Outros itens com o renderização `href` como links. Um item sem URL renderiza como um botão, e o aplicativo manipula o seu evento de ativação.

## Variantes

### Ícone

`separator-icon`, `home-label`, `home-icon` • [referência do atributo](#atributos)

Use `icon` para adicionar um ícone a um item. Defina `separator-icon` para alterar o separador padrão `chevron_right`. Utilize `home-label` e `home-icon` para o primeiro item quando ele não possui sua própria etiqueta.

:::example {id="smart-components/breadcrumbs/icons" label="Ícone"}
:::

### Caminhos longos

`max-items` • padrão `0` • [referência do atributo](#atributos)

Se o caminho não conseguir caber em uma linha, os itens do meio colapsam em reticências (…). Os primeiros e últimos itens permanecem visíveis. Ao serem pressionados, a elipse inclui os itens ocultos no nível `item.hiddenItems`. Defina `max-items` para 3 ou mais para também colapsar caminhos que excedem esse número. O valor padrão, `0`, não define limite de contagem.

:::example {id="smart-components/breadcrumbs/long-path" label="Caminho longo"}
:::

### Página atual

`current` • padrão `last` • [referência do atributo](#atributos)

Com o `current="last"`, o último pano de cruz representa a página atual e aparece como texto. Use o `current="none"` para uma trilha de links pais acima de um título que nomeia a página atual. Cada pano de cruz com um URL permanece um link. Este é o padrão em um cabeçalho do `sf-header-page`.

:::example {id="smart-components/breadcrumbs/current" label="Página atual e links para níveis superiores acima do título"}
:::

### Seções no mesmo nível

`siblings` • [referência do atributo](#atributos)

Ativar o `siblings` para mostrar um botão de seta após um grão de grãos. O botão abre um menu de seções no mesmo nível, para que os usuários possam mover-se das panelas de Fritura para Saucepans sem voltar ao catálogo. Forneça os irmãos do item como uma lista de objetos do `{label, href}` no seu campo `siblings`. Os itens sem irmãos não têm o botão de seta.

:::example {id="smart-components/breadcrumbs/siblings" label="Menu com seções do mesmo nível"}
:::

## Estados

### Item desativado

Defina a bandeira `disabled` do item para torná-lo indisponível.

:::example {id="smart-components/breadcrumbs/state-disabled" label="Item desativado"}
:::

## Comportamento

### Ativando um item

Ativar um item emite o evento `sf-breadcrumbs-press` burbulante, cancelável. Seu `event.detail` contém `item` (incluindo `label`, `href`, `value`, `ellipsis` e outros campos), `index` (a sua posição entre itens visíveis) e `items` (todos os itens visíveis). O item de elipse tem `ellipsis: true` e `hiddenItems`. O ajudante `onItemClick(handler)` passa `(item, detail, event)` para o manipulador.

O `event.preventDefault()` cancela apenas a expansão da elipse. Um item com o `href` ainda segue o seu link.

Numa aplicação de uma página, dê ao item um `value` e omita o `href`. O item renderiza como um botão e a página manipula a navegação.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

No exemplo, cada item tem um `value` e nenhum `href`. Um pequeno router de página mostra a seção selecionada sem recarregar.

:::example {id="smart-components/breadcrumbs/router" label="Navegação sem recarregar a página" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## Acessibilidade

- O root é um marcador nomeado `nav`. Seu nome padrão é localizado ("Breadcrumb" em inglês). Se uma página tiver várias trilhas, atribua a cada uma um `aria-label` distinto.
- O nome acessível padrão do botão de três pontos é localizado (“Mostrar breadcrumbs ocultos” em inglês). Use `expand-label` para sobrescrevê-lo.
- As links e o botão de elipse são paradas comuns do `Tab`. A página atual está fora da ordem da aba e está marcada com o `aria-current="page"`.
- Separadores e ícones estão ocultos da tecnologia assistiva. Dê a um item apenas um nome com o seu campo `aria-label`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `current` | string | `last` | `last`, `none` | Qual migalha é a página. último: a migalha que diz atual, senão a última migalha, a não ser que diga atual: false. nenhum: uma trilha de pais acima do título da página, cada migalha com um endereço um link. No rancho do caminho do `sf-header-page`, o padrão não é nenhum. |
| `siblings` | booleano | não | — | Ofereça os irmãos de um nível da trilha (items[]. irmãos) como um menu a partir de um botão após ele. Desligado por padrão. |
| `separator-icon` | string | `chevron_right` | — | — |
| `home-icon` | string | `home` | — | — |
| `home-label` | string | vazio | — | — |
| `item-class` | string | vazio | — | — |
| `link-class` | string | vazio | — | — |
| `current-class` | string | vazio | — | — |
| `separator-class` | string | vazio | — | — |
| `container-class` | string | vazio | — | — |
| `expand-label` | string | — | — | Vazio: o texto do idioma da página ("Mostrar panes escondidos" em inglês). |
| `expand-on-ellipsis` | booleano | sim | — | Se um clique em “…” abre suas trilhas ocultas como um menu ao lado. falso: a página trata o sf-breadcrumbs-press por si mesma. |
| `max-items` | inteiro | `0` | a partir de 0 | Um cap nos crumbs exibidos (3 ou mais): o início, “…” e o fim. 0, o valor padrão: sem cap; a trilha se dobra apenas quando não há espaço para uma linha. |
| `aria-label` | string | vazio | — | Vazio: o texto da língua da página ("Breadcrumb" em inglês). |
| `items` | array | `[]` | — | — |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `getCapturedItems()` | array de objetos | Leia as crianças `sf-breadcrumbs-item` capturadas em objetos de item simples (marca, href, ícone, atual, ativo, desabilitado, elipse, alvo, rel, `itemClass`, `containerClass`, `ariaLabel`, valor, `hiddenItems`). |
| `getDisplayItems(items?: array)` | array de objetos | Retorna os itens da forma como são exibidos: a menos que o ponto de interrogação esteja aberto, os crums que se dobram — pelo limite de max-items e por espaço disponível — são substituídos por um único item de ellipsis que os contém; cada item é reindexado e, no máximo, um é atual. |
| `setState(nextState?: object)` | objeto | Escreve cada tecla como um atributo host (camelCase para o kebab): arrays como JSON, true como um atributo vazio, false/null/ undefined remove-o. Retorna o elemento. |
| `onItemClick(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte para sf-breadcrumbs-press; o manipulador recebe (elemento, detalhe, evento). Devolve o elemento. |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-breadcrumbs>`, contrato `smart.breadcrumbs` versão `1.2.11` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de linha (`data-sf-skeleton="line"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Marcação de navegação. Forneça uma etiqueta ou `aria-label`. Use o `Tab` para navegar, `Enter` nos links e `Enter` ou `Space` no botão elipse. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/breadcrumbs` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-breadcrumbs` |

## Veja também

- O [Etapas](/pt-br/smart/navigation/steps/) mostra os estágios de um processo sequencial.
- O [Árvore](/pt-br/smart/navigation/tree/) mostra uma hierarquia inteira ao mesmo tempo.
- O [Trilha de navegação baseada em classes](/pt-br/components/navigation/breadcrumbs/) renderiza o mesmo caminho com marcado estático.
- Receitas: [Shell de administração](/pt-br/recipes/navigate/admin-frame/), [Cartão de registro](/pt-br/recipes/edit/record-card/), [Lista de registros](/pt-br/recipes/find/resource-list/)
