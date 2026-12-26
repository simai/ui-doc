---
title: "Gestos de toque"
description: "Escolha quais gestos de tela táctil os manuseios do navegador, incluindo o rolagem em ambos os eixos e zoom."
---

# Gestos de toque

As classes `touch-*` configuram o `touch-action` para especificar quais gestos o navegador se manipula, tais como deslizamento horizontal, deslizamento vertical ou zoom de pincho. Os scripts de página recebem os gestos restantes. Use estas classes para mapas, carruséis, áreas de desenho e deslizadores.

## Exemplo

Desloque a área em diferentes direções em uma tela táctil ou no modo de emulação em contato nas ferramentas do desenvolvedor. Estas classes não afetam o mouse.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

| Classe | Gestos manipulados pelo navegador |
| :--- | :--- |
| `touch-auto` | Todos os gestos |
| `touch-none` | Nenhum. O script recebe todos os gestos. |
| `touch-pan-x` | Desloque horizontal |
| `touch-pan-y` | Deslocamento vertical |
| `touch-pan-left`, `touch-pan-right` | Deslocando que começa para a esquerda ou direita |
| `touch-pan-up`, `touch-pan-down` | Deslocando que começa para cima ou para baixo |
| `touch-pinch-zoom` | Ampliar pinch |
| `touch-manipulation` | Deslocando e aprimorando o zoom, sem duplo-tap zoom |

Carrossel horizontal com rolagem vertical da página:

```html
<div class="touch-pan-y">…slides que o script faz avançar…</div>
```

Mapa ou área de desenho onde um script lida com cada gesto:

```html
<canvas class="touch-none"></canvas>
```

O `touch-manipulation` remove o atraso que o navegador usa para detectar uma dupla toque.

## Limitações

- Aplicar o `touch-none` a um bloco grande impede que os usuários rolem ou zoomem a página enquanto tocam nesse bloco.
- O suporte ao navegador varia para `pan-left`, `pan-right`, `pan-up`, `pan-down` e `pinch-zoom`. Teste nos seus dispositivos alvo.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Eventos do ponteiro](/pt-br/utilities/forms/pointer-events/)
- [Comportamento no limite da rolagem](/pt-br/utilities/overscroll/overscroll-behavior/)
