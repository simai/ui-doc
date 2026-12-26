---
title: "Caixa de seleção"
description: "Permita marcar uma ou mais opções independentes e envie os valores marcados com o formulário."
---

# Caixa de seleção

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

Cada caixa de seleção pode ser marcada ou desmarcada independentemente das demais. Para selecionar uma única opção de um grupo, use [Botões de opção](/pt-br/smart/forms/radio/). Para uma configuração com efeito imediato, use [Interruptor](/pt-br/smart/forms/switch/).

Veja a versão em classes CSS em [Caixa de seleção](/pt-br/components/forms/checkbox/). O componente `<sf-checkbox>` monta a marcação a partir dos atributos.

## Exemplo

:::example {id="smart-components/checkbox/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

Informe um rótulo para a opção. Para enviá-la com o formulário, defina também nome e valor.

```html
<sf-checkbox name="terms" value="accepted" label="Aceito os termos"></sf-checkbox>
```

`label` é o rótulo visível da opção. Quando não houver rótulo visível, por exemplo, em uma caixa para selecionar uma linha da tabela, defina `aria-label`. Os slots `label` e `description` aceitam marcação no lugar de texto simples.

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` seleciona o tamanho na escala: `1/2`, `1` ou `2`.

:::example {id="smart-components/checkbox/sizes" label="Tamanhos da caixa de seleção"}
:::

### Estrutura

`description`, `help` • [Referência](#atributos)

`description` exibe a descrição abaixo do rótulo. Ambos ficam no mesmo `<label>` da caixa, portanto clicar no texto também muda a seleção. `help` acrescenta um botão de interrogação após o rótulo. Clique para abrir a explicação. O nome do botão inclui o rótulo, por exemplo, “Saiba mais sobre…”.

:::example {id="smart-components/checkbox/composition" label="Nome, descrição e botão de ajuda"}
:::

### Posição do indicador

`position` • padrão `start` • [referência](#atributos)

`position="end"` coloca a caixa depois do texto, no fim da linha. O padrão `start` a coloca no início.

:::example {id="smart-components/checkbox/position" label="Posição do indicador"}
:::

## Estados

### Marcada

`checked`, `indeterminate` • [Referência](#atributos)

`checked` marca a opção. Os atributos `checked` e `indeterminate` do elemento acompanham o estado da caixa.

:::example {id="smart-components/checkbox/state-checked" label="Desmarcada e marcada"}
:::

### Misto

`controls`, `indeterminate` • [Referência](#atributos)

Para controlar um grupo, informe em `controls` os IDs das caixas, separados por espaços. A caixa do grupo fica marcada se todas estiverem marcadas, em estado misto se apenas algumas estiverem e desmarcada se nenhuma estiver. Acioná-la marca todas ou, se já estiverem todas marcadas, desmarca todas. Cada caixa alterada dispara `change`, sem exigir código adicional na página.

`indeterminate` exibe o estado misto de uma caixa sem `controls`. O valor permanece o mesmo e um clique remove a indicação.

:::example {id="smart-components/checkbox/select-all" label="Misto"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

`disabled` desabilita a caixa, independentemente do estado de seleção.

:::example {id="smart-components/checkbox/state-disabled" label="Caixas de seleção desabilitadas"}
:::

### Erro

`invalid` • [Referência](#atributos)

`invalid` indica um valor inválido e define `aria-invalid` na caixa interna. Coloque a mensagem de erro ao lado do grupo e associe-a com `aria-describedby`.

:::example {id="smart-components/checkbox/state-error" label="Caixa de seleção com erro"}
:::

## Comportamento

### Grupo de opções

Agrupe caixas de seleção relacionadas em um `<fieldset>`: a pergunta comum vai em `<legend>`, e cada caixa mantém seu próprio rótulo. O mesmo `name` nas caixas do grupo (`notifications[]` no exemplo) reúne os valores marcados em uma única lista ao enviar o formulário. Marque as opções e clique em "Salvar": o registro mostra a lista que será enviada com o formulário.

:::example {id="smart-components/checkbox/group" label="Grupo em um formulário" preview=sandbox log_console=true log_open=false}
:::

### Valor no formulário

Dentro de `<sf-checkbox>` há um `<input type="checkbox">` nativo com `name` e `value`. Assim, a caixa marcada faz parte de `FormData` e do envio do formulário. Se `value` for omitido, o valor enviado é `on`, como no controle nativo. A redefinição do formulário restaura o estado inicial de `checked` na marcação.

### Controle do estado por código e evento

Marcar ou desmarcar dispara o evento nativo `change` da caixa interna. Ele se propaga por `<sf-checkbox>` e não possui `detail`. Consulte o estado em `event.target.checked` ou com o método `isChecked()`.

`setChecked()`, `setIndeterminate()` e `setDisabled()` alteram o estado por código sem disparar `change`. Para elementos criados com `SF.createAsync`, aguarde a inserção na página e `whenRendered()` antes de chamar os métodos.

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: 'Aceito os termos',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

O exemplo cria a caixa por código. Ao marcá-la, `change` habilita o botão “Continuar”. Como desmarcá-la por código não dispara o evento, a página também atualiza o botão.

:::example {id="smart-components/checkbox/from-code" label="Caixa de seleção por código" preview=sandbox log="change" log_open=false}
:::

## Acessibilidade

- Toda caixa precisa de um nome acessível. Use o rótulo visível `label` ou, quando ele estiver ausente, `aria-label`, por exemplo, para selecionar uma linha na tabela. O nome é aplicado à caixa interna.
- Cada caixa recebe foco com `Tab`. Use `Space` para marcar ou desmarcar. O contorno de foco aparece na própria caixa.
- Use `<legend>` para a pergunta comum ao grupo. O leitor de tela a anuncia antes da primeira opção.
- No estado misto, o leitor de tela anuncia “parcialmente marcada”.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/2`, `1`, `2` | Tamanho da caixa de seleção. Quanto maior o número, maior a caixa. |
| `label` | texto | vazio | — | — |
| `description` | texto | vazio | — | — |
| `help` | texto | vazio | — | Texto de ajuda associado ao botão «?» (`sf-help-mark`). O botão fica a `--sf-space-1/4` da última palavra do rótulo, na última linha quando o rótulo quebra, inclusive com `position="end"`. Acionar o botão abre a explicação sem alterar o controle. O slot `help` aceita um `sf-help-mark` próprio. |
| `position` | texto | `start` | `start`, `end` | Posição lógica do indicador em relação ao texto. |
| `controls` | texto | vazio | — | Permitir (C165 (2)): id ícones, responsáveis por ele, separados por espaço (como `aria-controls`). Seu estado é calculado com base nesses — marcado quando todos estão marcados, parcialmente quando alguns estão marcados, não marcado quando nenhum está marcado — e ele monitora as alterações; ao ser clicado, marca todos ou remove todos, se todos estavam marcados, e cada alteração envia `change`, como ao ser clicado. Um ícone inacessível é considerado no estado e não é modificado: ao ser clicado, marca os que podem ser alterados ou remove os que estavam marcados, se todos estavam marcados. O interno `input` recebe `aria-controls`. Vazio — ícone comum. |
| `disabled` | booleano | não | — | — |
| `name` | texto | vazio | — | — |
| `value` | texto | `on` | — | O que envia o rótulo marcado; sem valor — "on", como o próprio rótulo. |
| `invalid` | booleano | não | — | Estado exibido do erro: tipo de erro e `aria-invalid` no campo de entrada original. |
| `error-message` | texto | vazio | — | Texto abaixo do elemento, enquanto ele está no estado de erro, com cor de erro: o que está errado, conforme indicado por todos os campos do grupo ( `sf-input`, `sf-input-choice`); descreve o elemento de controle nativo. Sem `invalid` nada é exibido. |
| `checked` | booleano | não | — | — |
| `indeterminate` | booleano | não | — | Estado visual misto de um checkbox que agrupa opções relacionadas. |
| `aria-label` | texto | vazio | — | Nome do checkbox disponível sem legenda visível. |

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
| `getInputElement()` | objeto ou vazio | Retorna a caixa de seleção interna ou `null` antes de ela ser renderizada. |
| `isChecked()` | booleano | Informa se a caixa está marcada. |
| `setChecked(nextValue?: boolean\|string)` | objeto | Marca ou desmarca. Retorna o rótulo. |
| `setIndeterminate(nextValue?: boolean\|string)` | objeto | Coloca ou remove o estado intermediário «parcialmente marcado». Retorna o rótulo. |
| `setDisabled(nextValue?: boolean\|string)` | objeto | Desabilita ou reabilita a caixa de seleção. Retorna o elemento. |
| `setBooleanStateAttribute(name: string, value: boolean)` | vazio | Adiciona o atributo especificado do elemento como um atributo vazio, quando value é verdadeiro, e o remove caso contrário. |
| `setState(nextState?: object)` | objeto | Define `checked`, `indeterminate` e `disabled` imediatamente; outros teclas tornam-se atributos do elemento. Retorna o elemento. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `change` no elemento e retorna o próprio elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusin` no elemento e retorna o próprio elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Registra um ouvinte de `focusout` no elemento e retorna o próprio elemento. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `null` | A caixa foi marcada ou desmarcada. O evento não tem `detail`. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-checkbox>`, contrato `smart.checkbox`, versão `1.6.2` |
| Distribuição | versão `ui-87018fb0417e` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposta como caixa de seleção. Forneça um rótulo ou `aria-label`. Teclas: `Tab` e `Espaço`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| Regra das classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## Veja também

- [Botões de opção](/pt-br/smart/forms/radio/) permite escolher uma única opção de um grupo.
- [Interruptor](/pt-br/smart/forms/switch/) aplica a mudança imediatamente.
- [Caixa de seleção](/pt-br/components/forms/checkbox/) apresenta a caixa de seleção em HTML estático.
- Receitas: [“Funda com forma”](/pt-br/recipes/edit/dialog-form/), [“Fazer uma encomenda”](/pt-br/recipes/edit/checkout/), [Filtros em cortinas](/pt-br/recipes/find/filter-drawer/)
