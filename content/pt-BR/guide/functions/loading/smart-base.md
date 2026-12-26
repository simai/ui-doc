---
title: "Carregar a base dos componentes inteligentes"
description: "Use SF.loadSmartBase e SF.smartBaseReady para acessar a base compartilhada em uma página que ainda não tem elementos inteligentes."
---

# Carregar a base dos componentes inteligentes

Todos os componentes inteligentes de uma página compartilham uma base que fornece a classe base, os modelos e o idioma da página. Normalmente, o primeiro elemento inteligente carrega-lo. Se um script do projeto precisar da base antes, por exemplo para definir o seu próprio componente, ligue para o `SF.loadSmartBase()`. O `SF.smartBaseReady` resolve-se uma vez que a base está disponível, no entanto ele foi carregado.

## Como usar

```js
const smart = await SF.loadSmartBase();   // o mesmo que SF.smart
const same = await SF.smartBaseReady;      // a base, independentemente de como foi carregada
```

| Membro | Comportamento |
|:---|:---|
| `SF.loadSmartBase()` | Carrega a base se necessário e resolve para `SF.smart`. Chamadas subsequentes reutilizam a base carregada. |
| `SF.smartBaseReady` | Resolve-se para o `SF.smart` quando um elemento inteligente ou o `SF.loadSmartBase()` carrega a base. A promessa em si não começa a carregar. |

## Disponibilidade

Ambas as APIs estão disponíveis após o `sf-loader-init`. A própria base está disponível uma vez carregada. Espere pelo Loader com o [`await SF.ready`](/pt-br/guide/functions/loading/ready/).

## Exemplo

O botão carrega a base e mostra os seus membros. Ambas as chamadas resolvem para o mesmo objeto `SF.smart`.

:::example {id="guide/functions/smart-base" label="Carregar a base" preview=sandbox log_console=true}
:::

## Casos especiais

- Numa página sem elementos inteligentes, o `SF.smartBaseReady` permanece pendente até que algo chame o `SF.loadSmartBase()`.
- Se o carregamento falhar, o `SF.loadSmartBase()` resolve para o `null` e registra o aviso `smart base load failed`. Verifique o resultado antes de usar o `extends`.
- Quando a base carrega, o `window` recebe o `sf-smart-base-ready` uma vez por página. Use a promessa se o seu script puder ser executado após esse evento.

## Veja também

- O [Definir um componente inteligente](/pt-br/guide/functions/loading/smart/) descreve os membros do `SF.smart` e como escrever um componente.
- O [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) explica como os componentes compartilham a base.
