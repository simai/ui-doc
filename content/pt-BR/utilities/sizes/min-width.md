---
title: "Largura mínima"
description: "Mantenha um elemento pelo menos tão largo quanto o seu pai ou conteúdo, ou remova a largura mínima automática em um layout flex."
---

# Largura mínima

Classes de largura mínima definidas `min-width`. Um elemento pode crescer mais do que o valor especificado. Uma escolha comum é `min-w-0`, que permite que um item flex encolhemento tão longo texto pode ser truncado com reticências.

## Exemplos

### Truncando texto em uma linha flex

Por padrão, um item flex não irá diminuir abaixo da sua largura de conteúdo. Um nome de arquivo longo permanece ao longo e empurra a etiqueta para além da borda. Com o `min-w-0`, o item se encolhe e o texto se trunca com reticências.

:::example {id="utilities/sizes/min-width" label="min-w-0 em uma linha flex"}
:::

### Conteúdo e larguras dos pais

O contorno traçado marca o pai. Todas as amostras usam o `w-0`, por isso o mínimo determina a sua largura. O `min-w-min` encaixa na palavra mais longa. O `min-w-max` encaixa toda a linha mesmo que se estenda além do pai. O `min-w-fit` encaixa a linha até a largura do pai. O `min-w-full` corresponde à largura do pai.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit e min-w-full"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

[Condições](/pt-br/guide/utilities/conditions/)Os prefixos da janela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Por exemplo, `sm:min-w-min`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam tokens de tema. Mudar um token afeta cada regra de classe, componente e tema que o usa. Defina o token no tema do seu projeto em vez de em um elemento individual. Veja o [Todos os tokens](/pt-br/guide/colour/all-tokens/) para a lista completa.

| Variável | Valor padrão |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## Como usar

### Escolhendo um valor

- Use o `min-w-0` para um item flex ou grid contendo texto que deve envolver ou truncar.
- Use o `min-w-max` para um botão ou rótulo cujo texto deve permanecer em uma linha.
- Use o `min-w-full` para um elemento que deve ser pelo menos tão largo quanto o pai, como uma tabela em uma quebra de linha de rolagem.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">Nome de arquivo muito longo.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### Mínimos responsivos

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## Limitações

- Esta família não tem passos de escala de tamanho. Use o [classes de largura](/pt-br/utilities/sizes/width/) para definir uma largura específica.
- A largura mínima tem prioridade sobre a largura e a largura máxima.
- `min-w-max` e `min-w-full` podem tornar um elemento mais amplo do que o pai, causando rolagem horizontal em telas estreitas.
- Esta família não tem prefixos de estado.

## Veja também

- [Largura](/pt-br/utilities/sizes/width/)
- [Largura máxima](/pt-br/utilities/sizes/max-width/)
- [Altura mínima](/pt-br/utilities/sizes/min-height/)
- [Transbordamento de texto](/pt-br/utilities/typography/text-overflow/)
- [Flexibilidade](/pt-br/utilities/flex/flexibility/)
