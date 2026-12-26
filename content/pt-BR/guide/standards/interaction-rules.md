---
title: "Regras de interação entre componentes"
description: "O padrão simai.interaction-rules define como os componentes inteligentes são carregados, se comunicam e renderizam o conteúdo. Use essas convenções nos novos componentes."
---

# Regras de interação entre componentes

As **regras de interação de componentes** (`simai.interaction-rules`) definem como componentes inteligentes simples e compostos carregam, comunicam e renderizam. Eles cobrem as interações entre um componente composto e suas partes (verticais) e entre componentes próximos umas das outras em uma página (horizontal). Seguindo estas regras permite que um novo componente se encaixe na página: uma ação do usuário desencadeia um renderização, o carregamento parece consistente e um falhamento do componente permanece local.

Este padrão é o seu próprio e aplica-se aos componentes e componentes compostos no SIMAI Framework e seus pacotes. Páginas de produto, tais como telas de administração, construí-lo e seguir o próprio padrão do produto.

## Ações e renderização

| Requisito | Nível | Comportamento |
|:---|:---|:---|
| `one-action-one-render` | Necessário | Uma ação do usuário envia no máximo uma intenção para o host e desencadeia um renderização do que ele muda. Os renderizadores posteriores refletem as transições de estado da solicitação, como carregar e receber uma resposta. Uma medida pós- renderização escreve estilos diretamente sem solicitar outro renderização. |
| `updates-coalesce` | Necessário | Os lotes de componentes atualizam em um quadro. As alterações de propriedade dentro de uma única tarefa ativam um render. |
| `stale-answers-dropped` | Necessário | O último pedido ganha. Use um número de sequência ou uma época para identificar e descartar as respostas a pedidos substituídos antes de renderizar. |

