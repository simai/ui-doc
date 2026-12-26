---
title: "Textos dos componentes"
description: "Use SF.pageLanguage e SF.pageText para identificar o idioma de um nó e buscar um texto de componente nesse idioma."
---

# Textos dos componentes

Os rótulos, as mensagens e os componentes do projeto devem usar o mesmo idioma dos componentes do Framework ao redor. `SF.pageLanguage(node)` retorna o idioma em vigor para um nó. `SF.pageText` procura o texto no dicionário do componente e considera os valores registrados com `SF.language.register`.

## Como usar

```js
const WORDS = {'pt-BR': {empty: 'Nenhum registro ainda'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                         // 'pt-BR' para um nó dentro de uma região em português do Brasil
SF.pageText(WORDS, 'empty', node);             // 'Nenhum registro ainda'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // com os textos registrados para shop-cart
```

| Função | Valor de retorno |
|:---|:---|
| `SF.pageLanguage(node)` | O idioma do nó sem uma região, como `pt`. Verifica o `[lang]` mais próximo abaixo de `<html>`, o idioma selecionado pelo `SF.language.use()`, e depois `<html lang>`. Padrãos para `en`. |
| `SF.pageText(dictionary, key, node, component)` | A string para `key` no idioma do nó. Verifica as strings registradas para `component` (por padrão para a rótulo do nó), em seguida, `dictionary`. Repetir a busca pela língua sem a região, em seguida, para o inglês. |

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

Dois blocos com diferentes atributos `lang` procuram a mesma chave no mesmo dicionário. O botão usa o `SF.language.register` para sobrepor a string de uma língua. O bloco correspondente mostra o novo texto.

:::example {id="guide/functions/page-text" label="Textos dos componentes" preview=sandbox log_console=true}
:::

## Casos especiais

- Se a busca não encontrar nenhuma tradução, ela retorna a chave em si.
- A busca de linguagem cruza os limites do DOM da sombra. Um nó dentro de um elemento inteligente herda a língua da região que contém o elemento.

## Veja também

- O [Idioma da página](/pt-br/guide/functions/text/language/) cobre a seleção de um idioma e o registro de strings.
- O [Idioma da interface](/pt-br/guide/size-and-type/language/) descreve a ordem de busca de string.
