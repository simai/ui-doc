---
title: "HTML externo"
description: "Use SF.sanitizeHtml e SF.safeHref para inserir HTML externo e remover scripts, manipuladores de eventos e links inseguros."
---

# HTML externo

Antes de inserir o HTML de uma fonte externa, como uma resposta do servidor, mensagem do usuário ou assistente de IA, passe-o através do `SF.sanitizeHtml`. A função mantém parágrafos, listas, ênfase, código, tabelas e links seguros. Remove scripts, gestores de eventos, estilos e conteúdo que poderiam carregar ou executar código externo. Use o `SF.safeHref` para verificar um destino de link.

## Como usar

```js
element.replaceChildren(SF.sanitizeHtml(html));                // DocumentFragment
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});            // uma lista ainda mais restrita
SF.sanitizeHtml(html, {codeLanguage: true});                    // mantém language-* no elemento <code>
SF.safeHref('https://example.com/a');                           // URL ou null
```

| Parâmetro | Finalidade |
|:---|:---|
| `html` | string HTML. Uma string vazia ou um valor não- string produz um fragmento vazio. |
| `elements` | Uma lista mais estreita de elementos permitidos. Não pode habilitar os elementos que o desintoxicador desativou. |
| `codeLanguage` | Quando `true`, mantém uma classe `language-*` no `<code>` para realce da sintaxe. Desativado por padrão. |
| `document` | Document no qual criar o fragmento. Padrão para o documento da página. |

`SF.sanitizeHtml` retorna um `DocumentFragment` que você pode inserir com `append` ou `replaceChildren`. `SF.safeHref(url)` retorna a URL para `http:`, `https:`, `mailto:`, ou um caminho relativo ao site- raiz como `/docs/a`. Caso contrário, retorna o `null`.

## O que o sanitizador preserva

- **Elementos permitidos:** `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **Removido com o conteúdo:** `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button`, e outros elementos cujo conteúdo não é texto orientado para o leitor.
- **Elementos não envoltos:** Outros elementos, incluindo `div`, `span`, `h1` e `b`, são substituídos pelo texto e filhos deles.
- **Atributos:** O desinfectante mantém um `href` aprovado nos links e `colspan`, `rowspan` e `scope` nas células da tabela. Outros atributos de entrada são despojados, além da classe de idioma de código opcional descrita acima. As conexões retenção abertas em uma nova aba com o `rel="noopener noreferrer nofollow"`.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

A entrada contém HTML com um script, um gestor de eventos, uma imagem e um link `javascript:`. Clique no botão para limpar a marcação e inserir o resultado abaixo. O registro mostra a saída.

:::example {id="guide/functions/sanitize-html" label="Sanificar o HTML externo" preview=sandbox log_console=true}
:::

## Casos especiais

- A análise ocorre dentro de um `<template>`. Scripts, cargas de recursos e manipuladores de eventos permanecem inativos durante a desintoxicação.
- Um link rejeitado pelo `SF.safeHref` torna-se texto simples. Caminhos como `//host` e `/\host` podem apontar para fora do site e são rejeitados.
- Use a sanidade para conteúdo fornecido externamente. O próprio marcador confiável do site pode ser inserido diretamente.

## Veja também

- O [Incluir um fragmento de página](/pt-br/smart/content/include/) carrega o próprio marcador do site pelo URL.
- O [Criar um elemento](/pt-br/guide/functions/loading/create/) define o conteúdo de elementos a partir de um script.
