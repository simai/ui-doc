---
title: "Código de verificação"
description: "Receba um código de uso único por SMS, aplicativo ou e-mail. O campo aceita colagem do código completo e preenchimento automático."
---

# Código de verificação

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

Use este campo para receber um código de uso único enviado por mensagem, aplicativo autenticador ou e-mail. A pessoa pode digitar ou colar o código. Cada caractere aparece em uma célula, mas o formulário envia um único valor. Para senhas ou PINs definidos pela própria pessoa, use [Campo de texto](/pt-br/smart/forms/inputs/) com `input-type="password"`.

Veja a versão em classes CSS em [Código de verificação](/pt-br/components/forms/verification/). O componente `<sf-input-code>` monta a marcação a partir dos atributos.

## Exemplo

:::example {id="smart-components/code-input/overview" label="Seis dígitos recebidos por mensagem" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## Marcação

Marcação mínima — o elemento com `label` e `name`:

```html
<sf-input-code label="Código da mensagem" name="code"></sf-input-code>
```

- O valor da forma — um input nativo com nome `name` e `autocomplete="one-time-code"`, portanto, o preenchimento automático do navegador e o WebOTP inserem o código inteiro.
- Sem uma assinatura visível, a grupo e o campo é chamado `aria-label`.
- `hint` dá dica sobre quantos símbolos e de onde o código.

## Variantes

### Estilo

`appearance` • padrão `bordered` • [referência](#atributos)

`appearance="bordered"` (padrão) divide as células com uma linha delimitadora, `appearance="filled"` pinta-as com preenchimento tonal; as células em foco recebem uma borda.

:::example {id="smart-components/code-input/appearance" label="Estilos bordered e filled"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` escolhe o nível dos campos da forma: `1/2`, `1` ou `2`.

:::example {id="smart-components/code-input/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Caracteres

`mode` • padrão `numeric` • [referência](#atributos)

`mode="numeric"` (padrão) aceita dígitos e abre a tecla numérica, `mode="alphanumeric"` — letras latinas e dígitos. O resto durante digitação e colagem é descartado.

:::example {id="smart-components/code-input/mode" label="Códigos numéricos e alfanuméricos"}
:::

### Caracteres e grupos personalizados

`charset`, `uppercase`, `groups` • [Referência](#atributos)

`charset` restringe a entrada ao conjunto de caracteres informado e substitui `mode`. Por exemplo, exclua 0, O, 1 e I para evitar confusão. `uppercase` converte para maiúsculas as letras digitadas ou coladas, de modo que `ab12cd` se torna `AB12CD`. `groups` divide as células em grupos de 3 + 3 ou 4 + 4. O separador é apenas visual e fica fora do valor, da cópia e da leitura por tecnologias assistivas.

:::example {id="smart-components/code-input/charset" label="Grupos e caracteres personalizados"}
:::

### Comprimento

`length` • padrão `6` • [referência](#atributos)

`length` — quantos símbolos no código, de 1 a 12; cada símbolo — sua própria célula.

Se a linha não caber dentro da coluna, as células se estreitam conforme a largura dela, mas não abaixo de 28 px: uma linha com 8 células cabem em uma coluna de telefone 328 px e não saem dela.

:::example {id="smart-components/code-input/length" label="Códigos de 4, 6 e 8 caracteres"}
:::

### Código oculto

`mask` • [Referência](#atributos)

`mask` exibe cada caractere como um ponto; o campo torna-se um campo de senha, e o leitor de tela não lê o código em voz alta.

:::example {id="smart-components/code-input/mask" label="Código oculto por pontos"}
:::

## Estados

### Erro

`invalid`, `error-message` • [Referência](#atributos)

Quando o aplicativo rejeita o código, defina `invalid` e `error-message`: as células e a mensagem são coloridas com a cor de erro, o campo recebe `aria-invalid`. O estado é removido também pelo aplicativo.

:::example {id="smart-components/code-input/state-error" label="Código recusado"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

`disabled` impede a digitação e não envia o valor.

:::example {id="smart-components/code-input/state-disabled" label="Campo desabilitado"}
:::

### Somente leitura

`readonly` • [Referência](#atributos)

`readonly` exibe o código sem alterações.

:::example {id="smart-components/code-input/state-readonly" label="Campo somente leitura"}
:::

## Comportamento

### Digitar e colar

Abaixo das células — um campo real, as células apenas mostram seu estado. O cursor e a borda de foco — apenas da célula atual. A digitação preenche a célula seguinte, `Backspace` retorna e apaga. O código inserido preenche todas as células, os símbolos extras e estranhos são descartados. O código pode ser selecionado e copiado, como qualquer texto. O preenchimento automático do navegador e o código do mensagem no celular também inserem o código inteiro.

Tente no exemplo abaixo: insira `246 810` — o espaço será ignorado, o código preencherá as células.

### Validação do código e eventos

Quando todas as células estiverem preenchidas, chega `sf-input-code-completed` com `value` — uma vez por cada código inteiro. O componente não envia a forma sozinho e o código não é verificado: é verificado o aplicativo. Eventos normais `input` e `change` surgem do campo interno sem `detail`.

No exemplo, o código `246810`: outro código do aplicativo rejeita, o campo exibe o erro, e a digitação nova remove esse erro. O diário no exemplo mostra os eventos.

:::example {id="smart-components/code-input/verify" label="Validação do código" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', 'Código incorreto');
});
```

## Acessibilidade

- Grupo de células e campo nomeados `label` (ou `aria-label`).
- Cada vez que o cursor passa para outra célula, a linha educada informa sua posição: «número 3 de 6», para código alfanumérico — «símbolo».
- `←` e `→` passam entre as células, `Home` e `End` — para a primeira e última, `Backspace` e `Delete` apagam.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `length` | número | `6` | — | Quantos símbolos no código, de 1 a 12; um símbolo por célula. |
| `default-value` | texto | vazio | — | Código para o qual a forma retorna ao ser reiniciada; o campo começa com ele, se não houver value. |
| `name` | texto | vazio | — | Nome do campo no formulário; com ele sai o valor. |
| `mode` | texto | `numeric` | `numeric`, `alphanumeric` | numeric aceita dígitos e solicita o teclado numérico. alphanumeric aceita letras latinas e dígitos. charset substitui essa configuração. Caracteres diferentes são descartados ao digitar ou colar. O campo interno não usa pattern. Para um código incompleto, o próprio componente usa too-short e a mensagem da página. |
| `charset` | texto | vazio | — | Alfabeto personalizado: permanecem apenas esses símbolos, cada um é escrito uma vez, por exemplo 23456789BCDFGHJKMNPQRTVWXY (sem 0 O 1 I). Se definido, substitui mode; teclado numérico, quando no alfabeto há apenas dígitos, e então a célula é lida como dígito. |
| `uppercase` | booleano | não | — | As letras digitadas ou inseridas tornam-se maiúsculas antes de serem verificadas: a letra inserida ab12cd torna-se AB12CD, e a tecla sugere as maiúsculas (autocapitalize characters). Ative juntamente com o alfabeto em maiúsculas para que a letra minúscula também seja aceita. |
| `groups` | número | `0` | — | Quantas células em um grupo, entre grupos é desenhado um separador: 3 — 3 + 3, 4 — 4 + 4; de 2 até 6 e menor que o comprimento do código. 0 por padrão — sem separador. O separador é desenhado apenas: ele não está presente no valor, nem durante a cópia e colagem, nem no que o leitor de tela lê. |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Passo de tamanho do campo, como o sf-input (1/3, 1/2, 1, 2, 3): células e seu texto. |
| `appearance` | texto | `bordered` | `bordered`, `filled` | bordered: as células estão separadas por uma linha; filled: as células com preenchimento de tonalidade recebem uma linha enquanto o código está em foco. |
| `label` | texto | vazio | — | Rótulo visível; indica o grupo e o campo. |
| `hint` | texto | vazio | — | Texto nas células: quantos símbolos e de onde o código. |
| `help` | texto | vazio | — | Explicação exibida após o rótulo pelo botão de interrogação (sf-help-mark, estilo C133), conforme C153 (8) e `help` de sf-input. O botão usa o tamanho do rótulo e mantém a altura da linha. O nome inclui o assunto (“Saiba mais sobre [rótulo]”). Sem texto de ajuda ou rótulo, o botão fica oculto. |
| `required` | booleano | não | — | O formulário exige um código inteiro. |
| `disabled` | booleano | não | — | — |
| `readonly` | booleano | não | — | — |
| `invalid` | booleano | não | — | Indica um código recusado. As células e a descrição usam a cor de erro e o campo recebe aria-invalid. A aplicação define e remove o estado. |
| `error-message` | texto | vazio | — | Substitui a dica enquanto houver erro e serve como aria-errormessage do campo. |
| `mask` | booleano | não | — | Cada caractere é exibido como um ponto; o campo torna-se um campo de senha, por isso o leitor de tela não lê o código em voz alta. |
| `value` | texto | vazio | — | Código. Atributo definido, ele controlado: o atributo acompanha o preenchimento do usuário. É ajustado para o modo e comprimento. |
| `aria-label` | texto | vazio | — | Nome do grupo e do campo, quando não houver legenda visível. |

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
| `getInputElement()` | objeto ou vazio | Retorna o campo de entrada dentro do elemento ou `null`, enquanto ele não for desenhado. |
| `focus(options?: object)` | vazio | Coloca o foco no campo. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `input` | `null` | O código mudou ao digitar, colar ou preencher automaticamente; o valor já foi limpo e truncado pelo comprimento. `detail` não. |
| `change` | `null` | Código salvo: o campo perdeu o foco com um código diferente do que estava quando recebeu o foco. Envia-se uma vez do input. interno detail não. |
| `sf-input-code-completed` | `{ value: string }` | Fato de conclusão: em cada célula há um símbolo, após a correção do usuário; uma vez por cada código inteiro, após o evento input.. O elemento próprio não envia o formulário. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-code>`, contrato `smart.input-code`, versão `1.9.5` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Versão de teste: pode mudar nos próximos lançamentos; funciona na Estúdio, ainda não testado nos produtos. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como grupo; precisa de rótulo ou `aria-label`; com teclado: `Tab`, `Backspace`, `Delete`, `←`, `→`, `Home`, `End`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-code` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-code` |

## Veja também

- [Campo de texto](/pt-br/smart/forms/inputs/) — senha e PIN- código, que a pessoa cria sozinha.
- [Código de verificação](/pt-br/components/forms/verification/) — o mesmo campo na marcação estática.
