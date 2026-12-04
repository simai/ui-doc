---
title: "Posição no eixo Z"
description: "Defina qual elemento posicionado fica à frente quando dois ou mais se sobrepõem."
---

# Posição no eixo Z

As classes `z-*` definem a ordem de empilhamento. Quando dois elementos posicionados se sobrepõem, o que tem o nível mais alto fica à frente. Use-as em sobreposições locais, como um ícone sobre um cartão ou uma barra fixa acima do conteúdo.

## Exemplo

As três camadas compartilham um bloco posicionado. O `z-2` está no topo, o `z-1` está abaixo dele e o `z-0` está no fundo, mesmo que ele seja o último no marcador.

:::example {id="utilities/layout/z-index" label="Ordem de empilhamento"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:z-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## Como usar

### Levantar um elemento acima dos seus vizinhos

Aplicar a classe a um elemento posicionado (`relative`, `absolute`, `fixed` ou `sticky`) ou a um item flex ou de grade.

```html
<div class="relative">
  <img src="product.jpg" alt="Poltrona confortável">
  <span class="absolute top-0 inline-end-0 z-1">Desconto de 20%</span>
</div>
```

### Colocar uma camada atrás do conteúdo

O `z--1` coloca um elemento atrás dos irmãos no mesmo contexto de empilhamento. Use-o para uma camada decorativa atrás do texto, por exemplo.

### Mantenha camadas dentro de um bloco

Os níveis são comparados apenas dentro de um contexto de empilhamento. Aplicar o [`isolate`](/pt-br/utilities/layout/isolation/) a um bloco para manter as suas camadas independentes das outras camadas de página.

## Limitações

- O `z-index` não tem efeito sobre um elemento posicionado estáticamente fora de uma disposição flex ou de uma grade.
- Um nível não pode elevar um elemento acima do seu contexto de empilhamento. Um descendente de um bloco `z-1` fica abaixo desse bloco, irmão `z-2`.
