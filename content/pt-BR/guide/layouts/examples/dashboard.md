---
title: "Painel de trabalho"
description: "Um painel de trabalho é organizado como uma árvore de seções, colunas, componentes e componentes inteligentes."
---

# Painel de trabalho

Um painel de indicadores, uma área do cliente ou uma estação de trabalho podem ser organizados como uma árvore de seções, colunas, componentes e componentes inteligentes. Primeiro, defina as áreas visíveis e o fluxo de dados. Depois, integre os tipos que já têm contratos verificados.

Divida o painel em uma seção de resumo e outra para a tabela. O projeto fornece os cartões de indicadores do resumo. A tabela é um componente inteligente com um [contrato declarativo](/pt-br/guide/layouts/building/smart-component/#contrato-declarativo). `layout.scope` permite que a seleção em uma tabela se torne o contexto de outra (consulte [Componentes compostos no layout](/pt-br/guide/layouts/building/composite-smart-component/)). Para as partes permanentes do painel, como cabeçalho, navegação e área principal, use [regiões da página](/pt-br/guide/layouts/building/slots/#regiões-da-página).

Assim, um único componente não precisa ao mesmo tempo renderizar a interface, buscar dados e controlar permissões.

## Exemplo no navegador

Escolha “Interface composta”. O exemplo tem duas seções com valores estáticos, o resumo e as atividades recentes. Para exibir uma tabela ou cartões reais, registre os respectivos tipos separadamente. Enquanto o tipo não for registrado, o documento mantém uma estrutura que pode ser validada, e o projeto conecta os dados aos nós verificados.

:::internal_preview {size="tall" title="Exemplo interativo"}
[Abrir a demonstração](/pt-br/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.pt-BR.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.pt-BR.js" lang="javascript" title="index.js"}
:::
