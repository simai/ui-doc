---
title: "Quantidade"
description: "Digite um número ou ajuste o valor com os botões de mais e menos, respeitando os limites e o incremento definidos."
---

# Quantidade

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

Use o campo para pequenas quantidades que mudam em incrementos, como itens do carrinho, número de convidados ou registros por página. A pessoa pode digitar o número ou usar os botões de menos e mais, respeitando os limites definidos.

O mesmo para as classes — [Quantidade](/pt-br/components/forms/quantity/): para marcação estática sem JavaScript.

## Exemplo

Altere a quantidade no carrinho: o valor da linha e o total são recalculados. Na caneta, o limite superior é o estoque disponível, e o "+" fica indisponível nele. No limite inferior, o "−" vira uma lixeira (`removable`): clique nele e a linha sai do carrinho, e uma mensagem oferece "Desfazer". O registro abaixo do exemplo mostra os eventos.

:::example {id="smart-components/quantity/overview" label="Carrinho" preview=sandbox log_console=true log_open=false}
:::

O campo precisa de rótulo, nome para a forma e limites:

```html
<sf-input-quantity label="Convidados" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## Quando usar

- **Um pequeno número inteiro que é alterado passo a passo**: quantidade de produtos, hóspedes, lugares, registros na página.
- **Número com limites conhecidos**: de 1 até o resto em estoque, de 5 até 100.

## Quando evitar

- **Soma de dinheiro, comprimento, peso do comprador** — números são impressos inteiramente, os botões só causam problemas: [Campo de texto](/pt-br/smart/forms/inputs/#tipo-de-valor) com `input-type="number"`.
- **Valor na escala, que é mais importante ver do que digitar**: volume, intervalo de preços — [Controle deslizante](/pt-br/smart/forms/range-slider/).
- **Escolha entre vários valores conhecidos** — [Botões de opção](/pt-br/smart/forms/radio/)

## Tarefas comuns

### Explicação ao lado do rótulo

`help` • [Referência](#atributos)

`help` acrescenta uma interrogação após o rótulo. O botão abre a explicação sem aumentar a altura da linha. O nome indica o assunto, por exemplo, “Saiba mais sobre a quantidade por embalagem”. `hint` fica sempre visível abaixo do campo.

:::example {id="smart-components/quantity/help" label="Botão de ajuda ao lado do rótulo"}
:::

### Limites e incremento

`min`, `max`, `step`, `page-step` • por padrão `step="1"` • [referência](#atributos)

Os limites impedem de sair do permitido: um número inserido fora dos limites é trazido até a borda. Passo — em que quantidade o valor é alterado por «−», «+» e setas, `page-step` — teclas `PageUp` e `PageDown` (padrão de dez passos).

:::example {id="smart-components/quantity/bounds" label="Incremento e ano"}
:::

`grouping="false"` escreve números consecutivos, sem separador de milhares, — para o ano ou código, como no segundo campo.

### Número decimal

`step`, `precision` • [Referência](#atributos)

A precisão padrão acompanha o incremento: `0.25` tem duas casas decimais. Defina `precision` para escolher outra precisão. Sem casas decimais, o campo não aceita separador decimal.

:::example {id="smart-components/quantity/decimals" label="Peso e escala"}
:::

`value` é escrito com ponto (`2.5`); no campo o número é exibido de acordo com as regras da linguagem da página — na página russa, com vírgula e separador de milhares. A forma recebe o valor com ponto e sem separadores, independentemente do que for exibido no campo.

### Valor herdado

`inherited-value`, `inherited-text`, `reset-label` • [Referência](#atributos)

O valor herdado é válido enquanto o campo não tiver o seu próprio — por exemplo, o valor do campo pai. É visível em um campo vazio com a cor da dica, com a etiqueta «herdado», mas não desaparece da forma. Insira o seu número e clique no botão de reset — o campo retornará ao herdado.

:::example {id="smart-components/quantity/inherited" label="Registros por página"}
:::

## Aparência

### Tamanho

`size` • padrão `1` • [referência](#atributos)

O tamanho coloca o campo em uma linha com os botões e outros campos: cada campo de tamanho em uma altura com o botão do mesmo tamanho.

:::example {id="smart-components/quantity/sizes" label="Tamanhos"}
:::

A largura do campo é definida pela página: nos exemplos nesta página, ela é dada por número, e não ocupa toda a coluna.

## Estados

### Nos limites

`min`, `max` • [Referência](#atributos)

Na fronteira, o botão na sua direção é inacessível: não há mais onde ir.

:::example {id="smart-components/quantity/state-bound" label="Nos limites"}
:::

### Somente leitura

`readonly` • [Referência](#atributos)

O valor é visível e desaparece com a forma, mas os botões e teclas não o alteram.

:::example {id="smart-components/quantity/state-readonly" label="Somente leitura"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

O valor é visível, mas não muda e não sai do formulário.

:::example {id="smart-components/quantity/state-disabled" label="Campo desabilitado"}
:::

### Erro

`invalid`, `error-message` • [Referência](#atributos)

O erro mostra que o número não é adequado, embora esteja dentro dos limites do campo: por exemplo, no estoque há menos do que solicitado. A mensagem aparece no lugar da explicação, o campo recebe `aria-invalid`.

:::example {id="smart-components/quantity/state-error" label="Quantidade maior que o estoque"}
:::

## Uso por código

### Valor e eventos

`value` • [Referência da classe](#eventos)

A propriedade `value` retorna um número ou `null`.

| Evento | Quando é disparado |
| :--- | :--- |
| `input` | O valor mudou: ao digitar — quando o texto é lido como um número diferente, em um botão ou tecla — em cada etapa |
| `change` | valor salvo: após o digitação (por `Enter` ou saída do campo), uma vez por todo o período de manutenção do botão ou por pressionamento da tecla |
| `sf-field-reset` | Pessoa clicou em reset para o valor herdado |

No `detail`, os eventos `input` e `change` — `value`, `text`, `name` e `source`: de onde veio a mudança. Os eventos são visíveis no log sob [Exemplo](#exemplo).

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

`setValue()`, `clear()`, `stepUp()` e `stepDown()` alteram o valor do código sem eventos; `setError()` exibe ou remove o erro.

## Acessibilidade

- Campo — `spinbutton` com `aria-valuenow`, `aria-valuemin`, `aria-valuemax` e `aria-valuetext` no formato da linguagem da página; é identificado por `label` ou `aria-label`. Na caixa de exemplo da etiqueta não há, portanto, cada campo identifica o produto por meio de `aria-label`.
- `↑` e `↓` alteram o valor em um passo, `PageUp` e `PageDown` — em dez passos, `Home` e `End` passam às bordas, `Enter` armazena a entrada, `Escape` a cancela.
- «−» e «+» — são as verdadeiras botões com nomes «Diminuir valor» e «Aumentar valor»; os nomes alteram `decrement-label` e `increment-label`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `name` | texto | vazio | — | Nome no formulário: o interruptor input envia o valor com e sem ponto e sem separadores (`2567.50`), independentemente do que for exibido no campo. O campo de nome não possui. |
| `label` | texto | vazio | — | Rótulo acima do campo. Fornece o nome acessível de spinbutton. O slot `label` aceita marcação em vez de texto. |
| `hint` | texto | vazio | — | Explicação para o campo; slot `hint` aceita formatação em vez de texto. |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): nível abaixo do valor, como o rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio — o sinal não existe. |
| `placeholder` | texto | vazio | — | Aparece no campo vazio. |
| `min` | número | — | — | Limite inferior: nela «−» desliga, Home passa para ela, o valor menor digitado ao confirmar é salvo e exibido como erro no campo. Vazio — não há limite; sem limite ou com limite abaixo de zero é possível digitar menos. |
| `max` | número | — | — | Limite superior: nesse limite, «+» não está disponível, End passa para ele, o valor inserido acima dele é descartado até ele durante o salvamento. Vazio — não há limites. |
| `step` | número | `1` | — | Até que valor os valores «−», «+», ArrowUp e ArrowDown. são alterados. Um número positivo; o restante é considerado 1. Seus sinais após a vírgula são sinais do campo, se `precision` não estipular o contrário. |
| `page-step` | número | — | — | Até que valor são alterados os valores PageUp e PageDown; vazio — dez etapas. |
| `precision` | inteiro | — | de 0 a 20 | Casas decimais — visíveis e armazenadas; vazio — obtidas do `step` (no 0.25 há dois). Sem elas, o separador decimal não pode ser inserido. |
| `grouping` | booleano | sim | — | Separa milhares de acordo com as regras da página («2 567»); `grouping="false"` escreve os dígitos seguidos — para o ano ou código. |
| `appearance` | texto | `bordered` | `bordered`, `filled` | Aparência do campo, como `appearance` em sf-input (C283). `bordered`, o padrão, exibe borda. `filled` usa preenchimento e linha inferior, sem borda, como sf-input--filled e a classe sf-quantity--filled. |
| `steppers` | texto | `sides` | `sides`, `none` | Aparência (C53). `sides` posiciona os botões de menos e mais ao lado do número. Use-a para quantidades que mudam em poucos incrementos, como itens do carrinho, convidados ou registros por página. `none` mostra uma entrada numérica simples para valores precisos, como ano, peso ou preço. As setas, PageUp/PageDown e Home/End continuam disponíveis. |
| `unit` | texto | vazio | — | Unidade em tom discreto após o número, como kg, % ou BRL. O leitor de tela anuncia a unidade junto com o valor do spinbutton, por exemplo, “2,5 kg”. |
| `digits` | inteiro | — | de 1; até 20 | Largura reservada ao número, em caracteres. Se o valor for omitido, considera o mais longo entre min, max, o valor atual e o herdado, com as casas decimais do campo, e reserva pelo menos dois caracteres. Sem max, reserva seis. Use o mesmo número em campos da mesma coluna para alinhá-los. |
| `locale` | texto | vazio | — | Idioma em que o número é lido e escrito; se não especificado — idioma da página ( `lang`), por isso, em uma página russa, o separador decimal é a vírgula. |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Etapa de tamanho do campo, como o sf-input (1/3, 1/2, 1, 2, 3): quadro, botões «−»/«+» e o número de um tamanho. |
| `width` | texto | vazio | vazio, `short`, `medium`, `long` | Largura do campo de acordo com o valor para o qual foi criado: `short` — 20 caracteres de largura da escada (`--sf-field--width-short`; data, número, código), `medium` — 28 (nome, telefone), `long` — 44 (caminho, e-mail, endereço). O campo não é mais largo do que isso nem do que o contêiner abaixo dele; os caracteres seguem o tamanho da fonte, densidade e telefone (160 / 224 / 352 px com texto de 16, 140 / 196 / 308 em densidade compacta e no telefone). Vazio por padrão — toda a largura do contêiner. |
| `required` | booleano | não | — | Exige um número. O formulário bloqueia o envio enquanto o campo estiver vazio. |
| `disabled` | booleano | não | — | O valor permanece visível. O campo e os dois botões ficam desabilitados, e o input oculto fica fora do envio. |
| `readonly` | booleano | não | — | Visível, mas não muda: o campo é apenas de leitura, os botões estão inacessíveis, as teclas não alteram o valor. |
| `invalid` | booleano | não | — | A borda e a mensagem usam a cor de erro. O campo recebe aria-invalid. |
| `error-message` | texto | vazio | — | Erro visível no lugar da explicação, enquanto o campo com erro; o slot `error` recebe formatação em vez de texto. |
| `decrement-label` | texto | — | — | Nome disponível «−». Se não especificado — na língua da página («Diminuir valor», «Decrease value»). |
| `increment-label` | texto | — | — | Nome disponível «+». Se não especificado — na língua da página («Aumentar valor», «Increase value»). |
| `removable` | booleano | não | — | No modo de remoção de um item do carrinho, ao chegar ao mínimo, o botão de menos passa a exibir uma lixeira na mesma cor e continua na ordem de Tab. Acioná-lo, ou digitar 0 e pressionar Enter quando 0 estiver abaixo de `min`, dispara o evento cancelável `sf-input-quantity-remove`, com `{value, name, source}` em `detail` (consulte “Eventos”). Manter o botão pressionado apenas chega ao limite; remover exige um novo acionamento. A página remove a linha e pode oferecer “Restaurar”. Requer limite inferior e fica desativado por padrão. |
| `remove-label` | texto | — | — | Nome disponível da lixeira no modo de exclusão (C122). Sem configuração — na linguagem da página («Excluir», «Remove»); a lixeira do mercado exibe «Excluir da lixeira». |
| `aria-label` | texto | vazio | — | Nome disponível spinbutton, quando a assinatura dentro do campo não é exibida: o formulário, que imprime a assinatura ao lado (rendereadores de campos Framework), nomeia o campo sem a segunda assinatura visível. |
| `value` | texto | vazio | — | Número do campo com ponto decimal (`2567.5`). Uma string vazia indica ausência de valor. A propriedade retorna um número ou null e aceita número, texto numérico ou null. O valor é arredondado conforme a precisão do campo. Atribuição por código não dispara eventos. |
| `inherited-value` | texto | vazio | — | Valor numérico herdado da configuração superior enquanto o campo não tiver um número próprio. Aparece no campo vazio com a cor de dica e a indicação “herdado”, mas o valor do formulário permanece vazio. Depois que a pessoa informar um número próprio, o botão de restauração volta ao valor herdado. |
| `inherited-text` | texto | vazio | — | Palavras do rótulo, que são visíveis, enquanto o valor herdado está ativo. Se não estiver definido — na língua da página («herdado», «inherited»). |
| `reset-label` | texto | vazio | — | Nome disponível do rótulo do botão que retorna o campo ao valor herdado. Se não especificado — na linguagem da página («Resetar para herdado», «Reset to inherited»). |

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
| `clear()` | objeto | Limpa o campo de código; o mesmo que setValue(null). Retorna o rótulo. |
| `stepUp(args?: object)` | objeto | Aumenta o valor em `count` passos (padrão 1), sem ultrapassar os limites. Não envia eventos. Retorna o rótulo. |
| `stepDown(args?: object)` | objeto | Diminui o valor em `count` passos (padrão 1) dentro dos limites. Não envia eventos. Retorna o rótulo. |
| `setError(args: object)` | objeto | Mostra o estado e a mensagem de erro. Uma mensagem vazia remove ambos. Define error-message e invalid. Retorna o elemento. |
| `setValue(value: number\|string\|null)` | objeto | Define o valor por código. Aceita número, texto numérico com ponto decimal ou null para limpar. Arredonda para a precisão do campo sem ajustar aos limites. Não dispara eventos. Retorna o elemento. |
| `resetToInherited()` | booleano | Restaura o valor herdado como o botão de restauração. Primeiro dispara sf-field-reset, que pode ser cancelado, depois input e change. Retorna se a restauração ocorreu. |
| `getInputElement()` | objeto ou vazio | Retorna a entrada de texto com função spinbutton ou null antes da renderização. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | Disparado uma vez por alteração confirmada pela pessoa: digitação seguida de Enter ou perda de foco, acionamento de botão (uma vez mesmo ao mantê-lo pressionado), tecla ou restauração. É um CustomEvent do componente. O change nativo da entrada não sai do campo. Uma confirmação que apenas reformata o texto não dispara eventos. |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | O valor mudou: ao digitar — a cada vez que o texto é lido como um número diferente; em cada passo do botão ou tecla; antes de cada change, cujo valor ainda não foi informado. detail é o mesmo que o de change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | A pessoa clicou em "reiniciar para herdado". Esse evento é comum para todos esses campos: o formulário ouve imediatamente e diferencia por `detail.tag`. Chega até a limpeza; `preventDefault()` salva o valor. Caso contrário, o campo é limpo, envia um `change` normal, novamente exibe o valor herdado e recebe o foco. |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | C122. Solicita remover a linha associada ao campo quando a pessoa aciona a lixeira ou digita 0 e confirma com Enter. A página remove a linha. Se a solicitação após a digitação não for cancelada, o campo restaura o valor anterior. Se for cancelada, o zero permanece com erro, como qualquer valor fora dos limites. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-quantity>`, contrato `smart.input-quantity`, versão `1.13.2` |
| Distribuição | versão `ui-87018fb0417e` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Versão de teste: pode mudar nos próximos lançamentos; funciona na Estúdio, ainda não testado nos produtos. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É lido como campo numérico; precisa de rótulo ou `aria-label`; com teclado: `Tab`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`, `Enter`, `Esc`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| Regra das classes | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## Veja também

- [Controle deslizante](/pt-br/smart/forms/range-slider/) permite escolher um valor na escala.
- [Campo de texto](/pt-br/smart/forms/inputs/) aceita um número sem botões de ajuste.
- [Quantidade](/pt-br/components/forms/quantity/) — o mesmo campo na marcação estática.
- Exemplos de uso: [“Fazer uma encomenda”](/pt-br/recipes/edit/checkout/)
