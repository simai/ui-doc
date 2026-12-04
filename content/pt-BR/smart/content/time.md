---
title: "Data e hora"
description: "Apresente horários conforme o contexto: tempo decorrido na primeira hora, hora para hoje, “ontem” com horário para o dia anterior e data para períodos mais antigos. A dica mostra o instante exato."
---

# Data e hora

:badge[sf-time]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

O horário acompanha o contexto: na primeira hora, “28 minutos atrás”; no mesmo dia, a hora; no dia anterior, “ontem, 19h40”; no ano atual, dia e mês; e, para datas anteriores, o ano também. Passe o ponteiro ou pressione `Tab` para ver a data e a hora exatas. Use em mensagens, na indicação “Alterado em…” de um registro, em logs, versões de arquivos ou notificações. Os formatos compartilhados do SIMAI Framework usam o idioma da página.

## Exemplo

:::example {id="smart-components/time/overview" label="Cinco horários relativos ao mesmo instante" preview=sandbox}
:::

## Marcação

Passe o instantâneo no `datetime` como um valor ISO 8601 com um offset ou em milisegundos. O componente renderiza um elemento `<time>` cujo `datetime` fornece o instantâneo exato e cujo texto se adapta ao contexto:

```html
<p>Solicitação aberta <sf-time datetime="2026-11-09T14:32:00+03:00">14:32</sf-time></p>
```

Renderize o mesmo texto no servidor para reservar seu espaço antes que o código carregue. O componente o substitui durante a primeira pintura sem deslocar a linha. Um elemento vazio reserva apenas a largura de “00:00”. Apenas o texto renderizado no servidor pode reservar o espaço para uma data ou “5 minutos atrás”.

Se o `datetime` não for válido, o componente não torna nada e define o `data-empty`.

## Variantes

### Formato

