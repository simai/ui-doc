---
title: "Telas sensíveis ao toque"
description: "Use a largura do layout para decidir o que mostrar e o tipo de ponteiro para oferecer gestos, ações visíveis e alvos de toque de 44 px."
---

# Telas sensíveis ao toque

Celulares e tablets apresentam duas questões de design distintas: o que cabe no espaço disponível e como uma pessoa interage com o dedo. O framework distingue o layout e o tipo de ponteiro e define regras comuns para os gestos.

## Layout e ponteiro

- O **layout** descreve a largura disponível para o componente. O layout `phone` tem menos de 600 px, e `desktop` começa em 600 px. Meça o contêiner de tamanho ancestral mais próximo (um ancestral com `container-type`) ou, na ausência dele, a página. O layout determina **o que o componente exibe**.
- O **ponteiro** descreve o dispositivo de entrada. O ponteiro é `coarse` quando há toque e a página não dispõe de um ponteiro de precisão, como mouse ou trackpad. Nos demais casos, é `fine`. O tipo de ponteiro define os gestos disponíveis e como expor ações normalmente reveladas ao passar o ponteiro.

Um tablet com um teclado pode ter um ponteiro grosso em um layout de desktop. Uma janela estreita pode ter um ponteiro fino em um layout de telefone. Leia ambos os valores do [`SF.device`](/pt-br/guide/functions/screen/device/) em Core para que os componentes usem as mesmas medidas.

## Itens para dispositivos móveis e computadores

Uma configuração, um item de menu, uma aba ou uma coluna pode declarar `devices: ["phone"]` ou `devices: ["desktop"]`. No outro layout, o item fica **oculto** e preserva seu valor. Se ele pertencer ao layout atual, mas estiver temporariamente indisponível, desabilite-o e explique o motivo.

