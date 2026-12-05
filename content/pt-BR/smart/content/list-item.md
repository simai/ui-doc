---
title: "Item de lista"
description: "Monte uma opção de menu suspenso ou uma linha de lista com rótulo, descrição, seleção e reordenação."
---

# Item de lista

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

O item de lista define uma opção de [menu suspenso](/pt-br/smart/navigation/dropdown/) com valor, rótulo e apresentação: texto, ícone, caixa de seleção, avatar ou amostra de cor. O menu suspenso gerencia a lista, o foco, a seleção e o valor do formulário. Em páginas administrativas, chats e editores, o componente também funciona como linha com texto de apoio, seleção, interação pelo teclado e reordenação dentro de `sf-sortable`. Consulte [Fila de listas independente](#linha-de-lista-independente).

## Exemplo

:::example {id="smart-components/list-item/overview" label="Opções com ícones e cores" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## Marcação

Coloque `<sf-list-item>` diretamente dentro de `<sf-dropdown>`. Defina `text` para o rótulo e `value` para o valor legível por máquina:

```html
<sf-dropdown name="owner" label="Responsável" placeholder="Escolha o responsável">
  <sf-list-item value="anna" kind="avatar" text="Ana Braga" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="ivan" kind="avatar" text="Ivan Pereira" avatar-image-url="/team/ivan.jpg"></sf-list-item>
</sf-dropdown>
```

O menu suspenso lê os atributos das opções antes do primeiro render e constrói a lista a partir deles. `value` é enviado com o formulário e incluído no evento `change` do dropdown. Sem `value`, `text` fornece o valor. `text` também fornece o rótulo visível e o nome acessível. `group` coleta opções consecutivas sob um mesmo cabeçalho.

Fora de um menu suspenso, um item sem `interactive` ou `sortable-item` é uma linha estática sem papel, foco ou comportamento de clique. Use um controle apropriado para um botão, link ou checkbox independente.

## Variantes

### Aparência da linha

`kind`, `text`, `icon` • [referência](#atributos)

Defina `kind` para escolher uma variante:

- O `text` exibe apenas a etiqueta (padrão).
- O `icon` insere o símbolo nomeado pelo `icon` antes do rótulo.
- O `checkbox` exibe um ícone de verificação refletindo a seleção.
- O `avatar` exibe a imagem do `avatar-image-url` com o nome do `avatar-title` (padrão do `text`).
- O `color` exibe uma amostra estilizada com uma utilidade de fundo no `color-class`, como o `bg-error`.

O `kind` é aplicado tanto dentro quanto fora de um menu suspenso.

:::example {id="smart-components/list-item/kinds" label="Cinco variantes de linha"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Defina `size` como `1/3`, `1/2`, `1`, `2` ou `3`. Caso contrário, o item adota o tamanho do dropdown. Uma linha simples corresponde à altura de um controle nesse tamanho.

:::example {id="smart-components/list-item/sizes" label="Tamanhos de 1/3 a 3"}
:::

### Texto de apoio

`supporting`, `text`, `icon` • [referência](#atributos)

Defina `supporting` ou forneça um filho com `slot="supporting"` para uma linha secundária sob o título. Utiliza um tamanho de fonte menor: 1/3 para tamanhos de linha 1/3 e 1/2, 1/2 para tamanho 1, 1 para tamanho 2 e 2 para tamanho 3. A linha cresce com a altura dessa linha. As variações suportadas são `text`, `icon` e `checkbox`.

:::example {id="smart-components/list-item/supporting" label="Texto de apoio"}
:::

## Estados

### Selecionado

`selected` • [referência](#atributos)

`selected` marca uma opção inicialmente selecionada. Em uma lista autônoma, uma linha selecionada recebe `aria-current="true"`.

:::example {id="smart-components/list-item/state-selected" label="Linha selecionada"}
:::

### Desativado

`disabled` • [referência](#atributos)

O `disabled` impede a seleção. As teclas de seta pularão linhas desabilitadas.

:::example {id="smart-components/list-item/state-disabled" label="Linha desativada"}
:::

## Comportamento

### Linha de lista independente

Fora de um menu suspenso, `<sf-list-item>` atua como uma linha reutilizável para mensagens, conversas, blocos de editor ou registros. As áreas `leading`, `text` e `trailing` correspondem às de uma opção em um menu suspenso. As funcionalidades de interação independentes são desativadas dentro de menus suspenso para preservar o comportamento das opções.

| Atributo | Comportamento |
|:---|:---|
| `interactive` | Uma linha acionável com hover, foco de teclado, estilo `selected`, um cursor de ponteiros e o evento `sf-list-item-open`. |
| `sortable-item="<id>"` | Um item na lista `sf-sortable` circundante, com um cabo de arrasto e o ID da linha fornecido. |
| `pinned` | Linha fixa em uma lista reordenável. Reserva o espaço da alça para alinhar o texto ao das linhas que podem ser movidas. |

:::example {id="smart-components/list-item/rows" label="Linhas" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### Teclado

Um parada `Tab` por lista. Linhas interativas e móveis compartilham um Tab stop dentro do mais próximo `sf-sortable`, `[role="listbox"]`, `[role="list"]` ou `[data-sf-list]`, recaindo em seu pai. O `Tab` retorna à última linha focada, depois recaindo na linha selecionada ou na primeira linha. Teclas Cima, Baixo, `Home` e `End` movem entre linhas habilitadas. Um controle no `trailing` possui seu próprio `Tab` stop. Para manter um único stop, defina `tabindex="-1"` nesse controle e forneça outra forma de realizar a ação, como um menu de contexto.

### Reordenar linhas

Espaço ou `Enter` seleciona uma linha, as teclas de seta a movem e Espaço ou `Enter` a solta. Como o `Enter` controla a reordenação, clique em uma linha móvel para ativa-la. O manipulador aparece ao passar o mouse e ao focar, e permanece visível em telas sensíveis ao toque. Seu espaço é sempre reservado. Um elemento hospedeiro que recarrega ao `sf-sortable-move` reorganiza os elementos reais `sf-list-item`.

## Acessibilidade

- Dentro de um menu suspenso, cada item recebe `role="option"`, `aria-selected` e `aria-disabled`. O `text` fornece o nome acessível. Defina `aria-label` se o rótulo visível for abreviado ou ambíguo.
- O menu suspenso trata a entrada com teclado. As setas movem entre as opções, `Home` e `End` movem para o primeiro e último, `Enter` e Space selecionam, e `Escape` fecha a lista.
- Ícones, avatares, swatches e caixas de seleção são decorativos e não possuem paradas separadas `Tab`. Mantenha links, botões e entradas fora de uma opção, para que a seleção seja a única ação.
- Nomeie cada opção em palavras para que os usuários possam diferenciar os swatches sem depender da cor.
- Em listas autônomas, a lista em si possui o papel. Linhas selecionadas recebem `aria-current="true"` e linhas desabilitadas `aria-disabled="true"`. O foco pelo teclado adiciona uma borda interna para a linha.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `value` | string | vazio | — | ID da linha: o valor líquido pela máquina consumido pelo pai `sf-dropdown` e o ID enviado em um pedido aberto. |
| `kind` | string | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | O que o item da lista carrega: texto simples, um ícone, uma caixa de seleção, um avatar ou uma cor. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | O tamanho da linha na escada: o seu texto, a sua imagem e a sua altura (uma linha a altura de controle do tamanho; duas linhas a próxima). |
| `text` | string | vazio | — | O título da linha. |
| `icon` | string | `person` | — | O glifo no início de uma linha de ícones (um nome de Símbolos de Material). |
| `disabled` | booleano | não | — | Faz a linha indisponível: ela pega a tinta desativada e não responde a uma imprensa. |
| `color-class` | string | `bg-tertiary` | — | A utilidade de fundo da marca de uma linha de cores, como o sucesso do bg. |
| `avatar-image-url` | string | vazio | — | A imagem de uma linha avatar; vazio desenham o marcador de localização. |
| `avatar-title` | string | vazio | — | Título da linha Avatar. O padrão é o texto quando vazio. |
| `supporting` | string | vazio | — | Suportando texto abaixo do título. |
| `interactive` | booleano | não | — | Rede interativa com uma lista compartilhada parada da Aba. Abra clicando ou pressionando Enter. |
| `sortable-item` | string | vazio | — | ID da linha dentro da lista `sf-sortable` que encerra. Exibe uma alça de arrasto. |
| `pinned` | booleano | não | — | Fixou a linha `sf-sortable`. Reserva espaço para a maçaneta ausente. |
| `divided` | booleano | não | — | Uma linha de inserção sob a linha, desde o seu texto até a sua extremidade, nenhuma sob a última linha da sua lista (decisão do proprietário C148 (4)); off, as linhas não têm linha entre elas |
| `lines` | string | `1` | `1`, `2` | Quantas linhas o título leva antes da sua elipse: 1, ou 2 para registros e documentos cujos nomes diferem no final (decisão do proprietário C148 (5)); a linha de suporte é sempre uma linha, e um título cortado é a dica da linha |
| `checked` | booleano | não | — | Marca a caixa de seleção da linha (uma linha de opção de uma lista múltipla); selecionado também marca. |
| `selected` | booleano | não | — | A linha é a escolhida: ela toma o olhar selecionado, uma linha de opção diz aria- selecionada, uma linha de uma lista de rotação aria- corrente, e sua caixa de seleção é marcada. |
| `aria-label` | string | vazio | — | Nome acessível de uma linha de opção ou de uma linha em uma lista de rotações, no lugar do seu texto; uma linha de opção também a mostra como dica de ferramenta. Vazio: o texto o nomeia. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo mapeia a sua propriedade de elemento camelCase, como `icon-start` para `iconStart`. `template` mapeia para `templateName` e `value` mapeia para `itemValue`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | Enviado quando o usuário clicar em uma linha interativa ou pressionar Insira nele. O pedido aberto inclui `{id}`, onde o id é o valor da linha. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-list-item>`, contrato `smart.list-item`, versão `1.7.1` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Usado em produtos e sujeito a alterações em futuras versões. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de linha ocupa o espaço do componente. O servidor define o `data-sf-skeleton="line"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Nenhum papel explícito de leitor de tela. Forneça um rótulo ou `aria-label`. Teclado: `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Space`, `Esc`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-item` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-item` |

## Veja também

- [Menu suspenso](/pt-br/smart/navigation/dropdown/) — apresenta as opções da lista.
- [Menu suspenso baseado em classes](/pt-br/components/navigation/dropdown/) — classes usadas pelos itens da lista.
