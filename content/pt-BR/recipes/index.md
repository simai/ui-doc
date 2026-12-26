---
title: "Receitas"
description: "Receitas para criar telas comuns de sites e painéis administrativos com os componentes do SIMAI Framework, exemplos interativos e marcação pronta para uso."
---

# Receitas

Uma receita mostra como montar uma tela típica combinando componentes do Framework. Cada receita traz um exemplo interativo, explica quando usá-lo, indica as configurações dos componentes, compara soluções para erros comuns e reúne marcação e regras em um bloco que você pode copiar para uma tarefa de IA.

As receitas ajudam pessoas e agentes a construir telas consistentes. Consulte os parâmetros nas referências de [componentes](/pt-br/components/) e [componentes inteligentes](/pt-br/smart/).

## Receitas por tarefa

Escolha a receita conforme o que a pessoa faz na tela: aguardar, buscar, editar, excluir, consultar novidades ou navegar entre seções.

### Progresso e espera

| Receita | Quando usar | Componentes |
|:---|:---|:---|
| [Seção vazia e primeira ação](/pt-br/recipes/progress/empty-state/) | A seção ainda não tem conteúdo ou a busca não retornou resultados | Estado vazio, botão, lista |
| [Envio de arquivos com progresso](/pt-br/recipes/progress/file-upload-progress/) | O usuário adiciona arquivos e acompanha o envio | Envio de arquivos, barra e anel de progresso, notificação |
| [Primeira renderização da página](/pt-br/recipes/progress/first-paint/) | Os dados demoram a chegar, mas a estrutura da página precisa aparecer desde o início | Esqueleto de carregamento, lista, menu, indicador de atividade |
| [Status de um pedido ou solicitação](/pt-br/recipes/progress/order-status/) | É preciso mostrar a etapa atual e o que vem a seguir | Etapas, linha do tempo |
| [Operação demorada](/pt-br/recipes/progress/long-job/) | Uma tarefa do servidor leva minutos ou horas e o usuário precisa acompanhar o progresso e o resultado | Indicador de progresso, notificação |
| [Primeiros passos](/pt-br/recipes/progress/onboarding-checklist/) | Há tarefas iniciais que podem ser concluídas em qualquer ordem, com um contador como “3 de 5” | Lista, barra de progresso, estado vazio |
| [Consumo do plano](/pt-br/recipes/progress/quota-usage/) | É preciso mostrar quanto espaço, quantos sites ou quantos usuários já foram usados em relação ao limite | Barra de progresso, item de lista, tabela |

### Encontrar e selecionar

| Receita | Quando usar | Componentes |
|:---|:---|:---|
| [Lista de registros](/pt-br/recipes/find/resource-list/) | O usuário consulta registros do mesmo tipo, como sites, pedidos ou usuários | Cabeçalho de página, busca, controle segmentado, lista, estado vazio |
| [Filtros em um painel lateral](/pt-br/recipes/find/filter-drawer/) | O usuário filtra por três ou mais critérios | Painel lateral, caixas de seleção, botões de opção, etiquetas, lista |
| [Barra de ferramentas da lista](/pt-br/recipes/find/list-toolbar/) | A tabela oferece busca, filtros, seleção de colunas e visualizações salvas | Busca, controle segmentado, configurações, visualização de dados |
| [Rodapé da lista](/pt-br/recipes/find/list-bottom/) | O usuário precisa saber quantos registros existem, onde está e como avançar | Paginação, botão “Mostrar mais”, lista suspensa |
| [Seleção com cartões](/pt-br/recipes/find/choice-cards/) | Cada opção tem uma descrição, um preço ou um prazo | Cartões de seleção, botões de opção, caixas de seleção |
| [Lista de mensagens e conversas](/pt-br/recipes/find/mail-chat-list/) | A caixa de entrada deve indicar remetente, assunto e itens não lidos | Feed, avatar, esqueleto de carregamento |
| [Período do relatório](/pt-br/recipes/find/report-period/) | Os indicadores correspondem a um intervalo de datas escolhido pelo usuário | Seletor de datas com atalhos, controle segmentado |

### Editar e salvar

