---
title: "Período do relatório"
description: "Escolha um período de relatório com uma predefinição ou duas datas em um campo. Use campos de check-in e check-out separados para reservas."
---

# Período do relatório

Para escolher o período de um relatório, ofereça atalhos como “7 dias” e “Mês passado” e permita informar um intervalo personalizado. Use um campo de intervalo com as duas datas. Separe os campos quando as datas representarem decisões distintas, como a entrada e a saída de um hotel.

## Exemplo

Abra o campo Período no relatório de pedido da loja de administração Larena. Escolha uma predefinição ou duas datas de calendário para atualizar os números. Diariamente, Semanalmente e Mensal altere o intervalo de relatórios.

:::example {id="recipes/report-period/overview" label="Relatório de ordem" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## Quando usar

| Se | Use |
|:---|:---|
| Relatório, log ou lista filtrada por data | Um campo com presets, como nesta receita |
| Reservas com decisões de check-in e check-out separadas | Dois campos de data. Checkout após check-in. Mostrar a duração da estadia, como “3 noites”, abaixo. |
| Data única | [Seletor de datas](/pt-br/smart/forms/datepicker/) sem `range` |
| Mês ou ano apenas | `context="month"` ou `context="year"` |

As predefinições do relatório são hoje, ontem, 7 dias, 30 dias, este mês e último mês. Padrão para 7 dias. Omitir “Esta semana”, que contém quase nenhum dado na segunda-feira.

## Variações

### Check-in e check-out

Escolha uma data de check-in. O check-out mais antigo é no dia seguinte, e os campos mostram o número de noites abaixo.

:::example {id="recipes/report-period/variants" label="Reserva de quarto" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## Estados

:::example {id="recipes/report-period/states" label="Estados de Período" preview=sandbox}
:::

## No celular

Abra o primeiro exemplo na largura do telefone e ative o campo. Uma gaveta inferior mostra uma linha fixa do dia da semana e meses empilhados verticalmente, com o intervalo selecionado e Feito na parte inferior.

## Densidade

Os relatórios de administração usam densidade compacta. O site de reservas usa densidade regular.

:::example {id="recipes/report-period/density" label="Densidade regular e compacta" preview=sandbox}
:::

## Textos da interface

- Marque o campo de relatório “Período”. Use “Check-in” e “Checkout” para reservas.
- Use presets concisos, como “7 dias” e “30 dias”.
- Indique o limite e a próxima ação: “Escolha até um ano. Para um relatório de dois anos, vá para Sumário.”
- Em um estado vazio, sugira uma ação: “Escolha um período mais longo ou selecione o mês passado”.
- Abaixo dos campos de reserva, indique a duração da estadia, como “3 noites”.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Período | [Seletor de datas](/pt-br/smart/forms/datepicker/) | `range`, `start-value`, e `end-value`. Use a máscara de entrada do locale e mostre fins de semana em vermelho. |
| Feriados e dias transferidos | [Seletor de data](/pt-br/smart/forms/datepicker/) | `holidays`: dias especiais do site `{date, kind, name?}`; `holiday` e `day-off` com a cor de dia de folga, `working-day` com a de dia útil, cada um com um ponto abaixo do número e o nome abaixo da grade; o Framework não fornece calendários de países |
| Presets | [Seletor de datas](/pt-br/smart/forms/datepicker/) | Defina `presets` como uma lista de objetos `{id, label, relative}` com pequenos rótulos como “7 dias” e “30 dias”. Defina `preset="last-7-days"`. |
| Intervalo de comunicação | [Controle segmentado](/pt-br/smart/actions/segmented/) | Diariamente, semanalmente e mensalmente. Corresponder à altura do campo. |
| Limite | [Seletor de datas](/pt-br/smart/forms/datepicker/) | Defina `max-date` até hoje. Uso `invalid` e `error-message` para um intervalo que é muito longo. |
| Números de relatório | [telha métrica](/pt-br/smart/content/tile-metric/) | Defina `label` e `value`. Anunciar mudanças através `aria-live`. |
| Check-in e check-out | [Seletor de datas](/pt-br/smart/forms/datepicker/) | Use dois campos. Escolhendo check-in define o campo de check-out `min-date`. |

## Acessibilidade

Navegação pelo teclado:

1. Entre no campo e insira as datas usando a máscara de entrada do local, como “11/08/2026 – 14/11/2026”. Alt+↓ ou o botão do calendário abre o seletor.
2. Os predefinições vêm em primeiro lugar, seguido pela grade do dia. As setas se movem por dia e PageUp e PageDown por mês. Entre define o início e um segundo Enter define o fim. Escape fecha o selecionador e retorna o foco para o campo.
3. Os números atualizados são anunciados automaticamente. Um erro é anunciado como a descrição de campo.

| Elemento | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Campo | “Período, 8 de novembro a 14 de novembro de 2026” | `label` e o valor de campo |
| Dia do calendário | Sábado, 15 de novembro, fim de semana | Seletor de datas |
| Recalcula | “Ordens: 217” | `aria-live="polite"` região |
| Número de noites | “3 noites” | Linha com `role="status"` |

## Boas práticas

:::example {id="recipes/report-period/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Use um campo para o período de relatório.**Use campos separados quando as datas forem escolhidas independentemente, como no check-in e check-out.
- **Limite os relatórios para hoje.** Set `max-date` para que os usuários de hoje não selecionem dias vazios futuros.
- **Mantenha campos somente leitura fechados.** Um campo cujo valor não pode mudar não deve abrir um calendário.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Período do relatório, versão ui-1ed6b6c9a040.
Regras:
1. Use um sf-input-date range com label="Período". Permita a digitação pela máscara do idioma.
2. Em presets, inclua Hoje, Ontem, 7 dias, 30 dias, Este mês e Mês passado como entradas {id, label, relative}. Use preset="last-7-days". Omita “Esta semana”.
3. Defina max-date como hoje. Para períodos maiores que um ano, defina invalid e error-message e informe onde obter um relatório mais longo.
4. Ao lado do campo, acrescente sf-segmented com Diário, Semanal e Mensal.
5. Agrupe os números do relatório em aria-live="polite". Durante o recálculo, reserve espaço com esqueletos. Sem resultados, use sf-empty-state kind="nothing-found".
6. Em reservas, use dois campos sf-input-date rotulados “Entrada” e “Saída”. Após selecionar a entrada, defina min-date da saída para o dia seguinte. Mostre o número de noites abaixo dos campos.
7. No painel administrativo, use data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-input-date range label="Período" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="pt-BR"></sf-input-date>
  <sf-segmented aria-label="Intervalo de relatório" value="day" items="day::Diário|week::Semanal|month::Mensal"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="Pedidos" value="217"></sf-tile-metric>
    <sf-tile-metric label="Receita" value="950460" unit="R$"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: 'Hoje', relative: 'today'}, {id: 'yesterday', label: 'Ontem', relative: 'yesterday'},
    {id: 'last-7-days', label: '7 dias', relative: 'last-7-days'}, {id: 'last-30-days', label: '30 dias', relative: 'last-30-days'},
    {id: 'this-month', label: 'Este mês', relative: 'this-month'}, {id: 'last-month', label: 'Mês passado', relative: 'last-month'}];
</script>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| Larena admin | Relatórios de pedidos, registo de atividades, data filtros |
| Hotéis em Larena e Bitrix | Reservas: check-in e check-out |
| SIMAI Pro | Logs e exportações para um intervalo de datas |

## Observações de implementação

O calendário marca sábado e domingo como fins de semana por padrão. Sobreponha-os com `weekend`.

## Veja também

- [Seletor de datas](/pt-br/smart/forms/datepicker/) — configurações de campo e calendário
- [Controle segmentado](/pt-br/smart/actions/segmented/) — Intervalo de comunicação
- [Painel](/pt-br/recipes/notify/dashboard/) — exibe os números do relatório
