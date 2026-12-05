---
title: "Anel de progresso"
description: "Mostre a fração concluída em um anel compacto, em um painel, em uma linha ou ao redor de um avatar."
---

# Anel de progresso

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

O anel indica valores de 0 a 100 no espaço de um controle, por exemplo, em uma barra de ferramentas, em uma barra lateral ou ao redor de um avatar. Para uma tarefa longa no corpo da página, use [Barra de progresso](/pt-br/smart/feedback/progress-bar/). Se você só sabe que a operação continua em andamento, use [Indicador de carregamento](/pt-br/smart/feedback/spinner/).

Para usar as mesmas classes diretamente em HTML estático, sem JavaScript, consulte [Anel de progresso](/pt-br/components/feedback/progress-ring/).

## Exemplo

:::example {id="smart-components/progress-ring/overview" label="Envio de arquivos"}
:::

## Marcação

Na marcação — um elemento: `<sf-progress-ring>` com `label` e `value`. O valor e o nome disponível são definidos pela página.

```html
<sf-progress-ring label="Envio de arquivos" value="62"></sf-progress-ring>
```

- `value` — porcentagem, número de 0 até 100; valores fora do intervalo são ajustados às bordas.
- `label` — nome disponível: o que é exatamente executado. Sem ele, o anel nomeia `aria-label` no próprio elemento.
- `value-text` descreve o valor em palavras, por exemplo, “3 de 5 arquivos”. O leitor de tela anuncia esse texto no lugar da porcentagem.
- `show-text` exibe o percentual no meio do anel a partir do tamanho `2`. Para anéis com tamanho `1` e menores, não há percentual no meio: o valor exibe uma dica escura ao passar o mouse («62 %»), enquanto o leitor de tela continua lendo-o a partir de `aria-valuenow` e `aria-valuetext`. O valor de quatro dígitos («100%») usa um nível de texto uma posição menor; na área compacta em tela larga, para o anel de tamanho `2`, ele também passa para a dica.
- O slot `content` ocupa a metade em vez de porcentagem. Seu local é um anel sem linha e espaço, com 2 px de cada lado, portanto a imagem não toca a linha: o avatar é uma degradação menor em relação ao anel (`size="1/2"` no anel `1`, `size="1"` no anel `2`) preenche exatamente a metade.

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` — etapa da escada principal: `1/2`, `1` (padrão) e `2`. Em cada etapa, o anel ocupa o espaço do botão com ícone ou avatar do mesmo tamanho, portanto, fica na mesma linha com eles.

:::example {id="smart-components/progress-ring/sizes" label="Três tamanhos"}
:::

### Status

`status` • padrão `neutral` • [referência](#atributos)

`status` informa o significado do dicionário geral: `neutral` (padrão), `info`, `success`, `warning`, `error`. O anel não exibe o estado a partir do valor: limite «a partir de 80 % — aviso» — é da página, ela mesmo define `status`.

:::example {id="smart-components/progress-ring/statuses" label="Cinco status"}
:::

### Contador e unidade de medida

`meter` • [referência](#atributos)

`meter` diz que o anel mostra o valor dentro dos limites conhecidos — a parte ocupada da cota, e não o progresso da tarefa: o papel passa a ser `meter` em vez de `progressbar`.

:::example {id="smart-components/progress-ring/meter" label="Cota e avatar no centro"}
:::

## Estados

### Valor desconhecido

`indeterminate` • [referência](#atributos)

`indeterminate` indica que a operação está em andamento, mas a parte desconhecida: um arco do carregador gira ao redor do círculo, e o valor não é mencionado.

:::example {id="smart-components/progress-ring/indeterminate" label="Preparação com progresso indeterminado"}
:::

## Comportamento

### Definir o valor por código

Mude o `value` durante a operação — o anel recarregará a preenchimento e atualizará o `aria-valuenow`. A ação `chunk({done, total})` exibe parte do trabalho: o `value` torna-se uma parte do `done` em porcentagem do `total` (`total` por padrão
100) e responde `applied` ou `refused`.

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', 'Arquivos enviados');
```

:::example {id="smart-components/progress-ring/upload" label="Um arquivo por vez" preview=sandbox}
:::

### Anel ao redor de uma imagem

O anel ao redor do avatares mostra a porcentagem e mantém a imagem no lugar: o anel tem função e significado, enquanto o conteúdo do slot fica ao lado dele, por isso a imagem mantém o seu nome. O anel dentro do botão nomeia o botão — dê a ele um nome que inclua o valor.

```html
<button type="button" class="account" aria-label="Anna Kim, 62% do limite utilizado">
  <sf-progress-ring value="62" meter label="Utilizado">
    <sf-avatar slot="content" size="1/2" text="AK"></sf-avatar>
  </sf-progress-ring>
</button>
```

### Sem script

Um anel cujo valor não muda após a carga da página pode ser definido por classes — assim ele é desenhado e o próprio componente antes do lançamento do script. O bloco `sf-progress-ring` com tamanho `sf-progress-ring--size-*` e status `sf-progress-ring--success`, `--warning`, `--error` ou `--info` recebe uma porcentagem na variável `--sf-progress-ring--value` (de 0 a 100). Dentro dele está o `sf-progress-ring-indicator` com função `progressbar` e valor para o leitor de tela e texto opcional `sf-progress-ring-content`, oculto do leitor de tela. O `sf-progress-ring--indeterminate` desenha uma espera sem porcentagem.

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="Envio de arquivos"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

