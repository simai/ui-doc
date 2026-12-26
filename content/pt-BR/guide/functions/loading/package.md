---
title: "API dos conjuntos de componentes"
description: "Acesse com SF.package as funções exportadas pelos conjuntos pro, view, chat, mail, editor, effects e chart."
---

# API dos conjuntos de componentes

Os conjuntos de componentes (pro, visualização, chat, e- mail, editor, efeitos e gráfico) são adicionados a uma página separadamente do SIMAI Framework. Cada conjunto pode exportar funções para scripts de páginas. O `SF.package('<set>')` retorna uma promessa para o objeto registrado pelo conjunto. Veja a documentação do conjunto para suas funções e parâmetros.

## Como usar

```js
const effects = await SF.package('effects');
```

| Parâmetro | Finalidade |
|:---|:---|
| `name` | O nome definido como declarado no script Cores `data-sf-sets` ou no `SF_BOOT_CONFIG.packages`. |

A promessa retorna as funções exportadas pelo conjunto. O pacote as disponibiliza por `SF.RuleLoader.registerPackage(name, {exports})`. Se o código do conjunto ainda não estiver disponível, o Loader carrega o elemento da API.

## Disponibilidade

O Core expõe o `SF.package` assim que o `core.js` correr. Uma chamada feita antes do Loader começar a esperar por ele.

## Exemplo

O primeiro botão solicita o conjunto `pro`, que esta página declara. O segundo solicita o `chart`, que não faz. O registro mostra as exportações do primeiro conjunto e o erro para o conjunto não declarado.

:::example {id="guide/functions/package" label="API dos conjuntos de componentes" preview=sandbox log_console=true}
:::

Declare um conjunto no script Core:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## Casos especiais

- Se a página não declarar o conjunto, a promessa rejeita com um erro mostrando a declaração a adicionar: `data-sf-sets="<set>"` no script Core ou `SF_BOOT_CONFIG.packages.<set> = true`.
- Se um conjunto declarado não fornecer exportações dentro de dez segundos, a promessa rejeita com o `gave no exports within 10000 ms`.

## Veja também

- O [Conectar um conjunto de componentes](/pt-br/sets/connect/) cobre declarações, versões e URLs definidos.
- O [Conjuntos de componentes](/pt-br/sets/) lista os conjuntos disponíveis e sua documentação.
