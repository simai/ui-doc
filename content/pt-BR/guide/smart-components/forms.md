---
title: "Campos de formulário"
description: "Veja como os campos inteligentes participam do formulário, enviam valores, redefinem e restauram o estado, comunicam erros e tratam valores herdados."
---

# Campos de formulário

O campo inteligente participa do formulário HTML como um controle nativo: o formulário pode ler, enviar, redefinir e validar seu valor. Veja a seção `form` do manifesto, o comportamento e a validação dos campos, as composições que agrupam campos e as características compartilhadas, como valores herdados.

## Seção `form`

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

Esta seção identifica o valor do componente que serve como o valor do campo. Ele especifica onde obter o nome do campo, valor padrão e configurações necessárias, desativadas e somente de leitura. Também especifica o valor a enviar e o valor a restaurar no reset.

## Garantias do campo

1. **Associação de formulários.** O campo é um elemento personalizado associado ao formulário (`static formAssociated`, `ElementInternals`). Os APIs de formulários e seletores funcionam com o elemento em si: `form.elements`, `FormData`, `fieldset[disabled]`, `form.reset()`, e `:invalid`.
2. **Formato de submissão.** O valor enviado é independente da língua da página. Por exemplo, um campo que mostra o `2,567.50` apresenta o `2567.50`, com um ponto decimal e sem separadores de agrupamento. Um interruptor que está ligado e não tem o `value` apresenta o `on`, assim como uma caixa de seleção nativa.
3. **Quando enviar.** Campos e campos desativados sem nome não enviarão nada. Os campos somente de leitura enviarão seus valores.
4. **Redefinir e restaurar.** No `form.reset()`, o campo restaura o seu valor padrão sem enviar eventos. Ele restaura o estado salvo através do `formStateRestoreCallback`.
5. **Validação.** O campo expõe `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `form`, e `labels`.
6. **Comandos internos.** Os componentes renderizam no DOM da luz, de modo que um `<input>` interno, `<select>` ou um switch com um atributo `name` participariam no formulário da página. Deixe o `name` desativado para que o componente contribua apenas com seu próprio valor.

O padrão chama para enviar valores através do `ElementInternals`. Alguns campos ainda submetem o seu valor através de um `input` oculto.

## Validação de valores

- Cada campo declara os erros de validação que pode relatar. As categorias correspondem ao navegador `ValidityState`:

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- O `invalid` é o estado de erro **visível**. Torna-se ativo quando a validação falha após o usuário interagir com o campo.
- A ação `set-error {message}` configura o `custom-error` e impede a submissão de formulários. O padrão requer o erro para bloquear a submissão, bem como alterar a aparência do campo. Atualmente, o `sf-input-quantity` e o `sf-input-image` fornecem esta ação.
- Use o `error-message` para fornecer texto de erro personalizado.

```js
// #amount é o campo de quantidade <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: 'A quantidade supera o estoque disponível' });
amount.form.reportValidity(); // false: impede o envio do formulário
```

## Composição como formulário

Uma montagem cujas partes são campos de forma pode declarar o `"form": {"aggregates": true}`. A compilação adiciona os seguintes membros da interface:

| Membro | Nome | Comportamento |
|:---|:---|:---|
| Valor | `valid` | Verdadeiro quando cada campo presente atualmente passa validação. |
| Valor | `value` | Um objeto que contém valores de campo chaveados por papel, por exemplo `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}`. |
| Ação | `check-validity` | Devolve o `applied` se cada campo é válido. Caso contrário, retorna o `refused {reason: invalid}` e mostra o erro em cada campo inválido. |
| Ação | `reset` | Restaura cada campo ao seu valor padrão. |

- As partes omitidas pelo `if` e as partes num contêiner oculto (`hidden`) são excluídas do `valid` e do `value`. Veja o [Mostrar e ocultar partes](/pt-br/guide/smart-components/assemblies/#mostrar-e-ocultar-partes).
- Dentro da montagem, as chaves `valid` e `value` são derivadas adicionadas pela compilação. As regras e outras chaves derivadas podem lê-las. Nenhuma das chaves tem um escritor. Uma montagem pai pode ligá-las como qualquer outro valor.
- Um `<form>` nativo em torno da montagem continua a funcionar porque cada campo tem sua própria associação de formulários.

Use uma chave derivada para desativar o botão de submissão enquanto o formulário não for válido:

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## Eventos `input` e `change`

Ambos os eventos relatam alterações no usuário. O campo envia o `change` uma vez quando o usuário comete um valor, por exemplo, pressionando Enter, deixando o campo ou pressionando um botão de passo. Se segurar um botão de passo produz um `change` para toda a sequência. Uma redefinição iniciada pelo usuário para um valor herdado reporta uma alteração com o `source: reset`.

## Características compartilhadas

Um traço define uma interface compartilhada por vários componentes. Declare o traço uma vez e inclua-o num manifesto de componentes:

```json
"traits": ["field-inherit@1"]
```

- Um diretório de traços contém `trait.json` para suas configurações, valores, eventos e ações, um fragmento de modelo incluído com o `<x-include>` e um diretório `lang/`.
- A compilação combina o traço na interface do componente. A validação falha se um membro do traço e um membro do componente tiverem o mesmo nome.
- A documentação e o Estúdio descrevem o traço uma vez e ligam-se a ele.
- Um evento de traço usa o nome `sf-<trait>-<verb>` e inclui `tag` no `detail`, para que o formulário possa usar um ouvinte para todos os seus campos. Um componente pode adicionar `<tag>-<verb>` como um pseudônimo.

## Valores herdados com `field-inherit`

Um campo pode exibir um valor herdado de sua seção, modelo ou configurações globais. O traço `field-inherit` é usado por `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-color`, `sf-switch`, e `sf-input-quantity`. Ele fornece estes membros da interface:

| Membro | Nomes |
|:---|:---|
| Configurações | `inherited-value` (opcional), `inherited-text` (exibir texto), `reset-label` |
| Valor | `is-inherited` |
| Ação | `reset-to-inherited`, que retorna o `applied` ou o `refused` |
| Evento | `sf-field-reset {tag, value, inherited-value, name}`, um evento cancelável |

Enquanto o campo não tem valor próprio:

- Ele mostra o valor herdado como uma dica. No modo cores forçadas, a dica usa a cor do texto da página para indicar um valor herdado, em vez da cor do texto de exemplo do sistema.
- O formulário recebe um valor vazio, e o hospedeiro tem o atributo `data-inherited`.
- Um valor herdado ** não satisfaz o `required`**. O usuário deve fornecer um valor.

```html
<sf-input name="title" label="Título" inherited-value="Notícias da empresa"
          inherited-text="Das configurações da seção" required></sf-input>
```

## Veja também

- O [Modelo de componentes](/pt-br/guide/smart-components/model/) explica os valores padrão e atual.
- O [Na página](/pt-br/guide/smart-components/page/) cobre o evento `change` e os pedidos canceláveis.
- [Verificações](/pt-br/guide/smart-components/quality/) cobre validação do campo de formulário.
