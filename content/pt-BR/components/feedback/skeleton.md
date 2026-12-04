---
title: "Esqueleto de carregamento"
description: "Reserve espaço para o conteúdo durante o carregamento reproduzindo suas formas e dimensões."
profile: reference
---

# Esqueleto de carregamento

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

O esqueleto de carregamento reserva espaço e reproduz a forma do conteúdo que virá, como linhas de texto, um avatar ou uma imagem. Assim, o layout permanece estável quando os dados chegam. Para uma operação curta sem layout previsível, use [indicador giratório](/pt-br/components/feedback/spinner/). Se não houver dados, use [marcador de local](/pt-br/components/feedback/placeholder/).

## Exemplo

:::example {id="components/skeleton/basic" label="Carregamento de um perfil"}
:::

## Marcação

O exemplo mostra a marcação mínima: um contêiner `sf-skeleton` com formas `sf-skeleton-text`.

- `sf-skeleton` empilha as formas verticalmente, sem espaço entre elas, e recebe a classe de animação. Sem essa classe, as formas ficam paradas.
- `sf-skeleton-text` desenha uma forma. Defina a altura com `sf-skeleton-text--size-*` e a largura com utilitários (`w-full`, `w-1/2`) ou dimensões do Framework.
- Aplique a classe de formato à própria forma: `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded` ou `sf-skeleton-icon`.
- Oculte o contêiner dos leitores de tela com `aria-hidden="true"` e marque a região que aguarda o conteúdo com `aria-busy="true"`.

## Variantes

### Formato

Sem classe de formato, a forma representa uma linha de texto com o raio dos cantos dos botões e campos (`--sf-radius--ui`). Use `sf-skeleton-circle` para avatar ou ícone, `sf-skeleton-square` para botão ou miniatura com cantos de controle e `sf-skeleton-rounded` para cartão ou imagem com o raio do cartão (`--sf-radius--surface`). Sem largura e altura explícitas, a forma é quadrada no passo escolhido. Em `1`, ela tem a altura de um botão. `sf-skeleton-icon` iguala largura e altura para um ícone quadrado ou, com `sf-skeleton-circle`, para um avatar circular.

:::example {id="components/skeleton/overview" label="Formatos do esqueleto"}
:::

### Tamanho

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [referência da classe](#classes)

As classes de `sf-skeleton-text--size-1/7` a `sf-skeleton-text--size-7` seguem a escala tipográfica do Framework. Para texto, escolha o tamanho final da fonte. A barra tem a altura de uma maiúscula (0,727 vezes o tamanho da fonte, arredondado para um número par de pixels): 8, 10, 12, 14 e 18 px para fontes de 12, 14, 16, 20 e 24 px. Cada barra fica centralizada na altura de linha correspondente. Barras consecutivas ocupam o espaço das linhas de texto, evitando deslocamentos quando os dados chegam. Círculos, quadrados, ícones e formas com altura explícita usam exatamente essa altura. `--sf-skeleton-text--height` define a fonte usada para calcular a barra, o ícone e as formas sem dimensões explícitas. Defina a altura da linha separadamente com `--sf-skeleton-text--line`. Os passos `1/7`, `1/6` e `1/5` são mais finos que qualquer tamanho de texto. Use-os para um divisor ou uma linha abaixo de um título.

:::example {id="components/skeleton/sizes" label="Tamanhos das formas"}
:::

### Movimento

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [referência da classe](#classes)

A classe do contêiner controla o movimento de todas as formas. `sf-skeleton--animation-pulse` varia suavemente a opacidade, `sf-skeleton--animation-wave` desloca um brilho pela forma e `sf-skeleton--animation-none` a mantém parada. A preferência do sistema por movimento reduzido desativa as animações de pulso e onda.

:::example {id="components/skeleton/motion" label="Movimento do esqueleto"}
:::

## Acessibilidade

- Oculte as formas dos leitores de tela com `aria-hidden="true"` e mantenha-as fora da sequência de foco.
- Defina `aria-busy="true"` na região durante o carregamento e `aria-busy="false"` após a substituição. Se a espera for perceptível, anuncie o carregamento com texto `sr-only` ou em uma região `role="status"`.
- Em caso de falha, substitua o esqueleto por uma mensagem clara e ofereça uma ação de recuperação.
- No modo de cores forçadas, as formas usam a cor de texto do sistema e o brilho é desativado.

## JavaScript

O componente registra a classe `Skeleton`, que cria o contêiner e as formas a partir dos parâmetros. `SF.Loader` já está disponível quando `sf-loader-init` ocorre em `window`. Após o registro, `SF.Loader.ready('Skeleton', callback)` passa a classe à função de retorno.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

Os parâmetros incluem `count` (1 a 20 formas), `size` (passo de altura), `width` e `height` (um valor por forma, separado por vírgula, em porcentagem ou em dimensões do Framework, como `d2`), `animation` (padrão `pulse`, ou `wave` ou `none`) e `variant` (`text`, `circle`, `square` ou `rounded`). Defina `type: 'icon'` para uma forma quadrada. O contêiner recebe `aria-hidden="true"` automaticamente. O componente não dispara eventos.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-skeleton` |
| Peças | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| Modificadores | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-skeleton`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-skeleton-background-color` | Cor de fundo das barras e formas que reservam o espaço. | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | Brilho que percorre a barra na animação em onda. | `var(--sf-surface-container-active)` (varia conforme animação) |
| `--sf-skeleton-radius` | Raio dos cantos das barras. As formas circulares permanecem redondas. | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | Espaço entre barras repetidas. Linhas de texto são empilhadas sem esse intervalo. | `0` |
| `--sf-skeleton-animation-duration` | Duração de um pulso ou de uma onda. | `calc(var(--sf-duration-slow) * 3)` (varia conforme animação) |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-skeleton`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | Sem valor padrão. Definida por modificadores, como `.sf-skeleton-text`: `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | Sem valor padrão. Definida por modificadores, como `.sf-skeleton-text--size-1`: `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | Sem valor padrão. Definida por modificadores, como `.sf-skeleton-text--size-1`: `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | Sem valor padrão. Definida por modificadores, como `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | Sem valor padrão. Definida por modificadores, como `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## Veja também

- [Indicador giratório](/pt-br/components/feedback/spinner/)
- [Espaço reservado](/pt-br/components/feedback/placeholder/)
- [Componente inteligente de esqueleto](/pt-br/smart/feedback/skeleton/)
