---
title: "Código de verificação"
description: "Receba um código de uso único em um único campo e mostre cada caractere em uma célula."
profile: reference
---

# Código de verificação

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

O componente recebe o código de uso único enviado por mensagem ou gerado em um aplicativo. Cada caractere aparece em uma célula, mas todas compartilham um campo nativo. Assim, colagem, preenchimento por SMS, gerenciadores de senhas e leitores de tela trabalham com o código inteiro.

## Exemplo

:::example {id="components/verification/overview" label="Código de seis dígitos" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## Marcação

Dentro de `div.sf-verification-form`, coloque o rótulo `label.sf-verification-form-label`, o elemento `sf-verification` com `input.sf-verification-input` e uma dica `sf-verification-form-hint`.

- O contêiner `sf-verification-form` recebe a classe de tamanho e as configurações. Em `data-length`, informe o número de caracteres (padrão 6, máximo 12). Em `data-mode`, indique o conjunto de caracteres aceitos. O script localiza os controles por `.sf-verification-form`.
- `sf-verification` com a mesma classe de tamanho forma a moldura das células. O script cria as células `sf-verification-cell` e as oculta das tecnologias assistivas.
- Um único `input.sf-verification-input` com `type="text"` armazena todo o código. O campo é transparente e cobre as células. O script define `maxlength` com o comprimento do código. Se ausentes, acrescenta `autocomplete="one-time-code"` e, para códigos numéricos, `inputmode="numeric"`.
- Use `label` com `for` apontando para o `id` do campo. Coloque a dica junto ao rótulo e associe-a ao campo com `aria-describedby`. Leitores de tela usam o rótulo como nome e a dica como descrição.
- O rótulo e a dica são opcionais. Se omitir o rótulo, defina `aria-label` no campo.
- `sf-verification-separator` é um separador curto entre grupos de células. `sf-verification-form-wrap` pertence à marcação anterior, com um campo por célula. O CSS ainda a aceita, mas a nova marcação dispensa ambas as partes.

## Variantes

### Aparência

`sf-verification--filled` • [Referência das classes](#classes)

Por padrão, cada célula tem uma borda. Aplique `sf-verification--filled` a `sf-verification` para usar preenchimento tonal. Enquanto o campo tem foco, as células usam fundo de superfície e borda. Nas duas variantes, a célula que receberá o próximo caractere usa a cor primária.

:::example {id="components/verification/styles" label="Células com borda e com preenchimento"}
:::

### Tamanho

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [Referência das classes](#classes)

Na moldura, escolha um dos cinco tamanhos entre `sf-verification--size-1/3` e `sf-verification--size-3` e use `sf-verification-form--size-*` correspondente no contêiner. As alturas coincidem com as dos botões e campos do mesmo tamanho: 28, 32, 40, 48 e 56 px, ou 24, 28, 36, 44 e 52 px em celulares. Células e texto acompanham a escala. Use o mesmo tamanho dos demais campos do formulário.

:::example {id="components/verification/sizes" label="Tamanhos de códigos de verificação"}
:::

### Caracteres

`data-mode="numeric"` (padrão) aceita apenas dígitos. `data-mode="alphanumeric"` aceita letras latinas e dígitos. Qualquer outro valor aceita todos os caracteres, exceto espaços. O script filtra os caracteres tanto na digitação quanto na colagem.

O [entrada de código inteligente](/pt-br/smart/forms/code-input/) aceita um alfabeto personalizado que pode excluir caracteres fáceis de confundir, como 0, O, 1 e I. Também permite converter para maiúsculas e agrupar caracteres, por exemplo, em 3 + 3. Use os atributos `charset`, `uppercase` e `groups`.

:::example {id="components/verification/modes" label="Caracteres"}
:::

### Comprimento

`data-length` define o número de células e o limite de caracteres. Quando omitido, o controle usa `maxlength` do campo. Na ausência de ambos, o padrão é seis caracteres.

:::example {id="components/verification/length" label="Códigos de quatro e seis caracteres"}
:::

## Estados

O campo nativo controla o foco e o estado desabilitado. Uma classe no contêiner indica erro. O componente trata a passagem do ponteiro automaticamente.

### Erro

A classe `error` no contêiner aplica a cor de erro às células e à dica. Associe a mensagem ao campo com `aria-describedby`. O campo recebe `aria-invalid="true"`. Quando o usuário volta a digitar, o script remove a classe e `aria-invalid`.

:::example {id="components/verification/state-error" label="Código inválido"}
:::

### Desabilitado

O atributo nativo `disabled` reduz o destaque das células. O campo deixa de receber foco e seu valor é omitido no envio.

:::example {id="components/verification/state-disabled" label="Campo de código desabilitado"}
:::

### Foco

O foco destaca a célula que receberá o próximo caractere. Clicar e pressionar Tab produzem o mesmo indicador, como nos campos de texto. A borda interna de 2 px usa a cor de foco sem alterar o tamanho da célula nem gerar um anel externo. Experimente clicar no campo ou usar Tab.

:::example {id="components/verification/state-focus" label="Campo de código em foco"}
:::

## Acessibilidade

- Como um único campo armazena o código, o leitor de tela consegue ler o valor inteiro. As células individuais ficam ocultas das tecnologias assistivas.
- `autocomplete="one-time-code"` permite que o celular preencha o código recebido por mensagem. A colagem também preenche o código inteiro.
- Os dígitos seguem sempre da esquerda para a direita, inclusive em interfaces da direita para a esquerda.
- Informe na dica quantos caracteres o usuário deve digitar e onde encontrar o código. Descreva os erros em texto.
- No modo de cores forçadas, as células e a borda de foco usam cores do sistema.

## JavaScript

Ao inserir o último caractere, o controle dispara no contêiner o evento `verification:complete`, que se propaga. `detail.value` contém o código. A aplicação decide se envia o formulário.

:::example {id="components/verification/complete" label="Verificar o código" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` oferece três funções. Passe o contêiner ou qualquer elemento dentro dele como `target`.

| Função | Comportamento |
| :--- | :--- |
| `SF.Verification.getValue(target)` | Retorna o código digitado após aplicar o filtro de `data-mode`. |
| `SF.Verification.setValue(target, value)` | Define o código, redesenha as células e retorna `true`. Dispara `verification:complete` quando o código está completo. |
| `SF.Verification.initAll(root)` | Inicializa os campos de código dentro de `root`. O script inicializa automaticamente os novos campos da página. |

## Classes

**`sf-verification`**

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-verification` |
| Partes | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| Modificadores | `sf-verification--filled` |
| Tamanhos | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-verification-form` |
| Partes | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| Modificadores | `sf-verification-form--filled` |
| Tamanhos | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-verification` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-verification-background-color` | Fundo da célula em repouso: cor de superfície na variante com borda e preenchimento tonal na variante preenchida. A variante preenchida em foco e os estados de erro e desabilitado têm preenchimentos próprios. | `var(--sf-transparent)`, varia de acordo com a aparência |
| `--sf-verification-border-color` | Borda da célula em repouso. A célula atual e os estados de ponteiro, erro e desabilitado têm bordas próprias. Na variante preenchida, a célula em repouso fica sem borda. | `var(--sf-outline)` |
| `--sf-verification-border-width` | Largura da borda da célula. | `var(--sf-px)` |
| `--sf-verification-radius` | Raio dos cantos das células e do contorno de foco ao redor delas. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | Cor do caractere. Os estados de erro e desabilitado usam cores próprias. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | Largura e altura da célula. Quando definido, o valor vale para todos os tamanhos. | `var(--sf-ui-1--control-height)`, varia de acordo com o tamanho |
| `--sf-verification-gap` | Espaçamento entre as células. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | Borda da célula quando o código apresenta erro. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-verification`, `.sf-verification-form`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-verification--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-verification--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## Veja também

- [Campos de texto](/pt-br/components/forms/inputs/)