O valor do anel de classe é modificado por si mesmo: a variável e o `aria-valuenow`. Se a parte mudar, use o `<sf-progress-ring>`.

:::example {id="smart-components/progress-ring/static" label="Anel com classes CSS"}
:::

### Aparência

Variáveis abertas: `--sf-progress-ring-size`, `--sf-progress-ring-line-width` (2 px), `--sf-progress-ring-gap` (2 px), `--sf-progress-ring-fill-color`, `--sf-progress-ring-track-color` e `--sf-progress-ring-color` — cor do percentual. Zero — valor permitido da linha e da distância. A preenchimento transita entre os valores de forma suave e permanece imóvel durante a configuração sistemática de redução do movimento, assim como a arco de espera indefinida.

## Acessibilidade

- O anel desempenha o papel `progressbar`, e com `meter` — `meter`, juntamente com `aria-valuemin="0"`, `aria-valuemax="100"` e o atual `aria-valuenow`. Em `indeterminate`, não há valores.
- `label` — nome disponível: o que é executado. `value-text` lê-se em vez de porcentagem.
- O anel não recebe foco e não ouve teclas. Se o anel estiver em um botão, o nome é fornecido pelo botão.
- Ao finalizar ou em erro, informe separadamente — com o texto `role="status"` ou [Aviso](/pt-br/smart/feedback/alert/): o leitor de tela não anuncia cada alteração de valor.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Escada do avatar: em cada degrau, um anel — uma grade sf-avatar do mesmo tamanho: 16 / 24 / 32 / 40 / 48 / 56 px para 1/4…3 em tela larga, 16 / 20 / 28 / 36 / 44 / 52 no telefone, 16 / 20 / 24 / 32 / 40 / 48 em área compacta (1/4 — 16 em qualquer tela). Por isso, o anel pode estar no local do avatar de seu degrau e envolver o avatar no degrau anterior: 1/3 em tela larga, 1/2 no telefone e na área compacta (lá, 1/3 — 20, meio — 12); não há degrau abaixo do 1/4. 3 — e também um círculo de estado vazio da página. Os porcentagens são exibidos a partir de 1. |
| `value` | número | `0` | de 0; até 100; modelo `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | Porcentagens, de 0 até 100; valores fora do intervalo são convertidos para a fronteira. |
| `status` | texto | vazio | vazio, `neutral`, `info`, `success`, `warning`, `error` | Informa o status. O padrão vazio usa primary do tema. neutral usa cinza, como sf-dot e sf-badge. info, success, warning e error usam suas cores semânticas. O valor anterior primary equivale ao padrão. Com warning-at ou error-at, o anel usa o estado mais grave entre o status explícito e o limite atingido. |
| `warning-at` | número | — | de 0 a 100 | Porcentagem a partir da qual o componente indica uma advertência. Por exemplo, um disco 83% cheio supera warning-at de 80. A página define o limite e o componente compara os valores. Sem o atributo, não há limite. |
| `error-at` | número | — | de 0 a 100 | Porcentagem a partir da qual o componente indica um erro. Por exemplo, um disco 83% cheio supera error-at de 80. A página define o limite e o componente compara os valores. Sem o atributo, não há limite. Se ambos os limites forem definidos, este deve ser maior que warning-at. |
| `indeterminate` | booleano | não | — | Valor desconhecido: uma arco percorre o círculo, o número não é exibido. |
| `meter` | booleano | não | — | O anel mostra o valor dentro dos limites conhecidos (a cota ocupada), e não o progresso da tarefa: o papel do `meter` em vez do `progressbar`. |
| `show-text` | booleano | não | — | Exibe a porcentagem no centro a partir do tamanho `2`. Até o tamanho `1`, o valor aparece na dica do anel. O valor “100%” usa texto um nível menor nos tamanhos `2` e `3`. Em uma área compacta de tela larga, o tamanho `2` também mostra o valor na dica, como no tamanho `1`. O conteúdo do slot, quando presente, ocupa o centro. |
| `label` | texto | vazio | — | Nome acessível. Se for omitido, o anel usa `aria-label` no próprio elemento. |
| `value-text` | texto | vazio | — | Descrição do valor, por exemplo, “3 de 5 arquivos”. O leitor de tela a anuncia no lugar da porcentagem. |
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
| `chunk(args: object)` | objeto | Mostra a fração concluída (`chunk {done, total}`). `value` passa a representar `done` de `total` em porcentagem. O padrão de `total` é 100. Aceita `chunk({done, total})` ou `chunk(done, total)`. |

### Eventos

O componente usa os eventos comuns do elemento base. Consulte [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-progress-ring>`, contrato `smart.progress-ring`, versão `1.8.1` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É exibido como uma escala; precisa de rótulo ou `aria-label`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-ring` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-ring` |

## Veja também

- [Barra de progresso](/pt-br/smart/feedback/progress-bar/) — barra para tarefa longa no corpo da página.
- [Escala de progresso](/pt-br/smart/feedback/progress-scale/) — passos grandes em vez de porcentagem.
- [Indicador de carregamento](/pt-br/smart/feedback/spinner/) — quando a proporção é desconhecida e o local para o anel não está disponível.
- Exemplos de uso: [“Conseguir o arquivo com progresso”](/pt-br/recipes/progress/file-upload-progress/)
