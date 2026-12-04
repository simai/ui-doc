---
title: "Seleção por cartões"
description: "Permita selecionar um ou mais cartões com título, descrição, ícone e rótulo em um campo de formulário."
---

# Seleção por cartões

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Os cartões permitem escolher uma ou mais opções. Cada cartão tem título e descrição e pode incluir preço e período, imagem ou um rótulo curto. Use-os quando houver poucas opções que precisem de explicação, como formas de entrega, pagamento, planos, módulos ou modelos de site. As opções aparecem juntas e, no celular, ficam em uma única coluna.

Muitas opções ou explicações não são necessárias — [Botões de opção](/pt-br/smart/forms/radio/), [Caixa de seleção](/pt-br/smart/forms/checkbox/) ou [Menu suspenso](/pt-br/smart/navigation/dropdown/).

## Exemplo

:::example {id="smart-components/input-choice/overview" label="Entrega" preview=sandbox}
:::

## Marcação

Os valores devem ser passados para `items`: como propriedade, JSON-bloco `<script type="application/json" data-sf-settings>` dentro do elemento ou como atributo com JSON.

```html
<sf-input-choice layout="list" label="Entrega" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "Por entregador", "caption": "Entregamos no período de sua preferência", "price": "R$ 350", "term": "2 a 3 dias"},
    {"value": "pickup", "label": "Ponto de retirada", "caption": "Mais de 2.000 pontos em todo o país", "price": "R$ 150", "term": "1 a 2 dias", "badge": "Melhor custo-benefício"}
  ]}</script>
</sf-input-choice>
```

Campos de opção:

| Campo | | Valor |
| :--- | :--- | :--- |
| `value` | obrigatório | Valor que sai com a forma. O caso sem valor ou com valor repetido é ignorado. |
| `label` | | Nome na cartela; pode ser `title`. Sem ele — o valor. |
| `caption` | | Explicação com o nome. |
| `price` | | Preço: nas linhas — na coluna no final da linha do nome, nas miniaturas — no final da cartela, abaixo da linha. |
| `term` | | Prazo ou período no preço: «2–3 dias», «por mês». |
| `image` | | Endereço da imagem para a disposição `picture`. |
| `icon` | | Ícone antes do nome. |
| `badge` | | Rótulo curto ao lado do nome: «Benefício», «Novo». |
| `disabled` | | Esta cartão não pode ser selecionada. |

`label` — rótulo acima das cartelas, também o nome do grupo; `hint` — linha abaixo delas.

## Variantes

### Layout

