---
title: "Ajuste do objeto"
description: "Controla como uma imagem ou vídeo se encaixa em uma área de tamanho fixo. Pode caber inteiramente, preencher a área com recortes, esticar ou manter o seu tamanho original."
---

# Ajuste do objeto

As classes `object-*` definem o `object-fit` em elementos substituídos, como `<img>` e `<video>`. Use-os quando o elemento de imagem tiver uma largura e altura fixas e o arquivo tiver uma proporção diferente.

## Exemplo

### Modos de ajuste

A mesma imagem 4:3 aparece em caixas idênticas. Apenas a classe muda. O contorno traçado marca o limite do elemento.

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### Largura da porta de visualização

Um prefixo de ponto de quebra aplica a classe a partir dessa largura da janela para cima. Redimensione o visor. Começando em `md`, a imagem passa de se encaixar inteiramente dentro da caixa para preenchê-la com recortes.

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:object-contain`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha um modo de ajuste

- O `object-cover` funciona para coberturas, visualizações e avatares. Ele preenche a área sem distorção e cultiva o excesso.
- O `object-contain` funciona para logotipos, diagramas e imagens de produtos que precisam permanecer intactas. A imagem inteira permanece visível, com espaço vazio à volta das bordas.
- O `object-fill` estira a imagem para preencher a área, distorcendo suas proporções.
- O `object-none` mostra a imagem no seu tamanho original. Use as classes [posição do objeto](/pt-br/utilities/objects/object-position/) para selecionar a parte visível.
- O `object-scale-down` encolhe a imagem como o `object-contain`, mas nunca amplia uma pequena imagem além do seu tamanho original.

A classe produz efeito quando o elemento tem tanto uma largura quanto uma altura:

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="Imagem de capa do artigo">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="Logotipo">
```

### Combinar ajuste e posição

Por padrão, a imagem está centrada na área. Adicione uma classe de posição para manter a parte desejada visível quando recortar:

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Retrato">
```

## Limitações

- Estas classes aplicam-se a elementos substituídos, como `<img>`, `<video>` e `<object>`. As imagens de fundo e os blocos comuns não são afetados.
- Esta família não tem prefixos de estado.

## Veja também

- [Posição do objeto](/pt-br/utilities/objects/object-position/)
