---
title: "Link"
description: "Leve o usuário a outra página, a uma seção ou a um arquivo com links de aparência consistente."
profile: reference
---

# Link

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Um link leva a outra página, a uma seção da página atual ou a um arquivo. Para executar uma ação na página, como salvar, enviar ou abrir uma caixa de diálogo, use um [botão](/pt-br/components/actions/buttons/).

## Exemplo

:::example {id="components/link/overview" label="Link no texto"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: um `<a>` nativo com a classe `sf-link`, um destino real em `href`, e um rótulo em `sf-link-content`.

- O bloco `sf-link` é um contêiner flexível em linha. Use-o dentro de um parágrafo. Rótulos longos podem ocupar mais de uma linha.
- Coloque a etiqueta em `sf-link-content`.
- Coloque um ícone (`<i class="sf-icon sf-link-icon" aria-hidden="true">`) antes ou depois da etiqueta. Sua altura corresponde à altura da linha do link.
- O navegador lida com a navegação sem um script de link.

## Variantes

### Ícone

Um ícone indica a direção ou o tipo de navegação. Coloque uma seta de trás antes da etiqueta e uma seta para a frente depois dela. O ícone fica a 4 px do texto e corresponde à altura da linha: 24 px ao lado do texto 16/24 e 20 px ao lado do texto 14/20. Inclua sempre uma senha de texto.

:::example {id="components/link/icon" label="Ícones antes e depois do rótulo"}
:::

### Em texto e navegação

Em parágrafos, os links ficam sempre sublinhados. A linha usa 48% da cor do link em repouso e a cor integral ao passar o ponteiro ou pressionar. Na navegação, nos menus e nas tabelas (`<nav>`, `<menu>`, `role="navigation"`, `role="menu"`, `<table>` e papéis semelhantes), o rótulo recebe sublinhado quando o ponteiro passa sobre ele ou quando recebe foco pelo teclado.

:::example {id="components/link/places" label="Links no texto e na navegação"}
:::

### Nova aba

Em links com `target="_blank"`, o Framework acrescenta o ícone `arrow_outward` após a última palavra. O ícone tem o tamanho da fonte (16 px para texto de 16 px), fica a 4 px da palavra e permanece junto dela quando a linha quebra. Leitores de tela anunciam “(abre em uma nova aba)” no idioma da página. O Framework fornece o ícone e o anúncio e remove o indicador se o link deixar de abrir em outra aba.

O Framework monitora links inseridos ou modificados depois. Chame `SF.newTabLink.refresh(root)` para atualizar imediatamente os indicadores dentro de `root`. Use `SF.newTabLink.opensNewTab(link)` para verificar se o Framework considera que determinado link abre em outra aba. Os componentes gerenciam os próprios indicadores de nova aba.

:::example {id="components/link/new-tab" label="Link que abre em outra aba"}
:::

### Em um fundo colorido

Num fundo preenchido como o `bg-primary`, o link herda a cor do texto circundante. O seu sublinhamento distingue-o do texto.

:::example {id="components/link/on-color" label="Link em fundo colorido"}
:::

## Estados

O componente aplica o `--sf-link-hover` no hover e o `--sf-link-active` na imprensa, com uma sublinhação de cor completa em ambos os estados. Os links visitados parecem links comuns por padrão. Para habilitar uma cor visitada separada, o `--sf-link-visited`, definir o `data-sf-visited="on"` em uma região de página ou no `<html>`.

### Desativado

Se o destino estiver temporariamente indisponível, remova `href` e adicione `aria-disabled="true"`. O link perde o sublinhado e assume a cor do texto desativado. Sem `href`, o elemento `<a>` não recebe foco nem permite navegar. Leitores de tela anunciam o estado indisponível. A classe `disabled` sozinha altera apenas a aparência. Explique perto do link por que o destino está indisponível.

:::example {id="components/link/disabled" label="Link desativado"}
:::

### Foco

Quando o link recebe foco com Tab, `:focus-visible` exibe um contorno de 2 px na cor de foco, com afastamento de 2 px e cantos de raio de 4 px. O exemplo usa a classe `focus-visible`, que recebe o mesmo estilo da pseudoclasse.

:::example {id="components/link/state-focus" label="Link com foco"}
:::

## Acessibilidade

- Identifique o destino no texto do link, como em “Detalhes dos preços”. Frases como “Aqui” ou “Saiba mais” perdem o contexto quando um leitor de tela anuncia os links em forma de lista.
- Ocultar ícones decorativos usando o `aria-hidden="true"`.
- O Framework identifica links que abrem em outra aba com um ícone e um aviso disponível para leitores de tela. Para identificar um download, use [componente de download de arquivo](/pt-br/components/actions/download-file/).
- Enter ativa o link. O componente exibe o indicador de foco.
- Mantenha os links nos parágrafos sublinhados para que os usuários possam distingui-los sem confiar na cor.

## Classes

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-link` |
| Peças | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| Modificadores | `sf-link--navigation` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

O componente lê estas variáveis internas e os modificadores definem seus valores. Seus nomes e comportamento podem mudar. Use tokens compartilhados para estiloar um projeto e o modelo para personalizar um componente inteligente em profundidade (ver [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra base (`.sf-link`). Apenas os modificadores configuram variáveis sem valores padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | Desativar. Definir por modificadores como `.sf-link :where(.sf-link__icon, .sf-link-icon)`: `1em` | `height`, `block-size`, `width`, `inline-size` |

## Veja também

- [Botões](/pt-br/components/actions/buttons/)