`layout` • padrão `tile` • [referência](#atributos)

A distribuição é escolhida com base no que está sendo comparado. O clique ativa toda a cartela, e a marcação de seleção é uma verdadeira tecla de rádio ou um ícone de seleção na linha do nome.

**Linhas** ( `list`) — para entrega e pagamento: opções em uma mesma caixa separadas por linha, marcação no início da linha, preço e prazo na coluna no final. `columns` aqui não é válido.

:::example {id="smart-components/input-choice/layout-list" label="Opções de pagamento em linhas" preview=sandbox}
:::

**Pecinhas** ( `tile`) — para tarifas e módulos: marcação no canto superior direito, nome, explicação e preço a partir da margem esquerda, preço no fundo abaixo da linha.

:::example {id="smart-components/input-choice/layout-tile" label="Planos em cartões" preview=sandbox}
:::

**Pecinhas com imagem** (`picture`) — para modelos e estilização: imagem até os bordos da cartela, rótulo abaixo dela, interruptor no final da linha do rótulo. No campo já são 30rem (no telefone) cada pecinha se torna uma linha com imagem no início.

:::example {id="smart-components/input-choice/layout-picture" label="Modelos de site em cartões com imagem" preview=sandbox}
:::

### Seleção única ou múltipla

`multiple` • desativado por padrão • [referência](#atributos)

Sem `multiple`, escolhe-se uma opção: os cartões funcionam como botões de opção. A partir de `multiple` — várias: em cada cartão, há um ícone. A cartão selecionado é marcado com uma marcação preenchida e com uma borda na cor principal sobre uma preenchimento leve: dois indicadores, e não apenas a cor.

:::example {id="smart-components/input-choice/multiple" label="Seleção de vários módulos" preview=sandbox}
:::

### Ícone ao lado do nome

`icon` no caso • [referência](#atributos)

Ícone ajuda a identificar a opção de forma imediata, quando as opções não têm preço e imagem: tipo de site, seção, método de acesso. Coloque ícones em todos os campos ou em nenhum.

:::example {id="smart-components/input-choice/icons" label="Ícones por tipo de site" preview=sandbox}
:::

### Grade

`columns` • padrão `auto` • [referência](#atributos)

`auto` preenche a largura com cartões, não mais do que `--sf-choice-min-inline-size` (15rem). O número de `1` até `4` — o máximo de colunas; se a cartão já tivesse essa largura, o número de colunas seria menor. No telefone, as cartões se alinham em coluna automaticamente.

:::example {id="smart-components/input-choice/columns" label="Grade com auto, 2 e 1" preview=sandbox}
:::

## Estados

### Erro e estado desabilitado

`invalid`, `error-message`, `disabled` • [Referência](#atributos)

`invalid` — solução da página, que o campo está preenchido incorretamente: as cartelas não selecionadas recebem uma borda de cor de erro, e abaixo delas, em vez de `hint`, está `error-message`. `disabled` desativa todas as cartelas: elas não podem ser selecionadas e o valor não sai do formulário. `disabled` desativa apenas a cartela do tipo — ela é visível no exemplo acima.

:::example {id="smart-components/input-choice/states" label="Erro e campo desabilitado" preview=sandbox}
:::

## Comportamento

### Valor no formulário

`name`, `value`, `required` • [Referência](#atributos)

`value` — valor do valor selecionado; quando `multiple` — valores separados por vírgula na ordem dos itens: `local,s3`. O atributo `value` — o que é retornado ao resetar o formulário. Ao resetar o formulário, o campo `name` é removido com o valor selecionado, quando `multiple` — por campo para cada valor. Se nada for selecionado, o campo não será removido, e com `required` o formulário não será enviado.

A partir do código `value` recebe uma string ou lista: `field.value = ['local', 's3']`. A propriedade `selected` retorna os valores selecionados em forma de lista.

No exemplo, envie o formulário sem selecionar o tipo, em seguida, selecione o tipo e envie novamente; o log mostrará que os dados foram removidos do formulário.

:::example {id="smart-components/input-choice/form" label="Dois campos" preview=sandbox log_console=true log_open=false}
:::

### Eventos

Selecionar uma opção ou desmarcar a caixa dispara `input` e depois `change`, uma vez por acionamento. Em `detail`, `value` é o novo valor, `values` a lista de valores, `item` a opção acionada e `checked` indica se ficou selecionada. Atribuir `value` por código, redefinir o formulário ou restaurá-lo não dispara eventos.

:::example {id="smart-components/input-choice/events" label="Eventos" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## Acessibilidade

- Dentro — botões de opção e caixas de seleção comuns do navegador, portanto, a tecla é comum.
- Uma opção: `Tab` leva para a cartão selecionado, e se ele não existir — para o primeiro; as setas passam para a cartão vizinha e a seleciona, do final — para o início.
- Vários opções: `Tab` percorre cada cartão, `Espaço` ativa e desativa ele.
- O rótulo é denominado `label` ou `aria-label` do elemento e descrito por uma dica ou erro. Cada cartão é nomeado com o seu nome e descrito por uma explicação.
- O anel de foco delimita a carta durante a operação com teclado; o clique do mouse não o desenha.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `searchable` | booleano | não | — | `appearance="list"` mostra uma busca acima das opções. Sem provedor, filtra por nome e descrição sem distinguir maiúsculas, minúsculas ou acentos. Com provedor, envia a consulta à aplicação. Os eventos `input` e `change` da busca ficam no campo. Com busca ou provedor, as opções já selecionadas ao abrir aparecem primeiro. Escolher enquanto a lista está aberta não altera a ordem. |
| `option-look` | texto | vazio | `badge`, `dot` | Como é desenhado a cor do variante: `badge` — o próprio nome da cor com um ícone de tom desse cor, como em uma célula da tabela; `dot` — um círculo colorido antes do nome. Sem valor, ele é definido pelo antigo código do variante ( `scheme` — ícone, `swatch` — círculo), caso contrário, o ícone — assim a cor do variante é desenhada em todos os modelos e locais: lista suspensa, botões, lista de flage, exibição, célula. |
| `control-position` | texto | `start` | `start`, `end` | Posição da caixa de seleção ou do botão de opção na linha em `appearance="list"`. `start` mantém o controle antes do nome. `end` o coloca no fim, e a linha ocupa toda a largura da lista, como em um filtro de um único campo. Na ordem do documento, o controle continua em primeiro lugar. |
| `panel` | booleano | não | — | `appearance="list"` como conteúdo de um painel suspenso de filtro. A busca fica no cabeçalho, como na lista aberta de `sf-dropdown`, em toda a largura, com linha inferior fina e altura de 48 px ou 44 px no celular. O ícone fica alinhado às imagens das linhas ou, nas linhas sem imagem, à extremidade. O texto da busca se alinha aos nomes. As linhas têm o espaçamento do painel e a imagem fica separada do nome pelo espaçamento da linha. Ao buscar em uma lista de seleção múltipla, a primeira linha oferece “Selecionar resultados (N)” para marcar os N resultados ainda não selecionados. |
| `multiple` | booleano | não | — | Pode-se escolher vários opções: as cartelas funcionam como checkboxes. Sem o atributo, seleciona-se uma opção, as cartelas funcionam como botões de opção. |
| `appearance` | texto | `cards` | `cards`, `list` | `cards` exibe cartões nos layouts `tile`, `list` ou `picture` (C28). `list` (C165 (1)) monta um grupo de caixas de seleção ou botões de opção. O rótulo aparece como título em `1`, com peso médio e indicadores de obrigatoriedade e ajuda. A dica vem abaixo. Cada opção usa uma linha como sf-checkbox e sf-radio: altura 40 no tamanho `1` ou 60 com descrição. Somente o controle e seu texto são clicáveis. O erro vem abaixo da última linha com ícone. Essa aparência omite ícone, selo, preço, período e imagem da opção. Valor, envio, teclado e eventos são iguais nos dois estilos. |
| `layout` | texto | `tile` | `tile`, `list`, `picture` | Como estão as cartelas (solução do proprietário C28). tile — cartelas em grade: elemento de seleção no final da linha do nome, nome, descrição e preço alinhados à esquerda, preço no final, abaixo do separador (tarifas, módulos). list — uma única caixa composta por linhas separadas por linhas: elemento de seleção no início, preço e prazo — coluna no final da linha do nome (entrega, pagamento); columns não é aplicado aqui. picture — placas com imagem até os bordos, rótulo abaixo dela, elemento de seleção no final da linha do rótulo; no campo já são 30rem (telefone) cada placa se torna uma linha com imagem no início. |
| `flow` | texto | `auto` | `auto`, `row`, `column` | Como estão as linhas do tipo `list` (C165 (3)); são lidas apenas quando `list`, `layout` permanece nas cartelas. `auto` — como linha até três opções curtas (nome não excede 20 caracteres, sem explicação), caso contrário, como coluna; `row` — lado a lado, através de `--sf-space-1`, com quebra quando não cabem, e em coluna no campo que já atinge 24rem (nível do contêiner g2: telefone, metade da coluna da forma permanece como linha); `column` — uma abaixo da outra. |
| `columns` | texto | `auto` | `auto`, `1`, `2`, `3`, `4` | Grade para tile e picture: auto preenche a largura com cartões não já -- sf-choice-min-inline-size (15rem); número — o maior número de colunas, menos onde o cartão já ficaria, portanto no telefone eles ficam um em cima do outro. list — sempre uma coluna. |
| `label` | texto | vazio | — | Rótulo do campo acima das cartelas; também o nome do grupo. Sem ela, o nome é obtido do elemento `aria-label`. |
| `hint` | texto | vazio | — | Linha abaixo das cartelas; descreve um grupo. |
| `help` | texto | vazio | — | Explicação aberta pelo botão de interrogação após o rótulo (sf-help-mark, estilo C133; C153 (8) e C165 (1)). O botão usa o tamanho `1/3` e `--sf-space-1/4` após o rótulo, sem aumentar a altura da linha. O nome indica o assunto (“Saiba mais sobre [rótulo]”, `lang` do runtime `help`). Sem explicação, o botão fica oculto. |
| `name` | texto | vazio | — | Nome do campo da forma: o valor selecionado sai com a forma, quando `multiple` — por campo para cada valor. |
| `required` | booleano | não | — | Impede o envio sem seleção (value-missing). |
| `disabled` | booleano | não | — | Nenhum cartão pode ser selecionado ou recebido o foco, o valor não sai da forma; da mesma forma, o interruptor desligado `fieldset`. O interruptor `disabled` no modo desligado desativa apenas a sua carta. |
| `invalid` | booleano | não | — | A página decidiu que o campo foi preenchido incorretamente: as cartas não selecionadas recebem uma borda da cor de erro, abaixo delas — `error-message`. |
| `error-message` | texto | vazio | — | Exibe em vez da dica, enquanto o campo possui erro. |
| `value` | texto | vazio | — | Valor da opção selecionada. Com `multiple`, usa valores separados por vírgulas na ordem das opções, ou vazio se não houver seleção. `value` define o valor restaurado pela redefinição do formulário. Atribuir uma string ou lista por código não dispara eventos. A propriedade `selected` retorna uma lista dos valores. |
| `aria-label` | texto | vazio | — | — |
| `items` | lista | `[]` | por exemplo `[{"value":"courier","label":"Por entregador","caption":"Entregamos no período de sua preferência","price":"R$ 350","term":"2 a 3 dias"},{"value":"pickup","label":"Ponto de retirada","caption":"Mais de 2.000 pontos em todo o país","price":"R$ 150","term":"1 a 2 dias","badge":"Melhor custo-benefício"}]` | Lista de opções [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]. Cada cartão tem nome (label ou title; o nome anterior text, de sf-dropdown, é aceito até 2027-01-01 e registrado em SF.deprecations), descrição (caption), ícone, selo curto (sf-badge), preço, período e imagem. Em list, preço e período ficam no fim da linha do título. Em tile e picture, ficam no rodapé depois de um separador. Em picture, a imagem ocupa toda a largura acima do rótulo. Defina por propriedade, bloco JSON ou atributo JSON. Opções sem value ou com value repetido são ignoradas. avatar aceita um endereço ou {image, text} e aparece antes do nome (sf-avatar na linha). icon também aparece antes do nome. color aceita uma cor semântica, da paleta ou hexadecimal, conforme option-look. Os nomes anteriores swatch e scheme continuam aceitos com suas aparências próprias até 2027-01-01. |
| `provider` | objeto | `null` | — | `appearance="list"` carrega opções em páginas por uma função assíncrona `(query, {cursor, limit, signal})` que retorna `{items, nextCursor?}`, como o provedor de `sf-input-lookup`. A primeira página é solicitada ao atribuir a função. A busca inicia 200 ms após a última tecla. Ao rolar até o fim, o componente usa `nextCursor` para pedir a próxima página. “Mostrar mais” permanece como última linha para o teclado. Uma exceção ou promessa rejeitada mostra um erro com “Tentar novamente”. `signal` cancela a consulta anterior e respostas atrasadas são descartadas. As opções existentes em `items` aparecem primeiro, preservando a linha do item já selecionado mesmo que sua página não tenha chegado. Disponível apenas como propriedade. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

Não há métodos públicos.

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | A pessoa selecionou uma opção ou, com `multiple`, desmarcou a caixa. Ocorre antes de `change` com os mesmos dados. Os eventos dos controles internos não saem do componente. |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | Pessoa alterou o valor, um evento por clique: em `detail.value` — novo valor, `detail.values` — valores selecionados, `detail.item` — variante clicada, `detail.checked` — selecionado agora. Gravação no código, reset e restauração da forma de eventos não fornecem. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-choice>`, contrato `smart.input-choice`, versão `1.12.1` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como grupo. Forneça um rótulo ou `aria-label`. Em seleção única, `Tab` leva ao cartão selecionado ou ao primeiro, e as setas selecionam o anterior ou próximo, voltando ao início após o último. Em seleção múltipla, `Tab` percorre os cartões e `Espaço` alterna cada seleção. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-choice` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-choice` |

## Veja também

- [Botões de opção](/pt-br/smart/forms/radio/) — escolha de um único item em uma lista curta sem explicações.
- [Caixa de seleção](/pt-br/smart/forms/checkbox/) — uma configuração «sim ou não».
- Receitas: [“Eleção de cartões”](/pt-br/recipes/find/choice-cards/), [“Fazer uma encomenda”](/pt-br/recipes/edit/checkout/)