Veja o [Modelo de componentes](/pt-br/guide/smart-components/model/) para programação de renderização e o [Esqueleto de carregamento](/pt-br/guide/smart-components/first-paint/#esqueleto-de-carregamento) para a regra de resposta mais recente.

## Estados

| Requisito | Nível | Comportamento |
|:---|:---|:---|
| `five-states` | Necessário | Cada pedido de componente tem cinco estados: carregamento, dados disponíveis, vazio, acesso negado e erro. Use os mesmos termos entre componentes e portas. |
| `loading-is-a-skeleton` | Necessário | Durante o carregamento, mostre um esqueleto em forma de componente final. O componente começa no estado de carregamento, de modo que o esqueleto aparece no primeiro quadro. Nem texto nem resposta vazia representa o carregamento. |
| `empty-states-by-one-component` | Necessário | Use o `sf-empty-state` para obter resultados vazios, negação de acesso e erros. Entregue-o em linha em listas e menus e como um bloco numa página. Ofereça uma ação de reexperimentação para erros. |
| `pending-not-unavailable` | Necessário | Um host que ainda está a iniciar mantém o pedido pendente. Retornar o `unavailable` indica falha e mostra um erro ao usuário. |
| `no-flash-of-wrong-state` | Necessário | Mostrar apenas o estado real. Evite piscar um resultado vazio antes da primeira resposta, um estado não disponível antes de um registro ser identificado, ou conteúdo não discricionado antes de carregar estilos. |

Veja os estados do [Dados do servidor](/pt-br/guide/smart-components/data/) para dados, os marcadores de lugares antes das cargas de código e os estados vazios. A mesma página explica como os componentes [espera pelo hospedeiro](/pt-br/guide/smart-components/data/).

## Comunicação entre componentes

| Requisito | Nível | Comportamento |
|:---|:---|:---|
| `vertical-props-events-port` | Necessário | Um componente composto passa dados para suas partes através de propriedades e atributos e ouve seus eventos. Uma parte não chega ao pai ou ao outro lado de um irmão. Só o componente composto externo se comunica com o hospedeiro, através da sua porta declarada. |
| `horizontal-through-routes` | Necessário | Os componentes vizinhos comunicam-se através de portas e rotas de composição declaradas (`simai.interface-fragment`). Eles não pesquisam o DOM uns pelos outros. |
| `page-state-through-preferences` | Necessário | Use o `SF.Preferences` para configurações de visualização compartilhadas por vários componentes. Os componentes não compartilham nenhum outro estado através de objetos globais. |

Para a comunicação pai- filho, veja [Composições de componentes](/pt-br/guide/smart-components/assemblies/) e [Dados do servidor](/pt-br/guide/smart-components/data/). Para a comunicação entre pares, consulte [Papéis e conexões](/pt-br/guide/smart-components/assemblies/#papéis-e-conexões) e [Fragmentos de interface](/pt-br/guide/layouts/building/interface-fragments/). Para as configurações do usuário compartilhado, consulte [Preferências de visualização](/pt-br/guide/smart-components/view-preferences/).

## Marcação, recursos e geometria

| Requisito | Nível | Comportamento |
|:---|:---|:---|
| `repeats-are-light-markup` | Necessário | Representar conteúdo repetido, como células, linhas de lista e rótulos dentro das células com classes de componentes framework. Reserve elementos inteligentes para conteúdo interativo e itens com seu próprio estado. |
| `assets-asked-together` | Necessário | Solicitar os estilos e scripts que uma página precisa juntos, uma vez. Um componente não deve descobrir suas partes uma de cada vez enquanto renderiza ou solicita um ativo já na página. |
| `stable-geometry` | Necessário | Mantenha os alvos estáveis sob o ponteiro. Um painel mantém a sua largura à medida que o conteúdo muda, uma lista preserva a altura da linha durante o carregamento, e a caixa de limites do esqueleto corresponde ao componente carregado para dentro de um passo de tamanho. |
| `motion-respects-the-person` | Necessário | Com o `prefers-reduced-motion`, pare as animações e pulse. Mantenha os esqueletos parados e pule as transições. |

Veja [Componentes e seus homólogos inteligentes](/pt-br/guide/components/smart-twin/) para componentes inteligentes e baseados em classes, [Como funciona o Loader](/pt-br/guide/connection/loader/) para carregamento de ativos, [Padrões de geometria e verificações](/pt-br/guide/size-and-type/geometry/) para medições e [Movimento](/pt-br/guide/size-and-type/motion/) para preferências de movimento.

## Falhas e verificações

| Requisito | Nível | Comportamento |
|:---|:---|:---|
| `failure-is-contained` | Necessário | Quando a renderização falha, o componente emite `sf-component-error`. Seu limite mostra um erro com uma ação de reexperiência. O resto da página permanece utilizável. |
| `work-runs-without-a-frame` | Necessário | O trabalho agendado por um componente ou Loader também deve ser executado quando os quadros de animação não estiverem disponíveis, como em um quadro fora da tela ou numa aba oculta. Use um temporizador de reposição curto. |
| `enforced-by-checks` | Necessário | As verificações de compilação cobrem cada regra, incluindo renderizações por ação, os cinco estados, buscas DOM de componentes cruzados, geometria do esqueleto, contagem de elementos por célula e movimento reduzido. Um componente que falha em uma verificação não pode passar o portão. |

Veja [Tratamento de erros](/pt-br/guide/smart-components/quality/#tratamento-de-erros) e [Limitação do fragmento](/pt-br/guide/layouts/building/interface-fragments/#limite-do-fragmento) para o comportamento de falha. O [Testes no navegador](/pt-br/guide/standards/framework-checks/#testes-no-navegador) descreve como o framework mede estas regras.

A verificação é manual: o autor do componente identifica como cada requisito é cumprido. As testes no navegador Framework fornecem medições sempre que possível, incluindo renderizações por ação, quadros não estilizados no início, o tamanho de uma linha de tabela e se a largura do painel permanece constante.

## Veja também

- O [Mapa dos padrões](/pt-br/guide/standards/map/) coloca estas regras na hierarquia de padrões do Framework.
- O [Dados do servidor](/pt-br/guide/smart-components/data/) cobre estados de dados, esqueletos e estados vazios.
- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) explica conexões verticais e horizontais.
- O [Verificações](/pt-br/guide/smart-components/quality/) cobre o gerenciamento de erros e verificações de componentes inteligentes.
