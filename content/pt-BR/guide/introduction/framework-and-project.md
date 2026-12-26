---
title: "O Framework e o projeto"
description: "Veja o que o SIMAI Framework apresenta na interface e quais decisões cabem ao projeto."
---

# O Framework e o projeto

O Framework **apresenta a interface e controla seu comportamento**. O projeto **busca e salva os dados, verifica as permissões e executa as ações**.

| Responsabilidade do Framework | Responsabilidade do projeto |
|:---|:---|
| Aparência dos elementos, temas, tamanhos e layout | Conteúdo e textos da página |
| Estado do menu, valor selecionado e aba ativa | Carrinho, pedido e registro no banco de dados |
| Indicador de carregamento, resultado vazio e mensagem de erro | Requisição ao servidor, autorização e tokens de acesso |
| Navegação por teclado, foco e nome acessível do elemento | Papéis e permissões dos usuários |
| Evento que informa qual valor o usuário escolheu | Decisão sobre o que fazer com o valor |
| Estrutura do layout da página | Dados aos quais o layout faz referência |

Em um catálogo, as responsabilidades se dividem assim:

| O que o Framework apresenta | O que o projeto faz |
|:---|:---|
| Campos de filtro e valores selecionados | Busca as opções de filtro e executa a consulta |
| Cartões de produto, indicador de carregamento e mensagem de erro | Busca os produtos e informa o resultado |
| Botão “Adicionar ao carrinho” e seus estados | Verifica as permissões e o estoque e salva o carrinho |

Quando alguém clica em “Adicionar ao carrinho”, o botão mostra que foi pressionado e emite um evento. O projeto verifica o estoque e as permissões, salva o carrinho e envia o novo estado à interface. O Framework não conhece o estoque. A decisão de permitir a compra cabe ao projeto.

Essa divisão tem duas consequências:

- **O Framework independe do backend.** O código não é específico de um CMS ou servidor. A mesma distribuição pode ser usada em qualquer projeto.
- **O projeto preserva o código do Framework.** Quando precisa de algo que a distribuição ainda não oferece, pode acrescentar um estilo na própria camada ou criar um componente local. As correções do Framework são feitas em `ui-source` e chegam ao projeto com a versão seguinte.
