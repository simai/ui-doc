---
title: "Barra de progresso"
description: "Indique o andamento de uma operação com uma barra contínua de 0 a 100%."
---

# Barra de progresso

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.7]{variant=outline scheme=on-surface size=1/2}

Use a barra quando souber quanto já foi concluído, por exemplo, durante o envio de um arquivo, uma importação ou uma verificação. Se o progresso for indeterminado, use [Indicador de carregamento](/pt-br/smart/feedback/spinner/). Para mostrar etapas maiores, use [Escala de progresso](/pt-br/smart/feedback/progress-scale/).

Para usar as mesmas classes diretamente em HTML estático, sem JavaScript, consulte [Barra de progresso](/pt-br/components/feedback/progress-bar/).

## Exemplo

:::example {id="smart-components/progress-bar/overview" label="Carregamento e conclusão"}
:::

## Marcação

A polos precisa de valor e nome disponível:

```html
<sf-progress-bar label="Envio de arquivos" value="40"></sf-progress-bar>
```

`value` representa a porcentagem concluída entre `0` e `100`. Valores fora do intervalo ficam no limite mais próximo. `label` dá nome à operação. `value-text` substitui o número por uma descrição.

## Variantes

### Status

`status` • padrão vazio • [referência](#atributos)

Sem `status`, a barra usa a cor principal do tema. `status` aceita os status `neutral` (cinza, como o ponto e o selo), `info`, `success`, `warning` e `error`. Cabe à aplicação indicar erro ou conclusão. Para medidas com limites, `warning-at` e `error-at` definem os patamares que mudam o status. Consulte [Volume](#volume).

:::example {id="smart-components/progress-bar/status" label="Status da barra"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` define a espessura: 4 px para `1/3` e `1/2`, 8 px para `1` (padrão) e `2`, e 12 px para `3`. As extremidades são arredondadas, e a espessura é a mesma no celular.

:::example {id="smart-components/progress-bar/sizes" label="Espessura da barra"}
:::

### Posição do valor

`text-position` • padrão `none` • [referência](#atributos)

`text-position` controla a exibição do valor. Com `top`, o rótulo e o valor aparecem acima da barra, em extremidades opostas. Com `inline-end`, o valor fica no fim da linha da barra. O padrão `none` oculta o número.

:::example {id="smart-components/progress-bar/text-position" label="Número ao lado da barra"}
:::

### Volume

`meter`, `warning-at`, `error-at` • [referência](#atributos)

Com `meter`, a barra representa uma quantidade dentro de limites, como espaço em disco ou cota usada. O leitor de tela a identifica como medida. `warning-at` e `error-at` definem os limites em porcentagem: no exemplo, 80% gera advertência e 95% indica erro. Se `status` também estiver definido, prevalece o estado mais grave.

:::example {id="smart-components/progress-bar/meter" label="Espaço ocupado"}
:::

## Estados

### Volume de trabalho desconhecido

`indeterminate` • [referência](#atributos)

`indeterminate` indica uma operação com volume desconhecido. Um segmento percorre a trilha e nenhum valor numérico é anunciado. Quando o volume se torna conhecido, remova o atributo para a mesma barra passar a exibir o progresso.

:::example {id="smart-components/progress-bar/indeterminate" label="Volume de trabalho desconhecido"}
:::

### Pausa

`paused` • [referência](#atributos)

`paused` indica uma pausa. A barra usa a cor de advertência e o leitor de tela anuncia, por exemplo, “35%, em pausa”.

:::example {id="smart-components/progress-bar/states" label="Pausa"}
:::

## Comportamento

### Atualização por código

Atualize `value` conforme a tarefa avança. O componente atualiza a barra e `aria-valuenow` sem renderizá-la novamente. Se souber quanto foi feito e qual é o total, use `chunk({done, total})` para exibir `done` de `total` em porcentagem. O padrão de `total` é 100. Leia o valor atual em `value`.

```js
const progress = document.querySelector('sf-progress-bar');
upload.addEventListener('progress', (event) => {
  progress.chunk({done: event.loaded, total: event.total});
});
upload.addEventListener('load', () => {
  progress.setAttribute('status', 'success');
  progress.setAttribute('value-text', 'Arquivos enviados');
});
```

A transferência simulada dispara `progress` e `load` como uma transferência real. A barra recebe os valores por `chunk()`.

:::example {id="smart-components/progress-bar/upload" label="Progresso do carregamento" preview=sandbox}
:::

## Acessibilidade

- Com `meter`, o componente tem a função `role="meter"` e é anunciado como uma medida.
- A barra usa `role="progressbar"` com `aria-valuemin="0"`, `aria-valuemax="100"` e o valor atual em `aria-valuenow`. Descreva a operação em `label` para que o leitor de tela anuncie mais que um número.
- `value-text` substitui o número por texto, por exemplo, “3 de 5 arquivos enviados” ou “Verificação concluída”.
- A barra não recebe foco. Leitores de tela não anunciam cada atualização. Informe conclusão ou erro em uma mensagem separada com `role="status"` ou [Aviso](/pt-br/smart/feedback/alert/).
- Mantenha `aria-busy="true"` na região que aguarda os dados até a conclusão da operação.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `value` | número | `0` | de 0; até 100; modelo `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `text-position` | texto | `none` | `none`, `top`, `inline-end` | Posição da porcentagem. top coloca o rótulo e o valor acima da barra, em extremidades opostas. inline-end põe o valor no fim da linha. none oculta o valor. Até 2027-01-01, bottom e right continuam aceitos como aliases de top e inline-end. |
| `status` | texto | vazio | vazio, `neutral`, `info`, `success`, `warning`, `error` | Informa o status. O padrão vazio usa primary do tema. neutral usa cinza, como sf-dot e sf-badge. info, success, warning e error usam suas cores semânticas. O valor anterior primary equivale ao padrão. Com warning-at ou error-at, a barra usa o estado mais grave entre o status explícito e o limite atingido. |
| `warning-at` | número | — | de 0 a 100 | Porcentagem a partir da qual a barra indica uma advertência. Por exemplo, um disco 83% cheio supera o limite `warning-at="80"`. Sem o atributo, não há limite. |
| `error-at` | número | — | de 0 a 100 | Limite em porcentagem: a partir desse valor, a faixa torna-se um erro. Se definidos ambos os limites, este é o maior `warning-at`. Sem o atributo de limite, não há. |
| `indeterminate` | booleano | não | — | O trabalho está em andamento, mas o seu tamanho ainda é desconhecido: o segmento de preenchimento avança pela trajetória, o valor não é lido (`aria-valuenow` não é colocado). A página retira o atributo quando o tamanho se torna conhecido, e a mesma faixa é preenchida com o valor, apenas uma vez. Em caso de restrição de movimento, o segmento permanece em repouso. |
| `paused` | booleano | não | — | Trabalho em pausa: barra — aviso (se o estado ou limite não indicarem "erro"), e o leitor de tela ouve: o texto do valor é lido como "35 %, em pausa", se a página não fornecer `value-text` (C34). A página coloca isso no local onde o trabalho realmente foi interrompido. |
| `meter` | booleano | não | — | Indica uma quantidade com limites conhecidos, por exemplo, cota usada ou espaço ocupado no disco. Usa a função meter em vez de progressbar. Uma medida sempre tem valor e não admite estado indeterminado. A aparência é a mesma. |
| `inline` | booleano | não | — | Visualização do contador no final da linha (C203, 2026-11-15): linha de configurações, célula da tabela, fim da linha da lista. A pista tem sua própria largura, 64 (outra é definida pelo `--sf-progress-bar-track-size`), o número não ocupa espaço; a espessura é de 4 em qualquer tamanho, densidade e largura; o número está antes da pista, sempre visível, «72 %», e no limite pega a cor do estado. `text-position` não funciona. Use com `meter`; as linhas ocupam toda a largura conforme C131. |
| `label` | texto | vazio | — | — |
| `value-text` | texto | vazio | — | — |
| `aria-label` | texto | vazio | — | — |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `chunk(args: object)` | objeto | Ação chunk. |
| `getProgress()` | número | Retorna o atributo value como número (0, se o atributo não existir); o valor não está limitado. |
| `setProgress(nextValue: number\|string)` | objeto | Define o atributo value; null ou undefined; remove-o. |
| `setTextPosition(nextValue: string)` | objeto | Define text-position. Passe null ou undefined para remover o atributo. |

### Eventos

O componente usa os eventos comuns do elemento base. Consulte [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-progress-bar>`, contrato `smart.progress-bar`, versão `1.5.7` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É lido como um indicador de progresso; precisa de rótulo ou `aria-label`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-bar` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-bar` |

## Veja também

- [Barra de progresso](/pt-br/components/feedback/progress-bar/) — barra de progresso nos classes.
- [Escala de progresso](/pt-br/smart/feedback/progress-scale/) — o processo avança em dez etapas.
- [Indicador de carregamento](/pt-br/smart/feedback/spinner/) — espera sem fração conhecida.
- Exemplos de uso: [“Os primeiros passos”](/pt-br/recipes/progress/onboarding-checklist/)