| Receita | Quando usar | Componentes |
|:---|:---|:---|
| [Ficha de registro](/pt-br/recipes/edit/record-card/) | O usuário consulta um registro e ocasionalmente o edita | Cabeçalho de página, menu de contexto, cartão, lista de detalhes, linha do tempo |
| [Formulário de configurações](/pt-br/recipes/edit/settings-form/) | Várias configurações são salvas juntas | Cartões, campos, botões de opção, interruptores, botões, notificação |
| [Salvamento e erros no formulário](/pt-br/recipes/edit/save-and-errors/) | A ação “Salvar” precisa indicar processamento, erros ou edições simultâneas | Botão, notificação, campos, abas |
| [Finalização da compra](/pt-br/recipes/edit/checkout/) | Carrinho, entrega, pagamento e confirmação são organizados em etapas | Etapas, cartões de seleção, data, telefone, campos |
| [Formulário em uma janela de diálogo](/pt-br/recipes/edit/dialog-form/) | Uma tarefa breve pede dois ou três campos sobre a página atual | Janela de diálogo, campos, caixa de seleção, botões |
| [Cor da marca e tema](/pt-br/recipes/edit/brand-theme/) | O responsável pelo site escolhe a cor da marca e o tema | Seletor de cores, gerador de temas, menu |

### Excluir e desfazer

| Receita | Quando usar | Componentes |
|:---|:---|:---|
| [Exclusão](/pt-br/recipes/remove/delete/) | O usuário exclui algo próprio, compartilhado ou de forma permanente | Lista, notificação com “Desfazer”, confirmação, diálogo |
| [Seleção de linhas e ações em lote](/pt-br/recipes/remove/bulk-actions/) | Uma ação se aplica a várias linhas de uma vez | Visualização de dados, caixas de seleção, confirmação, notificação |

### Informar

| Receita | Quando usar | Componentes |
|:---|:---|:---|
| [Painel com indicadores](/pt-br/recipes/notify/dashboard/) | A tela inicial mostra o que exige atenção e o andamento das atividades | Seção “Requer atenção”, cartões de indicadores, linha do tempo |
| [Lista de notificações](/pt-br/recipes/notify/notifications/) | Há eventos que o usuário precisa consultar | Botão de ícone, popover, controle segmentado, lista por dia |
| [Copiar informações](/pt-br/recipes/notify/copy/) | O usuário reutiliza uma chave, um comando, um número ou um link em outro lugar | Botão de cópia, bloco de código, campo, tabela |
| [Escolha do tipo de mensagem](/pt-br/recipes/notify/which-message/) | É preciso decidir entre uma faixa, uma notificação ou uma janela | Faixa de aviso, notificação, mensagem temporária, confirmação |
| [Faixa de aviso do sistema](/pt-br/recipes/notify/system-bar/) | Um aviso vale para todo o produto, como manutenção programada ou cobrança | Faixa de aviso, botão |

### Navegação

| Receita | Quando usar | Componentes |
|:---|:---|:---|
| [Estrutura do painel administrativo](/pt-br/recipes/navigate/admin-frame/) | O aplicativo tem seções, menu lateral e cabeçalho de página | Menu, cabeçalho de página, trilha de navegação, painel lateral |
| [Cabeçalho do site](/pt-br/recipes/navigate/site-header/) | Logotipo, seções, busca, idioma e tema precisam caber na mesma linha | Cabeçalho do site, menu, busca, seletor de idioma, botões de ícone |

### Apresentação visual

| Receita | Quando usar | Componentes |
|:---|:---|:---|
| [Destaque inicial e faixa promocional](/pt-br/recipes/decorate/hero-and-promo/) | A primeira dobra apresenta o site e conduz à ação principal | Título, texto, botões |

## Como as receitas foram escolhidas

O catálogo reúne telas e ações frequentes em sites e painéis administrativos cuja implementação costuma variar.

- **Lista, ficha e formulário** cobrem o fluxo de encontrar um registro, consultá-lo e editá-lo.
- **Exclusão e seção vazia** exigem cuidado: é fácil excluir o registro errado ou deixar o usuário diante de uma tela vazia sem indicar o próximo passo.
- **Filtros, painel de indicadores e notificações** costumam ser montados com combinações diferentes a cada implementação.
- **Copiar informações** é uma ação comum em quase toda tela que apresenta uma chave, um comando, um número ou um link.

Cada receita usa os componentes disponíveis na versão do Framework em que esta documentação se baseia.

## Como ler uma receita

- **Exemplo** — interaja com a tela e acompanhe os eventos no registro abaixo dela.
- **Quando usar** — descubra quando a receita se aplica e quando escolher outro componente ou outra receita.
- **Componentes** — consulte os links para as referências e as configurações usadas.
- **Estados** — veja a tela durante o carregamento, sem dados, com erro ou no modo somente leitura.
- **No celular** — veja quais controles vão para um menu ou passam para a linha seguinte.
- **Densidade** — compare as versões padrão e compacta lado a lado.
- **Acessibilidade** — acompanhe a navegação pelo teclado e o que o leitor de tela anuncia.
- **Boas práticas** — compare o exemplo recomendado, com borda verde, e o incorreto, com borda vermelha.
- **Bloco para IA** — copie a marcação e as regras juntas para a tarefa do agente. As regras no início do bloco têm precedência sobre o exemplo.
