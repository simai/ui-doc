---
title: "Renderizadores de campos por tipo de propriedade"
description: "Use SF.fieldRenderers para exibir, editar e filtrar propriedades por tipo, renderizar células de tabela e encaminhar alterações ao aplicativo."
---

# Renderizadores de campos por tipo de propriedade

Uma propriedade de registro, como texto, número, data, opção, referência, arquivo ou cor, mantém a mesma apresentação em cartões, linhas de tabela e filtros. `SF.fieldRenderers` fornece funções de renderização por tipo. O componente ou a página que as chama fornece valores e responde às solicitações. Os renderizadores não mantêm um repositório de dados nem se conectam diretamente ao servidor.

> Esta página descreve a versão usada para construir este site. Sob o padrão, uma célula de exibição só usa marcação baseada em classes. Um elemento inteligente aparece apenas durante a edição, e uma gravação da célula espera pelo `settle`. Veja o [Editar um registro em uma célula](/pt-br/guide/smart-components/entries/#editar-um-registro-em-uma-célula).

## Renderizadores disponíveis

Cada tipo de propriedade suporta até quatro modos:

- **View** mostra um valor de apenas leitura em uma placa de registro.
- **Edit** fornece um controle de formulário para alterar o valor.
- **Cell** mostra um valor em uma linha de tabelas.
- **Filtro** fornece um controle para filtrar por essa propriedade.

O `<sf-view-table>` usa os renderizadores de células e filtros. O cartão de registro, o `<sf-view-properties>`, usa os renderizadores de visualização e de edição. Ambos pertencem ao conjunto `view`. Veja [Tabela de dados](/pt-br/sets/view/table/) e [Visão de propriedade](/pt-br/sets/view/properties/). Uma página pode chamar as mesmas funções diretamente.

Os renderizadores estão disponíveis no `window.SF.fieldRenderers`.

| Membro | Finalidade |
|:---|:---|
| `renderViewField(field, value, host, options)` | Visualizar modelo |
| `renderEditField(field, value, host, options)` | Editar modelo |
| `renderCellField(field, value, host)` | Conteúdo de célula da tabela |
| `renderFilterField(field, host)` | Modelo de controle de filtro |
| `FILTER_RENDERERS` | Funções de filtro tecladas pelo tipo de propriedade e nome do controle de filtro |
| `dateTime` | Data/hora e hora do dia ajudantes: `split`, `compose`, `normalizeTime`, `splitTime` e `composeTime` |
| `registry` | Tipos de propriedade com seus modelos, parâmetros e modos |

## Quando os renderizadores ficam disponíveis

O conjunto de renderizador não tem nenhuma rótulo para ativar o carregamento da marcação de página. O conjunto `view` agrupa uma cópia com cada um dos `<sf-view-table>`, `<sf-view>` e `<sf-view-properties>`. O lançamento também fornece `smart/field-renderers/js/field-renderers.js` sob o caminho de base de componentes inteligentes, `SF.Loader.smartPath`.

O `SF.whenFieldRenderers()` retorna uma promessa que se resolve ao conjunto. Se o conjunto estiver ausente, a função carrega o arquivo independente uma vez, usando o sufixo `.min.js` quando o `SF.Loader.minified` estiver ativado. Seja qual for o pacote que for o conjunto que fornece o `sf-field-renderers-ready` no `document`, resolver a promessa. Este é o modo de lidar com a carga e a prontidão do script:

```js
const set = await SF.whenFieldRenderers();
```

O `SF.whenFieldRenderers` está disponível após o início do Loader. Os scripts que se executam mais cedo devem primeiro ser `await SF.ready`.

A promessa também espera por cadeias de renderizador na língua da página, até `SF_BOOT_CONFIG.languageWait` milissegundos (800 por padrão). Até que essas cadeias cheguem, digite e modelo as rótulos em `registry` (incluindo `label.ru`) retornem o texto em inglês. Se a sua página copia as rótulos em seu próprio marcador, reproduza depois do `await SF.whenFieldRenderers()` e reproduza novamente se as cadeias chegarem mais tarde. Subscribe- te com o `SF.language.onChange(listener)` para receber cada alteração para as cadeias da página.

## Descritor do campo

O primeiro argumento é um objeto simples, o `field`. O renderizador usa a primeira chave de tipo definida nesta ordem: `propertyType`, `type`, `dataType`. Os filtros verificam primeiro o `filter.control` e retornam à pesquisa de texto se não estiver disponível nenhum tipo.

| Chave | Comportamento |
|:---|:---|
| `key` | Nome do campo. O controle de formulário recebe o `name="sf_field_<key>"` e o filtro recebe o `sf_filter_<key>`. |
| `label` | Fornece o controle de edição `aria-label` ou `label`, ou a cor da rótulo. |
| `template` | Seleciona um modelo específico para o tipo. Os números suportam `stepper`, `scale` e `meter`. A escolha única suporta o `buttons`, a escolha múltipla suporta o `checklist` e o `badges`, e os arquivos suportam o `image`, `image_card` e `image_list`. Omite-o para o [modelo padrão](#tipos-de-propriedade). |
| `templateParams` | As opções do modelo incluem `size`, `swatches`, `trueText`, `falseText`, `badge` e `language`, descritos abaixo. |
| `options` | Escolhas como `{value, label}`. O Opcional `color` define a cor do distintivo usando um esquema de framework ou valor hexadecimal. A procura recai para `filter.options`, em seguida, `constraints.options`. |
| `required` | Defini o atributo Controle de Edição `required` para strings, texto, números, datas, escolhas, seletores de registros e código. Um booleano obrigatório usa uma caixa de seleção num formulário com um botão Salvar e um interruptor para alterações imediatas (`apply: 'instant'`). Uma cor necessária não pode ser eliminada. |
| `readonly` | Com o `true`, o `renderEditField` retorna a visão para qualquer tipo. |
| `unit` | Unidade exibida após um número no modo de visualização. |
| `placeholder` | Dica em string vazio, texto e campos de registro e dropdowns vazios de uma ou várias escolhas. |
| `mask` | Padrão para uma cadeia simples, suportada pela porta de visualização de registro 1. 66. 0. Veja o `mask-pattern` no [Entradas](/pt-br/smart/forms/inputs/). Os tipos `phone` e `password` ignoram-o. |
| `nullable` | Quando `false`, uma string mascarado removido retorna o `""`. |
| `templateParams.size` | Passo de tamanho para o modelo de escolha `buttons`: `1/2`, `1` ou `2`. Padrão para o tamanho do painel. |
| `searchPlaceholder` | Pesquisar dica em um seletor de registros. |
| `multiple` | Permite vários arquivos em um campo de arquivos. |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | Restrições de zona de queda de arquivos e texto. |
| `templateParams.swatches` | Paleta usada para editar swatches e opções de filtro. |
| `inheritedValue` | Cor do tema a usar até que uma cor local seja selecionada. |
| `templateParams.trueText`, `templateParams.falseText` | Sim/ nenhum rótulo para um campo booleano. Também disponível como `labels.true` e `labels.false`. |
| `templateParams.badge` | Aparição de um distintivo numa vista ou célula. Padrão para `tonal`. Para opções de escolha, o `true` mostra um distintivo e o `false` mostra um ponto colorido. |
| `templateParams.language` | Idioma de código para `include`, exposto como `data-language`. |
| `filter` | Opções de filtro: `control`, `operators`, `defaultOperator`, `options` e `searchable`. |

O único membro que os renderizadores leem do `constraints` é o `constraints.options`.

## Valores por tipo

O segundo argumento é o valor do campo. Você pode envolver um escalar como `{value, text}`, onde o `value` contém os dados e o `text` é a representação formatada pelo host mostrada no modo de visualização. Uma escala numérica precisa do `value` subjacente.

| Tipo | Valor |
|:---|:---|
| `string`, `text`, `include` | Corda |
| `email` | Endereço de e- mail como `name@example.com`. As visualizações e células mostram um link `mailto:`. |
| `password` | `{set: true}` ou `{set: false}`. O hospedeiro nunca fornece a senha armazenada. |
| `number` | Número ou cadeia decimal como o `"1500.50"`. O modelo `scale` espera 0– 100 e mostra outros valores como texto. |
| `date` | `YYYY-MM-DD` ou uma string data/ hora. Editar o dia preserva a hora. |
| `datetime` | Data e hora ISO 8601, como `2026-11-15T10:30:00`, com segundos opcionais, segundos fracionados e fuso horário. Também aceita o `YYYY-MM-DD` sozinho. |
| `time` | Hora do dia em formato `hh:mm`, ou `hh:mm:ss` com segundos fracionados opcional quando o hospedeiro armazena segundos. |
| `boolean` | `true` ou `false`. Um valor faltante significa desajustar. |
| `choice` | Um valor do `options` |
| `choices` | Array de valores do `options`. Em uma célula do `badges`, cada item pode ser `{value, text}`. |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`. Inclua o `href` apenas para um registro que o usuário pode abrir. |
| `lookup` | `{value, label}`, ou uma array destes objetos com `multiple`. O valor não tem alvo de navegação. |
| `file` | `{label, mime, href, size}` ou uma array destes objetos. Aceita `name` para `label` e `mimeType` para `mime`. As células necessitam de `label`. |
| `color` | Cordas de cores como `#1d4ed8` |

Forneça nomes de exibição para pessoas e registros. Os renderizadores não resolvem IDs para nomes.

O conjunto `view` (`sf-view-properties`, `sf-view-flow`) lida com a visualização e edição do `money`, `percent`, `items`, `complex` e `ru.requisites`. Os renderizadores de campos só lidam com as suas células e filtros. O dinheiro leva o `{amount, currency}` ou apenas uma quantidade se `currency` for especificado. Exemplos de valores formatados incluem  ça1. 500, 50. para o dinheiro,  ça 12. 5.. para uma percentagem e ^ 3 linhas para uma contagem de linhas. As quantidades numéricas chegam como cadeias decimais para preservar a precisão.

## Valores de retorno

O `renderViewField(field, value, host, options)` retorna um modelo de letras, o `SF.nothing` quando não há nada para exibir, ou o `null` quando o tipo não tem visão. O argumento `host` é opcional.

O `renderEditField(field, value, host, options)` retorna um modelo de Lit, ou o `null` se o tipo não tiver editor ou o host não tiver `setFieldValue`. Para o `readonly: true`, ele retorna o modelo de visualização. Um seletor de registros (`user`, `record`, `relation`) retorna o `null`, a menos que o host abasteça tanto `getFieldOptionsPage` como `loadFieldOptions`. Também retorna o `null` se o host responder com o `status: 'unsupported'`.

Use o `SF.render(template, container)` para renderizar um modelo em um contêiner de página. O `options.size` define o tamanho do controle para o `'1/2'` ou o `'1'` padrão. Numa vista, ele define o `line` para distintivos, links e avatares.

Numa vista `choices`, cada valor recebe um `<sf-tag>` de largura suficiente para o seu texto. Os rótulos enrolam em linhas subsequentes, por isso até mesmo cem valores permanecem legíveis numa coluna estreita. A vista não pode desfazer uma lista longa. Numa carta de registro, o campo em si atua como um botão para editar o seu grupo, e um botão não pode conter outro controle.

O editor `choices` usa uma opção suspensa multiselecionada para até 12 opções. Em 13 ou mais, ele usa caixas de seleção em duas colunas quando o espaço permite e uma de outra. Isto mantém as seleções visível e evita o rolamento ninhado. Para sobrepor o padrão em qualquer comprimento de lista, use `template: 'checklist'` ou `template: 'dropdown'`.

Um editor `datetime` usa um único [Seletor de datas](/pt-br/smart/forms/datepicker/), `<sf-input-date mode="datetime">`, com uma entrada de tempo abaixo do calendário. Aceita entradas como o  ça11/15/2026 10:30ň, usa o mesmo tamanho que outros campos, e pega o seu nome acessível da rótulo de campo. Um editor `time` usa o mesmo elemento com o `mode="time"`, mostrando apenas a entrada de tempo (por exemplo,  ça10:3010). Defina o `min` e o `max` para datas ISO ou valores de data/hora para o `datetime`, ou `hh:mm` para o `time`. Defina o `step` para um intervalo de minuto de 1 a 60.

- Um campo intacto não envia nada.
- Mudar o dia preserva a hora armazenada, incluindo segundos e fuso horário. Mudar o tempo preserva a zona. Um novo valor não tem zona e representa a hora local do host. Para a hora do dia, manter o mesmo minuto retorna o texto original. Um novo minuto preserva o formato de armazenamento, como `hh:mm:00` quando o host armazena segundos.
- Limpar o campo envia o `null`. Restaurar o valor original envia o `undefined`, indicando nenhuma alteração.
- O controle aceita apenas valores completos. Um dia sempre inclui um tempo. Se o texto digitado não puder ser analisado, o campo restaura o valor anterior. Os valores incompletos nunca chegam ao hospedeiro.

Um host que renderize seu próprio campo pode usar os mesmos ajudantes `SF.fieldRenderers.dateTime`.

| Função | Comportamento |
|:---|:---|
| `split(value)` | Devolve o `{date, time, rest, zone, known}`. Com o `known: false`, o valor não é uma data/ hora. |
| `compose(stored, {date, time})` | Devolve o `{value}` para escrever ou `{error}` com o `dateMissing`, `dateInvalid`, `timeMissing` ou `timeInvalid`. |
| `normalizeTime(text)` | Devolve o `hh:mm`, uma string vazia para entrada vazia, ou o `null` para um tempo inválido. |
| `splitTime(value)` | Analisa uma hora do dia como `split` analisa uma data/ hora. |
| `composeTime(stored, text)` | Devolve o `{value}` para escrever (`null` o limpa) ou o `{error: 'timeInvalid'}`. |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

Para o `password`, o host passa apenas `{set: true}` ou `{set: false}`. Um valor faltando ou `null` significa desdefinir. As visualizações, células e campos de leitura só mostram .Set. ou .Não definido. O editor começa com uma entrada de senha vazia (`autocomplete="new-password"`). Seu botão de visibilidade aplica-se ao texto digitado e nomea a ação seguinte, .Mostre senha .Senha ou .Onclique senha. Quando uma senha já está definida, a dica explica que digitar uma nova senha a substitui. O campo ignora o `required` nesse caso. Deixando-o em branco mantém a senha existente. Apenas o usuário ativa o `setFieldValue`. Salvar um campo não tocado nem reenvia a senha. Este campo não pode remover uma senha existente.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined: a pessoa limpou o campo, por isso a chave é omitida ao salvar.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'Senha de armazenamento', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**Cordas marcadas.** Uma cadeia simples com `mask` usa um [entrada](/pt-br/smart/forms/inputs/) com esse padrão. O host recebe o texto mostrado, incluindo os literais da máscara. Um campo vazio envia o `null`, ou uma cadeia vazia com o `nullable: false`. Para entrada incompleta, o renderizador passa o texto digitado e chama o `setFieldError` com uma mensagem pedindo ao usuário que complete o campo. O campo mostra o erro no desfoque. Se o host não tiver `setFieldError`, o renderizador envia o `undefined` para omitir a tecla do salvamento. Completar a entrada elimina o erro.

** Escolha com o modelo `buttons`.** Uma lista curta como vista, nível ou sim/ não/ talvez use um [Controle segmentado](/pt-br/smart/actions/segmented/) com um botão por opção. A aba entra no controle. As teclas de selecção se movem e selecionam, e Espaça ou Indique seleciona. Os leitores de tela identificam-o como um grupo de rádio. Os botões enrolam em larguras estreitas, mantendo o mesmo tipo de controle em cada largura. Defina o `size` para `1/2`, `1` ou `2`, ou herde o tamanho do painel. A faixa corresponde a um botão do mesmo tamanho para que ele se alinha com os campos vizinhos. Selecionar uma opção numérica como o `2` retorne um número. Selecionar um botão ativo novamente elimina um campo opcional (`null`) e deixa um campo obrigatório selecionado. Um grupo apenas de leitura mostra a seleção atual e evita alterações. Um campo desabilitado desativa o grupo inteiro.

O `renderCellField(field, value, host)` retorna o mesmo formato de conteúdo que um host passa para a tabela: uma string, um objeto `{component: {type, props}}` ou uma array destes. Os modelos de Lit de cor e código retornam. Um resultado do `null` indica à tabela para exibir o valor fornecido. Os elementos celulares usam o `line` definido em `1/2` para dimensionar um controle não aumentar a altura da linha.

`renderFilterField(field, host)` retorna um modelo de controle de filtro. `FILTER_RENDERERS` expõe as mesmas funções por tipo de propriedade e nome de controle: `range`, `date-range`, `multi-select`, `single-select`, `entity-multi-select` e `entity-single-select`.

## Aplicativo e alterações

O conjunto de renderizador não emite eventos próprios. Um editor ouve o `change` no seu controle de formulário, mais o `input` para strings, texto, números e código, e depois chama o `host.setFieldValue(field, value)`. O host armazena o valor e decide quando retornar.

| Tipo | Valor passado para o `setFieldValue` |
|:---|:---|
| `string`, `text`, `include` | Cordas. As cordas mascaradas incluem letrais de máscara visível. |
| `email` | Endereço com espaços brancos de liderança e de rastreamento removidos. Se o endereço parecer inválido, o campo mostra um erro pedindo um endereço de e- mail. Os hosts com `setFieldError` recebem o entrada e o erro. Outros hosts recebem `undefined`. |
| `password` | Senha digitada recentemente, ou `undefined` quando a entrada for apagada. |
| `number` | Número, ou `null` quando eliminado. Se o valor original foi uma string ou o campo declara `precision`, ele retorna uma string decimal como `"1500.50"` e rejeita o excesso de pontos decimais. O modelo `stepper` retorna o valor numérico de um [campo de quantidade](/pt-br/smart/forms/quantity/) com `step`, `min` e `max`. Os lugares decimais vêm do `precision`, em seguida, `step`, por padrão para dois. Os inteiros não têm lugares decimais. |
| `date` | A cadeirinha de datas, mantendo a hora anterior para um valor data/ hora. |
| `datetime` | A cadeia de data/ hora ISO 8601, `null` quando eliminado ou `undefined` quando restaurado para o valor original. |
| `time` | Corda de tempo, `null` quando eliminado, ou `undefined` quando restaurado para o valor original. |
| `boolean` | `true` ou `false`, mais `null` para um campo opcional. |
| `choice` | Valor da opção. O modelo `buttons` também pode enviar o `null` quando o botão ativo for pressionado novamente. |
| `choices` | Array de valores. |
| `user`, `record`, `relation` | Registro selecionado como `{value, label}`, ou `null`. |
| `lookup` | Opção selecionada como `{value, label}`, ou `null`. Com o `multiple`, um array. |
| `file` | Arquivos que restam após a remoção como um array, um único arquivo, ou `null`. Para um único arquivo com o modelo `image`, o [campo de imagem](/pt-br/smart/forms/image-field/) retorna um objeto de arquivo com um `File` em `file` e sua URL em `href`, ou `null` após a remoção. |
| `color` | Corda de cores. |

Cada método de hospedagem opcional permite uma capacidade específica.

| Método do hospedeiro | Finalidade |
|:---|:---|
| `formatFieldValue(field, value)` | Formatação personalizada em visualizações e em células de data e número. Devolve uma string ou nada. |
| `getFieldText(key)` | Personaliza os rótulos, como “Sim”, “Tentar novamente” e “Carregar mais”. |
| `setFieldError(field, message)` | Relatórios de um erro de campo que o renderizador mostrou, como uma cadeia incompleta mascarada. Uma mensagem `null` elimina o erro. |
| `getFieldOptionsPage(field)` | Fornece uma página de seleção de registros como `{items, status, nextCursor}`. |
| `loadFieldOptions(field, {cursor, search})` | Solicita a página seguinte ou uma pesquisa. |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | Leia ou escreva a string de pesquisa do seletor de registros. |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | Lidar com os carregamentos. A zona de carregamento requer ambos os métodos. |
| `retryFieldUpload(field, index)` | Repita o upload de um arquivo. |

Os filtros usam um host diferente que administra o estado da janela de filtro da tabela. Use `getFilterControlValue(key)` e `patchTempFilterValue(key, {value, values, operator, currency})` para ler ou atualizar o valor. A lista `values` contém os valores colados em uma condição `in`. Nos campos monetários que admitem várias moedas, `currency` identifica a moeda. Os identificadores de operadores seguem o formato `snake_case`, como `not_empty`, `last_days` e `next_days`. Use `getFilterOperatorLabel(operator)` para obter os rótulos dos operadores. Use `getVisibleFilterOptions(field)` e `renderFilterOption(field, option)` para a lista de opções, `getFilterOptionSearch(key)` e `patchTempFilterOptionSearch(key, search)` para pesquisas de opções, e `getEndpointFilterPage(field)` e `loadEndpointFilterPage(field, cursor, search)` para opções fornecidas pelo servidor. O `host.size` define o tamanho dos controles de filtro.

## Chamar os renderizadores

### Valor somente leitura

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: 'Peso', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### Campo editável

```js
const values = {title: 'SIMAI: pagamentos'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'Título', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### Célula de tabela

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: 'Publicado', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: 'Publicado', appearance: 'tonal', scheme: 'success'}}}
```

### Exemplo de renderização para visualização, edição e células

A página recebe os renderizadores através do `SF.whenFieldRenderers()`, mostra quatro campos de apenas leitura e dois campos editáveis, então mostra os valores recebidos pelo host e o conteúdo da célula abaixo deles.

:::example {id="guide/field-renderers/overview" label="Visualização"}
:::

Veja o [galeria de tipo propriedade](/pt-br/guide/smart-components/property-types/) para cada tipo e modelo em modo de visualização e edição.

## Tipos de propriedade

A tabela vem do registro de lançamento, a mesma lista disponível para uma página através do `SF.fieldRenderers.registry`. Gere-a com o `node scripts/build-property-types-reference.mjs`. As edições manuales divergem da versão quando a verificação se executar.

As colunas **Visualização** e **Editar** indicam se o tipo tem um controle próprio para exibir ou editar o valor. Em **Célula** e **Filtro**, “Personalizado” indica uma função específica do tipo. “Texto” indica que a célula exibe o valor como foi fornecido ou que o filtro usa a busca textual.

| Tipo | Nome | Modelos | Parâmetros | Visualização | Editar | Célula | Filtro |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | Corda | `input` — Ingresso de texto (por padrão) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `phone` | Telefone | `phone_input` — Ingresso do telefone com código de país (por padrão) | `defaultCountry`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `password` | Senha | `input` — Ingresso de senha (por padrão) | `placeholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `url` | URL | `input` — Ingresso de URL (predefinido) | `placeholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `email` | Email | `input` — Ingresso de e- mail (por padrão) | `placeholder`, `autocomplete`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `link` | Ligação com texto | `link` — Link (predefinido) | `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `ru.inn` | ID russo do contribuinte | `input` — Input numérico (por padrão) | `holder`, `placeholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `text` | Texto | `textarea` — Ingresso de texto multilingue (por padrão) | `placeholder`, `required`, `readonly` | Sim | Sim | Texto | Personalizado |
| `html` | Texto rico | `editor` — Editor (predefinido) | `placeholder`, `required`, `readonly` | Sim | Sim | Personalizado | Texto |
| `number` | Número | `input` — Ingresso de número (por padrão), `stepper` — botões menores e mais, `scale` — Escala de nível, `meter` — Fração de um limite | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `date` | Data | `datepicker` — Data de entrada com calendário (por padrão) | `min`, `max`, `format`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `datetime` | Data e hora | `datepicker` — Ingresso de data e hora (predefinido) | `min`, `max`, `step`, `format`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `time` | Tempo | `timepicker` — Insumo de tempo (por padrão) | `min`, `max`, `step`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `boolean` | Booleano | `switch` — Switch (predefinido), `checkbox` — Checkbox, `buttons` — Sim/não botões | `trueText`, `falseText`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `choice` | Escolha única | `dropdown` — Descarregar (por padrão), `buttons` — Botões | `options`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `choices` | Múltipla escolha | `dropdown` — Desconto (por padrão), `checklist` — Caixas de seleção, `badges` — Insignias | `options`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `user` | Usuário | `reference_picker` — Seletor de funcionários (por padrão) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `record` | Gravar | `reference_picker` — Seletor de registros (por padrão) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `relation` | Relação | `reference_picker` — Seletor de registros (por padrão) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `lookup` | Procurar | `source_picker` — Catador de busca (por padrão) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `file` | Arquivo | `upload` — Carregar o arquivo (por padrão), `image` — Imagem, `image_card` — Cartão de imagem, `image_list` — Lista de imagens | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `color` | Cor | `color_picker` — Seletor de cores (por padrão) | `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `include` | Código | `script` — Código (predefinido) | `required`, `readonly` | Sim | Sim | Personalizado | Texto |
| `money` | Dinheiro | `money_input` — Quantidade com moeda (predefinido) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `percent` | Percentagem | `input` — Ingresso de número (por padrão), `stepper` — botões menores e mais, `scale` — Escala de nível, `meter` — Fração de um limite | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | Sim | Sim | Personalizado | Personalizado |
| `items` | Linhas | `rows` — Tabela de linhas (predefinido) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | Não | Não | Personalizado | Personalizado |
| `complex` | Composto | `parts` — Peças (por padrão) | `parts`, `required`, `readonly` | Não | Não | Texto | Texto |
| `ru.requisites` | Detalhes de registro | `requisites` — Bloco de detalhes de registro (por padrão) | `parts`, `required`, `readonly` | Não | Não | Texto | Texto |
