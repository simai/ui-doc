---
title: "Datas, números e tamanhos"
description: "Use SF.format e Intl para exibir datas, tempos relativos, números, valores monetários e tamanhos de arquivo no idioma da página."
---

# Datas, números e tamanhos

`SF.format` exibe os valores segundo o idioma da região da página. Em português do Brasil, por exemplo, a pessoa pode ver “3 de nov. de 2026”, “há 5 minutos” ou “1.234,50”. Passe o nó que acompanha o valor para que uma seção com idioma próprio use o formato correto. Os componentes do Framework seguem a mesma regra.

## Como usar

```js
const {format} = window.SF;
format.date(at, {node});                         // 3 de nov. de 2026
format.date(at, {node, date: 'long', time: 'short'}); // 3 de novembro de 2026 às 14:05
format.relativeDay(at, {node});                  // hoje, ontem, sexta-feira, 27 de outubro
format.relativeTime(at, {node});                 // há 5 minutos
format.number(1234.5, 'currency-BRL', {node});   // R$ 1.234,50
format.fileSize(1468006, {node});                // 1,4 MB
```

Cada função aceita o `{locale, node}`. Um `locale` explícito tem prioridade. Caso contrário, a formatação usa a linguagem em vigor para o `node` a partir do encerramento `[lang]` mais próximo.

| Membro | Comportamento |
|:---|:---|
| `date(value, {date, time, intl})` | Formata a data e hora. Defina `date` e `time` para `'short'`, `'medium'` (o padrão para a data), ou `'long'`. Defina ou `null` para omitê-lo. Passe as opções Intl diretamente através do `intl`. |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | Retorna “hoje”, “ontem”, “amanhã”, o dia da semana para datas a menos de uma semana ou a data. O cálculo considera os dias do calendário no fuso horário do leitor. Use `weekday: false` para omitir o nome do dia e `capital: true` para iniciar o rótulo com maiúscula. Personalize os rótulos com `today`, `yesterday` e `tomorrow`. |
| `msUntilNextDay(now)` | Retorna o número de milissegundos até a meia-noite no fuso horário do leitor, quando “hoje” passa a ser “ontem”. |
| `relativeTime(value, {now})` | Retorna o tempo relativo, como “há 5 minutos” ou “em 2 horas”. |
| `dayOffset(value, {now})` | Devolve a diferença nos dias de calendário, como `0` para hoje ou `-1` para ontem. |
| `number(value, format, {step, grouping, gap})` | Formata um número com `number`, `integer`, `decimal-<n>`, `percent`, `compact`, `currency-<CODE>`, ou `unit-<unit>`. Defina o `grouping: false` para omitir separadores de agrupamentos de dígitos. |
| `numberOptions(format, step)` | Devolve opções Intl para um nome de formato. |
| `fileSize(size, {units})` | Formata um tamanho de arquivo em bytes, KB, MB ou GB. Forneça rótulos personalizadas de unidades no array `units`. |
| `locale({locale, node})` | Devolve a localização, incluindo a região, usada para formatar o valor. |

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

O script mostra os mesmos valores em dois blocos com idiomas diferentes. O bloco marcado com o `lang="en"` usa a formatação em inglês.

:::example {id="guide/functions/format" label="Datas, números e tamanhos" preview=sandbox log_console=true}
:::

## Casos especiais

- Uma data faltando, `NaN` ou `null` produz uma string vazia. Use o `gap` para fornecer um placeholder, como em `format.number(NaN, 'number', {gap: '—'})`.
- Um formato desconhecido recai para `number`. Uma moeda ou unidade desconhecida aparece como um número simples.
- As rótulos de dia relativas mudam à meia- noite. Um componente pode agendar um temporizador usando `msUntilNextDay()` mais uma margem de um segundo, e depois reentregar suas rótulos.
- Um componente construído com o SIMAI Framework pode importar apenas as funções que ele usa do `core/js/format-number.js`, `core/js/format-date.js`, `core/js/format-relative.js` e `core/js/format-file-size.js`. A importação destes módulos não tem efeitos colaterais da página.

## Veja também

- O [Idioma da interface](/pt-br/guide/size-and-type/language/) explica como uma região de página recebe a sua língua.
- [Textos dos componentes](/pt-br/guide/functions/text/page-text/) procura cordas em um idioma de nó.