Um componente pode identificar seus próprios itens específicos de um layout, como uma configuração válida apenas para tabelas. A declaração do autor da página tem precedência: o componente fornece o padrão apenas para itens sem `devices`. [Configurações](/pt-br/smart/navigation/settings/#telefone-e-área-de-trabalho) (`sf-settings`) lê essas declarações. Itens do menu de contexto, abas e ações de lista aparecem em todos os layouts.

Configurar colunas de desktop e telefone em **uma lista ordenada**. Use a caixa de seleção de cada coluna para o desktop e o seu botão. Em telefone para telefone. Ambos os layouts compartilham a ordem, sem abas separadas do Desktop e do Telefone.

## Gestos

Um gesto é um atalho. Forneça um controle visível que executa a mesma ação em uma única toque:

| Gesto | Alternativa visível |
|:---|:---|
| Deslize entre seções | Aba da seção |
| Deslizar uma gaveta para baixo | Fechar (×) botão ou botão na alçada da gaveta |
| Toque prolongado | Selecione ou Mais ((')) |
| Arrastar | Mover para... |
| Pinchar | Zoom em (+) e zoom para fora (−) |

O framework suporta estes gestos:

- Toque em.
- Pressão longa para 500 ms, a mesma duração usada para uma dica de ferramentas.
- Deslize horizontalmente entre itens do mesmo nível, como seções de um registro, colunas de um quadro ou imagens de uma galeria.
- Deslize para baixo em um cabo de gaveta ou cabeçalho para descartá- lo, ou para a borda para fechar um painel lateral de tela cheia.

As linhas de listas não suportam as ações de deslizamento. Deixe os gestos começando na extremidade da tela para a ação de Volta do sistema. Os gestos de pinch aplicam- se apenas a imagens e mapas.

## Toque prolongado

Em uma visualização com seleção múltipla, um toque prolongado ativa o modo de seleção e seleciona o item. A partir daí, cada toque alterna a seleção do item. Todos os itens exibem uma caixa de seleção, e a barra de ações em lote mostra a quantidade selecionada e as ações disponíveis. Fechar (×) ou `Escape` sai desse modo. O botão visível Selecionar também ativa a seleção. Quando a visualização não oferece seleção, o toque prolongado abre o menu Mais (⋯) do item.

Suprima o menu de contexto do navegador durante o toque prolongado sobre o item, preservando-o nos campos de entrada. Core controla o tempo com [`SF.longPress`](/pt-br/guide/functions/screen/long-press/). Anuncie a seleção aos leitores de tela, por exemplo, “3 itens selecionados”. Se o dispositivo permitir, é possível emitir uma vibração curta.

## Ações sem passar o ponteiro

Com um ponteiro de baixa precisão, os controles normalmente revelados sob o ponteiro, como caixas de seleção, alças para arrastar e botões Mais, permanecem visíveis ou aparecem no modo de seleção. Um botão oculto não ocupa espaço.

## Conflitos entre gestos

- Não inicie um deslizamento em um botão, campo de entrada, deslizante ou região que role ao longo do mesmo eixo. Mantenha rolando dentro dessa região no seu limite com o `overscroll-behavior: contain`.
- Evite as interações de deslizamento de ninhos no mesmo eixo.
- Dê prioridade ao desloque vertical da página até que o movimento seja claramente horizontal.
- Com o `prefers-reduced-motion: reduce`, as mudanças de página e as gavetas que se instalam no lugar acontecem sem animação. Os gestos ainda funcionam.

## Alvos de toque de 44 px

Para ponteiros grosseiros, o alvo padrão de toque é pelo menos 44 × 44 px (`--sf-hit--touch`). O tamanho visual segue o [escala de tamanho](/pt-br/guide/size-and-type/size-ladder/). Expanda a área de impacto como descrito abaixo. Ponteiros finos retêm a geometria habitual.

- **Itens em uma fileira ou pilha contínua.** Linhas de configurações, itens de menu, linhas de lista e abas de qualquer tamanho ou aparência passam a medir pelo menos 44 px de altura. Em linhas encostadas, estender um alvo de 44 px além de uma linha de 28 px interceptaria toques destinados à vizinha. O tamanho do componente continua determinando o texto, o espaçamento interno e o sublinhado da aba.
- **Controles independentes.** Uma caixa de seleção sem rótulo, um interruptor, um botão de opção ou um botão de ícone mantém seu tamanho visual. Um alvo invisível se estende até 44 px em cada eixo em que o controle for menor. Essa extensão fica atrás dos vizinhos e recebe toques apenas no espaço vazio ao redor. Controles e textos adjacentes conservam seus próprios alvos.
- **Comandos independentes com centros com menos de 44 px separados.** Aumente a distância entre eles.
- **Controles sem área adicional de toque.** O controle com rótulo usa a linha inteira. Botões dentro de abas ou linhas de configuração aproveitam a altura maior da linha. Botões de remover tags têm seu próprio alvo de 24 px, e botões do cabeçalho de painéis laterais, de 44 px.

O Core fornece esta regra nos estilos de componentes automaticamente.

## Valores

| Medição | Fonte | Valor |
|:---|:---|:---|
| Limiar abaixo do qual o layout é `phone` | `SF.device.PHONE_BELOW` | 600 px |
| Toque prolongado | `SF.longPress.ms` | 500 ms |
| Alvo do ponteiro grosso | `--sf-hit--touch` (`--sf-d1`) | 44 px |

Estas constantes são as mesmas na desktop, em regiões compactas e nos telefones.

## Notas de implementação

- O limite de 600 px coincide com a mudança de layout das visualizações de quadro, calendário e cartões no conjunto `view`. Esse limite independe dos pontos de interrupção da área de visualização de `sm` a `xxl`.
- A regra 44 px cobre as partes listadas acima. As linhas renderizadas pelos conjuntos de componentes, como tabelas `view` e listas Pro, herdam-a quando construídas a partir dessas partes.
- Se o pai de um controle independente não tiver uma caixa própria (`display: contents`), a área de ataque fica atrás da caixa de antepassados mais próxima. O controle visível permanece o alvo.

## Veja também

- [Layout e ponteiro do dispositivo](/pt-br/guide/functions/screen/device/) — use `SF.device` em scripts.
- [Toque prolongado](/pt-br/guide/functions/screen/long-press/) — `SF.longPress`.
- [Dimensionamento responsivo](/pt-br/guide/size-and-type/adaptive-sizing/) — medições móveis e desktop.
- [Foco](/pt-br/guide/size-and-type/focus/) — anéis de foco de teclado.
