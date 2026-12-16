---
title: "Espaçamento horizontal"
description: "Escolha o token de espaçamento adequado para ícones e rótulos, linhas de lista, bordas de campos, controles vizinhos e grupos."
---

# Espaçamento horizontal

Qual deve ser a distância entre um ícone e seu rótulo? Quanto espaço deixar entre o conteúdo e a borda do contêiner? E entre elementos vizinhos? O framework define um papel para cada situação. Cada papel usa um token existente para que o espaçamento se adapte à densidade e à largura da tela sem mudar a regra.

Veja o [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/) para dimensões verticais e o [Espaçamento](/pt-br/guide/size-and-type/spacing/) para a escala `--sf-space-*`.

## Seis papéis

Os valores abaixo estão em pixels para desktop com densidade normal, desktop compacto e celular. Os exemplos usam densidade normal. Reduza a largura da área de visualização para ver os valores de celular.

| Papel | Onde usar | Toque | Normal | Compacto | Telefone |
|:---|:---|:---|---:|---:|---:|
| **H1** Icone para rotular dentro de um controle | Botão, tag, aba, segmento ou botão de link | `--sf-ui-S--text-space-x` | 7 · 8 · 10 | 6 · 7 · 8 | 6 · 6 · 8 |
| **H2** Icone para texto em uma linha | Lista, menu vertical, opções, campo com um ícone, notificação, célula de tabela, árvore | `--sf-space-1/2` | 12 | 8 | 8 |
| **H3** Icone para texto em linha | Trilha de navegação, link com ícone ou rótulo de ajuda | `--sf-space-1/4` | 4 | 4 | 4 |
| **H4** Borda a valor ou primeiro ícone | Campo, suspensão e suas opções, lista, menu, tabela de conteúdo | Por tamanho (ver [H4](#h4-bordas-de-campos-listas-e-menus)) | 12 · 16 · 20 | 12 · 12 · 16 | 12 · 12 · 16 |
| **H5** Entre itens vizinhos | Botões de um grupo · tags e chips · abas | `--sf-space-1/3` · `--sf-space-1/4` · 0 | 8 · 4 · 0 | 4 · 4 · 0 | 8 · 4 · 0 |
| **H6** Entre grupos e superfícies internas | Grupos, campo e botão, notificação, cartão de célula ·, diálogo | `--sf-space-1` · `--sf-space-2` | 16 · 20 | 12 · 16 | 12 · 16 |

Para H1 e H4, os três números correspondem aos tamanhos `1/2`, `1` e `2`. Para H5 e H6, correspondem aos grupos separados por pontos. Identifique primeiro se o item é um **controle**, ativado como uma unidade, ou uma **linha** de conteúdo dentro de um contêiner. Em um botão, o ícone fica mais perto do rótulo que em uma linha de lista.

Dentro de um componente, referencie o token por meio da variável do próprio componente. Na página, use utilitários de layout como `gap-2` e `p-2` para organizar os componentes.

## H1. Dentro de um controle

O intervalo entre o ícone e o rótulo do botão vem de `--sf-ui-S--text-space-x` no nível de tamanho do próprio botão. Tags, abas, segmentos e botões de link seguem a mesma regra. Com um ícone, o recuo inicial é `--sf-ui-S--space-x`. Sem ícone, acrescente o espaçamento do rótulo ao recuo para reservar espaço antes do texto.

:::example {id="guide/horizontal-spacing/controls" label="Botões e tags em três tamanhos"}
:::

## H2 e H3. Ícones em linhas e no corpo do texto

Em uma linha, separe o ícone do texto por `--sf-space-1/2`: 12 px em densidade normal e 8 px em regiões compactas e celulares. Listas, menus, opções, campos com ícone, notificações, células de tabela e linhas de árvore usam esse valor. Para uma linha montada na marcação da página, use `gap-1/2`.

No texto corrido, mantenha o ícone próximo da palavra com `--sf-space-1/4` (4 px). Trilhas de navegação, links com ícones e rótulos de ajuda usam esse espaçamento.

:::example {id="guide/horizontal-spacing/rows" label="Linhas, uma notificação e uma trilha de navegação"}
:::

Alinhar as linhas como segue:

- **Alinhar um campo com a sua lista.** Colocar o ícone de cada opção sob o ícone de campo e o seu texto sob o valor de campo.
- **Reserve a coluna de ícones.** Se alguma linha tiver um ícone, deixe esse espaço vazio em linhas sem ícones, para que todo o texto comece no mesmo eixo.
- **Alinhar os títulos do grupo com os ícones da linha.** Em listas sem ícones, alinhar os títulos com o texto.

:::example {id="guide/horizontal-spacing/row-gap" label="Espaçamento entre elementos da linha"}
:::

## H4. Bordas de campos, listas e menus

O insight da borda para o primeiro ícone ou texto depende do tamanho do componente. Ele permanece o mesmo com ou sem um ícone e inclui a borda.

| Tamanho | Toque | Normal | Compacto | Telefone |
|:---|:---|---:|---:|---:|
| `1/2` | `--sf-space-1/2`; use `--sf-space-1` em regiões compactas e em telefones | 12 | 12 | 12 |
| `1` | `--sf-space-1` | 16 | 12 | 12 |
| `2` | `--sf-space-2` | 20 | 16 | 16 |

- **Cantos arredondados.** Em campos com raio superior a 4 px, acrescente metade do excedente ao recuo do texto: `inset = base inset + (radius − 4) / 2`. Limite o raio à metade da altura do campo de uma linha. O campo de várias linhas usa o raio do campo de uma linha. Uma tag dentro de um campo usa um raio 4 px menor que o do campo. Os ícones mantêm o recuo básico.
- **Painéis.** Em um painel suspenso, menu de contexto ou menu vertical, o fundo da linha começa a `--sf-space-1/4` (4 px) da borda do painel. Aplique o recuo restante dentro da linha para que seu conteúdo fique à distância prevista da borda do painel.
- **Listas anexas.** Para uma lista, menu ou tabela de conteúdo dentro de uma borda, use o mesmo inset de 4 px para o fundo da linha e o inset padrão para o seu conteúdo.

Os campos e listas integrados diferem deste padrão como descrito no [Diferenças entre os componentes atuais](#diferenças-entre-os-componentes-atuais). Não há exemplo ao vivo para esta regra.

## H5 e H6. Elementos vizinhos e grupos

- Separe botões dentro de um grupo com `--sf-space-1/3`: 8 px normalmente e 4 px em densidade compacta. Use o `gap-1/3` no marcador.
- Separe tags e chips vizinhos com `--sf-space-1/4` (4 px) ou `gap-1/4`.
- Separe um grupo de outro, ou um campo de um botão, com `--sf-space-1`: 16 px normalmente e 12 px em densidade compacta e nos telefones. Use o `gap-1` no marcador.
- Para o espaçamento interno de superfície, use `--sf-space-1` em notificações e células de tabela, e `--sf-space-2` em cartões e diálogos (20 px normalmente, 16 px em densidade compacta e nos telefones).

:::example {id="guide/horizontal-spacing/neighbours" label="Grupos de botões e tags"}
:::

**As abas** ficam encostadas para que toda a linha aceite toques. O espaçamento lateral de cada aba é igual ao de um botão do mesmo tamanho (14 · 16 · 20 px ou, em celulares, 12 · 14 · 18 px). O rótulo não tem espaçamento interno próprio. Um indicador de 2 px aparece logo abaixo do texto da aba selecionada. Retire o espaço inicial da primeira aba e o final da última para alinhar as primeiras letras com o título acima. A densidade compacta reduz esse espaço em um nível, como nos botões.

## Um nível de tamanho por linha

Um rótulo, seu valor e um controle adjacente, como um botão de cópia, ícone de ação ou link de ícone compartilhar **um nível de tamanho**:

- Tamanho pares de texto `1/2` com um botão `size="1/2"` (32 px de altura, ícone de 20 px).
- Tamanho pares de texto `1` com um botão `size="1"` (40 px de altura, ícone de 24 px).

Na mesma linha, o rótulo tem o mesmo tamanho de texto do valor. Um rótulo menor deve ficar acima, como nos campos de formulário. Um botão em uma fileira de botões ou em um campo usa o tamanho da fileira ou do campo. A densidade ajusta a linha inteira: em uma região `compact`, texto e botão descem um nível juntos.

:::example {id="guide/horizontal-spacing/one-row" label="Dimensionamento de elementos na mesma linha"}
:::

## Painéis com rolagem

Nos painéis com rolagem, deixe `I = --sf-space-1/4` (4 px) em todos os lados do fundo das linhas. Quando a barra de rolagem ocupa espaço, sua largura inclui um recuo, a alça e outro recuo: `I + --sf-scroll-thumb-width + I`, ou 14 px (`--sf-scroll-bg-width`). Sem rolagem, basta manter o recuo normal de 4 px à direita.

```text
without scrollbar: edge | 4 | row surface | 4 | edge
with scrollbar:    edge | 4 | row surface | 4 | thumb 6 | 4 | edge
```

O intervalo antes da barra de rolagem corresponde ao recuo da borda esquerda.

## Níveis de aninhamento

Recue cada nível aninhado em uma coluna da linha. A primeira coluna do elemento filho (seta, caixa de seleção ou ícone) fica alinhada à segunda coluna do pai. O recuo soma a largura da coluna e o intervalo H2. Os nós sem filhos reservam o espaço da seta. Listas só de texto usam o recuo H4: 16 · 12 · 12 px nos menus e 12 px nos sumários. A regra também vale em celulares. A partir do quinto nível em um celular, considere abrir um painel. Veja [Árvore](/pt-br/smart/navigation/tree/), [Menu](/pt-br/smart/navigation/menu/) e [Tabela de conteúdo](/pt-br/smart/navigation/contents/).

## Diferenças entre os componentes atuais

O padrão antecede algumas implementações de componentes. Use os valores especificados na última coluna ao escolher o espaçamento.

| Componente | Comportamento atual | Padrão |
|:---|:---|:---|
| [Lista](/pt-br/smart/content/list/) `sf-list` | A distância do ícone ao texto é de 28 px na densidade normal, 23 px na compacta e 22 px nos celulares, independentemente do tamanho. Na lista com borda, o ícone começa a 25 px da borda. Os títulos dos grupos não se alinham aos ícones nem ao texto. | H2: 12 · 8 · 8 px. H4 com um fundo de 4 px. Alinhar os títulos com os ícones. |
| [Menu](/pt-br/smart/navigation/menu/) `sf-menu`, vertical | O intervalo entre ícones e textos é de 8 px normalmente e 4 px em densidade compacta. | H2: 12 · 8 · 8 px. |
| [Retirada](/pt-br/smart/navigation/dropdown/) `sf-dropdown` | O valor inicia 25 px a partir da borda do campo. As opções começam a 16 px a cada tamanho, em um eixo diferente. | H4: 12 · 16 · 20 px para ambos os campos e opções. |
| [Campos de entrada](/pt-br/smart/forms/inputs/) `sf-input` | Os valores iniciam 22 · 25 · 31 px da borda, com a borda fora do inset. O intervalo entre Ícones e valores é de 8 px. | H4: 12 · 16 · 20 px. H2: 12 px. |
| [Abas](/pt-br/smart/navigation/tabs/) `sf-tabs`, aparência da linha | As abas têm intervalos de 20 · 24 · 32 px, nenhum espaçamento interno na aba e espaçamento interno separado no rótulo. | Toque em abas, use o espaçamento interno de botão e coloque o indicador sob o texto. |
| [Controle segmentado](/pt-br/smart/actions/segmented/), faixa | Um segmento de 32 px usa o espaçamento interno do passo 1, colocando o seu texto 28 px da borda da pista. | Use o espaçamento interno de um passo mais compacto para um segmento dentro de uma faixa. |
| [Tabela de conteúdo](/pt-br/smart/navigation/contents/) `sf-contents`, tamanho `1/2` | Nos telefones, o texto inicia 8 px da borda. A indentação é de 8 px nos telefones e na densidade compacta. | H4: 12 px nos três casos. |
| [Árvore](/pt-br/smart/navigation/tree/) `sf-tree` | A indentação usa o `--sf-space-3` independentemente das colunas da linha. Nos telefones a seta infantil sobrepõe- se à seta pai. Tamanhos `1/2` e `2` não estão disponíveis. | Indent por uma coluna mais H2. Use tamanhos da escala compartilhada. |
| Menu multinível | O texto alinha- se sob o texto pai apenas no segundo nível. | Alinhar o texto em todos os níveis. |
| Menu de contexto e barras de rolamento do painel suspenso | Alça de 4 px e trilha de 12 px. | Use `--sf-scroll-thumb-width` (6 px) na alça e 14 px na trilha. |

Alguns exemplos da documentação também usam `gap-2` (20 px) entre botões ou tags.

## Veja também

- [Espaçamento](/pt-br/guide/size-and-type/spacing/) — a escala `--sf-space-*` e as lacunas entre os blocos.
- [Referência de espaçamento](/pt-br/guide/size-and-type/spacing-scale/) — cada passo em telas estreitas e largas.
- [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/) — `--sf-ui-S--space-x` e `--sf-ui-S--text-space-x` em cada passo.
- [Densidade](/pt-br/guide/size-and-type/density/) — como uma região `compact` move os componentes para baixo de um passo.
- [Padrões e verificações de geometria](/pt-br/guide/size-and-type/geometry/) — espaçamento dos componentes de medição.
