---
title: "Aparência nativa"
description: "Remova o estilo de controle nativo do formulário para aplicar suas próprias classes."
---

# Aparência nativa

O `appearance-none` define o `appearance: none`, removendo detalhes desenhados pelo navegador, como uma seta suspensa, um campo de pesquisa nativo ou uma marca de checkmark. Use-o quando as classes Framework fornecerem todo o estilo do controle.

## Exemplo

Os controles à esquerda usam estilo nativo. Aqueles à direita usam o `appearance-none` e uma borda personalizada. A caixa de seleção perde a marca de checkmark, por isso os seus estilos devem desenhar o estado assinalado.

:::example {id="utilities/forms/appearance" label="Form controls with appearance-none"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `appearance-none` | `appearance: none` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Após a reiniciação, o controle parece um bloco simples. Use as classes para a borda, o espaçamento interno, o fundo e a cor do texto.

```html
<select class="appearance-none w-full p-x-2 p-y-1 border border-outline radius-ui bg-surface-area color-on-surface">
  <option>Moscou</option>
  <option>Kazan</option>
</select>
```

Dê a uma suspensão um indicador visível, como um ícone à direita. Após a reiniciação, as caixas de seleção e os botões de rádio precisam de estilos para os estados selecionados, focados e desativados.

## Limitações

- Esta classe não tem contraparte para restaurar a aparência do navegador e nenhum ponto de quebra ou prefixos de estado.
- A reiniciação também remove sinais visíveis, tais como marcações, pontos e setas. Forneça substituições para que os usuários possam ver a sua seleção.
- O [Cor de destaque](/pt-br/utilities/forms/accent-color/) não tem efeito na marca de seleção de um controle com o `appearance-none`.

## Veja também

- [Cor de destaque](/pt-br/utilities/forms/accent-color/)
- [Campos de entrada](/pt-br/components/forms/inputs/)
