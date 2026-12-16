---
title: "O que é o SIMAI Framework"
description: "Conheça o SIMAI Framework, para quem ele foi criado e os problemas que resolve."
---

# O que é o SIMAI Framework

O SIMAI Framework reúne tokens, utilitários, componentes, componentes inteligentes e layouts que funcionam em conjunto para construir interfaces.

## O que é o SIMAI Framework

O **SIMAI Framework** é um framework de front-end para criar interfaces web responsivas e consistentes. Ele oferece uma linguagem comum para o projeto: tokens de design, utilitários CSS, componentes, componentes inteligentes e uma forma de representar páginas como dados.

O Framework já vem compilado. O projeto inclui uma folha de estilos e um script e usa as classes e tags do Framework no HTML. O carregador (Loader) identifica os elementos presentes na página e busca seus estilos e scripts. Isso dispensa a compilação de CSS a cada instalação.

Quem pode usá-lo:

- **Quem trabalha com HTML, CSS e front-end** monta páginas com classes e elementos prontos, sem precisar definir espaçamentos, cores e botões a cada projeto.
- **Quem desenvolve o backend ou um CMS** mantém a interface independente do servidor e pode atualizá-la sem editar os templates de cada site.
- **Designers** encontram no código os mesmos valores que usam no design, como escalas de tamanho, cores e temas.
- **Ferramentas de IA** consultam a descrição de cada peça em formato legível por máquina para saber como usá-la.

O Framework funciona em páginas estáticas, aplicações web e sistemas de gestão de conteúdo. Ele depende apenas do suporte do navegador a HTML, CSS e JavaScript.

## Que problema ele resolve

O projeto recebe uma camada de interface com regras comuns, distribuída a partir de uma única fonte e documentada para pessoas e ferramentas de IA. Isso traz quatro benefícios.

1. **Um sistema de interface unificado.** Utilitários, componentes, componentes inteligentes e layouts compartilham tokens, convenções de nomes e configurações. Um botão, um campo e uma lista do mesmo tamanho ficam alinhados porque usam o mesmo valor na [escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/).
2. **Distribuição centralizada com versão fixa.** A implementação faz parte da distribuição do Framework. O projeto escolhe uma [versão](/pt-br/guide/introduction/structure/#versão). Ao trocá-la, todos os usos de um elemento recebem a atualização. O histórico indica quais mudanças exigem ajustes no projeto. Veja [Ciclo de vida das alterações e compatibilidade](/pt-br/guide/connection/change-lifecycle/) e [Como atualizar o projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto).
3. **Responsabilidades bem definidas.** O projeto declara *o que* precisa por meio de classes, tags, configurações e dados. O Framework define *como* o elemento aparece e se comporta. Regras de negócio, dados e permissões ficam no projeto. Veja [O Framework e o projeto](/pt-br/guide/introduction/framework-and-project/).
4. **Contratos legíveis por máquina.** Cada componente inteligente tem um manifesto, as alterações têm um histórico, a distribuição tem um registro de versão e os layouts têm um esquema JSON. As pessoas consultam o guia. Ferramentas de IA e verificações automáticas consultam esses contratos. Veja [Trabalhar com IA](/pt-br/guide/standards/ai/#trabalho-com-ia).

## Exemplo

Um cartão de produto combina tokens, utilitários e componentes comuns. Se a escolha de uma variante precisar alterar o preço e a disponibilidade, acrescente um componente inteligente. O projeto continua responsável por buscar os dados e verificar as permissões.

:::internal_preview {size="tall" title="Cartões de catálogo nas diferentes camadas do Framework"}
[Abrir demonstração](/pt-br/demos/guide/product-block/)
:::
