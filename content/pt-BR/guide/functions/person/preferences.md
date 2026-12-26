---
title: "Preferências de visualização"
description: "Use SF.Preferences para salvar a ordem e a largura das colunas, a classificação e a densidade da lista no navegador e no aplicativo."
---

# Preferências de visualização

Quando os usuários mudam a ordem da coluna, ajustam as larguras, ordenam os registros ou escolhem uma densidade de lista, eles esperam a mesma visualização na próxima vez que a abrirem. O `SF.Preferences` dá aos componentes uma maneira comum de salvar essas opções. Um componente pode ler um valor com teclas sincronizada antes do seu primeiro renderização. O navegador armazena o valor localmente. Se o hospedeiro, como a Larena, suporta preferências do usuário, ele recebe uma cópia também.

## Como usar

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // valor ou null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                          // “Redefinir visualização”
```

| Membro | Comportamento |
|:---|:---|
| `read(key)` | Devolve imediatamente o valor fornecido pelo host, se disponível, caso contrário a cópia do navegador. Devolve o `null` se nenhum dos dois não existir. |
| `readMerged(...keys)` | Mescla os valores campo por campo, de geral para específico, como em `readMerged('sf-table/*', 'sf-table/orders')`. |
| `write(key, value)` | Salva um valor JSON simples no navegador. Se um host estiver conectado, envia o valor 400 ms após a última gravação. Salta valores duplicados. Devolve o `false` para uma chave inválida. |
| `remove(key)` | Remove o valor do navegador e hospedeiro e notifica os assinantes com o `null`. |
| `subscribe(key, listener)` | Chama o `listener(value, key)` quando um valor chega do host, muda em outra aba ou é removido. Devolve uma função de cancelamento da assinatura. |
| `preload(values)` | Fornece preferências de hospedagem para o usuário atual como `{key: value}`. Valores que diferem da cópia do navegador substituí-lo e são enviados aos assinantes. |
| `useHost(adapter)` | Conecte um adaptador de máquina com o `{save(key, value), remove(key), load?(keys)}`. |
| `load(keys)` | Solicita chaves que o hospedeiro ainda não tenha fornecido. |
| `hosted` | Indica se um hospedeiro está conectado. |
| `flush()` | Envia escreve imediatamente para o hospedeiro. Isto também acontece automaticamente quando o usuário deixa a página. |

Use uma tecla no formulário `<component>/<instance>`, como `sf-table/orders`. A tecla pode ter até 200 caracteres de comprimento. Suas partes podem conter letras, dígitos e os caracteres `_ . * : -`.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

O exemplo host armazena as preferências na memória, fornece-as através do `preload` e registra o que recebe. Escolha uma densidade para escrever a preferência. O host recebe-a após 400 ms. Use Reset para removê-la.

:::example {id="guide/functions/preferences" label="Preferências de visualização" preview=sandbox log_console=true}
:::

Você pode incluir os valores do host Ìs na marcação da página antes da primeira leitura:

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## Casos especiais

- Com uma chave faltando ou inválida, o `read` retorna o `null` e o `write` retorna o `false`. Nada é armazenado.
- Uma gravação local não chama seus próprios assinantes.
- Se o armazenamento do navegador não estiver disponível, por exemplo em um quadro de areia ou quando bloqueado pelas configurações do navegador, o `read` pode devolver apenas os valores fornecidos pelo hospedeiro. A escrita de uma chave que o hospedeiro nunca forneceu não a torna disponível para o `read`.

## Veja também

- [Visualizar preferências para componentes inteligentes](/pt-br/guide/smart-components/view-preferences/) lista as configurações que cada componente lembra.
- O [Regras de interação](/pt-br/guide/standards/interaction-rules/) explica onde as preferências são armazenadas e como reiniciá-las.
