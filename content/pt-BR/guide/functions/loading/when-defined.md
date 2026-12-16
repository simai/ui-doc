---
title: "Aguardar um elemento"
description: "Use SF.whenDefined para aguardar a definição dos elementos inteligentes e acessar suas propriedades e métodos."
---

# Aguardar um elemento

Um elemento inteligente na marcação torna-se utilizável uma vez que o Loader carrega o seu código e a rótulo foi definida. O `SF.whenDefined` espera até que as propriedades e métodos do elemento estejam disponíveis. Aceita nomes de framework curtos e nomes de elementos de pacote completos e pode esperar por várias rótulos ao mesmo tempo.

## Como usar

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| Argumento | Valores aceitos |
|:---|:---|
| Etiquetas | Uma string, uma array de strings ou vários argumentos de string. Um nome curto como `input-date` resolve para `sf-input-date`. Um nome completo de elemento de pacote como `shop-catalog` é usado como dado se uma regra de pacote o declarar. |

A promessa resolve para uma array de nomes de rótulos completas em ordem de argumentos, mesmo para uma única tag. Sem argumentos, ela resolve imediatamente para uma array vazia.

## Disponibilidade

Disponível ao lado do `SF.Loader` após o `sf-loader-init`. Aguarde pelo Loader com o [`await SF.ready`](/pt-br/guide/functions/loading/ready/).

## Exemplo

Uma carta métrica já está na marcação. Assim que o Loader carrega-la, a promessa resolve-se e o exemplo lê o valor do elemento. O segundo botão espera por uma rótulo que está ausente. Após três segundos, o registro mostra que a promessa ainda está pendente.

:::example {id="guide/functions/when-defined" label="Aguardar um elemento" preview=sandbox log_console=true}
:::

## Casos especiais

- O `SF.whenDefined` não inicia uma carga. Se uma rótulo estiver ausente e nada a carregar, a promessa permanece indefinidamente pendente. Use o [`SF.Loader.ensure()`](/pt-br/guide/functions/loading/loader/) ou o [`SF.createAsync()`](/pt-br/guide/functions/loading/create/) nesse caso.
- A definição pode preceder a renderização. Antes de ler dimensões ou conteúdo, também `await element.whenRendered()`. Veja o [Aguardar a definição do elemento](/pt-br/guide/smart-components/page/#aguardar-a-definição-do-elemento).
- Para uma rótulo de pacote cujas regras ainda não chegaram, a função espera em ambos os nomes, tais como `shop-catalog` e `sf-shop-catalog`. A primeira definição resolve a espera.
- Para uma tag de projeto sem regra de pacotes, use o `customElements.whenDefined('project-greeting')`. Sem regra, o `SF.whenDefined` interpreta o nome como uma tag de framework.

## Veja também

- O [Eventos Loader](/pt-br/guide/connection/loader/#eventos-do-loader) explica quando cada API fica disponível.
- O [Usando componentes inteligentes em uma página](/pt-br/guide/smart-components/page/) cobre propriedades, métodos e eventos de elementos.
