---
title: "Lista de verificação para autores"
description: "Antes de publicar, verifique títulos, rótulos, idioma, cores, formulários, navegação por teclado e o layout com ampliação."
---

# Lista de verificação para autores

O SIMAI Framework cuida dos componentes. Use esta lista para revisar as decisões tomadas ao criar o site. Teste as páginas prontas com conteúdo real.

## Estrutura e texto

- Use um único `h1` na página e organize os demais títulos sem pular níveis.
- Defina `lang` no elemento `<html>` e nos trechos escritos em outro idioma.
- Inclua uma região `<main>` para que o Core possa inserir o link “Pular para o conteúdo”.
- Use textos de link que indiquem o destino. Evite expressões vagas como “aqui” ou “leia mais”.
- Dê um `aria-label` a cada botão que contenha apenas um ícone.

## Imagens e mídia

- Descreva em `alt` a informação transmitida por cada imagem. Em imagens decorativas, deixe o atributo vazio: `alt=""`.
- Ofereça legendas para os vídeos e transcrições para os áudios.
- Se algo se mover automaticamente por mais de cinco segundos, ofereça um botão para pausar.

## Cor

- Nos dois temas, verifique se as cores personalizadas do texto têm contraste de pelo menos 4,5:1. Para texto grande e contornos de controles, o mínimo é 3:1.
- Garanta que a informação seja compreensível sem depender da cor. Identifique estados e descreva erros também em texto.

## Formulários

- Dê a cada campo um rótulo visível, mesmo que tenha texto de exemplo.
- Mostre a mensagem de erro ao lado do campo correspondente e explique o que aconteceu e como corrigir.
- Use mais do que um asterisco colorido para identificar campos obrigatórios.

## Ampliação e telas estreitas

- Com texto a 200% e largura de 320 px, a página deve caber na tela sem rolagem horizontal.
- Permita que as colunas **passem para a linha seguinte** ao ampliar a página. Uma barra lateral de largura fixa pode comprimir o texto ao lado até sobrar uma letra por linha, sem que apareça uma barra de rolagem horizontal. Verifique o próprio texto.
- Com espaçamento amplo, verifique se o texto não fica cortado nem sobreposto. Em relação ao tamanho da fonte, teste altura de linha de 1,5, espaçamento entre parágrafos de 2, entre letras de 0,12 e entre palavras de 0,16.

## Teclado

- Torne cada ação feita com o ponteiro disponível também pelo teclado. A ordem de navegação com Tab deve acompanhar a ordem de leitura.
- Mantenha o indicador de foco visível, mesmo perto de um cabeçalho fixo.
- Ao fechar uma caixa de diálogo, devolva o foco ao controle que a abriu.

## Testes

- Conclua as principais tarefas usando apenas o teclado.
- Ouça a página com um leitor de tela como VoiceOver ou NVDA.
- Abra as [configurações de exibição](/pt-br/guide/accessibility/display-settings/), selecione texto a 200%, amarelo sobre preto e espaçamento amplo, e teste as páginas novamente.
