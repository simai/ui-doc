---
title: "Guia"
description: "Comece a usar o SIMAI Framework com uma página que combina suas camadas. Encontre a seção adequada para a sua tarefa e veja por onde continuar."
---

# Guia

Este guia explica como o SIMAI Framework se organiza, como carregar suas camadas e como elas funcionam em conjunto. As referências trazem as listas completas de classes, tokens e configurações.

## Exemplo

O cartão de pedido abaixo reúne as camadas que você encontrará neste guia.

:::example {id="guide/order-card" label="Cartão de pedido"}
:::

Observe como o cartão foi montado:

1. **Tokens e tema.** Os papéis semânticos `--sf-surface-card`, `--sf-outline-variant`, `--sf-on-surface-variant` e `--sf-radius--surface` definem o fundo, a borda, a cor do texto e o arredondamento do cartão. No tema escuro, os valores mudam e a marcação permanece a mesma. Veja [Tokens, cores e temas](/pt-br/guide/colour/).
2. **Utilitários.** As classes `flex`, `flex-wrap`, `gap-1` e `gap-2` definem o layout e o espaçamento. Cada classe controla uma propriedade. Veja [Utilitários e layout](/pt-br/guide/utilities/).
3. **Componentes baseados em classes.** O cartão é um elemento `<article>` com a classe `sf-card`. O botão “Enviar” usa `sf-button` em um `<button>` comum, sem comportamento próprio. Veja [Componentes](/pt-br/guide/components/).
4. **Componentes inteligentes.** A etiqueta “Pago”, o campo de observações e o botão “Alterar pedido” usam as tags `<sf-tag>`, `<sf-input>` e `<sf-button>`, com estados e eventos. Veja [Componentes inteligentes](/pt-br/guide/smart-components/).

A página carrega apenas o Core. O Loader identifica as classes e tags e busca os módulos necessários. Para criar uma página do zero, siga o [início rápido](/pt-br/guide/introduction/quick-start/).

## Por onde começar

| Sua tarefa | Comece por |
|:---|:---|
| Criar a primeira página, carregar o Framework pela CDN e ver o resultado | [Início rápido](/pt-br/guide/introduction/quick-start/) |
| Montar layouts e definir espaçamentos, cores e texto com classes, sem escrever CSS próprio | [Utilitários e layout](/pt-br/guide/utilities/) |
| Criar uma interface com botões, campos, listas e janelas | [Componentes](/pt-br/guide/components/) |
| Criar um componente inteligente com propriedades, templates, eventos e manifesto | [Componentes inteligentes](/pt-br/guide/smart-components/) |
| Representar a página como dados para um CMS ou editor | [Layouts e composição](/pt-br/guide/layouts/) |
| Atualizar um projeto existente e adotar os nomes canônicos | [Como atualizar o projeto](/pt-br/guide/connection/updating/) |

## Mapa do guia

As seções começam pelos conceitos básicos. Cada uma se apoia nas anteriores.

| Seção | Conteúdo |
|:---|:---|
| [Introdução](/pt-br/guide/introduction/) | O que é o Framework, suas camadas, responsabilidades do projeto e início rápido |
| [Instalação e atualizações](/pt-br/guide/connection/) | Loader, pacotes, CDN ou hospedagem própria, versões fixas e ciclo de vida das alterações |
| [Tokens, cores e temas](/pt-br/guide/colour/) | Primitivos e papéis semânticos, paletas, transparência, contraste, temas e camadas da cascata |
| [Tamanho, espaçamento, texto e forma](/pt-br/guide/size-and-type/) | Escala de tamanhos, espaçamentos, tipografia, bordas, raios, foco e direção da escrita |
| [Utilitários e layout](/pt-br/guide/utilities/) | Sintaxe dos utilitários, valores, condições de aplicação e layout |
| [Componentes](/pt-br/guide/components/) | Anatomia, configurações, tamanhos, estados e campos de formulário |
| [Componentes inteligentes](/pt-br/guide/smart-components/) | Tags personalizadas, propriedades, templates, eventos, estados e manifesto |
| [Conjuntos de componentes](/pt-br/sets/) | Componentes inteligentes prontos para tarefas específicas, instalação em uma linha, versões e licença |
| [Layouts e composição](/pt-br/guide/layouts/) | Página como dados: documento, blocos, fontes de dados e editor |
| [Acessibilidade](/pt-br/guide/accessibility/) | Recursos do Framework, normas WCAG e legislação, lista de verificação para autores, preferências de exibição e modelo de declaração |
| [Padrões, qualidade e IA](/pt-br/guide/standards/) | Requisitos, verificações do Framework e do projeto e trabalho com IA |
| [Glossário](/pt-br/guide/glossary/) | Termos usados no guia |

## Como as páginas se organizam

- O guia explica os conceitos. As referências de [utilitários](/pt-br/utilities/), [componentes](/pt-br/components/) e [componentes inteligentes](/pt-br/smart/) listam as classes, os tokens, as configurações e os eventos. O texto omite contagens que variam entre versões.
- Antes de cada exemplo, você encontra uma explicação do que ele demonstra. Depois, o texto indica o que observar. Os exemplos incluem código completo e funcional.
- Cada termo é definido na primeira ocorrência e aparece no [glossário](/pt-br/guide/glossary/). As regras indicam o que é obrigatório, proibido ou recomendado. O guia usa os nomes canônicos. Os nomes descontinuados estão no [ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/).

## Próximos passos

- [Início rápido](/pt-br/guide/introduction/quick-start/) — crie sua primeira página sem empacotador.
- [Camadas do Framework](/pt-br/guide/introduction/levels/) — escolha a camada adequada para a tarefa.
- [Referência de componentes](/pt-br/components/) — encontre os componentes prontos para uso.
- [Glossário](/pt-br/guide/glossary/) — consulte os termos do guia.
