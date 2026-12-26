---
title: "Altura mínima"
description: "Mantenha um elemento pelo menos tão alto quanto o pai, a janela ou o conteúdo, ou remova a altura mínima automática em um layout flex."
---

# Altura mínima

As classes de altura mínima definidas `min-height`. Um elemento pode crescer mais alto do que o valor especificado. Use-as quando um bloco deve preencher pelo menos a altura do pai ou da janela e ainda crescer com o seu conteúdo.

## Exemplos

### Altura dos pais

O contorno traçado marca um pai com altura `h-e6`. Com `min-h-full`, o elemento preenche a altura do pai mesmo que a sua própria altura esteja definida em `h-c0`.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### Altura do conteúdo

Cada amostra tem uma altura de `h-a8`, menor do que o texto necessário. Sem um mínimo, o texto se estende para além do fundo. `min-h-min`, `min-h-max` e `min-h-fit` expandem o elemento até a altura do conteúdo.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max e min-h-fit"}
:::

### Deslocando em uma coluna flex

Por padrão, um item flex não irá diminuir abaixo da altura do conteúdo, por isso a lista de ninhos é cortada no quadro em vez de rolar. A adição do `min-h-0` remove o mínimo. O item toma o espaço restante e a lista se desloca dentro dele.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 em uma coluna flex"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

[Condições](/pt-br/guide/utilities/conditions/)Os prefixos da janela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. Os prefixos de estado não estão disponíveis. Por exemplo, `sm:min-h-full`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um valor

- Use o `min-h-screen` para uma página ou seção introdutória que deve ser pelo menos tão alta quanto a janela e crescer com seu conteúdo.
- Use o `min-h-full` para um bloco que deve ser pelo menos tão alto quanto um pai com uma altura especificada.
- Use o `min-h-0` para um item flex ou grid com conteúdo removível.
- Use o `min-h-fit` para um elemento com uma altura fixa que deve expandir para evitar recortes de texto.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">Área de rolagem</div>
  </div>
</div>
```

### Mínimos responsivos

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima.

```html
<section class="md:min-h-screen">Seção introdutória</section>
```

## Limitações

- Esta família não tem passos de escala de tamanho. Use o [classes de altura](/pt-br/utilities/sizes/height/) para definir uma altura específica.
- O `min-h-full` requer um pai com uma altura especificada.
- `min-h-screen` é igual à altura da janela (`100vh`). Nos navegadores móveis, isso pode exceder a área visível enquanto a barra de endereço é exibida.
- A altura mínima tem prioridade sobre a altura e a altura máxima.
- Esta família não tem prefixos de estado.

## Veja também

- [Altura](/pt-br/utilities/sizes/height/)
- [Altura máxima](/pt-br/utilities/sizes/max-height/)
- [Largura mínima](/pt-br/utilities/sizes/min-width/)
- [Transbordamento](/pt-br/utilities/layout/overflow/)
