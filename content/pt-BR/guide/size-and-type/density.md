---
title: "Densidade"
description: "A densidade compacta reduz os componentes em um nível da escala. A altura dos controles, o espaçamento, os ícones e o texto diminuem juntos."
---

# Densidade

A densidade determina quanto conteúdo cabe na tela. Em uma interface administrativa, poder ver mais linhas de tabela, itens de lista e campos de formulário de uma vez facilita o trabalho. Em um site ou página de documentação, a prioridade é o conforto na leitura. Uma única configuração deixa toda uma região compacta ao reduzir seus componentes em um nível da [escala de tamanho](/pt-br/guide/size-and-type/size-ladder/).

| Contexto | Densidade | Texto do corpo da desktop |
|:---|:---|---:|
| Interfaces de administração e ferramentas de trabalho (Larena, Pro) | `compact` | 14 px |
| Documentação e sites | Normal | 16 px |

O produto escolhe a densidade das páginas. O framework não inclui um seletor de densidade para o usuário final.

## Regiões compactas

`data-sf-density` aceita `compact` e `normal`. Sem o atributo, a densidade é normal.

Defina o atributo em `<html>` para aplicá-lo ao aplicativo inteiro ou em um contêiner para restringi-lo a uma região. Um botão com tamanho padrão `1` passa a ter as dimensões de um botão `1/2`. Campos, ícones e textos diminuem juntos, inclusive o texto corrido. Por exemplo, use `<html lang="en" data-sf-density="compact">` para deixar todo o aplicativo compacto.

:::example {id="guide/density/compact" label="Região compacta" preview=inline}
:::

Nas regiões compactas, cada nível fornece o valor do nível imediatamente inferior. Os componentes continuam lendo os mesmos tokens. Isso vale para componentes do framework e do projeto que usam a escala compartilhada.

Valores da desktop em pixels:

| Medição | Nível | Normal | `compact` |
|:---|:---|---:|---:|
| Altura do controle | `3` / `2` / `1` / `1/2` / `1/3` | 56 / 48 / 40 / 32 / 28 | 48 / 40 / 32 / 28 / 24 |
| Tamanho da fonte / altura de linha | `1` | 16 / 24 | 14 / 20 |
| Tamanho da fonte / altura de linha | `1/2` | 14 / 20 | 12 / 16 |
| Icone | `--sf-icon-size-3` | 24 | 20 |
| Espaçamento interno lateral do controle | `--sf-ui-1--space-x` | 16 | 14 |
| Espaçamento | `--sf-space-1/2` / `--sf-space-1` / `--sf-space-2` | 12 / 16 / 20 | 8 / 12 / 16 |

Em regiões compactas, o nível `1/3` passa de 28 px para 24 px, a altura mínima de um controle. Veja a tabela completa na [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/).

Use a densidade para manter a proporção entre as partes. Alterar isoladamente a fonte ou `rem`, definir todos os componentes como `size="1/2"` ou escolher um tamanho a olho quebra essa relação.

## Somente no desktop

A densidade compacta se aplica a larguras de 60rem (960 px) ou mais. Em celulares, a escala já é compacta: um controle `1` mede 36 px de altura, e o corpo do texto usa 14 px. Reduzir ainda mais um botão dificulta o toque. Por isso, `compact` não tem efeito em telas estreitas. Reduza a largura do exemplo acima até a de um celular e as duas colunas ficarão iguais.

## O tamanho explícito tem precedência

O `size` explícito de um componente sobrepõe a densidade da região.

Defina `size` quando a página exigir dimensões específicas. O componente e seu conteúdo passam a usar a escala normal, mesmo em uma região compacta. No desktop, por exemplo, um botão com `size="1"` tem 40 px de altura nas duas regiões.

Os tamanhos que o próprio componente atribui internamente, como os de um botão para limpar o campo, dos botões de paginação ou de um submenu, acompanham a densidade do componente.

Para restabelecer a densidade normal em uma região inteira dentro de um elemento compacto, defina `data-sf-density="normal"`. Por exemplo, um artigo em uma interface administrativa pode conservar seu tamanho de texto normal.

:::example {id="guide/density/explicit-size" label="O tamanho explícito tem precedência" preview=inline}
:::

## Largura e densidade

Em alguns componentes, `size` define a largura. Por exemplo, `size` em `sf-drawer` controla a largura do painel da gaveta. A gaveta continua herdando a densidade compacta, e um nível de tamanho explícito em um componente filho mantém a precedência. Um modal (`sf-modal`) não tem opção de tamanho, portanto adicionar o atributo `size` também preserva a densidade.

## Elementos flutuantes

Menus, listas suspensas, diálogos e gavetas costumam ser renderizados no fim da página, fora da região original. Eles herdam a densidade do elemento que os abriu. Um botão compacto abre um menu compacto, e uma gaveta aberta em uma região compacta mantém essa densidade.

:::example {id="guide/density/popups" label="Densidade dos elementos flutuantes"}
:::

## Veja também

- [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/) — passos e dimensões dos componentes em cada passo.
- [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/) — alturas de controle e linha para cada passo.
- [Dimensionamento responsivo](/pt-br/guide/size-and-type/adaptive-sizing/) — como as medições mudam entre móvel e desktop.
