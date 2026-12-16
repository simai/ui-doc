---
title: "Prontidão do Loader"
description: "Use SF.ready para aguardar o início do Loader ou executar uma função assim que o Loader e o documento estiverem prontos."
---

# Prontidão do Loader

O `SF.ready` diz a um script de página que o Loader começou e suas APIs estão disponíveis, incluindo o `SF.Loader`, o `SF.create`, o `SF.whenDefined` e o `SF.loadSmartBase`. Você pode aguardá-lo como uma promessa ou passar-lhe uma chamada de volta. Ambos os formulários funcionam se o script é executado antes ou depois do início do Loader.

## Como usar

```js
const SF = await window.SF.ready;      // window.SF com o Loader em execução
window.SF.ready((SF) => { /* … */ });  // chama a função quando estiver pronto
```

| Forma | Comportamento |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | Resolve para o `window.SF` uma vez que o Loader envia o `sf-loader-init`. A promessa nunca rejeita. |
| `SF.ready(fn)` | Chamadas `fn(window.SF)` uma vez, após o início do Loader e a análise do documento. Se ambas as condições já estiverem em vigor, a chamada de volta é executada de forma sincronizada. |
| `window.SF_ON_READY.push(fn)` | Faz filas de um callback de um script que se execuciona antes do `core.js`. Ele corre no mesmo ponto que um callback do `SF.ready`. |

## Disponibilidade

O Core expõe o `SF.ready` no `window.SF` assim que o `core.js` se executar, antes do script da página seguinte. Cada página tem uma instância. Carregando o `core.js` novamente ou carregando um pacote de componentes preserva essa instância.

## Exemplo

O exemplo verifica a disponibilidade na carga e novamente quando você clica no botão. A segunda verificação resolve imediatamente porque o Loader já começou.

:::example {id="guide/functions/ready" label="Prontidão do Loader" preview=sandbox log_console=true}
:::

Um script colocado antes do `core.js` pode fazer fila de chamadas:

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## Casos especiais

- Um ouvinte registrado após o lançamento do `sf-loader-init` perderá o evento. Use o `SF.ready` para lidar com qualquer ordem de inicialização.
- Os componentes e a base de componentes inteligentes têm suas próprias verificações de prontidão. Use o [Aguardar um elemento](/pt-br/guide/functions/loading/when-defined/) para um componente ou o [`SF.loadSmartBase()`](/pt-br/guide/functions/loading/smart-base/) para a base.

## Veja também

- O [Eventos Loader](/pt-br/guide/connection/loader/#eventos-do-loader) lista os eventos e a ordem em que as APIs aparecem.
- [Carregamento sob demanda](/pt-br/guide/functions/loading/loader/) descreve o `SF.Loader` API.
