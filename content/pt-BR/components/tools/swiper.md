---
title: "Motor de deslizamento"
description: "Percorra slides com botões, teclado ou gestos de arrastar. O motor atende carrosséis e galerias."
profile: reference
---

# Motor de deslizamento

O Swiper é o mecanismo de slides do SIMAI Framework. Ele desloca uma sequência de slides por botões, teclado, arraste ou chamadas de script. É a base do componente de slides e permite que o projeto defina a apresentação e o comportamento de cada slide. Para setas, pontos de paginação e reprodução automática já integrados, use [deslizador de conteúdo](/pt-br/components/overlays-media/slider/).

## Exemplo

:::example {id="components/swiper/overview" label="Slides"}
:::

## Marcação

O exemplo mostra a marcação mínima. A raiz `swiper` contém uma trilha `swiper-wrapper`, cujos filhos `swiper-slide` representam os slides.

- `swiper` limita a área visível à largura do contêiner. `swiper-wrapper` organiza os slides em uma linha que se desloca quando o slide ativo muda. Por padrão, cada `swiper-slide` ocupa toda a largura da raiz.
- Coloque botões comuns do Framework em qualquer ponto da página e passe-os ao mecanismo nas opções. Quando não houver um slide na direção correspondente, o botão recebe `disabled` e `swiper-button-disabled`, sai da sequência de Tab e assume a aparência desativada. Se ele estiver com foco, o foco passa ao outro botão.
- Defina a distância entre os slides, em pixels, com `spaceBetween`. O espaçamento interno de um slide não altera essa distância.
- Para habilitar a navegação, inicialize explicitamente cada raiz com `new Swiper(root, options)`.

## Variantes

### Número de slides visíveis

`slidesPerView` determina quantos slides aparecem ao mesmo tempo. Um valor fracionário como 2,2 mostra parte do slide seguinte. Use `breakpoints` para mudar as opções a partir de determinadas larguras mínimas em pixels. Por padrão, o mecanismo mede a trilha (`breakpointsBase: 'container'`), adaptando-se ao espaço que o componente ocupa. Para medir a janela, use `breakpointsBase: 'window'`. Quando a largura muda, o mecanismo reavalia `breakpoints` e dispara `breakpoint` e `resize`.

:::example {id="components/swiper/responsive" label="Quantidade de slides conforme a largura"}
:::

## Acessibilidade

- Atribua `role="region"` à raiz e forneça um nome acessível com `aria-label`. Acrescente `tabindex="0"` se o controle pelo teclado estiver habilitado.
- Cada slide recebe `role="group"` e um nome como “1 / 3”. Use `a11y.slideLabelMessage` (`{{index}}`, `{{slidesLength}}`), `a11y.itemRoleDescriptionMessage` e `a11y.slideRole` para configurar os rótulos e o papel. `update()` recalcula os nomes, de modo que um novo terceiro slide seja identificado como “3 / 3”. Os nomes fornecidos pela página são preservados.
- O mecanismo marca os slides fora da área visível com `inert` e remove seus links e botões da sequência de foco. Com `a11y: false`, o código que inicializou o componente assume o controle da acessibilidade.
- Dê aos botões nomes acessíveis, como “Slide anterior” e “Próximo slide”.
- Com `keyboard: true`, as setas para a esquerda e para a direita navegam conforme a direção da escrita quando acionadas dentro de `keyboard.el` (por padrão, a trilha). Campos de formulário preservam o comportamento nativo do teclado.
- É possível arrastar com mouse, dedo ou caneta. Arrastar mais de 15% da largura do slide ou fazer um gesto rápido leva ao slide adjacente. Caso contrário, a trilha volta à posição anterior. O movimento vertical rola a página. O mecanismo suprime cliques logo após o arraste. Campos e elementos `.swiper-no-swiping` não iniciam um arraste.
- Com a preferência do sistema por movimento reduzido, os slides mudam sem transição de deslizamento e a reprodução automática não inicia.

## JavaScript

`window.Swiper` é o construtor do mecanismo. Ele fica disponível após a execução do script do componente. O carrossel do Framework aguarda esse momento automaticamente.

Opções disponíveis:

| Opção | Efeito |
|:---|:---|
| `slidesPerView` | Quantidade de slides visíveis (padrão 1). Um valor fracionário deixa aparecer parte do próximo slide. |
| `spaceBetween` | Espaço entre slides, em pixels. |
| `breakpoints` | Opções por largura mínima da trilha ou da janela quando se usa `breakpointsBase: 'window'`. |
| `breakpointsBase` | `container` (padrão) ou `window`. |
| `allowTouchMove` | `false` desativa o arraste. |
| `simulateTouch` | `false` desativa o arraste com mouse, mas preserva os gestos por toque e caneta. |
| `initialSlide` | Índice do primeiro slide a exibir, contando a partir de zero. |
| `speed` | Duração da transição, em milissegundos (padrão 300). |
| `loop` | Volta ao primeiro slide depois do último. |
| `keyboard` | `true` habilita a navegação pelas setas. Use `{el}` para indicar onde ouvir os eventos de teclado. |
| `a11y` | Configura os rótulos dos slides. Use `false` se o próprio projeto gerenciar a acessibilidade. |
| `navigation` | `prevEl` e `nextEl` (elementos ou seletores), além de `disabledClass`. |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass` e `bulletActiveClass` configuram um ponto por slide. Defina a aparência dos pontos com classes. Use `type: 'fraction'` para um contador como “2 / 12”. Com `keyboard: true`, os pontos compartilham uma única parada de Tab e aceitam as setas, `Home` e `End`. |
| `autoplay` | `{delay}` avança um slide a cada `delay` milissegundos. |

A instância oferece `slideNext()`, `slidePrev()`, `slideTo(index)`, `update()` (após adicionar ou remover slides), `enable()`, `disable()`, `autoplay.start()` e `autoplay.stop()`. Chame `destroy()` para remover os manipuladores de eventos e os estilos. `activeIndex` identifica o slide atual, `slides` lista todos os slides e `previousIndex` identifica o slide exibido antes da última mudança. Use `on(name, listener)` para ouvir `init`, `slideChange`, `transitionEnd`, `autoplayStart`, `autoplayStop`, `breakpoint`, `resize`, `update` e `destroy`. Cada função registrada recebe a instância.

Após modificar o conjunto de slides, chame `update()` na instância existente. Mantenha uma única instância por raiz.

:::example {id="components/swiper/lifecycle" label="Adição de um slide"}
:::

Inicialize o mecanismo com botões de navegação, espaçamento e quantidade de slides adaptada à largura da trilha:

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `swiper` |
| Peças | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Veja também

- [Carrossel](/pt-br/components/overlays-media/carousel/)
- [Controle deslizante de conteúdo](/pt-br/components/overlays-media/slider/)
