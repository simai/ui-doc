---
title: "Máscaras de entrada"
description: "Use SF.Mask para aplicar máscaras de telefone, código e número a um campo ou formatar um valor sem criar um controle."
---

# Máscaras de entrada

A máscara orienta a digitação, inserindo pontuação no telefone, separadores em códigos ou agrupamento de dígitos em valores. Os campos do Framework aceitam máscaras pelo atributo `data-mask-pattern`. Use `SF.Mask` para aplicar a máscara por script a um campo personalizado ou criado dinamicamente, ou para formatar um valor sem criar um controle.

## Como usar

```js
const phone = await SF.Mask.create(input, {mask: '+{55} (00) 00000-0000', lazy: false});
phone.unmaskedValue;   // '5511987654321'
phone.destroy();

await SF.Mask.pipe('11987654321', '+{55} (00) 00000-0000');       // '+55 (11) 98765-4321'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: '.', radix: ',', scale: 2, padFractionalZeros: true}); // '1.234,50'
```

| Membro | Comportamento |
|:---|:---|
| `create(target, options)` | Aplica uma máscara a um campo especificado por elemento ou seletor. Resolve-se à instância da máscara do campo Ìs, ou `null` se o campo ou opções estiverem ausentes. |
| `pipe(value, mask)` | Resolve para a string formatada sem criar um campo. Passe uma string padrão ou objeto de opções como `mask`. |
| `destroy(instance)` | Remove a máscara, equivalente ao `instance.destroy()`. |
| `load()` | Resolve para a função que cria uma máscara. O `create` chama-a automaticamente. |

Num padrão, o `0` corresponde a um dígito, o `a` corresponde a uma letra e o `*` corresponde a qualquer caractere. Braces encerra uma parte fixa incluída no valor, como em `+{55}`. Um backslash (`\`) trata literalmente o seguinte caractere. Outros caracteres literais aparecem no campo, mas são excluídos do valor desmascarado.

| Opção | Comportamento |
|:---|:---|
| `mask` | Uma cadeia de padrão, `Number` para uma máscara numérica, uma expressão regular ou uma função. |
| `lazy` | Defina para `false` para mostrar o padrão completo com os marcadores de lugares imediatamente. Por padrão, os marcadores de lugares aparecem como os tipos de usuário. |
| `placeholderChar` | Caracter de marcador de lugares. Padrão para `_`. |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | Opções numéricas para o separador decimal (comma por padrão), separador de agrupamento, lugares decimais (dois por padrão), espaçamento interno de zero, limites inferiores e superiores, e se permitir um sinal menos. |

Em uma instância de máscara, o `value` é a string exibida, o `unmaskedValue` contém apenas caracteres inseridos e partes fixas, e o `typedValue` é um número para uma máscara numérica. As três propriedades são redigibles. Ligue para o `updateValue()` para reler o campo ou o `destroy()` para remover a máscara.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

O script aplica uma máscara de telefone e uma máscara de quantidade a dois campos. O log mostra o valor desmascarado após cada entrada.

:::example {id="guide/functions/mask" label="Máscaras de entrada" preview=sandbox log_console=true}
:::

## Casos especiais

- A validação numérica aplica-se ao `min`, `max` e `scale` quando o usuário deixa o campo. Entrada parcial como `12,` ou `-` permanece visível enquanto o usuário digita.
- Um caractere que não se encaixa na posição padrão atual move-se para a próxima posição que o aceita.

## Veja também

- O [Ingressos de texto](/pt-br/components/forms/inputs/) descreve o atributo `data-mask-pattern`.
- O [Datas, números e tamanhos](/pt-br/guide/functions/text/format/) mostra como mostrar um número na língua da página.
