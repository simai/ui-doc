---
title: "Funções"
description: "Use funções do SIMAI Framework nos scripts da página para carregar componentes, formatar valores, executar ações, controlar a área de visualização e salvar preferências."
---

# Funções

Um script de página pode esperar pelo Loader, criar um elemento, formatar uma data na língua da página, copiar texto, mostrar uma notificação ou manter um leitor no lugar de um feed. Cada função tem uma página com o seu propósito, chamando convenção, disponibilidade e um exemplo interativo. Para a lista completa de membros do `window.SF` por camada, veja o [JavaScript API](/pt-br/guide/connection/js-api/).

## Carregamento e prontidão

Aguarde pelo Loader, carregue um componente, crie um elemento ou escreva um componente inteligente.

- [Prontidão do Loader](/pt-br/guide/functions/loading/ready/) — `SF.ready`
- [Carregamento sob demanda](/pt-br/guide/functions/loading/loader/) — `SF.Loader`
- [Aguardar um elemento](/pt-br/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [Criar um elemento](/pt-br/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [Carregar a base dos componentes inteligentes](/pt-br/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [Definir um componente inteligente](/pt-br/guide/functions/loading/smart/) — `SF.smart`
- [API dos conjuntos de componentes](/pt-br/guide/functions/loading/package/) — `SF.package`

## Texto, idioma e valores

Exibir um valor na língua da página, procurar uma cadeia de componentes, inserir HTML externo ou aplicar uma máscara de entrada.

- [Datas, números e tamanhos](/pt-br/guide/functions/text/format/) — `SF.format`
- [Idioma da página](/pt-br/guide/functions/text/language/) — `SF.language`
- [Textos dos componentes](/pt-br/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [HTML externo](/pt-br/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [Máscaras de entrada](/pt-br/guide/functions/text/mask/) — `SF.Mask`

## Ações na página

Copiar texto, informar o resultado de uma ação ou mudar de tema.

- [Copiar texto](/pt-br/guide/functions/actions/copy-text/) — `SF.copyText`
- [Copiar código no texto](/pt-br/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [Notificações](/pt-br/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [Tema](/pt-br/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## Área de visualização e rolagem

Verifique a largura da janela, conserve a posição de leitura em uma fonte ou coloque um painel em relação a uma âncora.

- [Pontos de interrupção](/pt-br/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [Posição de leitura](/pt-br/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [Posicionamento por âncora](/pt-br/guide/functions/screen/position/) — `SF.Position`
- [Layout do dispositivo e tipo de ponteiro](/pt-br/guide/functions/screen/device/) — `SF.device`
- [Pressão longa](/pt-br/guide/functions/screen/long-press/) — `SF.longPress`

## Preferências da pessoa

Lembre-se da visão preferida do usuário ou deixe-os escolher um ícone.

- [Preferências de visualização](/pt-br/guide/functions/person/preferences/) — `SF.Preferences`
- [Seleção de ícones](/pt-br/guide/functions/person/icons/) — `SF.icons`

## Funções dos conjuntos de componentes

Cada conjunto de componentes (pro, visualização, chat, correio, editor, efeitos ou gráfico) expõe suas funções através do [`SF.package('<set>')`](/pt-br/guide/functions/loading/package/). Veja a documentação do conjunto para as suas funções disponíveis.
