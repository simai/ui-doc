---
title: "Cartão de métrica"
description: "Destaque um indicador no painel com rótulo, valor, variação no período, limite em escala e estado com uma breve explicação."
---

# Cartão de métrica

:badge[sf-tile-metric]{variant=outline scheme=on-surface size=1/2} :badge[1.6.4]{variant=outline scheme=on-surface size=1/2}

O cartão de indicador destaca um número em um painel administrativo ou página de resumo, como carga do servidor, uso de disco, visitas em relação à semana anterior, tamanho da fila ou licenças disponíveis. Pode mostrar rótulo, valor, unidade, variação no período, limite com escala e status com uma dica curta.

Para exibir vários números do mesmo registro, use [lista](/pt-br/smart/content/list/) ou uma tabela.

## Exemplo

:::example {id="smart-components/tile-metric/overview" label="Cartões de indicadores" preview=sandbox}
:::

## Marcação

Configurar o cartão com atributos. Defina o número em `value` e o seu formato de exibição em `format`:

```html
<sf-tile-metric label="Disco" value="45.3" max="100" format="unit-gigabyte"
  warning-at="80" error-at="95"></sf-tile-metric>
```

Arranje os cartões em um contêiner com `sf-tile-metric-grid`. Suas colunas de grade são pelo menos `--sf-tile-metric-min-width` (14 rem) de largura e recolhimento para uma coluna nos telefones.

```html
<div class="sf-tile-metric-grid">
  <sf-tile-metric label="Visitantes" value="12480" previous="11020"
    format="integer" period-text="em relação à semana passada"></sf-tile-metric>
  <sf-tile-metric label="Disco" value="45.3" max="100"
    format="unit-gigabyte"></sf-tile-metric>
</div>
```

`format` exibe o número na língua da página. As opções incluem `number`, `integer`, `decimal-2`, `percent` (fração de 0 a 1), `compact` (“1.2M”), `currency-RUB` e `unit-gigabyte`. Defina outra unidade em `unit`, como “requests/s” ou “sites”. Para uma string de exibição personalizada, use `value-text` e mantenha o número `value` para alterações e a escala.

## Variantes

### Variação no período

