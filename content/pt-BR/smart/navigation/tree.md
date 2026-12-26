---
title: "Árvore"
description: "Apresente uma hierarquia de pastas ou seções com ramos expansíveis, seleção e navegação pelo teclado."
---

# Árvore

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

A árvore organiza pastas, arquivos, seções de um site ou categorias de um catálogo em uma hierarquia. O usuário pode expandir ramos e selecionar itens com o mouse ou o teclado. Cada item é um [nó de árvore](#nó-da-árvore), `<sf-tree-item>`. Para uma coleção pequena sem hierarquia, use uma lista comum. Para o caminho da página atual, use [Trilha de navegação](/pt-br/smart/navigation/breadcrumbs/).

Para obter a mesma aparência em marcação estática sem JavaScript, consulte [árvores baseadas em classes](/pt-br/components/navigation/tree/).

## Exemplo

:::example {id="smart-components/tree/overview" label="Resultado" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## Marcação

Forneça um nome e entradas para a árvore.

```html
<sf-tree aria-label="Documentos do projeto">
  <sf-tree-item label="Documentos" open>
    <sf-tree-item label="Contratos"></sf-tree-item>
    <sf-tree-item label="Faturas"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="Arquivo"></sf-tree-item>
</sf-tree>
```

Nest `<sf-tree-item>` crianças para combinar com a estrutura da árvore. Na conexão, a árvore as lê uma vez como dados, remove-os e renderiza suas próprias linhas. Defina etiquetas, URLs, tipos e estados usando os atributos descritos em [Nó da árvore](#nó-da-árvore).

### Nó da árvore

Um `<sf-tree-item>` é uma entrada: uma pasta com crianças, um arquivo ou um link de seção. Dentro do `<sf-tree>`, a árvore lê cada nó uma vez como dados, remove-o e renderiza linhas. Fora de uma árvore, o elemento renderiza sua própria linha e, quando expandido, seus filhos.

Defina o `label` para nomear o nó ou usar o texto dentro do `<sf-tree-item>`. O `value` é o código de nó reportado pelos eventos da árvore. Veja o [atributos de nó](#atributos-1) para o conjunto completo. Você pode fornecer-os como campos de registro no [`items`](#itens-de-dados).

:::example {id="smart-components/tree-item/overview" label="Seções do guia" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### Pasta ou arquivo

`kind` • padrão `folder` • [referência do atributo](#atributos-1)

As pastas com crianças têm uma seta de expansão e um ícone de pasta aberto ou fechado. Os arquivos usam um ícone de documento e nunca se expandem. Veja o [Ícones](#ícones) para outros tipos e ícones baseados em extensão.

:::example {id="smart-components/tree-item/kind" label="Pasta e arquivos"}
:::

#### Ícone do nó

`icon`, `open-icon`, `closed-icon` • [referência do atributo](#atributos-1)

Use o `icon="false"` para uma árvore de seções sem ícones de arquivo. Sobrepasse os ícones da pasta com `open-icon` e `closed-icon`, e as setas com `chevron-open-icon` e `chevron-closed-icon`.

:::example {id="smart-components/tree-item/icons" label="Nós sem ícones e com ícones próprios"}
:::

#### Rótulo com link

`href`, `target`, `rel` • [referência do atributo](#atributos-1)

A configuração do `href` transforma a etiqueta em um link. O link recebe `target` e `rel`. Pressione o `Enter` no nó para segui-lo.

:::example {id="smart-components/tree-item/link" label="Nós com links"}
:::

#### Estados do nó

`open`, `selected`, `active`, `disabled` • [referência do atributo](#atributos-1)

Use o `open` para expandir um ramo. Use o `selected` para marcar uma seleção quando permitido pelo `selection`. Use o `active` para a página atual, que recebe o `aria-current="page"`. Um nó `disabled` não pode expandir, navegar ou responder à ativação.

:::example {id="smart-components/tree-item/states" label="Expandido, selecionado, atual e desativado"}
:::

#### Um nó no código

As ações de nó retornam `{outcome: "applied"}` ou `{outcome: "refused"}`. Os motivos de recusa incluem o `leaf` para um arquivo ou nó sem filhos e o `disabled` para um nó indisponível.

| Ação | Descrição |
|:---|:---|
| `expand()` | Expanda o ramo. |
| `collapse()` | Colapse o ramo. |
| `toggleOpen()` | Comuta a expansão. |
| `activate()` | Como com o `Enter` em uma folha, siga o seu link ou emite o `sf-tree-item-open`. |
| `focusItem()` | Concentre a linha do nó. |

Dentro do `<sf-tree>`, ouça o `sf-tree-open` e o `sf-tree-toggle` (ver [Eventos](#eventos)). O primeiro exemplo registra-os. Um nó independente emite `sf-tree-item-open` com `{id, value}` e `sf-tree-item-toggle` com `{id, open, value}`.

## Variantes

### Ícones

`icons`, `file-types` • padrão `all` • [referência do atributo](#atributos)

Cada linha da árvore possui um ícone de expansão e um ícone de tipo. O componente verifica inicialmente o valor `icon` do registro, seguido pelo `kind`: `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio` ou `link`. Em seguida, verifica a extensão do arquivo (Budget.xlsx é uma tabela) e, por fim, recorre ao tipo pasta ou arquivo. As ramificações usam pastas abertas ou fechadas. Uma folha exibe um arquivo por padrão, a menos que tenha `kind="folder"`.

Use o `icons="all"` (por padrão) para os ícones em cada linha, o `icons="branches"` para as pastas apenas ou o `icons="none"` para manter apenas a seta. Defina o `file-types="none"` para ignorar as extensões.

:::example {id="smart-components/tree/icons" label="Ícones por tipo de registro"}
:::

### Tamanho e recuo por nível

`size` • padrão `1` • [referência do atributo](#atributos)

Use o `size` do `1/2`, `1` (por padrão) ou o `2` para a altura da linha, texto, setas e ícones. Em cada nível, uma etiqueta infantil alinha-se com o ícone pai. Um travessão é igual à coluna de setas mais a lacuna da linha. Deixa espaço de setas reservada para que as etiquetas permaneçam alinhadas.

:::example {id="smart-components/tree/sizes" label="Três tamanhos"}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Na densidade compacta (`data-sf-density="compact"` na raiz da tela ou do painel), as linhas da árvore recuam um nível junto com os botões e campos. Não há um atributo de densidade separado; um `size` explícito prevalece sobre a densidade. No celular, os dois exemplos são iguais: lá a densidade não tem efeito.

:::example {id="smart-components/tree/density" label="Normal e compacta" preview=inline}
:::

### Árvore estática

`static` • [referência do atributo](#atributos)

Usar o `static` para uma estrutura de diretório na documentação. Todos os níveis aparecem em uma lista aninhada sem flechas, paradas da Aba ou efeitos de hover. As linhas correspondem à altura da linha de texto e os nomes usam uma fonte monoespacial. Cada travessão é igual à largura do ícone mais a largura.

:::example {id="smart-components/tree/static" label="Estrutura de pastas do projeto"}
:::

## Comportamento

### Dados de uma fonte

`data-sf-source` • `data-sf-fields`

Com o atributo `data-sf-source`, a árvore lê sozinha a fonte no servidor e expande os ramos com novas leituras. Enquanto a primeira porção está a caminho, aparece a linha "Carregando…" e `aria-busy`. Se a leitura falhar: "Não foi possível carregar a árvore" com "Tentar novamente" (evento `sf-tree-retry` com `{id: null}`), "Sem acesso" ou a mensagem do servidor; uma resposta sem registros gera uma árvore vazia, não um erro. Sem fonte, o mesmo é ativado pela configuração `loading` e pelo método `loadFailed()`. Mais detalhes em [Dados da página](/pt-br/guide/smart-components/data/#dados-da-página-data-sf-source).

```html
<sf-tree aria-label="Seções" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### Itens de dados

O `items` propriedade aceita um array. Os campos de registro incluem `id`, `label`, `value`, `href`, `target`, `rel`, `kind` (`folder` ou `file`), `open`, `selected`, `active`, `disabled`, `icon`, `open-icon`, `closed-icon`, `chevron-open-icon`, `chevron-closed-icon`, `open-label`, `close-label`, `revision`, e ninhado `children`Campos CamelCase, tais como `openIcon` e o `type` alias para `kind` também funciona. O código de registro cai de volta do `id` para `value` para sua posição. Definir `items` após o registro da etiqueta.

:::example {id="smart-components/tree/files" label="Resultado"}
:::

### Linhas definidas por classes e árvores longas

A árvore renderiza os registros como linhas planas usando o marcado [árvore baseada em classes](/pt-br/components/navigation/tree/) (`.sf-tree-item[role=treeitem][data-value]`, `.sf-tree-item-container` e `.sf-tree-item-name`) com `aria-level`, `aria-setsize` e `aria-posinset`. Ela não contém elementos `<sf-tree-item>`. Os Ícones usam glifos de fonte em vez do `<sf-icon>`.

- Mapa de linhas para os registros por `id`. Se um registro em um novo array `items` mudar, apenas as atualizações de linhas, no lugar. Os ramos mantêm o seu estado de expansão.
- Acima de 300 registros visíveis, a árvore renderiza apenas o visor do contêiner de percurso mais próximo, além de um buffer. O evento `sf-tree-window {first, last}` identifica o intervalo de renderização. Nas medições, árvores de 10.000 e 2.000 nós tiveram primeiros tempos de pintura semelhantes dentro de dois quadros. Expansão, seleção e navegação de flechas também tomaram no máximo dois quadros e reescreviam uma ou duas linhas.
- Atualize o código que consulta elementos `sf-tree-item` dentro de uma árvore para consultar linhas `.sf-tree-item[data-value]`.

### Seleção

Use o `selection` para definir o que ativa um item faz.

| Valor | Ativação |
|:---|:---|
| `none` (por padrão) | Abra o link do item ou emite `sf-tree-open`. |
| `one` | Selecione um item. |
| `many` | Comuta a seleção de cada item de forma independente. |

O valor `selected` é o código do item atual. Com `many`, `selected-ids` contém todos os códigos selecionados na ordem do registro. Defina a seleção inicial com o atributo `selected` do item ou `selected: true` em um registro.

:::example {id="smart-components/tree/selection" label="Resultado"}
:::

### Eventos

| Evento | Quando ele dispara | `event.detail` |
|:---|:---|:---|
| `sf-tree-open` | O usuário ativa uma etiqueta ou pressiona `Enter` em uma folha sem URL. | `id`, `value` |
| `sf-tree-select` | Mudanças de seleção. | `ids` (todos os códigos selecionados), `id` (item ativado), `selected` |
| `sf-tree-toggle` | Um ramo expande ou colapsa. | `id`, `open`, `value` |
| `sf-tree-move` | Os registros de uma lista são lançados para um item (`accept-records`). | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | Os arquivos são lançados para um item (`accept-files`). | `files`, `parent` |
| `sf-tree-window` | A janela de uma árvore longa muda. | `first`, `last` |

Acontecimentos de fogo ligados `<sf-tree>`. O `detail` contém dados e identifica registros por código. O `onToggle(handler)` helper subscribe a `sf-tree-toggle` e passa o elemento da linha como seu primeiro argumento.

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### Ações

Use `expand({id})` e `collapse({id})` para abrir ou fechar um ramo. O `focusEntry({id})` foca uma entrada, primeiramente tornando-a fora da janela atual. As ações retornam o `{outcome: "applied"}` ou o `{outcome: "refused"}` para um item desconhecido, folha ou desativado.

### Arrastar para um nó

Ativar os alvos de solta nos nós da árvore para usos como um gerenciador de arquivos. A árvore destaca o alvo e informa o que foi soltado e onde. O aplicativo executa o movimento ou o carregamento.

- Com o `accept-records`, os nós aceitam registros arrastados de uma lista, como linhas de um [tabela](/pt-br/sets/view/table/) com `drag-rows`. A queda emite o `sf-tree-move` com `{ids, parent, before, source}`. Aqui o `ids` identifica os registros, o `parent` o alvo e o `source` a origem. O hospedeiro executa o movimento solicitado.
- Com o `accept-files`, os nós aceitam arquivos locais e emitem `sf-tree-attach` com `{files, parent}` para solicitar anexos.

### Aparência inicial

Enquanto espera por registros, o componente mostra um esqueleto derivado do seu exemplo instantâneo. As barras estão em posição para etiquetas na mesma altura que as linhas finais. O manifesto declara dados atrasados com `"presentation": {"skeleton": {"late": ["items"]}}`. Veja [Primeiro carregamento de pintura e preguiçoso](/pt-br/guide/smart-components/first-paint/).

## Acessibilidade

- Dê ao `<sf-tree>` um nome acessível com o `aria-label` ou `aria-labelledby` no hospedeiro. Seu papel é sempre o `tree`.
- A árvore tem uma parada `Tab`. Subir e Descer se mover entre entradas visíveis. `Home` e `End` vão para o primeiro e o último. A direita expande um ramo ou entra em seu primeiro filho se já estiver aberto. A esquerda o colapsa ou se move para o pai. Digite letras para focar um item cuja etiqueta começa com elas.
- O `Enter` expande um ramo ou ativa um link de folhas ou evento `sf-tree-open`. O `Space` seleciona quando o `selection="one"` ou o `many`. Movendo o foco com as setas deixa a seleção inalterada.
- Cada `treeitem` toma o seu nome acessível da etiqueta. Os nós desabilitados têm `aria-disabled="true"`, e a página atual tem `aria-current="page"`.
- Os botões de comutação da rama usam etiquetas de Expansão e Colapse localizadas. Sobreponham-os com `open-label` e `close-label` em um item ou registro, como fazem os exemplos.
- As entradas selecionáveis expõem `aria-selected`. Com `selection="many"`, a árvore também expõe `aria-multiselectable`.

## Referência

### `<sf-tree>`

#### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `selection` | string | `none` | `none`, `one`, `many`, `check` | O que uma imprensa faz: nenhum abre a entrada (ou segue o seu link), seleciona uma entrada, muitas comutações cada, marca coloca uma caixa de seleção em cada linha -- um ramo verifica tudo embaixo dela e mostra misto quando apenas alguns deles estão assinalados (verificados verdadeiros, falsos, mistos) |
| `icons` | string | `all` | `all`, `branches`, `none` | Os ícones de tipo: todos em cada linha, ramos apenas em pastas, nenhum em nenhuma linha (o chevron fica) |
| `file-types` | string | `name` | `name`, `none` | Com o nome, inferir um tipo de folhas da sua extensão quando o tipo está faltando (Budget.xlsx é uma tabela). Sem nenhuma, tratá-lo como um arquivo. |
| `size` | string | `1` | `1/2`, `1`, `2` | O passo das linhas na escala de tamanho: a coluna do chevron e o ícone do tipo são o ícone do passo, a sua altura de controle, o nome do seu texto; o passo de nível segue (colonne + lacuna da linha) |
| `static` | booleano | não | — | Uma estrutura mostrada em texto, para documentação: uma lista aninhada (não árvore de roles), todos os níveis mostrados, sem chevrons, sem parada da Aba, sem pairar, linhas a altura de uma linha de texto, nomes na face do código, notas depois deles. O marcador de classe é .`sf-tree--static` |
| `reorder` | booleano | não | — | Uma entrada pode ser arrastada para outro lugar na árvore: antes ou depois de uma linha, ou para uma pasta ou página; a árvore pergunta com mover {ids, pai, antes} e não move nada em si mesma |
| `loading` | booleano | não | — | Primeira leitura a caminho: no lugar da árvore vazia, a linha "Carregando…" (sf-empty-state processing inline, palavra `loading`) e `aria-busy`. É encerrada por `items` e `load-failed`; a fonte sf.data (`data-sf-source`) a define sozinha. |
| `accept-records` | booleano | não | — | Uma entrada pega registros arrastados de uma lista (aplicação/x-sf-records+json) |
| `accept-files` | booleano | não | — | Uma entrada pega arquivos arrastados do computador |
| `selected` | string | vazio | — | O id do identizador atual (§18.2); com a seleção de muitos, o que foi pressionado |
| `aria-label` | string | vazio | — | — |
| `items` | array de objetos | `[]` | — | A árvore como dados: entradas com crianças; As crianças `sf-tree-item` escritas dentro são lidas uma vez. O ID de uma entrada é o id, outro valor, ou seu lugar |
| `selected-ids` | array | `[]` | — | Os ids selecionados em ordem de entrada, com seleção de muitos (§18.2) |

##### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

#### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `expand(args: object)` | objeto | Abre um ramo; recusa-se por um id desconhecido, uma folha ou uma entrada deshabilitada |
| `collapse(args: object)` | objeto | A ação colapsa. |
| `focusEntry(args: object)` | objeto | Move o foco para uma entrada, desenhá-lo primeiro quando a janela o segurar |
| `expandAll()` | objeto | Abre todos os ramos que não estão desativados; comuta para cada um que foi aberto |
| `collapseAll()` | objeto | Fecha todos os ramos abertos |
| `loadFailed(args: object)` | objeto | A primeira leitura falhou e não há nada para mostrar: no lugar da árvore vazia, um erro como no sf-list (sf-empty-state). `error`: fonte indisponível, "Tentar novamente" envia `retry {id: null}`; `no-access`: sem acesso; `refused`: mensagem do host (`text`), sem nada para clicar. Os próximos `items` o removem. A fonte sf.data (`data-sf-source`) o chama sozinha. |
| `onToggle(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte para o `sf-tree-toggle` a partir de qualquer item na árvore; o manipulador é chamado com (item, detalhe, evento). |

#### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | Pressione o nome de uma entrada ou Insira em uma folha sem um link (vocabulário 1.1.5 §5 aberto) |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | A seleção mudou: ids é a seleção inteira, id o item pressionado e selecionado se ele está agora selecionado (vocabulário §5 selecione) |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | Um ramo aberto ou fechado (vocabulário §5 comuta) |
| `sf-tree-retry` | `{ id: any, value: string }` | "Tentar novamente" (dicionário §5, `retry`): na linha de erro de um ramo carregado sob demanda, `{id, value}`; o ramo mostra "Carregando…" outra vez, e o host carrega novamente seus filhos e passa novos `items`. No erro da árvore inteira (`load-failed error`), `{id: null, value: null}`; a árvore mostra a linha de carregamento e o host lê a árvore de novo (a fonte sf.data faz ambos sozinha). Cancelar o evento mantém a linha de erro ou o erro. |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | Os registros arrastados de uma lista foram deixados em uma entrada, ou uma entrada da árvore foi arrastada para outro lugar (reordenar): o pedido para movê-los -- para o pai (null: o nível superior), antes da entrada anterior (null: no final) (vocabulário §5 move); a árvore não move nada em si mesma |
| `sf-tree-attach` | `{ files: array, parent: any }` | Os arquivos foram deixados cair em uma entrada: o pedido para os anexar lá (vocabulário §5 anexa); a árvore não carrega nada por si mesma |
| `sf-tree-window` | `{ first: number, last: number }` | Com mais de 300 entradas visíveis, quais delas são desenhadas (§18.4) |

#### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-tree>`, contrato `smart.tree` versão `2.7.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de menu (`data-sf-skeleton="menu"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Arvore nomeada. Forneça uma etiqueta ou `aria-label`. Suporta `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Space`, e tipoahead. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `label` | string | vazio | — | O nome do nó; sem ele o texto do próprio nó é |
| `href` | string | vazio | — | — |
| `target` | string | vazio | — | — |
| `rel` | string | vazio | — | — |
| `kind` | string | vazio | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | O que o nó é (tipos de arquivo principais): seu ícone. Vazio: crianças fazem uma pasta, nenhuma folha cujo nome da extensão diz o seu tipo; pasta tipo é uma pasta vazia. |
| `value` | string | vazio | — | O id do nó: valor de dados da sua linha, o id dos seus eventos carrega |
| `disabled` | booleano | não | — | — |
| `has-children` | booleano | não | — | Um ramo cujos filhos ainda não estão carregados: o chevron mostra, o ramo abre e seu evento de comutação é a pista para carregar |
| `open-icon` | string | `folder_open` | — | — |
| `closed-icon` | string | `folder` | — | — |
| `icon` | string | vazio | — | Um nome de ícone para o nó, ou falso para nenhum; vazio: escolhido por tipo, extensão do nome e seu lugar |
| `chevron-open-icon` | string | `keyboard_arrow_down` | — | — |
| `chevron-closed-icon` | string | `chevron_right` | — | — |
| `open-label` | string | — | — | O nome do chevron enquanto o ramo está fechado |
| `close-label` | string | — | — | O nome do chevron enquanto o ramo está aberto |
| `item-class` | string | vazio | — | Classes para a caixa da linha |
| `container-class` | string | vazio | — | Classes para a linha da linha |
| `name-class` | string | vazio | — | Classes para o nome da linha |
| `open` | booleano | não | — | O ramo está aberto |
| `selected` | booleano | não | — | — |
| `active` | booleano | não | — | O nó é a página atual: aria-current |
| `items-data` | array de objetos | `[]` | — | Os filhos do nó como dados (forma de entrada do `sf-tree`); crianças escritas dentro são lidas uma vez, caso contrário |

##### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

#### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `expand()` | objeto | Abre o ramo; recusa-se por um arquivo, uma folha ou um nó desativado |
| `collapse()` | objeto | Fecha o ramo |
| `toggleOpen()` | objeto | Abre um ramo fechado, fecha um aberto |
| `activate()` | objeto | O que o Enter faz em uma folha: segue o seu link ou envia aberto |
| `focusItem()` | objeto | Move o foco para a linha do nó |
| `setOpen(open?: boolean)` | objeto | Abre ou fecha um ramo e emite o `sf-tree-item-toggle`, o código sob as ações de expansão, colapso e interrupção; Rejeitado para um arquivo, uma folha ou um item deshabilitado, aplicado sem qualquer evento para um estado inalterado. |
| `onToggle(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte para o `sf-tree-item-toggle`; o manipulador é chamado com (aberto, detalhe, evento). Ignora um manipulador não funcional. |

#### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | Uma pressão no nome, ou Insira em uma folha sem um link: abra {id} do vocabulário 1.1.5 §5 |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | O ramo aberto ou fechado (vocabulário §5 comuta); o nome do DOM sf-tree-item-toggle não está alterado |

#### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-tree-item>`, contrato `smart.tree-item` versão `1.4.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de linha (`data-sf-skeleton="line"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Item da árvore. Forneça uma etiqueta ou `aria-label`. Suporta `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, e `Space`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## Veja também

- [Árvores baseadas em classes](/pt-br/components/navigation/tree/) — a mesma árvore em HTML estático.
- O [Trilha de navegação](/pt-br/smart/navigation/breadcrumbs/) mostra o caminho para a página atual.
