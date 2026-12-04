---
title: "Campos de texto"
description: "Receba um valor curto em uma linha, como nome, e-mail, senha ou termo de busca."
profile: reference
---

# Campos de texto

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

O campo de texto recebe um valor curto em uma linha, como nome, e-mail, senha ou termo de busca. Para texto com quebras de linha, use uma [área de texto](/pt-br/components/forms/textarea/). Para números ajustáveis por incrementos, use um [campo de quantidade](/pt-br/components/forms/quantity/).

## Exemplo

:::example {id="components/inputs/overview" label="Campo de e-mail com uma dica"}
:::

## Marcação

Dentro de `label.sf-input`, coloque o rótulo `sf-input-label`, a moldura `sf-input-field` com o campo nativo `<input>` e a dica `sf-input-hint-text-wrap`. Para incluir um botão de ajuda ao lado do rótulo, use a marcação descrita em [Campo com ajuda junto ao rótulo](#campo-com-ajuda-junto-ao-rótulo).

- Use `<label class="sf-input">` com uma classe de tamanho, uma de aparência (`sf-input--bordered` ou `sf-input--filled`) e os utilitários `flex flex-col`. O script localiza os campos por `label.sf-input`.
- Coloque `sf-input-text` dentro de `sf-input-label` para compor o rótulo. O script o associa ao campo com `aria-labelledby`, vincula a dica por `aria-describedby` e atribui um `id` ao campo caso ele ainda não tenha um.
- `sf-input-field` desenha a moldura e agrupa os elementos da linha, como um ícone inicial, o texto final `sf-input-right` ou um ícone de dica.
- O elemento nativo `<input>` recebe o valor, `name`, o tipo e os atributos `required`, `readonly`, `disabled`, `autocomplete`, `inputmode`, `minlength`, `maxlength` e `pattern`. O navegador valida o campo e envia o valor sem código adicional.
- Use o placeholder para mostrar um exemplo do formato esperado. Mantenha um rótulo separado.

## Variantes

### Aparência

`sf-input--bordered`, `sf-input--filled` • [Referência das classes](#classes)

Use `sf-input--bordered` para uma borda fina sobre o fundo da página ou `sf-input--filled` para um fundo tonal em formulários densos e painéis. Quando recebe foco, o campo preenchido usa o mesmo fundo do campo com borda. Os dois têm o mesmo comportamento nos demais estados. Mantenha a mesma aparência em todo o formulário.

:::example {id="components/inputs/variants" label="Campos com borda e com preenchimento"}
:::

### Tamanho

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [Referência das classes](#classes)

Os cinco tamanhos, `sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2` e `sf-input--size-3`, correspondem às alturas de 28, 32, 40, 48 e 56 px no desktop, como nos botões. Rótulo, valor, ícones e dica acompanham a escala.

Em celulares com tela sensível ao toque, o texto do campo tem no mínimo 16 px para evitar que o Safari no iOS amplie a página ao receber foco. A altura da linha e a do campo continuam seguindo o tamanho configurado. A regra vale para todos os campos do Framework e para os elementos `input`, `textarea` e `select` da página.

:::example {id="components/inputs/sizes" label="Tamanhos dos campos de texto"}
:::

### Largura

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Referência das classes](#classes)

Escolha a largura pelo valor esperado: `short` para 20 caracteres (data, número ou código), `medium` para 28 (nome ou telefone) e `long` para 44 (caminho, e-mail ou endereço). Aplique a classe à raiz (`.sf-input`). O campo respeita esse limite e a largura do contêiner. Com texto de 16 px, as larguras são 160, 224 e 352 px. Na densidade compacta e em celulares, são 140, 196 e 308 px. Sem a classe, o campo ocupa toda a largura disponível. O componente inteligente `sf-input` aplica a mesma classe por `width="short | medium | long"` desde a primeira renderização.

:::example {id="components/inputs/width" label="Largura do campo por valor"}
:::

### Tipo de valor

Defina o atributo nativo `type` como `text`, `email`, `password`, `search`, `tel` ou `url`. Junto com `autocomplete` e `inputmode`, ele determina o teclado do celular e as sugestões de preenchimento automático. A aparência do campo permanece igual.

:::example {id="components/inputs/types" label="E-mail, senha, pesquisa e telefone"}
:::

### Composição

Inclua um rótulo. O asterisco `sf-input-required` identifica visualmente um campo obrigatório e fica oculto para tecnologias assistivas. O atributo `required` comunica a obrigatoriedade. O script o define quando há asterisco. Coloque `sf-icon` antes do campo para indicar sua finalidade. Use `sf-input-start` para um prefixo como “+7” ou “https://” e `sf-input-text` dentro de `sf-input-right` para um sufixo como unidade ou moeda. Ambos usam a cor da descrição. Use `sf-input-shortcut` para um atalho de teclado à direita. No fim da moldura, `sf-icon sf-icon-hint` é o ícone de dica dentro de `sf-input-hint`. Para uma explicação sempre visível abaixo do campo, use `sf-input-hint-text-wrap`.

Use `sf-input--radius-rounded` para extremidades totalmente arredondadas, preservando o recuo do ícone, ou `sf-input--radius-square` para cantos retos.

:::example {id="components/inputs/composition" label="Composição"}
:::

### Contagem de caracteres

Posicione o contador no fim da linha abaixo do campo. Use `sf-input-message` para a linha, `sf-input-hint-text-wrap` para a dica e `sf-input-count` para a contagem em algarismos tabulares. Oculte o contador visual dos leitores de tela (`aria-hidden="true"`). Logo após o contêiner, informe a contagem em um `sf-input-count-said` invisível com `aria-live="polite"`. O campo inteligente o atualiza automaticamente. Na marcação personalizada, a atualização cabe ao seu script. Ao ultrapassar o limite, aplique ao contêiner `sf-input--over` para colorir o contador e `error` para destacar a borda. O campo inteligente aplica as duas classes automaticamente.

:::example {id="components/inputs/counter" label="Contagem de caracteres"}
:::

### Máscara de entrada

Para ativar a máscara, defina `data-mask="true"` em `label.sf-input` ou no campo nativo. Informe o padrão em `data-mask-pattern` ou a configuração completa em JSON em `data-mask-options` (`{"mask": "+{7}(000)000-00-00"}`). A configuração do campo prevalece sobre a do contêiner, e `data-mask-options` prevalece sobre `data-mask-pattern`.

A máscara interpreta os símbolos da seguinte maneira:

- `0` representa um dígito, `a` uma letra e `*` qualquer caractere.
- `{…}` delimita uma parte fixa incluída no valor. Por exemplo, `+{7}` exibe `+7` e o valor sem máscara começa com `7`.
- `\` faz com que o próximo caractere seja interpretado literalmente. Qualquer outro caractere literal aparece apenas na tela e fica fora do valor.
- `[` e `]` são aceitos e ignorados. Na máscara de preenchimento progressivo, todas as posições são opcionais.

`data-mask-lazy="false"` exibe o padrão inteiro desde o início. `data-mask-placeholder-char` define o caractere das posições vazias (`_`). Para uma máscara numérica, use `{"mask": "Number"}` com `scale` (casas decimais, padrão 2), `radix` (padrão `,`), `thousandsSeparator`, `signed`, `min`, `max`, `padFractionalZeros` e `normalizeZeros`. A máscara agrupa os dígitos durante a digitação. Ao sair do campo, aplica os limites e completa com zeros.

Use `type` adequado e valide o valor no cliente e no servidor, mesmo com uma máscara.

:::example {id="components/inputs/mask" label="Número de telefone com uma máscara"}
:::

### Campo com ajuda junto ao rótulo

Coloque [botão de ajuda](/pt-br/smart/feedback/help-mark/) ao lado do rótulo para exibir uma explicação sob demanda. Dentro de `<label>`, o botão se tornaria o controle associado ao rótulo. Clicar no rótulo abriria a dica em vez de levar o foco ao campo. Use `<div class="sf-input">` como contêiner e `<label for>` com a classe `sf-input-text` como rótulo. Coloque o botão ao lado dele, em `sf-input-label`.

O script localiza automaticamente apenas `label.sf-input`. Para um contêiner `div`, chame `SF.Input.setState(wrapper, {})` após `sf-loader-ready`. A função define `aria-labelledby`, vincula a dica com `aria-describedby` e usa essas associações para exibir erros. Passe o próprio contêiner: a função não procura o elemento pai a partir de um filho de `div`. Essa estrutura não recebe máscara.

:::example {id="components/inputs/help-mark" label="Campo com um botão de ajuda ao lado do rótulo"}
:::

### Campo com botões de ação

Coloque ações como Copiar, Atualizar e Excluir na mesma linha, após o campo. Use o mesmo tamanho, por exemplo, botões de tamanho 1 para um campo `sf-input--size-1`. A linha `flex flex-wrap items-cross-end gap-1` permite quebra, e o campo com `grow basis-60` começa ocupando uma fração da linha e cresce até preencher o espaço disponível. Agrupe os botões em `flex gap-1` para que passem juntos para a linha de baixo. Use `items-cross-end` para alinhá-los à base do campo.

:::example {id="components/inputs/with-actions" label="Chave de API com botões"}
:::

## Estados

Os atributos do campo nativo controlam os estados. Apenas o erro exige uma classe no contêiner. O componente trata a passagem do ponteiro e o pressionamento automaticamente.

### Desabilitado

O atributo nativo `disabled` reduz o destaque da moldura, do texto e do rótulo. O campo deixa de receber foco e seu valor é omitido no envio do formulário.

:::example {id="components/inputs/state-disabled" label="Campo desabilitado nas duas variantes"}
:::

### Somente leitura

O atributo nativo `readonly` permite focar o campo, selecionar e copiar o valor. O formulário envia esse valor. Nas duas aparências, o campo somente leitura perde o preenchimento e ganha uma borda mais clara (`--sf-outline-variant`). Passar o ponteiro ou pressionar não muda a aparência.

:::example {id="components/inputs/state-readonly" label="Somente leitura"}
:::

### Erro

Aplique `error` ao contêiner e ao campo nativo para destacar a moldura e a dica na cor de erro. Escreva a mensagem na dica com `data-field-message="error"`. O script define `aria-invalid="true"` no campo e associa a mensagem por `aria-errormessage`.

:::example {id="components/inputs/state-error" label="Campo com erro nas duas variantes"}
:::

### Foco

Ao clicar no campo ou acessá-lo com Tab, aparece uma borda interna de 2 px na cor de foco. Como o contorno é interno, contêineres com rolagem não o cortam e elementos vizinhos permanecem no lugar. O campo preenchido em foco usa o mesmo fundo do campo com borda. Experimente clicar no campo ou usar Tab.

:::example {id="components/inputs/state-focus" label="Campo em foco"}
:::

## Acessibilidade

- Inclua um rótulo visível e deixe que o script o associe ao campo. Em um painel compacto sem rótulo visível, defina `aria-label` no campo.
- Os ícones na moldura são decorativos e recebem `aria-hidden="true"`. O rótulo e a dica comunicam o significado.
- Descreva o erro e explique como corrigir o valor.
- Deixe os botões fora de `<label>` quando acioná-los não deva mover o foco ao campo.
- No modo de cores forçadas, o contorno de foco usa uma cor do sistema. O ícone inicial e o texto final seguem a ordem da marcação e trocam de lado em layouts da direita para a esquerda.

## JavaScript

`SF.Input.setState(target, state)` altera o estado do campo. Passe o contêiner `label.sf-input` ou um de seus filhos como `target`. Para `div`, passe o próprio contêiner. O estado aceita `value`, `disabled`, `error` (ou `invalid`) e `errorMessage`. `value` também pode alterar um campo com `readonly`, que impede apenas a edição pelo usuário. O script escreve o erro na dica e cria uma se necessário. Uma string vazia limpa a mensagem. Cabe à aplicação restaurar a dica original. Alterar `value` dispara no campo um evento `input` que se propaga.

No exemplo, a página valida o endereço e mostra o erro na dica do campo. O segundo botão altera o valor por código.

:::example {id="components/inputs/set-state" label="Definir o estado do campo por código" preview=sandbox log="input" log_open=false}
:::

A função retorna `false` se o contêiner não tiver um campo nativo.

O componente registra a classe `Inputs`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('Inputs', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: 'E-mail corporativo', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

Os parâmetros incluem `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` ou `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (ou `invalid`) com `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon` e `mask` com `maskPattern` ou `maskOptions`. Por padrão, a classe cria um campo obrigatório com rótulo `Label` e placeholder `placeholder`. Defina `label`, `required` e `placeholder` explicitamente.

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-input` |
| Partes | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| Modificadores | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| Tamanhos | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-input` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-input-background-color` | Fundo do campo em repouso. Os estados de foco, erro e desabilitado têm preenchimentos próprios. | `var(--sf-transparent)`, varia de acordo com a aparência |
| `--sf-input-border-color` | Borda do campo em repouso. | `var(--sf-outline)`, varia de acordo com a aparência |
| `--sf-input-color` | Cor do texto digitado. | `inherit` |
| `--sf-input-radius` | Raio dos cantos do campo. | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | Espaçamento interno antes e depois do conteúdo no eixo da linha. | `calc(var(--sf-space-1) - var(--sf-px))`, varia de acordo com o tamanho |
| `--sf-input-padding-block` | Espaçamento interno acima e abaixo do conteúdo. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varia de acordo com o tamanho |
| `--sf-input-invalid-border-color` | Borda no estado de erro para a variante com borda. | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-input`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`: `none` | `box-shadow` |
| `--sf-input-field--line-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`: `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-hint`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field input`: `transparent` | `background-color` |
| `--sf-input-input--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--bordered input`: `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-label`: `transparent` | `background-color` |
| `--sf-input-label--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-label`: `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-label`: `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-left`: `transparent` | `background-color` |
| `--sf-input-placeholder--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-required`: `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-right`: `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input .sf-input-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-height-1/3)` | `line-height` |

## Veja também

- [Área de texto](/pt-br/components/forms/textarea/)
- [Quantidade](/pt-br/components/forms/quantity/)
- [Componente inteligente de campo de texto](/pt-br/smart/forms/inputs/)
