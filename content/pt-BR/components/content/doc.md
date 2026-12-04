---
title: "Documento"
description: "Apresente exemplos, código-fonte e parágrafos de abertura em páginas de documentação."
profile: reference
---

# Documento

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Este componente define a apresentação das páginas de documentação: a área do exemplo, o código-fonte, o parágrafo de abertura e os fundos que evidenciam a transparência. Use-o em páginas de documentação e galerias de componentes. Para cartões de documentos em aplicativos, use superfícies comuns e componentes de ação.

## Exemplo

:::example {id="components/doc/overview" label="Área do exemplo"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: um bloco `sf-doc-example` contendo o exemplo. Cada classe funciona de forma independente em seu próprio elemento.

- O `sf-doc-example` define uma área de exemplo com um preenchimento, borda, raio de superfície e espaçamento interno. Quando segue outro conteúdo, também recebe uma margem superior.
- O `sf-doc-pair` envolve um exemplo e sua fonte, mantendo ambos dentro da largura da coluna.
- `sf-doc-source` exibe o código-fonte em uma superfície própria com rolagem.
- `sf-doc-lead` define o estilo do parágrafo de abertura.
- `sf-doc-checkerboard` e `sf-doc-stripes` oferecem fundos auxiliares.
- O `sf-doc-code` aplica uma fonte monoespacial ao código inline sem o fundo, o espaçamento interno ou o tamanho reduzido do `code`.
- A folha de estilos de lançamento ainda suporta `.example`, `.source`, `.t-lead`, `.t-source`, `.bg-stripes`, `.bg-stripes-white`, `.bg-stripes-blue` e `.bg-checkered`. Use as classes `sf-doc-*` em novas marcações.

Este componente dispensa JavaScript. Use [Destaque de sintaxe](/pt-br/components/content/highlight/) para realçar a sintaxe e [Área de transferência](/pt-br/components/actions/clipboard/) para copiar o código.

## Variantes

### Parágrafo de abertura

O `sf-doc-lead` usa texto maior em uma cor secundária para introduzir uma seção antes do seu conteúdo detalhado.

:::example {id="components/doc/lead" label="Parágrafo de abertura"}
:::

### Resultado e fonte

Coloque `<pre class="sf-doc-source">` depois de `sf-doc-example` dentro de `sf-doc-pair`. Os cantos inferiores do exemplo e os cantos superiores do bloco de código perdem o arredondamento, formando uma superfície contínua.

:::example {id="components/doc/source-pair" label="Exemplo e código-fonte"}
:::

### Fundo auxiliar

O `sf-doc-checkerboard` usa um padrão xadrez para mostrar a transparência em uma imagem ou cor. O `sf-doc-stripes` usa listras para marcar um utilitário ou área vazia. Ambos os padrões usam tons de superfície que permanecem legíveis em qualquer tema.

:::example {id="components/doc/patterns" label="Fundos xadrez e listrado"}
:::

## Acessibilidade

- O componente cuida da apresentação. Defina os títulos, os rótulos e a ordem de leitura na marcação da página.
- Blocos longos de código permitem rolagem interna. Se a página contiver vários exemplos, dê a cada um um rótulo ou título visível.
- O fundo auxiliar é decorativo. Apresente em texto as informações necessárias para entender o exemplo.
- No modo de alto contraste, as áreas e fundos têm uma borda na cor do texto do sistema e o padrão se torna um fundo sólido do sistema.

## Classes

| Item | Classes |
|:---|:---|

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas da tabela, e o componente as utiliza para controlar sua aparência. Os nomes e a estrutura podem mudar. Para personalizar o projeto, use os tokens compartilhados. Para alterar a apresentação interna de um componente inteligente, use seu template (consulte [Variáveis dos componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-doc`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-doc-pattern-color` | Sem valor padrão. Definida por modificadores, como `.sf-doc-stripes`: `var(--sf-surface-area)` | `background-image` |

## Veja também

- [Destaque de sintaxe](/pt-br/components/content/highlight/)
- [Copiar para a área de transferência](/pt-br/components/actions/clipboard/)
