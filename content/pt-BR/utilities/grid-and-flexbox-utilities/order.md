---
title: "Pedido"
description: "Alterar a ordem visual de um item flex ou grid enquanto se preserva a ordem de marcação."
---

# Pedido

As classes `order-*` configuram o `order`, que determina uma posição visual do item entre os seus vizinhos flex ou grid. Os itens com números menores aparecem primeiro. Use as classes para reorganizar os itens em diferentes larguras da janela, preservando a ordem de marcação.

## Exemplo

### Ordem de items

Os itens são numerados em ordem de marcação. Cada item mostra a sua classe ao lado do seu número. Um item sem classe tem uma ordem de `0`.

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 até order-last e order-none"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. O item 1 aparece por último nas telas estreitas e primeiro a partir do `md` para cima.

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:order-1`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Como escolher uma classe

- `order-1` até `order-12` configura a ordem relativa aos itens vizinhos. Os itens com o mesmo número aparecem em ordem de marcação.
- `order-first` coloca o item em primeiro lugar. `order-last` coloca o último.
- O `order-none` restaura a ordem padrão (`0`). Use-a para sobrepor o `order-*` em uma largura da janela diferente.

### Imagem abaixo do texto nos telefones

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="Foto">
  <p>Texto que aparece primeiro no celular</p>
</div>
```

## Limitações

- Estas classes mudam a ordem visual. Foco do teclado e leitores de tela acompanham a ordem de marcação, então rearranjem os links e formem campos no marcador.
- A classe aplica-se apenas aos filhos diretos de um contêiner flex ou grid.

## Veja também

- [Direção do flexbox](/pt-br/utilities/flex/flex-direction/)
- [Posicionamento automático na grade](/pt-br/utilities/grid/grid-auto-flow/)
