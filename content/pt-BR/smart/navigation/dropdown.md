---
title: "Menu suspenso"
description: "Permita escolher um ou mais valores em uma lista com busca, agrupamento e disposição em grade."
---

# Menu suspenso

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

Use o menu suspenso para escolher um ou mais valores em uma lista com busca. Ele acomoda mais opções do que [botões de rádio](/pt-br/smart/forms/radio/) ou [caixas de seleção](/pt-br/smart/forms/checkbox/) e permite exibir os valores selecionados como tags.

Para marcação estática sem JavaScript, consulte [menus suspensos baseados em classes](/pt-br/components/navigation/dropdown/).

## Exemplo

:::example {id="smart-components/dropdown/overview" label="Seleção" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Marcação

Dê ao campo um nome, rótulo e opções como criança [itens de lista](/pt-br/smart/content/list-item/).

```html
<sf-dropdown name="status" label="Status" placeholder="Selecione um status">
  <sf-list-item value="open" text="Aberto"></sf-list-item>
  <sf-list-item value="done" text="Pronto"></sf-list-item>
</sf-dropdown>
```

O valor submetido utiliza o `name`. O usuário vê o `label`. Use o `placeholder` para solicitar uma seleção, mantendo o rótulo. Use o `search-placeholder` para o campo de busca dentro da lista aberta. Ele defaulta para "Search" na linguagem da página.

A definição do `aria-label` no `<sf-dropdown>` sobrepõe a etiqueta visível como seu nome acessível. Use-o apenas quando um adaptador necessita de um nome separado e conserve o significado localizado do `label`. Para esconder visualmente uma etiqueta da barra de ferramentas, maneje-o na disposição compacta da barra de ferramentas.

Alternativamente, passe um array `options` como uma propriedade em vez de adicionar crianças `sf-list-item`.

Use `help` para adicionar um ponto de interrogação ao lado do rótulo sem aumentar sua altura. O nome inclui o assunto, como “Mais sobre: Zona de entrega”. Use `hint` para uma linha de ajuda abaixo do campo.

## Variantes

### Aparência do campo

`appearance` • padrão `bordered` • [referência do atributo](#atributos)

Use o `appearance` para escolher o `bordered` (por padrão para campos), o `filled` ou o `band` para uma faixa cinza de largura completa sem borda.

:::example {id="smart-components/dropdown/appearance" label="Campos com borda e preenchidos"}
:::

### Exibição da seleção

`multiple`, `mode` • [referência do atributo](#atributos)

Ativar o `multiple` para vários valores. Use o `mode="tag"` para exibir seleções como etiquetas ou o `select` (por padrão) para uma linha de rótulos.

Em múltiplas seleções, cada opção tem uma caixa de seleção, para que a cor por si só não indique a seleção. Um item com um ícone, um relógio de cores ou um avatar mostra esse visual no lugar da sua caixa de seleção.

:::example {id="smart-components/dropdown/mode" label="Exibição da seleção"}
:::

### Tamanho

`size` • padrão `1` • [referência do atributo](#atributos)

Escolha `size` de `1/2`, `1` (por padrão) ou `2` para combinar com outros campos do formulário.

:::example {id="smart-components/dropdown/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Na densidade compacta (`data-sf-density="compact"` na raiz da tela ou do painel), o campo e os itens da lista recuam um nível junto com os botões e campos. Não há um atributo de densidade separado; um `size` explícito prevalece sobre a densidade. No celular, os dois exemplos são iguais: lá a densidade não tem efeito.

:::example {id="smart-components/dropdown/density" label="Normal e compacta" preview=inline}
:::

### Grade de itens

`layout`, `columns` • [referência do atributo](#atributos)

Use `layout="grid"` para vários itens por linha e defina sua quantidade com `columns`. Uma grade alta rola dentro da altura definida por `--sf-dropdown--grid-height`. Cada célula corresponde a um campo do mesmo tamanho. Uma grade com seu próprio trigger é tão larga quanto suas colunas. Cada célula exibe a imagem do item, enquanto o rótulo permanece pesquisável e aparece ao passar o foco. Isso funciona bem para selecionar entre muitos ícones.

:::example {id="smart-components/dropdown/grid" label="Grade de itens"}
:::

### Grupos

`options` • [referência do atributo](#atributos)

Grupor itens usando `group` em `options` ou como um atributo no `sf-list-item`. Os itens consecutivos com o mesmo grupo aparecem sob um título, dividindo uma longa lista em seções sem repetir os seus nomes.

:::example {id="components/dropdown/groups" label="Itens agrupados"}
:::

### Ativador personalizado

O gatilho padrão parece um campo com uma borda, texto selecionado e um chevron. Para abrir a partir de outro controle, como um botão mais em um cabeçalho do grupo ou um botão de ícones, coloque-o no `slot="trigger"`. O menu suspenso manipula a ativação e deixa a aparência do gatilho personalizado para o seu proprietário. A lista então usa a sua própria largura.

:::example {id="components/dropdown/trigger" label="Lista aberta por um botão de ícone"}
:::

## Estados

### Selecionado

`value` • [referência do atributo](#atributos)

Defina o `value` para o valor legível por máquina selecionado. O campo mostra a etiqueta correspondente.

:::example {id="smart-components/dropdown/state-selected" label="Campo com valor selecionado"}
:::

### Desativado

`disabled` • [referência do atributo](#atributos)

Defina o `disabled` para evitar abrir a lista.

:::example {id="smart-components/dropdown/state-disabled" label="Campo desativado"}
:::

### Obrigatório

`required` • [referência do atributo](#atributos)

Defina o `required` para exigir uma seleção no formulário.

:::example {id="smart-components/dropdown/state-required" label="Campo obrigatório em formulário"}
:::

### Ajuda ao lado do rótulo

`help` • [referência do atributo](#atributos)

Coloque orientações opcionais atrás do ponto de interrogação após a etiqueta. Ative-o para ler a explicação.

:::example {id="smart-components/dropdown/help" label="Ajuda ao lado do rótulo"}
:::

### Erro

`invalid`, `error-message` • [referência do atributo](#atributos)

Os erros correspondem ao padrão [campo de entrada](/pt-br/smart/forms/inputs/#erro). A borda usa a cor de erro (ou o fundo para os campos preenchidos), e uma mensagem de campo aparece abaixo sem um ícone de erro. A página controla o estado através do `invalid` e `error-message` ou `setError({message})`. Passe uma mensagem vazia para limpá-la. No exemplo, pressione Salvar sem um estado, em seguida selecione um para limpá-lo.

:::example {id="smart-components/dropdown/state-error" label="Estado de erro" preview=sandbox log_console=true log_open=false}
:::

## Comportamento

### Valor e evento

A propriedade `value` retorna uma string: um valor líquido por máquina, valores separados por vírgulas para o `multiple`, ou uma string vazia quando nada estiver selecionado. Atribua uma string ou array de string para selecionar itens correspondentes. Não há botão claro. Defina o `value = ''` para limpar programáticamente sem um evento `change`. Atribuir um novo array `options` redesenha a lista e preserva as seleções ainda presentes.

Selecionar um item ou remover uma etiqueta emite um evento bubulante `change`. Seu `event.detail` contém os seguintes campos.

| Campo | Conteúdo |
|:---|:---|
| `value` | Valor do item ativado, ou uma string vazia após remover uma etiqueta |
| `label` | Rótulo do item ativado, ou uma string vazia após remover uma etiqueta |
| `values` | Todos os valores selecionados após a alteração |
| `item` | Dados do item ativado, ou `null` após remover uma etiqueta |
| `root` | O elemento `<sf-dropdown>` |
| `multiple` | `true` se a seleção múltipla estiver ativada |

Como o `root` é um elemento ao vivo, o `JSON.stringify(event.detail)` falha em uma estrutura circular. Extraia campos de dados como o `value`, `label` e `values` para armazenamento ou transmissão.

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

Leia a seleção completa após uma alteração do `event.detail.values` ou `event.target.value`. Selecionar o item atual novamente no modo de seleção única não emite `change`. Em múltiplas seleções, ele deseleciona o item e emite `change`.

Apenas o componente emite `change` do host. Ele para o campo de busca interno `change` nativo. Um ouvinte em um ancestral como um formulário também recebe outros eventos de campos, então verifique `event.target`.

A propriedade `selectedOptions` retorna os dados do item selecionado, na mesma forma que a `event.detail.item`. A propriedade `triggerText` retorna as suas etiquetas separadas por vírgulas, correspondendo à tela. No `mode="tag"`, está vazia porque as etiquetas mostram a seleção.

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### Menu suspenso em painel ou caixa de diálogo

Uma lista aberta manipula o `Escape`. O marcador compartilhado do `data-sf-popover-open` na raiz da página indica que um painel lateral, modal ou de registro deixa esse pressionamento na lista. A primeira pressiona fecha apenas a lista. Uma segunda fecha o painel ou diálogo circundante.

## Como usar

### Idioma nas configurações do perfil

Em um formulário de configurações, utilize um campo para seleção de idioma. Uma lista procurável pode conter qualquer número de idiomas. Nomeie cada um em sua própria língua para que os usuários os reconheçam, mesmo que não consigam ler a interface atual. Em `change`, chame `SF.language.use(value)` e persista a escolha na página. O SIMAI Framework não a lembra automaticamente.

Para o mesmo campo sem código personalizado, use [Seletor de idioma](/pt-br/smart/navigation/language/) com `mode="field"`. Chama o `SF.language.use()` e pode persistir na escolha com o `remember="site"`.

:::example {id="smart-components/dropdown/language" label="Idioma"}
:::

## Acessibilidade

- Dê a cada suspensão um nome acessível com um `label` ou `aria-label` visível. Só um `placeholder` não fornece nenhum nome.
- O gatilho é uma parada `Tab`. As teclas de seta abrem a lista e se movem entre os itens. `Home` e `End` vão para os primeiro e último itens. `Enter` ou `Space` selecionam. `Escape` fecha a lista e restaura o foco para o seu gatilho, deixando uma barra lateral ou janela ao redor aberta.
- O campo de pesquisa preserva o comportamento normal do `Home` e do `End` ao editar o texto.
- Use um botão nomeado no `slot="trigger"`. Dê um acionamento apenas de ícones para o `aria-label`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `appearance` | string | `bordered` | `filled`, `bordered`, `band` | Como o campo fica: delimitado (o padrão, o aspecto do campo de cada campo, FM- 9) ou preenchido; banda: uma faixa cinza em todo o seu lugar, sem moldura e sem raio, a altura do cabeçalho de pesquisa de um painel de queda (48, 44 em um telefone), uma linha de cabelo sob ele, seu texto e chevron onde as linhas da lista aberta colocam a sua, cinzenta sob o ponteiro (darker), com a lista aberta e após uma escolha; O `--sf-dropdown-background-color` o coloriu, o `--sf-dropdown-band-edge` permite que ele passe por seu lugar (o inset de uma folha). delineado, o nome anterior de bordado, desenha o mesmo até o 2027-01-01 (um alias datado, anotado em `SF.deprecations` e dito uma vez por página no console). |
| `columns` | número | `6` | — | Quantas opções uma linha mantém na disposição da grade. Ignorado em uma lista. |
| `disabled` | booleano | não | — | — |
| `error-message` | string | vazio | — | O texto mostrado sob o campo enquanto não é válido, na cor de erro, no estilo de mensagem de campo; é a mensagem de erro do gatilho para tecnologia assistiva (aria- descrito por, aria- errormessage). |
| `invalid` | booleano | não | — | Marca a escolha como errada: o limite de erro (cheio: o preenchimento de erro), o aria- inválido no gatilho e o mensagem de erro sob o campo. Nenhum ícone de erro é desenhado. |
| `label` | string | vazio | — | — |
| `hint` | string | vazio | — | A linha de ajuda sob o campo, como dica do sf-input (paridade de campo): a tinta da dica, um passo abaixo do valor, e a descrição do gatilho (aria- descrita por); em um erro a mensagem de erro toma o seu lugar. |
| `help` | string | vazio | — | Explicação por trás de um ponto de interrogação (`sf-help-mark`) após a etiqueta, estilizada um passo abaixo do valor, como a etiqueta. A linha mantém a sua altura. O nome acessível da marca inclui a etiqueta. O vazio oculta a marca. |
| `layout` | string | `list` | `list`, `grid` | Como as opções são definidas. Uma lista é uma opção uma linha; uma grade coloca vários em uma linha, que é a única maneira de se olhar cem glifos -- uma coluna deles é uma coluna que ninguém percorre até o final dela. Numa grade, uma opção mostra a sua imagem e mantém o seu texto como o nome que uma pesquisa lê e um ponteiro vê. |
| `list-width` | string | `field` | `field`, `list`, `trigger` | Quão ampla é a lista aberta. campo: pelo menos o campo e até o passo da lista pela sua opção mais longa. lista: o passo da lista (`--sf-popup-list-max-width`), seja qual for o campo, para uma lista aberta a partir de um botão estreito como o de um filtro; nunca mais estreito do que o campo, nunca mais amplo do que a tela. gatilho (FF-10): exatamente a largura do gatilho, as bordas flush com ele -- o campo ou um gatilho entregue -- para um gatilho tão largo quanto o seu lugar, como a faixa de condições da janela do filtro. |
| `mode` | string | `select` | `tag`, `select` | — |
| `multiple` | booleano | não | — | Permitir vários valores enquanto preservam a ordem de seleção serializada. O modo de etiqueta é múltiplo por padrão. |
| `name` | string | vazio | — | Nome do campo de formulário nativo para o valor da máquina selecionada. |
| `placeholder` | string | — | — | Texto exibido sem seleção. Padroniza-se como "Não selecionado" localizado. O valor permanece vazio até que o usuário escolha uma opção. |
| `portal` | booleano | sim | — | Ancla o pop-up com o posicionamento Framework compartilhado (`SF.Position`): camada superior nativa, flip, shift e viewport de altura limitada. Ativado por padrão; O `portal="false"` mantém a lista de entrada. |
| `required` | booleano | não | — | — |
| `search` | booleano | sim | — | — |
| `search-placeholder` | string | — | — | Vazio: o texto do idioma da página ("Pesquisa" em inglês). |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | O passo da escada de campo, como `sf-input` (1/3, 1/2, 1, 2, 3): o campo tão alto quanto `sf-input`, `sf-button` e `sf-button-icon` do tamanho (28 / 32 / 40 / 48 / 56 em uma área de trabalho), o valor no texto do tamanho, a etiqueta, a ajuda e a mensagem um passo abaixo, as linhas da lista aberta um controle do tamanho. |
| `width` | string | vazio | vazio, `short`, `medium`, `long` | Quão largo o campo é, pelo valor para que ele é feito: curto, 20 caracteres da escada de largura (`--sf-field--width-short`; uma data, um número, um código), médio, 28 (um nome, um telefone), ou longo, 44 (um caminho, um e- mail, um endereço). O campo é no máximo tão largo e a largura do recipiente abaixo dele; os caracteres seguem o tamanho do texto, a densidade e o telefone (160 / 224 / 352 px no texto 16, 140 / 196 / 308 compacto e em um telefone). Vazio, o padrão: a largura inteira do recipiente. |
| `value` | string | vazio | — | Valor da máquina selecionada, ou uma lista separada de valores por vírgula para seleção múltipla. |
| `aria-label` | string | vazio | — | — |
| `options` | array | `[]` | — | Opções fornecidas como dados em vez de crianças `sf-list-item`: [{valor, etiqueta, tipo?, tamanho?, ícone?, selecionado?, desabilitado?, `colorClass`?, `avatarImageUrl`?, `avatarTitle`?, `ariaLabel`?, grupo?, cor?, ponto?, tinta?}]. o ponto nomeia uma cor de status -- primário, terciário, informação, sucesso, aviso, erro ou neutro -- desenhado como o disco de 8 px do `sf-dot` antes do nome. A tinta nomeia uma tinta para o nome, erro (a janela do filtro excluindo as condições). Uma string ou um número é tomado como tanto a etiqueta quanto o valor. a etiqueta é o nome da opção, como em `sf-input-choice` e `sf-input-lookup`; o texto, a sua primeira ortografia, ainda é lido até o 2027-01-01 e anotado no `SF.deprecations.` Um pai que renderiza esta suspensão a partir de um modelo passa por suas opções desta forma, porque capturar elementos filhos significa removê- los, e o pai não poderá mais colocar uma lista alterada de volta. As opções que carregam o mesmo `group`, uma após a outra, são desenhadas sob um título, por isso uma lista longa diz de onde vem cada trecho em vez de repetir isso em cada linha. |
| `inherited-value` | string | vazio | — | O valor da opção (valores unidos por vírgulas quando múltiplas podem ser escolhidas) é retornado ao campo quando nada é selecionado. As etiquetas das opções são exibidas como herdadas, no traço do placeholder com um marcador "herdado", nunca como uma escolha: o valor do formulário permanece vazio. Quando algo é selecionado, um botão de reset o devolve aqui. Modo de seleção; um campo em modo de etiqueta não o desenha. |
| `inherited-text` | string | vazio | — | Marcador exibido enquanto um valor herdado é aplicado. Padroniza-se como o localizado “herdado”. |
| `reset-label` | string | vazio | — | Nome acessível do botão que restaura o valor herdado. Padroniza-se como "Resetar ao herdado" em português. |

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
| `openDropdown()` | objeto | Abre a lista de opções, a menos que o controle esteja desativado ou já aberto. Devolve o elemento. |
| `closeDropdown()` | objeto | Fecha a lista de opções e limpa o texto de pesquisa. Devolve o elemento. |
| `toggleDropdown()` | objeto | Fecha a lista quando aberta, abre-a de outra forma. Devolve o elemento. |
| `setError(args: object)` | objeto | Mostrar uma mensagem de erro e o estado inválido, ou limpar ambos com uma mensagem vazia. Escreve mensagens de erro e inválido e define o erro personalizado que o formulário não irá enviar. Devolve o elemento. |
| `resetToInherited()` | booleano | Retorna o campo ao seu valor herdado, como o botão de reset faz: dispara o `sf-field-reset` cancelável, em seguida, esvazia o próprio valor e concentra o controle. Retorna se foi reiniciado (falso sem um valor herdado, sem um valor próprio, enquanto desabilitado ou apenas read only, ou quando o evento foi impedido). |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | A seleção mudou; foi enviada no hospedeiro. O nome a vincular. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | A pessoa pressionou a reiniciação de volta ao valor herdado. O evento do campo de traço- inherit@ 1: um nome para cada campo da família, por isso um formulário ouve todos eles de uma vez e os distingue por detail.tag. Despedido antes do campo ser esvaziado e cancelável: preventDefault mantém o valor. Quando não é impedido o vazio do campo, diz isso com sua alteração comum, mostra novamente o valor herdado e recupera o foco. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-dropdown>`, contrato `smart.dropdown` versão `1.25.3` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como uma caixa combinada. Forneça um rótulo ou `aria-label`. Suporta `Tab`, `↓`, `↑`, `Home`, `End`, `PageDown`, `PageUp`, `Enter`, `Space`, e `Esc`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## Veja também

- O [Menu de contexto](/pt-br/smart/navigation/context-menu/) mostra ações para um elemento.
- O [Item de lista](/pt-br/smart/content/list-item/) fornece uma opção.
- O [Menus suspensos baseados em classes](/pt-br/components/navigation/dropdown/) fornece o mesmo campo em marcação estática.
- Recipe: [Diálogo com um formulário](/pt-br/recipes/edit/dialog-form/)
