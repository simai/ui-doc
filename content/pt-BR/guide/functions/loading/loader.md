---
title: "Carregamento sob demanda"
description: "Use SF.Loader para carregar elementos ausentes da marcação, aguardar um componente baseado em classes ou observar componentes inseridos em uma região."
---

# Carregamento sob demanda

O Loader encontra componentes na marcação de página e carrega o seu código automaticamente. Use o `SF.Loader` para pré- carregar um elemento que você irá inserir mais tarde, como um menu ou um editor de diálogo, e descubra quais rótulos carregadas. Também pode devolver um componente registrado baseado em classes e assistir a uma região onde um elemento renderiza novo conteúdo.

## Como usar

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* component class or object */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| Membro | Comportamento |
|:---|:---|
| `ensure(tags, {timeout})` | Carrega os elementos nomeados numa cadeia ou array. Um nome curto como `input-date` significa `sf-input-date`. Resolve-se para `{ready, missing}`, listando rótulos definidas e não definidas. O tempo de saída é de 3000 milisegundos. Use o `Infinity` para esperar indefinidamente. A promessa nunca rejeita. As rótulos já definidas não requerem trabalho adicional. |
| `ready(name, callback)` | Chamadas `callback` com uma classe ou um objeto de componente baseado em classes uma vez registrado, ou imediatamente se já registrado. Use o seu nome de registro (`Inputs`, `Toast`), que pode diferir do nome do objeto (`SF.Input`). Esta chamada não começa a carregar. |
| `ensurePlugin(name)` | Carrega uma regra de componente ou utilitário por nome como se a sua classe tivesse aparecido na marcação. Devolve o `false` se a regra não existir. |
| `watch(root)` | Diz ao Loader para digitalizar uma região onde um elemento renderiza conteúdo, como um painel ou diálogo no final do `body`. O Loader continua a carregar os componentes adicionados lá. Devolve uma função que pára de assistir à região. |
| `unwatch(root)` | Para de assistir a uma região registrada com o `watch`. |
| `preloadIcons(entries)` | Adiciona ícones ao primeiro pedido de fonte de ícone quando o componente descobre seus nomes apenas na hora de execução. Veja o [Icones](/pt-br/components/content/icons/#javascript). |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | Leia e mude o [tema da página](/pt-br/guide/functions/actions/theme/). |
| `clearCache()` | Limpa as listas de regra salvas no navegador. O Loader as reconstruirá na próxima página. |
| `smartPath`, `minified` | A URL do diretório do componente inteligente da distribuição e uma bandeira indicando arquivos minificados. |

`registerComponent` e `ensureSmartElementLoaded` são usados internamente pelos componentes e Loader.

## Disponibilidade

O `SF.Loader` está disponível após o início do Loader e o envio do `sf-loader-init`. Use o [`await SF.ready`](/pt-br/guide/functions/loading/ready/) para esperar por ele.

## Exemplo

O botão solicita um campo de quantidades que falta na marcação e uma rótulo que não existe. O log mostra qual tag foi definida, e o campo de quantidade aparece abaixo do botão.

:::example {id="guide/functions/loader" label="Carregamento sob demanda" preview=sandbox log_console=true}
:::

## Casos especiais

- O `ensure` lista as rótulos sem regra ou um tempo de extinção expirado no `missing`. Entregue os componentes disponíveis e forneça um retalho para o resto.
- O Loader carrega automaticamente elementos já na marcação. Veja o [Aguardar um elemento](/pt-br/guide/functions/loading/when-defined/) para esperar pelas suas definições.
- Um elemento renderizado mais tarde dentro de outra região componente pode permanecer indefinido a menos que você ligue para o `watch`. O Loader varre a página, que não inclui automaticamente todos os conteúdos renderizados do componente.

## Veja também

- [Como funciona o Loader](/pt-br/guide/connection/loader/) explica as regras de carregamento, as dependências e o cache.
- O [Criar um elemento](/pt-br/guide/functions/loading/create/) mostra como criar um elemento e esperar por ele.
