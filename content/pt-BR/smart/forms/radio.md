---
title: "Botões de opção"
description: "Permita escolher uma única opção em um grupo visível e envie o valor selecionado com o formulário."
---

# Botões de opção

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

Os botões de opção permitem escolher uma alternativa entre opções mutuamente exclusivas que aparecem juntas. Para opções independentes, use [Caixa de seleção](/pt-br/smart/forms/checkbox/). Para listas longas, use [Menu suspenso](/pt-br/smart/navigation/dropdown/).

Consulte a versão em classes em [Botões de opção](/pt-br/components/forms/radio/). `<sf-radio>` monta a marcação do botão de opção a partir dos atributos.

## Exemplo

:::example {id="smart-components/radio/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

À radiobutton precisam de um nome genérico para o grupo, um valor próprio e um rótulo:

```html
<sf-radio name="publish" value="now" label="Agora"></sf-radio>
```

`label` — rótulo visível do tipo; um clique no texto também seleciona o tipo. Em vez das linhas `label` e `description` é possível transmitir a marcação para os slots correspondentes.

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` seleciona o tamanho na escala: `1/2`, `1` ou `2`.

:::example {id="smart-components/radio/sizes" label="Tamanhos dos botões de opção"}
:::

### Estrutura

`description`, `help` • [Referência](#atributos)

`description` — explicação com o nome. `help` coloca após o nome o sinal «?» com explicação, que não é exibida para todos: ela se abre ao ser clicada, e o sinal é chamado pela legenda («Mais detalhes: …»).

:::example {id="smart-components/radio/composition" label="Nome, descrição e botão de ajuda"}
:::

## Estados

### Selecionada

`checked`, `name` • [Referência](#atributos)

`checked` marca a opção; a seleção de uma radiocópia remove a seleção das demais do mesmo grupo `name`. O atributo `checked` é atualizado conforme a escolha de todas as radiocópias do grupo.

:::example {id="smart-components/radio/state-checked" label="Opção selecionada e não selecionada"}
:::

### Desabilitada

`disabled` • [Referência](#atributos)

`disabled` desabilita a opção.

:::example {id="smart-components/radio/state-disabled" label="Botões de opção desabilitados"}
:::

### Erro

`invalid` • [Referência](#atributos)

`invalid` exibe um estado inválido apenas com a cor e define `aria-invalid` na tecla de rádio interna. Coloque o texto de erro ao lado do grupo.

:::example {id="smart-components/radio/state-error" label="Grupo com erro"}
:::

## Comportamento

### Grupo e valor

Botões com o mesmo `name` no mesmo formulário formam um grupo. Selecionar uma opção desmarca as demais. `value` identifica a opção no código. O formulário envia o valor da opção marcada. Sem `value`, envia `on`, como o controle nativo. Use um nome comum para as opções de cada pergunta e um nome diferente para cada grupo.

Coloque a grupo em `<fieldset>`: a pergunta geral é escrita em `<legend>`, e não é repetida no nome de cada alternativa. Marque antecipadamente o atributo `checked` um alternativa, se a pergunta tiver uma resposta razoável por padrão.

### Valor no formulário

Dentro do `<sf-radio>` está um `<input type="radio">` comum, portanto, a opção marcada é enviada para o `FormData` e para o envio do formulário. O reset do formulário retorna a marcação definida na estrutura.

### Seleção por código e evento

A escolha do usuário envia um evento nativo `change` da tecla de rádio interna; ele surge através de `<sf-radio>`, `detail`, ele não tem. Escute-o em `<fieldset>` ou na forma e leia `event.target.value`.

`setChecked(true)` marca a opção do código, `setDisabled()` a desativa; o evento `change` não é enviado.

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

No exemplo «De acordo com o cronograma» exibe um campo de data. O botão dentro do grupo marca o rascunho com o código: `change` nesse caso, não há, e o campo oculta a própria página.

:::example {id="smart-components/radio/schedule" label="Campo conforme a seleção" preview=sandbox log="change" log_open=false}
:::

## Acessibilidade

- Cada botão de opção precisa de um rótulo visível em `label`. O componente não oferece um `aria-label` separado.
- Para dar nome ao grupo, use `<legend>` dentro de `<fieldset>`.
- Grupo — uma parada `Tab`: o foco vai para a opção marcada ou, se nenhuma estiver marcada, para a primeira. Setas passam entre as opções e as selecionam imediatamente, `Space` marca a opção em foco.
- O estado de erro é indicado visualmente pela cor. Associe a mensagem de erro ao grupo por `aria-describedby`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/2`, `1`, `2` | Tamanho do botão de opção. Números maiores ampliam o controle. |
| `label` | texto | vazio | — | — |
| `description` | texto | vazio | — | — |
| `help` | texto | vazio | — | Explicação acessada pelo botão de interrogação (sf-help-mark) após a última palavra do rótulo, com espaçamento --sf-space-1/4. Se o rótulo quebrar, o botão fica na última linha. Acioná-lo abre a explicação sem alterar o controle. O slot help aceita um sf-help-mark personalizado. |
| `position` | texto | `start` | `start`, `end` | Posição lógica do indicador em relação ao texto, como em sf-checkbox (C251). `end` o coloca depois da coluna de texto, no fim da linha. O posicionamento acompanha a direção do documento. |
| `disabled` | booleano | não | — | — |
| `name` | texto | vazio | — | — |
| `value` | texto | `on` | — | Valor enviado pela opção marcada. Sem valor explícito, envia "on", como o botão de opção nativo. |
| `invalid` | booleano | não | — | Estado exibido do erro: tipo de erro e `aria-invalid` no campo de entrada original. |
| `checked` | booleano | não | — | — |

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
| `getInputElement()` | objeto ou vazio | Retorna a radiobutton dentro do elemento ou `null`, enquanto ela não for desenhada. |
| `setChecked(nextValue?: boolean)` | objeto | Define a propriedade e o estado checked do input interno sem disparar change. |
| `setDisabled(nextValue?: boolean)` | objeto | Define ou remove disabled no rótulo e no input. interno |
| `setState(nextState: object)` | objeto | Define `checked` e `disabled`. Marcar a opção desmarca as demais do grupo. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `change` no botão de opção. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusin` no elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusout` no elemento. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `null` | A seleção mudou. Registre um ouvinte para esse evento. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-radio>`, contrato `smart.radio`, versão `1.4.6` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como botão de opção. Forneça um rótulo ou `aria-label`. Use `Tab`, as setas e `Espaço`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/radio` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-radio` |

## Veja também

- [Caixa de seleção](/pt-br/smart/forms/checkbox/) permite marcar opções independentes.
- [Menu suspenso](/pt-br/smart/navigation/dropdown/) permite escolher uma opção em uma lista longa.
- [Botões de opção](/pt-br/components/forms/radio/) apresenta o botão de opção em HTML estático.
- Receitas: [Filtros em cortinas](/pt-br/recipes/find/filter-drawer/), [“Fórma de configuração”](/pt-br/recipes/edit/settings-form/)
