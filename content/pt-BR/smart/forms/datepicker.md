---
title: "Seletor de data e hora"
description: "Selecione uma data, uma data e hora, um horário ou um período, diretamente na página ou em um painel ao lado do campo."
---

# Seletor de data e hora

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.1]{variant=outline scheme=on-surface size=1/2}

O calendário permite escolher uma data, um período, uma data e hora ou apenas um horário. A pessoa pode navegar por meses e anos. Use-o quando for mais fácil localizar a data no calendário. Para um fluxo baseado na digitação, basta um [Campo de texto](/pt-br/smart/forms/inputs/).

O mesmo nos classes — [Seletor de datas](/pt-br/components/forms/datepicker/): formatação do calendário `<sf-input-date>` pega desse componente.

## Exemplo

:::example {id="smart-components/datepicker/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

Por padrão, o componente é um campo com rótulo e ícone de calendário; o calendário abre ao clicar ou com teclado:

```html
<sf-input-date label="Data da reunião" name="meeting" value="2026-09-03"></sf-input-date>
```

`label` exibe a rótulo acima do campo. Se a rótulo for exibida pela própria página — por exemplo, a panela de registro a exibe ao lado do campo — não defina `label`, mas passe `aria-label`: o nome será exibido no campo nativo e a rótulo não será impressa duas vezes.

`value` define a data selecionada no formato `AAAA-MM-DD`. O dia selecionado no calendário é preenchido com a cor principal. Após a seleção do dia, a janela é fechada; `close-on-select="false"` mantém a janela aberta.

### Explicação ao lado do rótulo

`help` • [Referência](#atributos)

`help` acrescenta uma interrogação após o rótulo e abre a explicação ao ser acionada. O botão não aumenta a altura da linha. Seu nome indica o assunto, por exemplo, “Saiba mais sobre a data de entrega”. A dica `hint` permanece visível abaixo do campo.

:::example {id="smart-components/datepicker/help" label="Botão de ajuda ao lado do rótulo"}
:::

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` escolhe o nível da escala de tamanho do campo: `1/2`, `1` ou `2`.

:::example {id="smart-components/datepicker/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Período

`range`, `start-value`, `end-value` • [Referência](#atributos)

`range` inclui a escolha do período: o primeiro clique define o início, o segundo — o fim. Se o segundo dia for anterior ao primeiro, as bordas são trocadas de lugar. O período está em um único campo: «01.09.2026 – 07.09.2026». O período inicial é definido por `start-value` e `end-value`. Dois campos separados — por exemplo, check-in e check-out — são composto a partir de dois calendários na página.

:::example {id="smart-components/datepicker/range" label="Período do relatório"}
:::

### Fins de semana

`weekend` • padrão conforme o idioma da página • [referência](#atributos)

Os dias úteis do calendário são desenhados em vermelho, e o leitor de tela adiciona ao nome do dia a palavra «dias de descanso». Os dias de descanso, por padrão, são conhecidos pelo idioma da página: sábado e domingo para `ru`, sexta-feira e sábado para `ar-EG`. Para o produto em que os dias de descanso são considerados dias úteis, o `weekend="none"` remove a marcação; os dias específicos são definidos por uma lista a partir do `0` (domingo) até o `6` (sábado): `6,0`.

:::example {id="smart-components/datepicker/weekend" label="Fins de semana segundo a localidade ou sem destaque"}
:::

### Datas especiais

`holidays` • padrão vazio • [referência](#atributos)

Feriados e transferências do site são transmitidos como lista `{date, kind, name}` — como propriedade ou JSON no atributo. `holiday` e `day-off` (dia de descanso transferido) são exibidos como dias de descanso, `working-day` (dia útil em dia de descanso) — como dias úteis. Ao lado do número desse dia há um ponto, o nome do dia entra no nome acessível do dia, e a linha abaixo da grade indica o dia sob o cursor, em foco ou selecionado. O calendário das nações SIMAI Framework não fornece: a lista é fornecida pelo site.

:::example {id="smart-components/datepicker/holidays" label="Feriado, folga compensatória e dia útil"}
:::

### Data e hora

`mode`, `date`, `min-time` • [Referência](#atributos)

`mode` escolhe o que define o campo:

- `date` (padrão) — data no calendário; valor `AAAA-MM-DD`;
- `datetime` — data e hora: calendário, e abaixo dele uma linha com hora; valor `AAAA-MM-DDThh:mm`;
- `time` — apenas o horário do dia: janela — linha de horário, valor `hh:mm`, ícone do campo — `schedule`.

`min-time` e `max-time` (`hh:mm`) limitam o tempo em qualquer dia, `minute-step` (de 1 até 60, padrão 1) define o passo em minutos a partir do início da hora: a partir das `15` minutos — 00, 15, 30 e 45. `range` escolhe o período de datas e funciona apenas no modo `date`.

:::example {id="smart-components/datepicker/datetime" label="Data e hora"}
:::

### Intervalos predefinidos

`presets`, `min-date`, `max-date` • [Referência](#atributos)

No modo de período `presets`, exibe ao lado da grade a lista dos intervalos prontos. No atributo, eles são listados separados por vírgula através dos id: `today`, `yesterday`, `last-7-days`, `last-30-days`, `this-week`, `this-month`, `last-month`. Os seus intervalos são definidos pelo propriedade `presets` — um array `{id, label, relative}` ou `{id, label, range: [from, to]}`. O intervalo relativo é calculado a partir do dia atual no fuso horário do usuário, e a semana começa no mesmo dia que na grade. Os intervalos são cortados conforme `min-date` e `max-date`; o intervalo que não resta nada é inacessível. O item "Período personalizado" no final da lista remove o intervalo rápido e transfere o foco para a grade.

Se não houver espaço ao lado da grade de lista, ela será deslocada acima da linha. A lista — uma pausa de tabulação, os itens são navegados com setas.

:::example {id="smart-components/datepicker/presets" label="Intervalos predefinidos"}
:::

### Calendário incorporado à página

`input` • [Referência](#atributos)

`input="false"` exibe o calendário diretamente na página, sem campo e sem janela — por exemplo, na barra lateral com agenda.

:::example {id="smart-components/datepicker/inline" label="Calendário sem campo de entrada"}
:::

### Células de mês e ano

`context` • [Referência](#atributos)

`context="month"` ou `context="year"` abre o calendário imediatamente na escolha do mês ou do ano; do código, o mesmo é feito pelo `setContext()`.

:::example {id="smart-components/datepicker/context" label="Seleção do mês e do ano"}
:::

## Estados

### Erro

`invalid`, `error-message` • [Referência](#atributos)

`invalid` mostra o campo como inválido: borda de erro e `aria-invalid="true"` no campo nativo. `error-message` — texto abaixo do campo; enquanto o campo é válido, ele não é exibido. Sem `invalid` o campo volta a parecer válido: borda, `aria-invalid` e a mensagem desaparece. A validação da data no sentido — «não antes do início do contrato» — é feita pelo host: pelo evento `change` ele define ou remove o atributo, por exemplo `picker.toggleAttribute('invalid', wrong)`.

:::example {id="smart-components/datepicker/invalid" label="Campo de data com erro"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

`disabled` desativa o campo e o calendário.

:::example {id="smart-components/datepicker/state-disabled" label="Campo desabilitado"}
:::

### Somente leitura

`readonly`, `range` • [Referência](#atributos)

`readonly` exibe a data e envia-a com o formulário, mas não permite que ela seja alterada: não é possível digitar, o calendário não se abre. O período (`range`) não pode ser digitado e exige a presença de `readonly`: ele é selecionado no calendário.

:::example {id="smart-components/datepicker/state-readonly" label="Campo somente leitura"}
:::

## Comportamento

### Digitação da data pelo teclado

O campo de data única permite digitar. Ele interpreta a data segundo `format` e também aceita ISO: `14.10.2026` e `2026-10-14` representam o mesmo valor. O texto inteiro deve conter uma data. `YYYY` exige quatro dígitos e `YY`, dois. Dia e mês aceitam um ou dois dígitos, separados por `.`, `/`, `-`, `,` ou espaço. O ano deve estar entre 1000 e 9999. Duas datas coladas (`20.11.202630.10.2026`), anos com cinco dígitos, texto após a data, dias inexistentes e valores fora de `min-date`/`max-date` restauram o valor anterior. Assim, uma entrada incompleta não apaga a data salva nem se transforma em outra data. Limpar o campo remove o valor e dispara `change`. `Enter` confirma a digitação, `Space` insere um espaço e `ArrowDown` abre o calendário. O campo vazio mostra o formato no idioma da página, por exemplo, “DD/MM/AAAA”.

Digite no exemplo `20.11.2026` e clique em `Enter`, em seguida, a data fora dos limites — por exemplo, `01.01.2027`: o campo retornará o valor anterior. O diário mostra o evento `change`.

:::example {id="smart-components/datepicker/keyboard" label="Entrada pelo teclado e limites" preview=sandbox log="change" log_console=true log_open=false}
:::

`start-value` e `end-value` os campos de período são lidos pela mesma regra: o valor de duas datas — não é data.

### Máscara

`mask` e os atributos `mask-pattern`, `mask-lazy`, `mask-placeholder-char` e `mask-options` são passados ao campo interno de digitação. Na seleção de data única, funcionam sem `readonly`. Em campos somente leitura e na seleção de um período, a máscara não interfere na escolha.

Sem `mask-pattern`, a máscara segue `format`. Cada letra corresponde a um dígito: para `DD.MM.YYYY`, a máscara é `__.__.____`. Digite apenas os números. A máscara insere os separadores do formato (barras no exemplo brasileiro). `mask-lazy` exibe os marcadores de posição conforme a digitação.

:::example {id="smart-components/datepicker/mask" label="Máscara de data" preview=sandbox log="change" log_console=true log_open=false}
:::

### Valor, formato e limites

`format` — como a data é exibida no campo; marcadores `DD`, `MM`, `YYYY` e `YY`. Sem ele, a ordem das partes e o separador são obtidos do idioma da página: `DD.MM.YYYY` para `ru` e `de`, `MM/DD/YYYY` para `en-US`, `YYYY-MM-DD` para `sv-SE`. `min-date` e `max-date` limitam a seleção: os dias fora das bordas são inacessíveis, e os meses e anos fora das bordas não são escolhidos. As bordas são datas constantes ISO; não há valores relativos como "hoje". A borda "a partir do amanhã" é calculada automaticamente pela página e armazenada no atributo.

Atributo `value` — valor inicial, igual ao do campo nativo. Quando a data é apagada — a pessoa apaga o texto no campo ou o código atribui `value = ''` — o valor permanece vazio e o atributo não o retorna: o componente mantém o valor apagado como `date=""`. O próprio atributo `value`, nesse caso, não muda. `date` — valor do componente: se houver o atributo `date`, mesmo vazio, ele será válido, e `value` será lido apenas se não houver.

### Hora

Linha de tempo — horas e minutos, cada campo é um contador entre «−» e «+». Tente no exemplo do bloco [Data e hora](#data-e-hora). `↑` e `↓` alteram parte para horas ou para passo de minutos e avançam em círculo (de 23 para 00), como um campo de tempo nativo; `Home` e `End` definem o valor inicial e o valor final permitido; os dígitos são inseridos, e duas cifras de horas são convertidas para minutos; `←` e `→` alternam entre as partes; `Enter` fecha a janela e devolve o foco para o campo. Os botões «−» e «+» não estão incluídos na sequência `Tab`: as teclas fazem a mesma coisa.

No modo `datetime`, o dia selecionado no calendário mantém o horário exibido ou adota o primeiro horário permitido para o dia; a janela permanece aberta e o foco passa para as horas. `Enter` ou `Escape` fecha a janela.

O campo é inserido no formato: no modo `datetime` — formato de data da linguagem da página e ` HH:mm` (para `ru` — `DD.MM.YYYY HH:mm`), no modo `time` — `HH:mm`, onde `HH` é as horas de 00 a 23, `mm` são os minutos. É lido e a forma ISO (`2026-11-05T10:30`, `2026-11-05 10:30`, `10:30`). O valor deve ser inserido inteiramente: a data sem horário não é lida como meia-noite. O tempo fora dos limites ou não no passo retorna ao campo o valor anterior.

Valor — tempo conforme exibido pelo host, sem fuso horário: o fuso horário é responsabilidade do host. O valor salvo com segundos, frações ou fuso horário (`2026-11-15T10:30:15+03:00`) é lido como o dia e o minuto, enquanto a alteração grava o minuto (`2026-11-15T18:05`). O dia salvo sem horário no modo `datetime` é lido como meia-noite. No modo `datetime`, `min-date` e `max-date` pode conter tempo (`2026-11-05T09:00`) — ele é válido apenas nesse dia. A forma recebe o valor exatamente como está, conforme o campo nativo envia `datetime-local` ou `time`.

### Mês exibido ao abrir o calendário

O calendário abre no mês com valor: da data selecionada, impressa (aplicada `Enter` ou ainda presente no campo, quando é clicado ou pressionado `ArrowDown`) ou definida por propriedade ou atributo `value`. O período abre no mês de início. Sem valor, o calendário exibe o mês atual. Nos dois casos, o mês está dentro dos limites `min-date` / `max-date`. O mês para o qual a pessoa muda manualmente é apagado ao fechar o calendário. `month` (de `0` para janeiro até `11`) e `year` definem o mês e o ano exibidos pelo calendário, enquanto os valores não estão definidos.

### Intervalo predefinido no evento

A escolha do intervalo rápido define as datas e exibe o mês em que ele termina. No `detail`, os eventos `change` chegam ao `preset`: `{id, relative}` para o intervalo relativo, `{id}` para o intervalo fixo e `null`, se o período foi selecionado na grade. Assim, o host pode manter "os últimos 7 dias", e não as datas que eles representavam hoje. Para restaurar a escolha, retorne id para o atributo `preset`: ele é mais importante que `start-value` e `end-value`, é calculado na renderização e não envia eventos.

### Idioma e primeiro dia da semana

Os nomes dos meses e dias da semana e os rótulos dos botões de navegação seguem o elemento mais próximo com `lang`. Defina `locale` para escolher a localidade explicitamente, por exemplo `ru-RU`. Os dados de `Intl` do navegador determinam o início da semana conforme a localidade: segunda-feira em `ru`, domingo em `en-US` e sábado em `ar-EG`. `week-start` permite escolher o primeiro dia independentemente do idioma, de `0` (domingo) a `6` (sábado), com `1` para segunda-feira. Sem `format` explícito, o formato mostrado no campo também segue a localidade.

:::example {id="smart-components/datepicker/locale" label="Português do Brasil, inglês e primeiro dia da semana"}
:::

### Valor no formulário

`input-name` (ou `name` quando `input-name` estiver ausente) é o nome do campo no formulário. O valor enviado usa a data ISO `AAAA-MM-DD`. Períodos são enviados como intervalos ISO 8601 `início/fim`, e valores com hora como `AAAA-MM-DDThh:mm`. Um campo desabilitado fica fora do envio.

```html
<form action="/orders">
  <sf-input-date label="Data de entrega" name="delivery_date"></sf-input-date>
</form>
```

### Período no celular

Em tela estreita, abaixo das etapas `lg`, o período é escolhido na lista de baixo: os meses aparecem em uma linha contínua, um abaixo do outro, a linha dos dias da semana está fixa, no final — o período selecionado e "Pronto". Para selecionar um período a vários meses — dois toques e uma rolagem. A escolha é um rascunho até "Pronto": feche a lista, caso contrário — com um X, ao clicar no escuro, `Escape` ou ao mover para baixo — significa manter o período anterior. Abra o exemplo do bloco [Período](#período) em largura de celular — botão de visualização do exemplo.

### Evento de alteração

A escolha do dia envia um evento pop-up no elemento `change`. O seu `event.detail`:

| Campo | Conteúdo |
| :--- | :--- |
| `value` | data `AAAA-MM-DD`; para o período — array `[início, fim]` |
| `formattedValue` | data ou período no formato `format`, como no campo |
| `range` | `true` ao selecionar o período |
| `preset` | para o período: intervalo rápido selecionado — `{id, relative}`, `{id}` ou `null` |
| `format` | valor do atributo `format` |
| `startValue`, `endValue` | para o período: limites no formato `AAAA-MM-DD` |
| `formattedStartValue`, `formattedEndValue` | para o período: limites no formato `format` |
| `mode` | modo do campo: `date`, `datetime` ou `time` |
| `time` | Nos modos `datetime` e `time`, informa a hora em `hh:mm` ou `''` quando não houver escolha. |
| `date`, `isoValue` | valor no formato ISO: para uma data — o mesmo que `value`, para um período — intervalo ISO 8601 `início/fim` (enquanto o fim não for selecionado — apenas o início) |

Ao selecionar o período, o evento chega duas vezes: após o início — com `endValue` vazio, e após o fim. `formattedValue` está em cada `change`.

O evento `change` no elemento de envio é emitido apenas pelo próprio componente, uma vez por alteração: os valores nativos `change` e `input` do campo interno no formato `format` não são expostos para fora, por isso o `event.target.value` não substituirá a data ISO exibida no texto. O ouvinte no ancestral, por exemplo, na forma, ouve também os `change` de outros campos, por isso verifica o `event.target`.

### Controle do valor e do painel por código

A propriedade `value` retorna a data ou um array de limites do período e aceita o mesmo ao atribuir. O calendário não possui botão de limpeza: a pessoa apaga o texto no campo de uma data (será gerado `change`), e do código atribua `value = ''` — o evento `change` não será disparado. A propriedade `formattedValue` retorna a data selecionada no formato `format`, para o período — `formattedStartValue` e `formattedEndValue`; é possível ler esses valores a qualquer momento, sem necessidade de evento. `openPanel()`, `closePanel()` e `togglePanel()` abrem e fecham a janela do código; `openPanel({options: {focusCalendar: true}})` transfere o foco para o dia ativo, e `closePanel({options: {restoreFocus: true}})` o devolve ao campo.

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## Acessibilidade

- Defina a visualização da etiqueta no `label`: ela dá ao campo um nome acessível. Ao calendário na página (`input="false"`) o nome é fornecido pelo nome do mês e do ano.
- `ArrowDown` no campo abre o calendário e transfere o foco para o dia ativo. No campo somente de leitura e no campo de período, o calendário também abre `Enter` e `Space`; no campo onde a data é impressa, `Enter` aplica o texto e `Space` insere um espaço.
- Campo sem legenda visível recebe nome do `aria-label`. De acordo com `Tab`, há apenas um dia.
- As setas movem por dias; durante a escrita da direita para a esquerda, as setas horizontais se refletem. `Home` e `End` voltam para o início e o fim da semana, `PageUp` e `PageDown` — para o mês anterior e para o próximo.
- `Escape` primeiro fecha a escolha do mês ou do ano, depois o painel do calendário e devolve o foco para o campo. Em seguida, o clique não é realizado: a barra lateral, a janela ou a tela de registro, na qual está o campo, permanece aberta, e o texto digitado permanece no campo.
- Cada dia — botão com data completa no nome disponível; hoje marcado `aria-current="date"`, selecionado — `aria-pressed`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `date` | texto | vazio | — | O valor selecionado na forma ISO-de modo: yyyy-mm-dd (date), yyyy-mm-ddThh: mm (datetime) ou hh: mm (time); value é lido apenas quando date não estiver presente, portanto, `date=""` — é o valor limpo. |
| `start-value` | texto | vazio | — | Apenas para o intervalo: data inicial no ISO. |
| `end-value` | texto | vazio | — | Apenas para o intervalo: data final no ISO. |
| `max-date` | texto | vazio | — | Última data permitida em ISO. Datas posteriores ficam desabilitadas. No modo datetime, pode incluir a hora (yyyy-mm-ddThh:mm) para indicar o último horário permitido nesse dia. |
| `min-date` | texto | vazio | — | Primeira data permitida em ISO. Datas anteriores ficam desabilitadas. No modo datetime, pode incluir a hora (yyyy-mm-ddThh:mm) para indicar o primeiro horário permitido nesse dia. |
| `mode` | texto | `date` | `date`, `datetime`, `time` | O modo de data exibe o calendário, o de data e hora acrescenta o campo de horário e o de hora exibe apenas esse campo. O valor é yyyy-mm-dd, yyyy-mm-ddThh:mm ou hh:mm, conforme o horário local informado pela aplicação. |
| `min-time` | texto | vazio | — | datetime e time: o momento mais cedo do dia que pode ser escolhido, hh:mm. |
| `max-time` | texto | vazio | — | datetime e time: o horário mais tardio do dia, que pode ser escolhido, hh:mm. |
| `minute-step` | inteiro | `1` | de 1; até 60 | datetime e time: em quantos minutos o passo é deslocado, de 1 a 60, contando a partir do início da hora; o tempo inserido não é considerado por passo. |
| `range` | booleano | não | — | Escolher início e fim em vez de uma única data; apenas no modo date. |
| `month` | inteiro | — | de 0; até 11 | Mês exibido ao abrir a panela, 0-11; por padrão — mês da data selecionada, caso contrário, o atual. |
| `year` | inteiro | — | — | Ano exibido ao abrir a panela; por padrão — o ano da data selecionada, caso contrário, o atual. |
| `context` | texto | vazio | vazio, `month`, `year` | Grade inicial do painel: dias (valor vazio), month ou year. |
| `week-start` | inteiro | — | de 0; até 6 | Primeiro dia da semana: de 0 — domingo até 6 — sexta-feira (1 — segunda-feira). Sem atributo, segue o idioma da página ( `ru` — segunda-feira, `en-US` — domingo, `ar-EG` — sexta-feira). |
| `weekend` | texto | vazio | — | Dias que são marcados como feriados (em vermelho, e com "feriado" no nome do dia). Vazio — conforme a linguagem (dados Intl sobre a semana; onde não há — sábado e domingo, no ar-EG — sexta e sábado). none — feriados não existem, para o produto cujos dias de trabalho são feriados. Ou dias separados por vírgula, 0 ou 7 — domingo, 6 — sábado: 6,7 ou 5,6. |
| `locale` | texto | vazio | — | Idioma dos nomes dos meses e dias; por padrão — o idioma da página. |
| `format` | texto | vazio | — | Formato usado para exibir e interpretar a entrada, por exemplo DD.MM.YYYY. Todo o texto representa um único valor. O ano tem quatro dígitos, de 1000 a 9999. HH representa as horas de 00 a 23 e mm, os minutos. Sem formato explícito, a ordem e os separadores seguem a localidade: DD.MM.YYYY em ru e de, MM/DD/YYYY em en-US e YYYY-MM-DD em sv-SE. datetime acrescenta HH:mm ao formato de data, e time usa HH:mm. O valor continua em ISO. |
| `close-on-select` | booleano | sim | — | Fechar a panela após a escolha da data (ou do fim do intervalo). |
| `input` | booleano | sim | — | Desenha um campo de texto; sem ele, desenha-se apenas a panela. |
| `portal` | booleano | sim | — | Desenha a panela no final do documento para que nenhum dos seus antepassados recortadores a corte. |
| `appearance` | texto | `bordered` | `bordered`, `filled` | Tipo do campo — os mesmos nomes dos campos ( `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-quantity` …): `bordered`, por padrão, — campo dentro de uma caixa; `filled` — preenchimento do contêiner sem borda e com linha no fundo. Um valor não presente na lista é lido como `bordered`. |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Passo do tamanho do campo, como o sf-input (1/3, 1/2, 1, 2, 3): campo — sf-input desse tamanho. |
| `width` | texto | vazio | vazio, `short`, `medium`, `long` | Largura do campo de acordo com o valor para o qual foi criado: `short` — 20 caracteres de largura da escada (`--sf-field--width-short`; data, número, código), `medium` — 28 (nome, telefone), `long` — 44 (caminho, e-mail, endereço). O campo não é mais largo do que isso nem do que o contêiner abaixo dele; os caracteres seguem o tamanho da fonte, densidade e telefone (160 / 224 / 352 px com texto de 16, 140 / 196 / 308 em densidade compacta e no telefone). Vazio por padrão — toda a largura do contêiner. |
| `input-name` | texto | vazio | — | Nome do campo do formulário para o valor; mais forte name. |
| `placeholder` | texto | vazio | — | Dica em campo vazio. Vazio, no campo onde a data é digitada com teclado — formato por letras das partes na língua da página (DD.MM.GGGG no ru, MM/DD/YYYY no en-US, TT.MM. JJJJ no de); não há dica para intervalo e campo somente de leitura. |
| `label` | texto | vazio | — | Rótulo visível do campo. |
| `disabled` | booleano | não | — | Desativa o campo e a panela. |
| `required` | booleano | não | — | Marca o campo como obrigatório no formulário. |
| `invalid` | booleano | não | — | Campo com erro: borda da cor de erro, o leitor de tela informa sobre o erro. Sem atributo, campo normal. |
| `error-message` | texto | vazio | — | Mensagem para campo inválido; exibe enquanto o campo é válido. |
| `hint` | texto | vazio | — | Dica abaixo do campo, como no `sf-input`; o leitor de tela lê a dica juntamente com o campo. Enquanto o campo possui erro, em seu lugar é exibido o `error-message`. |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): nível abaixo do valor, como o rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio — o sinal não existe. |
| `icon-start` | texto | vazio | — | Ícone no início do campo, que indica que se trata de uma data (ícone semântico, como o ícone de busca no campo de busca); nome canônico para `left-icon`. Por padrão, não há: calendário (relógio no modo de tempo) — indicador do campo no final dele, após limpeza (C197). |
| `hint-icon` | texto | vazio | — | Marcador no fim do campo, como em sf-input. Continua visível enquanto o campo estiver inválido. |
| `input-root-class` | texto | vazio | — | Seus CSS-classes para o campo. |
| `mask` | booleano | não | — | Limita o preenchimento no campo com máscara de formato. |
| `mask-pattern` | texto | vazio | — | Máscara de entrada; se não definida, exibida a partir do format, cada letra — dígito: DD.MM.YYYY dá 00.00.0000, MM/DD/YYYY (en-US) — 00/00/0000. |
| `mask-lazy` | booleano | não | — | Mostrar os símbolos de preenchimento da máscara apenas ao digitar. |
| `mask-placeholder-char` | texto | `_` | — | Símbolo que indica a posição ainda não digitada. |
| `mask-options` | texto | vazio | — | Parâmetros adicionais da máscara em JSON, são transmitidos para a máscara do campo. |
| `name` | texto | vazio | — | Nome do campo da forma para o valor. input-name faz o mesmo e ainda mais, se ambos estiverem definidos. |
| `preset` | texto | vazio | — | ID do intervalo predefinido. Quando informado pela aplicação, prevalece sobre start-value e end-value. Intervalos relativos são calculados na renderização a partir da data atual no fuso da pessoa. Isso não dispara evento. |
| `readonly` | booleano | não | — | O valor é exibido e enviado, mas não é alterado: não é possível digitar no campo, o calendário não se abre e o calendário integrado (input=false) não aceita a seleção na grade. Uma data por padrão pode ser digitada com a tecla; o intervalo é sempre selecionado na grade, e isso não o torna um campo somente de leitura. |
| `value` | linha ou lista | vazio | — | Valor na forma ISO-de modo: yyyy-mm-dd, yyyy-mm-ddThh: mm (datetime) ou hh: mm (time). Como propriedade — `[start, end]` para o intervalo (duas datas ISO, "" para o fim ainda não selecionado). Atributo — valor inicial: se for apagado, permanece vazio. |
| `open` | booleano | não | — | Aberta a panelha. |
| `aria-label` | texto | vazio | — | Nome do campo de data ou hora disponível sem legenda visível. |
| `presets` | lista | `[]` | — | Alcance rápido, apenas no modo de alcance; o atributo armazena uma lista de id integrados separados por vírgula. |
| `holidays` | lista | `[]` | — | Dias especiais do site (C198): lista `{date: 'YYYY-MM-DD', kind, name?}`, propriedade ou JSON no atributo. `holiday` e `day-off` (saída transferida) pegam a cor da saída, `working-day` (sábado de trabalho transferido) — do dia comum; para cada dia da lista, há um ponto ao lado do número, o nome do dia é adicionado ao nome padrão do dia, e a linha abaixo da grade indica o dia sob o cursor, em foco ou selecionado. Vazio — fins de semana normais, como antes. O calendário das nações Framework não é fornecido. |
| `day-marks` | objeto | `{}` | — | Rótulos por dia: propriedade — função `(isoDate) -> {count?, tone?, label?} \| null`, que é consultada para cada dia desenhado, ou dicionário `{'YYYY-MM-DD': {count?, tone?, label?}}`; atributo — este dicionário no JSON. `count` 1 ou sem número desenha um ponto abaixo do número, 2 e mais — número pequeno (mais de 99 — «99+»), com cor `tone` (padrão `primary`); `count` menor que 1 — sem rótulo. A altura do dia não muda. O nome disponível do dia termina com `label`, caso contrário com número na linguagem da página («3 eventos»), caso contrário com as palavras «há eventos». O aplicativo, cuja função lê dados novos, chama `refresh()`; um novo dicionário ou atributo é desenhado automaticamente. Sem rótulos, os dias são desenhados sem marcações. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Modelo usado para desenhar o elemento. |
| `root-class` | texto | vazio | — | Seus CSS-classes para o componente. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `openPanel(args: object)` | objeto | Abre uma mensagem temporária; em caso de necessidade, transfere o foco para o calendário. |
| `closePanel(args: object)` | objeto | Fechar a mensagem temporária; em caso necessário, devolver o foco para o campo. |
| `togglePanel()` | objeto | Abre ou fecha a caixa de diálogo, sem alterar o valor selecionado. |
| `choosePreset(args: object)` | objeto | Escolhe o intervalo rápido: define suas datas, exibe o mês em que ele termina e envia uma vez o change. |
| `chooseCustomRange()` | objeto | Remove o lista de intervalos rápidos e transfere o foco para a grade de dias. |
| `refresh()` | objeto | Desenha rótulos de dias novamente: para a função `day-marks`, cujos dados foram alterados. Responde `applied`. |
| `setContext(context: string)` | objeto | Abre o contexto do calendário: dia, mês ou ano. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | Selecionadas data, hora ou limite do intervalo; o evento é enviado ao elemento. Nome para associação. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-date>`, contrato `smart.input-date`, versão `1.18.1` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Versão de teste: pode mudar nos próximos lançamentos; utilizada nos produtos. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como diálogo. Forneça um rótulo ou `aria-label`. Teclas: `Tab`, `Shift+Tab`, `Enter`, `Espaço`, `Esc`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `PageUp` e `PageDown`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-date` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-date` |

## Veja também

- [Campo de texto](/pt-br/smart/forms/inputs/) — quando a data é mais conveniente imprimir.
- [Seletor de datas](/pt-br/components/forms/datepicker/) — formatação do calendário na disposição estática.
- Receitas: [“Fazer uma encomenda”](/pt-br/recipes/edit/checkout/), [“Periodão de Relatório”](/pt-br/recipes/find/report-period/)
