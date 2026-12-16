---
title: "Portas e suítes de teste"
description: "Veja como declarar e testar as portas do aplicativo, o que o aplicativo de referência verifica e quais portas acompanham o SIMAI Framework."
---

# Portas e suítes de teste

Um porto **host** declara a interface entre um componente composto dinâmico e um aplicativo. Os aplicativos escritos em qualquer idioma podem procurar os dados que um componente aceita e as operações que solicita, então demonstrar suporte executando o kit de conformidade do port.

## Declaração de porta

Cada porta tem um arquivo `port.json` nos contratos Core. Cada versão tem sua própria pasta contendo o kit de declaração e conformidade: `src/core/contracts/ports/<port>/<version>/` nas fontes framework e `distr/core/contracts/ports/<port>/<version>/` na distribuição `ui`. O framework envia portas e kits mesmo quando os componentes do produto são seus consumidores. Uma declaração descreve:

- **Capabilidades** que um hospedeiro pode facultativamente fornecer a uma instância individual.
- **Datos** aceitos pelo componente, definidos por esquemas fechados.
- **Intenções** o componente pode solicitar, com possíveis respostas do hospedeiro: aplicada, conflito com a revisão atual, recusada com um motivo ou indisponível.
- **Configurações** especificando quais camadas são persistir.
- **Kit de Conformidade** (`conformance`), incluindo sua referência, hash e contagem de casos.
- **Compatibilidade** com outras versões de porta.

Um esquema de porta separado define o formato de declaração, `simai.composite.host-port`. O kit fica ao lado do `port.json`, com seu manifesto em `kit/manifest.json` e seus casos de teste em `kit/cases/`. Por exemplo, a declaração de porta de visualização de dados e o kit para a versão 1. 12.0 estão no `distr/core/contracts/ports/simai.dataview-port/1.12.0/port.json` e `distr/core/contracts/ports/simai.dataview-port/1.12.0/kit/manifest.json`.

## Suíte de conformidade

Um kit de **conformidade** contém dados amostrais, intenções levantadas pelo componente e respostas esperadas do hospedeiro, incluindo conflitos, recusas e negações de permissão.

O kit é **independente do transporte**. Ele especifica dados e respostas sem prescrever endpoints ou formatos de fio. Um aplicativo PHP, servidor de Node ou estúdio de teste pode executar o mesmo kit.

Requisitos de aplicativo:

- Reclamar suporte para uma versão de porta apenas após passar o kit para essa versão.
- Grave a versão do kit, a revisão do próprio aplicativo e o resultado do teste.

## Aplicativo de referência

Um host de referência ** é uma pequena implementação do host nos testes de componentes. O proprietário do componente, quer seja o framework ou uma equipe de produtos, executa o kit contra ele. Isto captura falhas da interface na fonte. Os produtos não precisam passar por um caso em que o host de referência próprio falha.

O dono do componente também verifica:

- A declaração de porto contra o seu esquema.
- O bytes do port Ì contra o broche de manifesto.
- Cada intenção contra um evento declarado pelo componente.
- O kit tem hash contra o próprio kit.

## Portas publicadas

As portas publicadas cobrem as visualizações de dados (`simai.dataview-port`), as visualizações de propriedades (`simai.property-view-port`), a navegação de administradores (`simai.admin-navigation-port`), o chat (`simai.chat-port`) e a pesquisa (`simai.search-port`). Os primeiros quatro servem componentes inteligentes compostos em [pacotes de componentes de produtos](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos). A porta de pesquisa serve [`sf-search`](/pt-br/smart/composite/search/#fonte-de-resultados-personalizada) na versão framework. O framework envia as portas e os kits para que os aplicativos possam implementar e testar um host contra o contrato público. Cada versão de porta tem seu próprio kit. Veja o [mapa de padrões](/pt-br/guide/standards/map/#níveis-dos-padrões) para as versões atuais. Todas as versões publicadas estão disponíveis na distribuição `ui` sob `distr/core/contracts/ports/<port>/<version>/`.

Uma porta de hospedagem adapta os dados para o componente. As portas de roteamento de composição servem para um propósito diferente: elas carregam valores digitados entre componentes. Veja [Papéis e conexões](/pt-br/guide/smart-components/assemblies/#papéis-e-conexões) e [Componente composto em um layout](/pt-br/guide/layouts/building/composite-smart-component/).

## Veja também

- O [Padrão da porta do hospedeiro](/pt-br/guide/standards/map/#porta-do-aplicativo-simai-composite-host-port) descreve os requisitos do `simai.composite-host-port`.
- [Dados do servidor](/pt-br/guide/smart-components/data/) cobre portas de hospedagem em componentes inteligentes.
- O [Como o projeto verifica seu uso do Framework](/pt-br/guide/standards/project-checks/) explica como confirmar o suporte da porta.