`previous`, `delta`, `delta-format`, `period-text`, `better` • padrão: `percent` e `up` • [referência](#atributos)

Defina `previous` para o valor do período anterior. O quadro calcula a variação e exibe uma seta e uma palavra: "aumento", "diminuição" ou "não alterado". Forneça `delta` para uma variação pré-calculada. O `delta-format` exibe um porcentual (`percent`), uma diferença (`absolute`) ou `both`. Utilize `period-text` para nomear o período de comparação.

Defina a cor de acordo com o que um aumento significa. `better="up"` trata o crescimento como favorável (visitores), `better="down"` trata o crescimento como desfavorável (carga, erros ou tamanho da fila) e `better="none"` mantém-o neutro.

:::example {id="smart-components/tile-metric/change" label="Variação no período" preview=sandbox}
:::

### Limite

`max`, `limit-text`, `warning-at`, `error-at` • [referência](#atributos)

`max` exibe o valor como “45 GB de 100 GB” com uma escala abaixo, referente ao espaço em disco, cotas ou assentos de licença. `limit-text` substitui o texto abaixo da escala. Defina `warning-at` e `error-at` como porcentagens de `max`. Quando um limite é atingido, a escala e o tile assumem o estado correspondente. A página fornece os limites e o tile compara os valores.

:::example {id="smart-components/tile-metric/limit" label="Limite" preview=sandbox}
:::

### Estado e dica

`status`, `hint` • padrão `neutral` • [referência](#atributos)

Defina `status` como `success`, `info`, `warning`, `error` ou `neutral`. Um ícone de status aparece antes do texto de `hint`. Se você definir limites, o cartão usa a maior gravidade entre o status informado e o limite atingido.

:::example {id="smart-components/tile-metric/status" label="Status e dica" preview=sandbox}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Defina `size` para `1/2` para uma linha densa, `1` para o padrão ou `2` para a métrica principal da página. A etiqueta e as linhas de detalhes usam o próximo passo de texto menor. O valor usa dois passos maiores.

:::example {id="smart-components/tile-metric/sizes" label="Tamanhos 1/2, 1 e 2" preview=sandbox}
:::

### Link ou botão

`href`, `openable` • [referência](#atributos)

Com `href`, o cartão inteiro funciona como link. Com `openable`, funciona como botão e dispara `sf-tile-metric-open` quando acionado. Coloque os demais links e botões fora do cartão.

:::example {id="smart-components/tile-metric/target" label="Cartão com link" preview=sandbox log_console=true log_open=false}
:::

### Gráfico

Slot `chart`

O slot `chart` reserva espaço abaixo dos números para um pequeno gráfico, como o `sf-chart-sparkline` do pacote de gráficos. O cartão move o próprio elemento do gráfico, de modo que a página pode continuar atualizando os dados.

```html
<sf-tile-metric label="Solicitações" value="320" format="integer">
  <sf-chart-sparkline slot="chart"></sf-chart-sparkline>
</sf-tile-metric>
```

O exemplo usa uma linha SVG simples na ranhura do gráfico.

:::example {id="smart-components/tile-metric/chart" label="Cartão com gráfico" preview=sandbox}
:::

## Estados

Com `loading`, o rótulo permanece visível e as barras de esqueleto reservam espaço para o valor, mudança e escala para manter o tile estável enquanto os dados chegam. Sem `value`, o tile exibe “—.”

:::example {id="smart-components/tile-metric/states" label="Carregamento e valor ausente" preview=sandbox}
:::

## Acessibilidade

- Um tile regular é um grupo nomeado por `label`. Sem rótulo, ele utiliza um nome padrão localizado (“Metric” em inglês).
- Um cartão ligado ou acionável é uma parada `Tab`. O `Enter` segue o link. O `Enter` ou o `Space` ativa o botão. O indicador de foco envolve o cartão.
- O texto descreve a alteração juntamente com sua seta e cor. O limite é anunciado como uma escala com um valor como “45 GB de 100 GB”.
- O cartão relata que está ocupado durante o carregamento.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `label` | string | vazio | — | Nome curto métrica, como “Disk”, “Swap” ou “Visitors”. Também nomeia o tile para leitores de tela. O valor padrão é “Métrica”. |
| `value` | número | — | — | O número. Sem valor, o cartão diz “—” |
| `value-text` | string | vazio | — | Exibição formatada de valores, como “83%” ou “1,2M”. A alteração e a escala ainda utilizam o `value` numérico. |
| `format` | string | `number` | — | Formatar o valor, alterar e definir limite na linguagem da página com formatações `SF.format.number`: `number`, `integer`, `decimal-<n>`, `percent` (fração de 0 a 1), `compact`, `currency-<CODE>` ou `unit-<Intl unit>` (`unit-gigabyte`, `unit-percent`). Separar formatação e precisão com um espaço. Moeda default em unidades inteiras (`currency-RUB`). Usar `currency-RUB decimal-2` para unidades fracionárias ou `currency-RUB compact` para um valor curto, como “₽1.1M”, em um tile estreito `1/2` (C168 (2)). |
| `unit` | string | vazio | — | Unidade não coberta pelo `format`, como “requests/s” ou “sites”. Exibida após o valor, em tipo menor, na mesma linha. |
| `previous` | número | — | — | O valor do período anterior; a mudança é elaborada a partir dele quando o delta não é dado |
| `delta` | número | — | — | A mudança em si, quando a página a possui; ela ganha sobre o anterior |
| `delta-format` | string | `percent` | `percent`, `absolute`, `both` | Como a alteração é escrita: a sua parte do valor anterior, a diferença no formato do valor, ou ambos. Sem um valor anterior, é a diferença |
| `period-text` | string | vazio | — | Período de comparação exibido após a mudança, por exemplo, “comparado com a semana passada”. |
| `better` | string | `up` | `up`, `down`, `none` | Se um aumento é bom: para cima para visitantes, para baixo para carga, erros ou uma fila, nenhum quando nenhum dos dois. O tom da mudança segue o seu significado, não o seu sinal |
| `max` | número | — | — | Um limite: o cartão mostra o valor de máx com um medidor (um disco, uma quota, lugares de licença) |
| `limit-text` | string | vazio | — | Texto abaixo do indicador no lugar de “45 GB de 100 GB.” |
| `warning-at` | número | — | 0 a 100 | Limite de aviso, em porcentagem de `max`. Quando o valor atinge esse limite, o medidor e o cartão passam ao estado de aviso, como em `sf-progress-bar` com `warning-at`. A página define o limite e o cartão compara os valores. |
| `error-at` | número | — | 0 a 100 | Um limiar em% do máximo: a partir dele, o medidor e o cartão são um erro por si próprios |
| `status` | string | `neutral` | `neutral`, `success`, `warning`, `error`, `info` | A declaração da página sobre o número, no vocabulário de status compartilhado: um ícone de status desse tom antes da dica. Com aviso ou erro no cartão leva mais sério disto e o limiar atingido |
| `hint` | string | vazio | — | Dica breve de status, por exemplo: “O servidor está com pouca memória.” Sem dica, um status não neutro exibe seu próprio rótulo localizado, como “Aviso” ou “Erro” (status-*). |
| `href` | string | vazio | — | Faz com que o cartão inteiro seja um link para este endereço |
| `openable` | booleano | não | — | Sem href: faz com que o cartão inteiro seja aberto um botão |
| `loading` | booleano | não | — | O valor está a caminho: a etiqueta fica e cada linha que espera mantém o lugar da linha que vem -- o valor, o distintivo de mudança (com texto anterior, delta ou período, ou sem máx), o medidor e suas palavras (com máx), a linha de status (com status ou dica) -- como barras e caixas de esqueleto pulsantes; aria-ocupada é verdadeira |
| `size` | string | `1` | `1/2`, `1`, `2` | O degrau da escala de tamanho: a etiqueta e as linhas abaixo do valor são o degrau abaixo, o degrau de dois degraus acima, os conjuntos de o degrau. 1/2 para uma linha densa, 2 para a figura principal de uma página |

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

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-tile-metric-open` | `{ id: string }` | Uma pessoa pressionou um teclado aberto (um clique, Entrar ou Espaço): abra {id} do vocabulário 1.1.5 §5, sendo o id do elemento; o hospedeiro abre os detalhes |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-tile-metric>`, contrato `smart.tile-metric`, versão `1.6.4` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de blocos ocupa o espaço do componente. O servidor define o `data-sf-skeleton="block"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como um grupo. Forneça uma etiqueta ou `aria-label`. Umo cartão ligada ou acionável é uma parada `Tab`. `Enter` segue o link. `Enter` ou `Space` ativa o botão. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tile-metric` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tile-metric` |

## Veja também

- [Barra de progresso](/pt-br/smart/feedback/progress-bar/) — a mesma escala com limites de aviso e erro fora do cartão.
- [Selos](/pt-br/smart/feedback/badges/) — o indicador de variação exibido no cartão.
- Receitas: [Painel de borda com cartões](/pt-br/recipes/notify/dashboard/) e [Período de relatórios](/pt-br/recipes/find/report-period/).
