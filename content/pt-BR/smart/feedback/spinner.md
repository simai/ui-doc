---
title: "Indicador de carregamento"
description: "Um arco giratório com um rótulo indica que há uma operação em andamento e que o tempo de espera é desconhecido."
---

# Indicador de carregamento

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

O indicador giratório sinaliza que há trabalho em andamento, como uma requisição ao servidor ou a preparação de um relatório, sem prever a duração. Quando a fração concluída for conhecida, use [Barra de progresso](/pt-br/smart/feedback/progress-bar/). Se já souber como o conteúdo será disposto, use [Esqueleto de carregamento](/pt-br/smart/feedback/skeleton/). Os componentes [Botões](/pt-br/smart/actions/buttons/#carregamento) e [Botões com ícones](/pt-br/smart/actions/icon-buttons/#carregamento) também usam esse indicador no estado `loading`.

Para usar as mesmas classes diretamente em HTML estático, sem JavaScript, consulte [Indicador giratório](/pt-br/components/feedback/spinner/).

## Exemplo

:::example {id="smart-components/spinner/overview" label="Indicador com rótulo"}
:::

## Marcação

O spinneiro de espera precisa de `infinite` e rótulo:

```html
<sf-spinner infinite label="Atualizando a lista"></sf-spinner>
```

Use `infinite` para qualquer espera de comprimento desconhecido: com ele, a animação repete enquanto o spinneir estiver visível na página. Sem ele, a animação realiza um ciclo e para.

`label` — rótulo visível abaixo da imagem: o que exatamente está acontecendo, «Atualizando a lista». Sem `label`, rótulo — «Carregando…» na página russa e «Loading…» nas demais; valor vazio também é substituído por esse rótulo, portanto o spinner `<sf-spinner>` sempre tem rótulo.

O tipo de spinner é um único — uma arco de comprimento constante, cerca de um terço de um círculo, que gira uniformemente, um giro por segundo. Os valores antigos `kind` ( `breathing`, `comet`, `dots`), os atributos dos pontos `dots`, `filled`, `direction` e `data-sf-spinner` na página funcionam até 1 de janeiro de 2027 e desenham a mesma arco; na nova estrutura eles não são mencionados. A tela de carregamento com o logotipo SIMAI, exibida pelo Framework ao carregar a página, não é um spinner. A documentação sobre as classes — na página [Indicador de carregamento](/pt-br/components/feedback/spinner/#marcação).

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` — etapa da escada geral com dimensões: `1/3`, `1/2`, `1` (padrão), `2` ou `3`. Em cada etapa, o diâmetro do spinner é igual à icona `sf-button` do mesmo tamanho, e a espessura da linha é igual à espessura da linha dessa icona, portanto, o spinner aparece ao lado do botão ou no lugar da sua icona sem necessidade de ajuste.

| `size` | Diâmetro no ecrã estreito | O diâmetro no ecrã é maior que 60rem |
| :--- | :--- | :--- |
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Pegue a etapa do elemento, ao lado do qual está o spinner; para esperar a área inteira são adequados `2` e `3`.

:::example {id="smart-components/spinner/sizes" label="Tamanho"}
:::

### Seletor de cores

Um spinner é desenhado com uma cor suave do local — `on-surface-variant`, mais escuro que o texto ao lado; a legenda abaixo dele tem a mesma cor. A cor do texto no seu antecessor não muda. O spinner dentro de um botão, um botão com ícone, um badge ou de uma janela modal herda a cor desse elemento. Outra cor é definida pela utilidade de cores no elemento desenhado (`root-class="color-primary"`) ou pela variável `--sf-spinner-color` em `<sf-spinner>` ou no seu antecessor. Na placa colorida, defina a cor do seu texto, por exemplo, `root-class="color-on-primary"`: a arco cinza nela não é visível.

:::example {id="smart-components/spinner/color" label="Cor do indicador"}
:::

### Rótulo exclusivo para leitores de tela

`label-hidden` • [referência](#atributos)

`label-hidden` oculta a "subscrição" na tela, mas mantém o nome como atributo do indicador: o leitor de tela diz "Carregando os pedidos", e na página aparece apenas um círculo. Pegue-o no local onde já está escrito que está sendo carregado — na própria botão, na linha da tabela.

:::example {id="smart-components/spinner/label-hidden" label="Rótulo visível ou oculto"}
:::

## Comportamento

### Atraso na exibição

`delay` • padrão `1000` • [referência](#atributos)

O spinner aparece não imediatamente, mas após `delay` milissegundos, por padrão após 1 segundo: um tempo de espera mais curto não exibe nada, e uma resposta rápida não faz o indicador piscar. `delay="0"` exibe-o imediatamente. Clique em "Carregar" — o spinner da esquerda aparecerá após 1 segundo, o da direita — imediatamente.

:::example {id="smart-components/spinner/delay" label="Atraso na exibição"}
:::

### Criação por código

Spinners para área de espera são criados a partir do código e removidos quando os dados chegarem:

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: 'Preparando o relatório',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

Clique em "Preparar relatório": a área recebe `aria-busy="true"`, o spinner com `announce` recebe `role="status"`, e o leitor de tela anuncia uma vez "Preparando o relatório". O registro mostra o papel e o rótulo; após três segundos, o relatório ocupa o lugar do spinner.

:::example {id="smart-components/spinner/announce" label="Anúncio de espera" preview=sandbox log_console=true log_open=false}
:::

## Acessibilidade

- A "subscrição" é lida como texto normal. Para que o leitor de tela anuncie a "subscrição" ao aparecer o spin, defina `announce`: o elemento receberá `role="status"` e `aria-live="polite"`. Anuncie uma espera para a área, e não cada spin no lista.
- As áreas que esperam dados, defina `aria-busy="true"` e remova o atributo quando a carga terminar; remova o spinners após isso.
- O spinner não recebe o foco. Não coloque-o no lugar do botão durante a requisição: desative o botão e exiba o spinner ao lado ou dentro dele.
- Na configuração sistemática da redução do movimento, nada gira e não há arcos: toda a circunferência está pintada da cor do spinner em 32 %, para que o arco estático não seja lido como uma parte concluída.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho: em cada nível, o indicador corresponde ao ícone do botão de mesmo tamanho e pode ocupar o seu lugar. |
| `label` | texto | — | — | Vazio — texto da página (em inglês «Loading…»). |
| `delay` | inteiro | `1000` | a partir de 0 | Tempo de espera em milissegundos antes de exibir o indicador. Operações mais curtas não chegam a mostrá-lo. Use 0 para exibição imediata. O valor é gravado em data-delay. Quando omitido, os estilos aplicam o padrão de um segundo. |
| `label-hidden` | booleano | não | — | Oculta o rótulo na tela, mas o conserva como nome acessível do indicador e texto do anúncio com announce. Só o anel fica visível. label="" remove o texto de ambos. |
| `kind` | texto | vazio | vazio, `arc` | Um tipo — arco. breathing, comet e dots — valores antigos até 2027-01-01 e desenham um arco; da mesma forma, data-sf-spinner das páginas. |
| `infinite` | booleano | não | — | — |
| `announce` | booleano | não | — | — |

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
| `refreshSpinner()` | objeto | Recria a anexação da raiz do indicador de carregamento com base na sua configuração atual; antes da anexação, nada é feito. |
| `getSpinnerRoot()` | objeto ou vazio | Retorna a raiz interna do indicador (.sf-loader-container) ou null antes da renderização. |

### Eventos

O componente usa os eventos comuns do elemento base. Consulte [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-spinner>`, contrato `smart.spinner`, versão `1.5.4` |
| Distribuição | versão `ui-87018fb0417e` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como uma string de estado; recomendável a presença de uma sublinha ou `aria-label`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| Regra das classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## Veja também

- [Indicador giratório](/pt-br/components/feedback/spinner/) — spinne no classes.
- [Barra de progresso](/pt-br/smart/feedback/progress-bar/) — andamento do processo com uma parte conhecida.
- [Esqueleto de carregamento](/pt-br/smart/feedback/skeleton/) — local do conteúdo futuro.
- Exemplos de uso: [“Primeira Página”](/pt-br/recipes/progress/first-paint/)
