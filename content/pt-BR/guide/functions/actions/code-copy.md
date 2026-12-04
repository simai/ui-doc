---
title: "Copiar código no texto"
description: "Use SF.codeCopy para copiar um trecho de código com o mouse ou o teclado e exibir uma breve confirmação ao lado dele."
---

# Copiar código no texto

Os leitores muitas vezes precisam copiar um nome de evento, comando ou URL de um parágrafo. Adicione `data-sf-code-copy` a um contêiner para transformar cada elemento `<code>` dentro dele em um botão de cópia. Clicando nele ou pressionando Digite cópias do texto e mostre brevemente o. Esta documentação usa o mesmo comportamento. Use o `SF.codeCopy` para copiar código de um script ou verifique se um elemento suporta copiar.

## Como usar

```html
<article data-sf-code-copy>
  <p>O <code>sf-button-press</code> é emitido após um clique.</p>
</article>
```

```js
await SF.codeCopy.copy(code);     // true se o conteúdo foi copiado
SF.codeCopy.isCopyable(code);      // indica se clicar neste elemento <code> copia seu conteúdo
SF.codeCopy.refresh(root);         // aplica novamente a marcação ao código dentro de root
```

| Membro | Comportamento |
|:---|:---|
| `copy(code)` | Copia o conteúdo de um elemento `<code>` e mostra o feedback do botão cópia ao lado dele. Resolve para `true` em caso de sucesso. Se o navegador recusar, ele seleciona o texto, mostra o atalho do teclado e resolve para `false`. |
| `isCopyable(code)` | Devolve se o usuário pode clicar neste elemento `<code>` para copiá-lo. |
| `refresh(root)` | Marca elementos elegíveis dentro do `root` e remove os marcadores de elementos que não se qualificam mais. Os contêineres novos e alterados também são detectados automaticamente. |

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr. O código inline é marcado uma vez que o documento foi analisado.

## Exemplo

Clique no código no parágrafo, ou pressione a Aba para focar e Insira para copiar. O botão adiciona outro parágrafo cujo código também pode ser copiado. O registro mostra o resultado do `isCopyable`.

:::example {id="guide/functions/code-copy" label="Copiar código no texto" preview=sandbox log_console=true}
:::

## Casos especiais

- Só o código inline é elegível. O código em um `<pre>`, `kbd`, `samp`, ou botão é deixado sozinho, assim como um elemento `<code>` com sua própria classe `sf-`.
- Defina o `data-sf-code-copy="false"` em um descendente para desativar a cópia naquela parte do contêiner.
- Liberar o ponteiro após selecionar o texto dentro do código preserva a seleção sem ativar uma cópia.
- A mensagem .Copied. vem do `sf-button-copy`. As cordas registradas para esse componente através do `SF.language.register` também se aplicam aqui.

## Veja também

- O [Copiar texto](/pt-br/guide/functions/actions/copy-text/) descreve a função subjacente da área de transferência.
- O [Tipografia](/pt-br/guide/size-and-type/typography/) mostra como o código inline é estilizado.