`format` • padrão `auto` • [referência](#atributos)

- O `auto` utiliza o tempo relativo dentro do limite (“há 28 minutos”, “agora” para menos de um minuto, “daqui a 20 minutos”). Mostra um horário para hoje (“2:32 PM”), “hoje, 6:00 PM” para mais tarde hoje, “ontem, 7:40 PM”, “amanhã, 10:00 AM”, um mês e dia deste ano (“5 de novembro”) ou uma data completa com o ano para anos anteriores.
- O `time` mostra apenas o tempo, por exemplo em um grupo já marcado com o dia.
- O `date` mostra o mês e o dia, adicionando o ano para um ano diferente.
- O `datetime` fornece o horário completo e não precisa de dica de ferramentas.
- O `relative` sempre mostra tempo relativo. Use-o para transmitir a recensão.

Evite tempos relativos em tabelas e registros, onde os leitores precisam comparar e classificar visualmente as marcações de tempo. Por padrão, o `auto` usa tempo relativo apenas para a primeira hora.

:::example {id="smart-components/time/formats" label="Cinco formatos para um horário" preview=sandbox}
:::

### Limite de tempo relativo

`threshold` • padrão `PT1H` • [referência](#atributos)

Para o `auto`, definir a janela de tempo relativo como uma duração ISO 8601: `PT1H` por uma hora, `PT15M` por 15 minutos ou `P1D` por um dia. Após o limiar, o `auto` mostra uma hora ou data.

:::example {id="smart-components/time/threshold" label="Limites de uma hora e de 15 minutos" preview=sandbox}
:::

### Dica de contexto

`tooltip` • padrão `auto` • [referência](#atributos)

Com o `auto`, a suspensão ou o foco de uma marca de horário abreviada revela a data e hora completas. O `Escape` esconde-a. Use o `none` para omitir a dica da ferramenta, por exemplo em um título de um dia ou quando a marca de horário exata já aparecer. Passe o exemplo para tentar.

O tooltip indica o fuso horário, por exemplo “13 de novembro de 2026 às 19h40, Moscou (UTC+3)”. Se o produto conhecer o fuso horário do usuário, defina `time-zone` com o nome IANA (`Europe/Moscow`). Hoje, ontem e amanhã seguem esse fuso. Caso contrário, aplica-se o fuso horário do leitor.

:::example {id="smart-components/time/tooltip" label="Com e sem dica de contexto" preview=sandbox}
:::

## Comportamento

### Hora atual e atualizações

`now` • padrão: vazio • [referência](#atributos)

Sem o `now`, o componente usa o relógio do leitor e atualiza-se a cada minuto enquanto mostra o tempo relativo e à meia- noite local quando hoje se torna ontem. Para depois de deixar a página. Defina explicitamente o `now` em testes e documentação. Os outros exemplos nesta página usam um instante fixo para manter as etiquetas estáveis. O exemplo abaixo usa o tempo de abertura da página. O texto muda após um minuto.

:::example {id="smart-components/time/live" label="Hora sem now" preview=sandbox}
:::

## Como usar

### No corpo do texto

O tempo herda a fonte, tamanho e cor do ambiente circundante, correspondendo a uma linha detalhada suave ou a um título. Dígitos tabulares e texto que não quebra se alinham nas colunas de tempo e mantêm "14:32" juntos. Dentro de um link ou botão, o controle contendo o elemento adota o `Tab` de parada e o tooltip permanece disponível ao passar o mouse.

:::example {id="smart-components/time/inline" label="Em um título, uma linha de detalhes e um link" preview=sandbox}
:::

### Data da página

Para uma página de documentação, use `format="date"` com uma dica de tooltip, por exemplo: “Atualizado em 11 de novembro.” Ao passar o mouse ou focar, exibe o horário exato e a zona. Renderize a data no servidor para evitar deslocamentos na tela.

:::example {id="smart-components/time/page-date" label="Data de atualização da página" preview=sandbox}
:::

## Acessibilidade

- O elemento `<time>` armazena o instante exato no `datetime` e mostra texto apropriado ao contexto.
- A dica de ferramenta descreve o tempo via `aria-describedby`. Os leitores de tela anunciam o texto e, no foco sustentado, a marca de tempo completa. O componente omite o `title`, que é inacessível aos usuários de teclado e a muitos leitores de tela.
- Um tempo independente com uma dica de contexto é uma parada `Tab`. O `Escape` esconde a dica de ferramentas. Dentro de um link ou botão, o controle de encerramento leva foco.
- Nas listas, feeds e células da tabela, o tempo está fora da ordem `Tab`. O texto visualmente oculto inclui o instante completo no anúncio da linha.
- Escreva as unidades. Um leitor de tela poderia interpretar “5m” como “5 metros”.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `datetime` | string | vazio | — | O momento, ISO 8601 com seu desvio (2026-11-09T14:32:00+03:00) ou milisegundos. Vazio ou não uma data: o elemento não desenhar nada |
| `format` | string | `auto` | `auto`, `time`, `date`, `datetime`, `relative` | `auto` exibe o tempo relativo dentro do limite (“há 28 minutos”, “daqui a 20 minutos”). Quando for menos de um minuto, exibe “agora mesmo” para o passado ou o “agora” da língua local para o futuro, nunca segundos. Exibe o horário do dia atual, ou “hoje, 2:00 PM” para mais tarde hoje, “ontem, 7:40 PM”, “amanhã, 10:00 AM”, uma data e hora para um dia futuro, mês e dia para datas anteriores neste ano, e um ano para datas mais antigas. `time` exibe o horário do relógio. `date` exibe mês e dia com o ano, se diferir do ano atual. `datetime` exibe o timestamp completo. `relative` exibe sempre o tempo relativo. `Intl` fornece a tradução conforme a linguagem da página, exceto para “agora mesmo”, que utiliza a tradução registrada pelo componente ou o “agora” da língua local. |
| `now` | string | vazio | — | Instante de referência ISO 8601 para `auto` e `relative`. Vazio segue o relógio do usuário e recarrega quando a expressão muda (“1 minuto atrás” para “2 minutos atrás”), no limite e às 00h locais. Um temporizador atende à página e pausa enquanto a página está oculta. Use um instante fixo em testes e documentação. |
| `threshold` | string | `PT1H` | — | Para auto: quanto tempo a partir de agora o momento permanece relativo, uma duração ISO 8601 (PT1H, PT15M, P1D). Passado ele auto indica a hora ou a data |
| `time-zone` | string | vazio | — | Fuso horário IANA, como `Europe/Moscow`, a partir de um perfil de usuário. Um valor vazio ou nome não suportado utiliza o fuso horário do leitor. O tooltip nomeia o fuso, como “Moscou (UTC+3)”. Hoje, ontem e amanhã seguem esse fuso (C183 (3)). |
| `tooltip` | string | `auto` | `auto`, `none` | Com `auto`, timestamps resumidos exibem a data completa, hora e fuso horário (“13 de novembro de 2026 às 19h40, Moscou (UTC+3)”) em um tooltip ao passar o mouse ou ao focar com teclado. Pressionar Escape oculta. Timestamps independentes recebem um ponto de foco ao pressionar Tab. Dentro de um link, botão, item de lista, feed ou célula de tabela, a data completa é visível como texto oculto e é anunciada com a linha, sem possuir um ponto de foco separado (C183 (2)). `none` remove o tooltip e o ponto de foco para um cabeçalho ou conteúdo de data que já fornece o instante exato. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

O componente não define eventos próprios. Consulte [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos herdados do elemento base.

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-time>`, contrato `smart.time`, versão `1.8.4` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Usa o papel `time`. Forneça um rótulo ou `aria-label`. O `Tab` foca um tempo com uma dica de contexto de links ou botões externos e revela o horário completo. O `Escape` esconde-o. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/time` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-time` |

## Veja também

- [Linha do tempo](/pt-br/smart/content/list-timeline/) — eventos com data e hora.
- [Variação](/pt-br/smart/content/change/) — valores anteriores e novos no texto.
- [Dica de contexto](/pt-br/smart/feedback/tooltip/) — mostra detalhes ao passar o ponteiro ou receber foco.
