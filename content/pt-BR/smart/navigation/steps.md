---
title: "Etapas"
description: "Mostre as etapas de um processo em sequência e indique quais foram concluídas, qual está em andamento e onde ocorreu um erro."
---

# Etapas

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

Use as etapas em processos que precisam ser concluídos em ordem, como uma compra, a configuração de domínio ou um assistente de instalação. As etapas concluídas recebem uma marca de seleção, a atual fica em destaque e as próximas aparecem em sequência. Para trabalho executado pelo servidor, use [Indicador de progresso](/pt-br/smart/feedback/progress-run/). Para tarefas que podem ser feitas em qualquer ordem, use uma lista.

Consulte [Etapas baseadas em classes](/pt-br/components/navigation/step/) para conhecer a marcação de base. O componente inteligente a gera a partir da lista de etapas.

## Exemplo

:::example {id="smart-components/steps/overview" label="Resultado" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## Marcação

Forneça os estágios como um array JSON e identifique o estágio atual por número.

```html
<sf-steps aria-label="Etapas do pedido" current="2"
  items='[{"label": "Carrinho"}, {"label": "Entrega"}, {"label": "Pagamento"}, {"label": "Confirmação"}]'></sf-steps>
```

Cada etapa tem a forma `{label, text?, state?, disabled?}`. Use `label` para o nome e `text` para uma linha secundária, como uma data, horário, "opcional" ou uma razão de erro. O índice `current` zero-based marca o passo atual. Etapas anteriores são concluídas e as seguintes são futuras. Defina `current` para o número total de etapas para marcar todas as concluídas. Forneça o array como atributo, através da propriedade `items`, ou em um JSON island renderizado no servidor.

Uma linha conecta os passos. Usa a cor primária até o estágio atual e uma linha cinza fina além dela.

## Variantes

### Layout

`layout` • padrão `auto` • [referência do atributo](#atributos)

- O `row` organiza etapas em uma linha com etiquetas abaixo dos seus marcadores.
- `column` empilha estágios com uma etiqueta e uma segunda linha `text` para cada.
- O `count` exibe uma linha como “Passo 2 de 4 · Entrega” acima de um progress bar para cartões estreitos ou celulares.
- O `auto` (por padrão) mostra uma linha enquanto os estágios se encaixam em uma linha, em seguida, uma coluna. Abaixo de 20 rem ele mostra a contagem.

:::example {id="smart-components/steps/layout" label="Linha, coluna e contagem"}
:::

### Marcador

`marker` • padrão `number` • [referência do atributo](#atributos)

Use o `marker="number"` (por padrão) para as etapas numeradas, uma marca de seleção para as etapas completadas e um ponto de exclamação para erros. Use o `marker="dot"` para um status simples ou cartão compacto. Ambos usam um marcador preenchido para uma etapa completa, um marcador preenchido com um anel para a etapa atual e um marcador vazio para uma próxima etapa.

:::example {id="smart-components/steps/marker" label="Números e pontos"}
:::

### Tamanho

`size` • padrão `1` • [referência do atributo](#atributos)

Use o `size` de `1` (por padrão) ou o `1/2` para cartões compactos e painéis. O marcador corresponde à altura da linha nesse tamanho, 24 ou 20 pixels, respectivamente.

:::example {id="smart-components/steps/sizes" label="Dois tamanhos"}
:::

## Estados

### Posição do passo

`current` • padrão `0` • [referência do atributo](#atributos)

Por padrão, a posição determina o estado. Um passo antes do atual está completo, o passo atual está marcado como tal, e os passos posteriores estão próximos.

:::example {id="smart-components/steps/current" label="Primeira etapa e todas as etapas concluídas"}
:::

### Estado do passo explícito

`items` • [referência do atributo](#atributos)

Use o `state` no item para sobrepor o seu estado posicional. Escolha o `done`, `skipped`, `running`, `error` ou `ahead` para um passo antes do atual que permanece incompleto. Descreva um erro na segunda linha com o `text`.

:::example {id="smart-components/steps/error" label="Etapas com falha, ignoradas e em andamento"}
:::

### Desativado

`items` • [referência do atributo](#atributos)

Defina o `disabled: true` para evitar a ativação de um passo mesmo quando a navegação estiver ativada.

:::example {id="smart-components/steps/disabled" label="Etapa desativada"}
:::

## Comportamento

### Navegação de passos

`navigation` • vazio por padrão • [referência do atributo](#atributos)

Sem o `navigation`, os passos formam uma lista passiva. A página avança o processo usando os seus próprios botões Atrás e Próximo. Com o `navigation="visited"`, cada passo anterior torna-se um botão, seja completado, pulado ou falhado. Com o `navigation="free"`, cada passo disponível pode ser ativado. O passo atual nunca é um botão.

Quando a pessoa seleciona uma etapa, ela passa a ser a etapa atual e o evento `sf-steps-change` se propaga pelo DOM. Os índices `detail.previous` e `detail.current` começam em zero. `detail.item` contém a etapa selecionada e `detail.items` contém todas as etapas. Uma chamada a `goToStep(index)` pelo código não dispara esse evento. Se o método retornar `outcome: "applied"`, exiba o painel da etapa atual.

:::example {id="smart-components/steps/navigation" label="Retorno a uma etapa anterior" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## Acessibilidade

- Dê um nome de grupo acessível ao `<sf-steps>` com o `aria-label`. Por padrão, ele usa o nome localizado “Steps”.
- O passo atual tem o `aria-current="step"`. Os leitores de tela anunciam cada etiqueta com seu estado: completado, atual, próximo, erro, pulado ou executado. Estes termos seguem o idioma da página. Sobrepasse-os com o `completed-label`, `current-label` e os outros atributos na referência.
- Com o `navigation`, um passo para o qual o usuário pode retornar é um botão nativo. O `Tab` o concentra e o `Enter` ou `Space` o ativa.
- Marcadores e linhas de conexão estão ocultos da tecnologia assistiva. O texto comunica o estado independentemente da cor.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1`, `1/2` | Nível da escala. Use 1 ou, em cartões e painéis compactos, 1/2. A altura do marcador acompanha a linha de texto do nível escolhido (24 px no tamanho 1 e 20 px no tamanho 1/2 no desktop). |
| `marker` | string | `number` | `number`, `dot` | O que marca um passo: seu número (um sinal de verificação quando concluído, "!" em caso de erro), ou um ponto para status passivo e cartões densos. As mesmas três formas, independentemente: preenchido (concluído), preenchido com uma corrente em anel, vazio (à frente). |
| `layout` | string | `auto` | `auto`, `row`, `column`, `count` | Em modo automático, os estágios formam uma linha se caberem em uma única linha e uma coluna com rótulos de duas linhas caso contrário. Abaixo de 30rem de largura da lista, o CSS muda para coluna antes que o script meça a lista (1.5.0). Abaixo de 20rem, exibe uma contagem de "Passo N de M · rótulo" acima do sf-progress-bar. Modos explícitos mantêm o layout escolhido. Uma linha exageradamente grande em modo explícito rola internamente. |
| `navigation` | string | vazio | vazio, `visited`, `free` | O vazio torna a lista passiva. Com visitada, um passo anterior, completado, pulado ou falhado se torna um botão de navegação. Com livre, cada passo habilitado pode ser selecionado. Como com o sf-wizard, o passo atual nunca é um botão. |
| `error-step` | inteiro | — | a partir de 0 | A primeira forma de marcar um passo falhou (`sf-steps` 1.3 e antes): leia até o 2027-01-01 e anote no `SF.deprecations.` Hoje um item diz "erro" de estado. |
| `completed-label` | string | — | — | A palavra que um leitor de tela ouve após a etiqueta de um passo feito. Vazio: o texto da língua da página ("Completado" em inglês). |
| `current-label` | string | — | — | A palavra que um leitor de tela ouve após a etiqueta de um passo atual. Vazio: o texto da língua da página ("Atual" em inglês). |
| `ahead-label` | string | — | — | A palavra que um leitor de tela ouve após a etiqueta do passo ainda não iniciado. Vazio: o texto da língua da página ("Atuando" em inglês). |
| `error-label` | string | — | — | A palavra que um leitor de tela ouve após a etiqueta de um passo falhado. Vazio: o texto da língua da página ("Erro" em inglês). |
| `skipped-label` | string | — | — | A palavra que um leitor de tela ouve após a etiqueta de um passo pulado. Vazio: o texto da língua da página ("Passou" em inglês). |
| `running-label` | string | — | — | A palavra que um leitor de tela ouve após a etiqueta de um passo em execução. Vazio: o texto da língua da página ("Em andamento" em inglês). |
| `count-label` | string | — | — | A posição da linha de contagem, {n} e {count} foi preenchida. Vazio: o texto da língua da página ("Passo {n} de {count}" em inglês). |
| `current` | inteiro | `0` | a partir de 0 | O passo atual, a partir de 0. Igual ao número de passos: todos estão feitos e nenhum está atual. |
| `aria-label` | string | vazio | — | Vazio: o texto da língua da página ("Pasos" em inglês). |
| `items` | array | `[]` | — | Etapas em ordem, no formato JSON `{label, text?, state?, disabled?}`. O campo `text` fornece a segunda linha da coluna, por exemplo, uma data, um horário, “opcional” ou a causa de um erro. Defina `state` como `done`, `skipped`, `running` ou `error`. Use `ahead` para uma etapa anterior à atual que ainda não foi concluída. Sem `state`, a posição determina o estado: `done` antes da etapa atual, `current` na etapa atual e `ahead` depois dela. Os nomes antigos `completed` e `default` equivalem a `done` e `ahead` e são aceitos até 2027-01-01. |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `goToStep(args: object\|number)` | objeto | Move corrente para o passo no índice, apertado na lista; recusar um passo desativado ou o passo atual. Ele move o que quer que a navegação diga (navegação é o que uma pessoa pode pressionar). Não envia `sf-steps-change`: é a imprensa de uma pessoa. |
| `setState(nextState: object)` | objeto | Escreve cada tecla como seu atributo kebab- case; um array ( itens) é escrito como JSON. false, null, indefinido ou vazio remove o atributo, true define-o vazio. |
| `onStepChange(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte para o `sf-steps-change`; o manipulador é chamado com (corrente, detalhe, evento). Ignora um manipulador não funcional. |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-steps>`, contrato `smart.steps` versão `1.5.1` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como uma lista. Forneça um rótulo ou `aria-label`. Suporta `Tab`, `Enter` e `Space`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/steps` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-steps` |

## Veja também

- [Etapas baseadas em classes](/pt-br/components/navigation/step/) — etapas em HTML estático.
- O [Trilha de navegação](/pt-br/smart/navigation/breadcrumbs/) mostra um caminho através da hierarquia da página.
- O [Abas](/pt-br/smart/navigation/tabs/) mostra painéis que podem ser visitados em qualquer ordem.
- Receitas: [Confirmar](/pt-br/recipes/edit/checkout/), [Estado da ordem ou solicitação](/pt-br/recipes/progress/order-status/)
