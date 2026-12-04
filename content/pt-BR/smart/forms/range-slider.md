---
title: "Controle deslizante"
description: "Arraste um marcador para escolher um valor ou dois marcadores para definir um intervalo dentro dos limites da escala."
---

# Controle deslizante

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Use um ou dois marcadores para ajustar aproximadamente um valor ou um intervalo, como preço, volume ou distância. Se a pessoa precisar informar um número exato, ofereça também um [Campo de texto](/pt-br/smart/forms/inputs/).

Consulte a versão em classes em [Controle deslizante](/pt-br/components/forms/range-slider/). `<sf-slider-range>` monta a marcação a partir dos atributos.

## Exemplo

:::example {id="smart-components/range-slider/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

Forneça ao controle deslizante um nome acessível e um valor.

```html
<sf-slider-range aria-label="Volume" value="30"></sf-slider-range>
```

`aria-label` ou `aria-labelledby` em `<sf-slider-range>` fornece o nome do marcador. `min` e `max` definem os limites da escala, de 0 a 100 por padrão. `value` informa o valor atual ou, com dois marcadores, os dois números separados por vírgula. Valores fora dos limites são ajustados para o limite mais próximo.

## Variantes

### Valor único ou intervalo

`value`, `multiple`, `margin` • [Referência](#atributos)

Dois números em `value` ou o atributo `multiple` fornecem duas alavancas — a inferior e a superior. O `margin` define a menor distância entre elas. Cada alavanca tem o seu nome acessível: `lower-label` e `upper-label`.

:::example {id="smart-components/range-slider/handles" label="Um ou dois marcadores"}
:::

### Nome e valor

`label`, `value-display`, `prefix-text`, `suffix` • [Referência](#atributos)

`label` é o rótulo visível acima da escala e também identifica os marcadores. `value-display` configura o valor exibido. `none` (padrão) mantém o valor disponível no nome de cada marcador sem exibi-lo. `text` mostra o número no fim da linha do rótulo. `tooltip` mostra uma dica sobre o marcador durante o arraste ou o foco pelo teclado. `prefix-text` e `suffix` acrescentam unidades.

:::example {id="smart-components/range-slider/labels" label="Nome e valor"}
:::

### Campo de intervalo

`field` • [Referência](#atributos)

`field` acrescenta uma entrada no fim da trilha. Com dois marcadores, mostra um intervalo, por exemplo, “5.000 – 20.000 BRL”. Com um marcador, mostra um único número. A altura coincide com a dos campos do mesmo tamanho. Digitar um valor e pressionar `Enter` ou sair do campo move o marcador. Arrastar o marcador atualiza o número.

:::example {id="smart-components/range-slider/field" label="Campo de intervalo"}
:::

### Divisões e rótulos da escala

`ticks`, `scale`, `marks` • [Referência](#atributos)

`ticks` coloca um rótulo na pista em cada passo, quando o número de passos não exceder vinte. `scale` coloca um rótulo nos dois extremos da escala: `marks` coloca um rótulo nos valores selecionados: `"1:ruim,3:regular,5:excelente"`.

:::example {id="smart-components/range-slider/ticks" label="Divisões e rótulos"}
:::

### Preenchimento da escala

`connect` • [Referência](#atributos)

`connect` define um trecho preenchido: com uma alavanca, por padrão, `lower` — do mínimo até a alavanca, `upper` — da alavanca até o máximo, para configurações do tipo "não menor". Com duas alavancas, o trecho preenchido está entre elas; `connect="false"` remove o preenchimento.

:::example {id="smart-components/range-slider/connect" label="Preenchimento da escala"}
:::

### Incremento e precisão

`step`, `page-step`, `precision` • [Referência](#atributos)

`step` define o incremento. Sem ele, o valor muda continuamente. `page-step` define a distância percorrida por `PageUp` e `PageDown`, com padrão de dez incrementos. `precision` define as casas decimais. Se omitido, a precisão vem de `step`. O separador de milhares segue a localidade, por exemplo, “20.000” no Brasil.

:::example {id="smart-components/range-slider/step" label="Incremento e precisão"}
:::

## Estados

### Desabilitado

`disabled` • [Referência](#atributos)

`disabled` desabilita o controle deslizante. Por código, use `setDisabled()`.

:::example {id="smart-components/range-slider/state-disabled" label="Controle deslizante desabilitado"}
:::

### Somente leitura

`readonly` • [Referência](#atributos)

`readonly` — o valor é visível, mas não muda: quadro claro do campo somente para leitura com altura do campo, alavanca cinza e preenchimento. As alavancas permanecem no estado `Tab` e indicam o valor.

:::example {id="smart-components/range-slider/readonly" label="Somente leitura"}
:::

## Comportamento

### Valor e evento

Ao soltar um marcador, clicar na escala ou mover o marcador pelo teclado, o componente dispara o evento `change`, que se propaga pelo DOM. Seu `event.detail` contém os seguintes campos.

| Campo | Conteúdo |
| :--- | :--- |
| `value` | Número para um marcador ou array de dois números para dois marcadores |
| `values` | Array com os valores de todos os marcadores |
| `handleCount` | Número de marcadores: 1 ou 2 |
| `handle` | Índice do marcador movido, a partir de zero |

O valor definido pelo código, evento `change`, não é considerado. Durante o arrastre, o valor muda continuamente; o `onUpdateValue(handler)` aciona o tratador em cada passo com o valor atual como primeiro argumento.

:::example {id="smart-components/range-slider/range" label="Intervalo de preços"}
:::

### Valor por código e no formulário

A propriedade `value` retorna o valor atual como string, com duas alavancas — separadas por vírgula; a atribuição ou `setValue()` aceita uma string, número ou array. O atributo `value` acompanha as alavancas.

A partir do `name`, o slider envia o valor juntamente com o formulário: um número, e com duas rodinhas — duas entradas sob um mesmo nome (`price=5000&price=20000`). Um slider inativo não envia nada.

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### Navegação pelo teclado

As setas movem a alavanca em passos, `PageUp` e `PageDown` — para `page-step`, `Home` e `End` — até os valores extremos acessíveis. `keyboard="false"` desativa o controle com teclado — mantenha ativado se não houver outro modo de entrada para o valor.

## Acessibilidade

- Defina o nome: visível `label` ou `aria-label` no `<sf-slider-range>` passa para a alavanca. Duas alavancas precisam de nomes separados em `lower-label` e `upper-label`.
- Cada marcador ocupa uma posição na ordem de `Tab` com a função `slider`. Ele informa o valor atual com `prefix-text` e `suffix` e os limites permitidos conforme a posição do outro marcador.
- As setas movem a alavanca de um passo, `Home` e `End` — para os valores extremos acessíveis. `keyboard="false"` desativa o controle com teclado — mantenha ativado se o valor não tiver outro meio de entrada.
- Em páginas da direita para a esquerda, o mínimo fica à direita.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `min` | número | `0` | — | — |
| `max` | número | `100` | — | — |
| `start` | texto | vazio | — | — |
| `multiple` | booleano | não | — | — |
| `step` | número | — | — | — |
| `page-step` | número | — | — | Incremento de PageUp, PageDown e Shift com seta. O padrão é de dez incrementos normais, como em sf-input-quantity. |
| `ticks` | booleano | não | — | Ponto na trilha em cada etapa, quando o número de etapas não exceder vinte; cortado pela cor do local onde está o deslizante. |
| `scale` | booleano | não | — | Exibe dois extremos (min e max) ao longo da trilha, em idioma e números do controle deslizante. |
| `marks` | texto | vazio | — | Rótulos abaixo da trilha para os valores selecionados, "valor:texto" separados por vírgula ("1:ruim,3:normal,5:excelente"); o valor sem texto escreve seu número. Substitui os rótulos dos dois extremos da escala. |
| `field` | booleano | não | — | Campo de intervalo (C80, C202, C261). Com pelo menos 26rem de largura do controle, uma entrada no fim da trilha mostra um valor ou o intervalo, como “5.000 – 20.000 BRL”. Abaixo dessa largura, duas entradas ocupam o espaço abaixo da trilha. Se ambas não couberem lado a lado, a segunda passa para baixo. Inclua a unidade no rótulo, como “Preço em reais”. A altura acompanha o tamanho escolhido. Digitar um valor, com ou sem unidade, e pressionar Enter ou sair do campo move o marcador. Arrastar o marcador atualiza a entrada. O valor deixa de aparecer no fim da linha do rótulo. |
| `margin` | texto | vazio | — | — |
| `connect` | texto | vazio | — | — |
| `keyboard` | booleano | sim | — | — |
| `label` | texto | vazio | — | Rótulo visível acima do controle. Identifica os marcadores se eles não tiverem aria-label, aria-labelledby ou lower-label/upper-label. Até 2027-01-01, os valores antigos none, text e tooltip continuam equivalentes a value-display. |
| `hint` | texto | vazio | — | Dica abaixo do campo, como `hint` de sf-input (C153), na cor de descrição e um nível abaixo do valor. Cada marcador e cada campo do intervalo usa essa descrição por `aria-describedby`. |
| `help` | texto | vazio | — | Explicação aberta pelo botão de interrogação (sf-help-mark, estilo C133) após o texto do rótulo, como `help` de sf-input (C153 (8)). O botão usa o tamanho do rótulo e preserva a altura da linha. Ele não faz parte do nome acessível dos marcadores. |
| `value-display` | texto | `none` | `none`, `text`, `tooltip` | Como é exibido o valor: nenhum (cada alavanca o nomeia de qualquer forma), como texto no final da linha com o nome ou no recorte acima da alavanca, enquanto ela está sendo puxada ou em foco com teclado. O nome anterior label é lido até 2027-01-01. |
| `size` | texto | `1` | `1/2`, `1`, `2` | Nível de tamanho, como todos os campos do formulário: altura do controle de deslize — altura do elemento (32 / 40 / 48, no telefone 28 / 36 / 44), alavanca 20 / 24 / 28. |
| `prefix-text` | texto | vazio | — | — |
| `suffix` | texto | vazio | — | — |
| `lower-label` | texto | vazio | — | — |
| `upper-label` | texto | vazio | — | — |
| `precision` | inteiro | — | de 0 a 20 | Casas decimais para exibição e leitura. Por padrão, usa a precisão de `step` (uma casa para 0.5), como sf-input-quantity. A precisão exibida nunca é inferior à do incremento. Assim, o arredondamento preserva os valores da escala. O nome anterior `decimals` continua aceito até 2027-01-01. |
| `grouping` | booleano | sim | — | Dividir milhares da mesma forma que é comum no idioma das páginas («20 000»); `grouping="false"` escreve os dígitos seguidos — para o ano ou o código. |
| `locale` | texto | vazio | — | Localidade de formatação do valor. Por padrão, usa o idioma da página (`lang`). Em português brasileiro, por exemplo, a medida aparece como “2,5 kg”. |
| `tooltip-position` | texto | vazio | — | Posição da dica com o valor durante o arraste: top (padrão) ou bottom. |
| `label-position` | texto | vazio | — | — |
| `disabled` | booleano | não | — | — |
| `readonly` | booleano | não | — | Exibe o valor sem permitir alterações. Mantém a altura do campo com borda clara, marcadores e preenchimento neutros. Os marcadores recebem foco, expõem aria-readonly e anunciam o valor. Teclas e ponteiro não o alteram. O formulário envia o valor. |
| `name` | texto | vazio | — | Nome, pelo qual o valor é enviado no formulário: número da alavanca, com duas alavancas — duas entradas com o mesmo nome (price=5000&price=20000). Enquanto desligado, nada é enviado. |
| `value` | texto | vazio | — | — |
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
| `getSliderRoot()` | objeto ou vazio | Retorna a raiz interna do controle (.sf-range-slider) ou null antes da renderização. |
| `getValue()` | Número, lista ou vazio | Retorna um número para um marcador, dois números em um array para dois marcadores ou null antes da criação do controle. |
| `setValue(nextValue: number\|string\|array)` | objeto | Define o valor por código como número, string separada por vírgulas ou array. Sem multiple explícito, o valor determina a quantidade de marcadores. O atributo value reflete o valor permitido por range, step e margin. A chamada não dispara change. |
| `setDisabled(nextValue?: boolean)` | objeto | Define ou remove o atributo disabled e redesenha. |
| `setState(nextState: object)` | objeto | Aplica value por setValue, multiple para definir explicitamente o número de marcadores e disabled por setDisabled. As demais chaves viram atributos em kebab-case. false, null, undefined e valor vazio removem o atributo. true cria o atributo vazio. Os demais valores são convertidos em texto. |
| `onUpdateValue(handler: function, options?: object\|boolean)` | objeto | Registra um tratador de sf-range-slider-update chamado com (value, detail, event). Valores que não sejam funções são ignorados. |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | objeto | Equivale a onUpdateValue. |
| `onChange(handler: function, options?: object)` | — | Atribui-se a change — valor fixado: handler(value, detail, event). Retorna o rótulo. |
| `onSliderChange(handler: function, options?: object\|boolean)` | objeto | Igual ao onChange: o rótulo é assinado no change — nome canônico. |
| `onSet(handler: function, options?: object\|boolean)` | objeto | Registra um tratador de sf-range-slider-set chamado com (value, detail, event). Valores que não sejam funções são ignorados. |
| `onSliderSet(handler: function, options?: object\|boolean)` | objeto | Equivale a onSet. |
| `onStart(handler: function, options?: object\|boolean)` | objeto | Registra um tratador de sf-range-slider-start chamado com (value, detail, event). Valores que não sejam funções são ignorados. |
| `onSliderStart(handler: function, options?: object\|boolean)` | objeto | Equivale a onStart. |
| `onEnd(handler: function, options?: object\|boolean)` | objeto | Registra um tratador de sf-range-slider-end chamado com (value, detail, event). Valores que não sejam funções são ignorados. |
| `onSliderEnd(handler: function, options?: object\|boolean)` | objeto | Equivale a onEnd. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | O usuário escolheu um valor: soltou o deslizante, clicou ou pressionou a tecla; em `detail` — `values`, `value`, `handleCount` e `handle`. O valor definido pelo código, evento não é enviado. Inscreva-se nesse evento. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-slider-range>`, contrato `smart.slider-range`, versão `1.8.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É lido como um controle deslizante; precisa de uma etiqueta ou `aria-label`; com teclado: `Tab`, `←`, `→`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider-range` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider-range` |

## Veja também

- [Quantidade](/pt-br/smart/forms/quantity/) permite informar um número exato com os botões de menos e mais.
- [Campo de texto](/pt-br/smart/forms/inputs/) oferece digitação precisa ao lado da escala.
- [Controle deslizante](/pt-br/components/forms/range-slider/) apresenta o controle deslizante em HTML estático.
