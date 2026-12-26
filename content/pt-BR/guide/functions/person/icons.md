---
title: "Seleção de ícones"
description: "Use SF.icons.choices para oferecer ícones para seções de registros, itens de menu e cartões do painel."
---

# Seleção de ícones

Quando os usuários escolhem um ícone para uma seção de registro, um item de menu ou um painel de menus, uma lista focada é mais fácil de navegar do que uma fonte inteira de ícones. O `SF.icons.choices` fornece uma lista compartilhada por todos os conjuntos de componentes. Os ícones são agrupados por significado, como o que é um item, quem é o proprietário, quando ocorre, o que custa ou o que contém. Exiba as opções em uma grade suspensa.

## Como usar

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length;   // número de ícones na lista
```

| Membro | Finalidade |
|:---|:---|
| `choices` | Uma variedade imutável de nomes de ícones de Símbolos de Material. |

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

A grade suspensa usa o `SF.icons.choices`, com a aparência do `icon` para cada item. O registro mostra o ícone selecionado.

:::example {id="guide/functions/icons" label="Seleção de ícones" preview=sandbox log_console=true}
:::

## Casos especiais

- O array está congelado. Para personalizá-lo, faça uma cópia, como no `[...SF.icons.choices, 'rocket']`.
- A lista fornece apenas nomes. A página fornece rótulos acessíveis para leitores de tela.

## Veja também

- O [Retirada](/pt-br/smart/navigation/dropdown/) mostra a disposição da grade e os itens do ícone.
- O [Icones](/pt-br/components/content/icons/) descreve a fonte de ícones e como o Loader carrega.
