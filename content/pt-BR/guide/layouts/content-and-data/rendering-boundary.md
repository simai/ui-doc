---
title: "Divisão de responsabilidades"
description: "Saiba quais tarefas cabem ao Framework e quais cabem ao projeto ao trabalhar com layouts."
---

# Divisão de responsabilidades

O Framework cuida da estrutura da interface: expande o Recipe, valida o Document, escapa o texto, chama os renderizadores dos tipos e lista os recursos necessários. O projeto cuida dos dados, das permissões, das rotas, do cache, do salvamento, da publicação e das ações do usuário.

| Framework | Projeto ou produto |
|:---|:---|
| Expande o Recipe com as entradas já resolvidas | Obtém dados de bancos de dados, APIs ou sistemas de gestão de conteúdo |
| Valida o Document e escapa o texto | Verifica as permissões de acesso |
| Chama os renderizadores e lista os recursos | Escolhe as rotas e os endereços |
| Mostra estados de carregamento, vazio e erro | Gerencia o cache, salva, publica e reverte |
| Informa as dependências | Processa as ações do usuário |

Defina essas responsabilidades antes de integrar o layout à aplicação. Isso evita colocar uma senha, uma consulta ao banco de dados ou uma verificação de permissão em um JSON que pode chegar ao cliente.

Em um catálogo, por exemplo, o Framework mostra o título, os filtros e os cartões. O projeto busca os produtos, oculta os preços restritos e processa “Adicionar ao carrinho”. O layout posiciona esses elementos; o projeto determina quem pode comprar e quanto há em estoque.

O renderizador recebe um Document completo e não busca novos dados durante a geração da saída. Assim, o resultado pode ser reproduzido no navegador e no servidor (consulte [O renderizador recebe os dados prontos](/pt-br/guide/layouts/introduction/document-flow/#o-renderizador-recebe-os-dados-prontos)).
