---
title: "Componentes compostos no layout"
description: "Um componente inteligente composto entra no layout como tipo com slots respaldados pela implementação e usa `layout.scope` para se conectar aos componentes vizinhos."
---

# Componentes compostos no layout

Um componente inteligente composto reúne vários componentes inteligentes em um fluxo (consulte [Composição de componentes](/pt-br/guide/smart-components/assemblies/)). No layout, é um tipo com slots que a implementação suporta. Por exemplo, pode declarar slots para a barra de ferramentas, o conteúdo e a paginação.

É possível **conectar componentes compostos sem escrever código do projeto** usando um pai comum `layout.scope`. As rotas conduzem a saída de um componente à entrada de outro. Por exemplo, a seleção de linhas em uma tabela se torna o contexto de outra tabela, que entra em estado de carregamento e solicita dados à aplicação por meio de uma intenção. Consulte [Papéis e conexões](/pt-br/guide/smart-components/assemblies/#papéis-e-conexões) e [Dados do servidor](/pt-br/guide/smart-components/data/) para entender rotas, portas tipadas e respostas.

No layout, a rota identifica apenas **extremidades e portas publicadas**. A validação rejeita rotas para portas inexistentes ou com tipos de valor incompatíveis (consulte [Tipos de valor das rotas](/pt-br/guide/layouts/reference/value-types/)). Um componente composto colocado em uma região nomeada da página junto de outros é chamado de [fragmento de interface](/pt-br/guide/layouts/building/interface-fragments/).

Um slot só faz parte do contrato do componente composto quando há implementação e teste que o confirmem. Um slot ausente do manifesto gera `slot_unknown` (consulte [Regras dos slots](/pt-br/guide/layouts/building/slots/#regras-dos-slots)). Fluxos reutilizáveis, como uma tabela com filtros ou um assistente por etapas, podem se tornar componentes compostos. Monte páginas específicas sem partes reutilizáveis com tipos integrados e blocos.
