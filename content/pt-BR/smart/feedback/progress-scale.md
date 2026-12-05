---
title: "Escala de progresso"
description: "Mostre o progresso em uma escala segmentada. Use dez segmentos para porcentagens e de dois a dez para níveis."
---

# Escala de progresso

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

A escala representa o progresso com dez segmentos ou, com `steps`, um nível entre 2 e 10 segmentos. Use-a para mostrar o preenchimento de um perfil, as etapas de preparação ou o espaço ocupado, quando a porcentagem exata for dispensável. Para acompanhar uma transferência contínua, use [Barra de progresso](/pt-br/smart/feedback/progress-bar/).

Para usar as mesmas classes diretamente em HTML estático, sem JavaScript, consulte [Escala de progresso](/pt-br/components/feedback/progress-scale/).

## Exemplo

:::example {id="smart-components/progress-scale/overview" label="Perfil e espaço em disco"}
:::

## Marcação

Na escala são necessários o valor e o nome disponível:

```html
<sf-progress-scale label="Preenchimento do perfil" value="40"></sf-progress-scale>
```

`value` — porcentagem do trabalho concluído, de `0` até `100`; valores fora do intervalo são ajustados às bordas. A escala preenche as divisões arredondadas para baixo até o múltiplo de dez: com `41`, preenche-se quatro divisões de dez, a quinta — apenas com `50`. O valor exato permanece na etiqueta e em `aria-valuenow`.

## Variantes

### Rótulo do valor

`show-text` • [referência](#atributos)

`show-text` (padrão ligado) exibe o valor em porcentagem; `show-text="false"` deixa uma única escala.

:::example {id="smart-components/progress-scale/show-text" label="Com e sem rótulo"}
:::

### Status

`status` • [referência](#atributos)

`status` informa o significado do dicionário geral: `neutral` (cinza), `info`, `success`, `warning`, `error`. Sem estado de divisão da cor principal do tema. Os limiares `warning-at` e `error-at` em porcentagem definem a escala de aviso ou erro quando o valor atinge esses pontos: `warning-at="80"` no disco ocupado em 83 %. O limiar é definido pelo aplicativo, o componente apenas realiza a comparação.

:::example {id="smart-components/progress-scale/status" label="Status da escala"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` — etapa `1/3`, `1/2`, `1`, `2` ou `3`.

:::example {id="smart-components/progress-scale/sizes" label="Tamanhos da escala"}
:::

### Em uma linha de texto

`line` • [referência](#atributos)

Na célula da tabela ou no grupo de campos, defina `line` ( `1/2`, `1`, `2`): a escala e o valor serão exibidos em uma única linha de texto desse tamanho da forma.

:::example {id="smart-components/progress-scale/line" label="Em uma linha de texto"}
:::

### Nível

`steps` • [referência](#atributos)

`steps` define de 2 a 10 segmentos para representar um nível. Com `steps="5"` e `value="80"`, quatro segmentos ficam preenchidos e o valor no fim da linha é “4 de 5”, anunciado da mesma forma pelo leitor de tela. O número de segmentos preenchidos é arredondado para baixo. `value-text` substitui o valor por texto, por exemplo, “Boa” para a força da senha.

:::example {id="smart-components/progress-scale/level" label="Nível em uma escala de cinco segmentos"}
:::

## Comportamento

### Atualização por código

Mude `value`: a escala atualiza sem recarregamento. O valor atual é lido de `value`.

:::example {id="smart-components/progress-scale/steps" label="Etapas do perfil" preview=sandbox}
:::

## Acessibilidade

- Escala — `role="progressbar"` com valores de `0` até `100`. Defina `label` — nome disponível: o que a escala mede.
- `value-text` substitui o número por palavras, se o percentual não for informativo: «Ocupado 90%, restam 2 GB».
- A cor do estado não deve ser o único sinal: avisos devem ser indicados no `value-text` ou no texto ao lado.
- A escala não recebe foco e não anuncia mudanças sozinha. Sobre uma mudança importante — por exemplo, sobre o preenchimento até o final — informe com um texto separado usando `role="status"`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | — |
| `line` | texto | vazio | vazio, `1/2`, `1`, `2` | A altura em linha de texto desse tamanho — para a célula da tabela ou para a linha de campos, para que a linha não fique acima. |
| `value` | número | `0` | de 0; até 100; modelo `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | — |
| `steps` | número | — | de 2; até 10 | Nível em uma escala de N segmentos (C185 (5)). Use de 2 a 10 segmentos. O preenchimento é arredondado para baixo: 80% de cinco segmentos preenche quatro. Por padrão, há dez segmentos e uma porcentagem abaixo da trilha. Quando se define o número de segmentos, o fim da linha mostra “4 de 5” ou o texto de `value-text`, e `aria-valuemax` e `aria-valuenow` passam a contar segmentos. |
| `show-text` | booleano | sim | — | — |
| `status` | texto | vazio | vazio, `neutral`, `info`, `success`, `warning`, `error` | Informa o status. O padrão vazio usa primary do tema. neutral usa cinza, como sf-dot e sf-badge. info, success, warning e error usam suas cores semânticas. O valor anterior primary equivale ao padrão. Com warning-at ou error-at, a escala usa o estado mais grave entre o status explícito e o limite atingido. |
| `warning-at` | número | — | de 0 a 100 | Porcentagem a partir da qual o componente indica uma advertência. Por exemplo, um disco 83% cheio supera warning-at de 80. A página define o limite e o componente compara os valores. Sem o atributo, não há limite. |
| `error-at` | número | — | de 0 a 100 | Porcentagem a partir da qual o componente indica um erro. Por exemplo, um disco 83% cheio supera error-at de 80. A página define o limite e o componente compara os valores. Sem o atributo, não há limite. Se ambos os limites forem definidos, este deve ser maior que warning-at. |
| `meter` | booleano | não | — | Indica uma quantidade com limites conhecidos, por exemplo, cota usada ou espaço ocupado no disco. Usa a função meter em vez de progressbar. Uma medida sempre tem valor e não admite estado indeterminado. A aparência é a mesma. |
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
| `getProgress()` | número | Retorna o valor como um número, limitado no intervalo 0..100; um valor não numérico é lido como 0. |
| `setProgress(nextValue: number\|string)` | objeto | Define o atributo value; null ou undefined; remove-o. |

### Eventos

O componente usa os eventos comuns do elemento base. Consulte [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-progress-scale>`, contrato `smart.progress-scale`, versão `1.5.1` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É lido como um indicador de progresso; precisa de rótulo ou `aria-label`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-scale` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-scale` |

## Veja também

- [Escala de progresso](/pt-br/components/feedback/progress-scale/) — escala por classes.
- [Barra de progresso](/pt-br/smart/feedback/progress-bar/) — barra de progresso contínua.
