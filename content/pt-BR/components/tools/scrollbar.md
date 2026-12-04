---
title: "Barra de rolagem"
description: "As áreas com rolagem reservam espaço para a barra, que aparece durante o movimento e desaparece após um período de inatividade."
profile: reference
---

# Barra de rolagem

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Todas as áreas com rolagem no SIMAI Framework recebem automaticamente a mesma barra. Ela ocupa 14 px: há 4 px entre o conteúdo e o cursor, 6 px para o cursor e 4 px até a borda da área. A trilha é transparente e as extremidades do cursor são arredondadas. Ele usa a cor de borda da superfície (`--sf-outline`) e, ao ser arrastado, assume a cor secundária do texto. A área reserva espaço para a barra, evitando que o texto mude de posição quando ela aparece ou desaparece.

Por padrão, a barra aparece durante a rolagem, quando o ponteiro se aproxima da borda ou quando o foco está na área. Ela também aparece uma vez na primeira exibição da área. Após um segundo de inatividade, fica oculta. Telas sensíveis ao toque e o modo de cores forçadas usam a barra do sistema. O Firefox segue as mesmas cores e o mesmo comportamento de exibição, mas define a própria largura.

`sf-scrollbar` envolve um único `sf-scrollbar__viewport`. O componente permite alcançar a área de rolagem pelo teclado, fornece um nome acessível, suaviza as bordas onde há mais conteúdo e converte as palavras-chave de `data-mode` em classes de barra de rolagem.

## Exemplo

:::example {id="components/scrollbar/overview" label="Lista com rolagem"}
:::

## Marcação

O exemplo mostra a marcação mínima: uma raiz `sf-scrollbar` com um filho direto `sf-scrollbar__viewport` que contém o material a ser percorrido.

- Defina a altura no layout ao redor ou, para rolagem horizontal, a largura. O conteúdo rola dentro desse espaço.
- Apenas o filho direto `sf-scrollbar__viewport` tem rolagem.
- Dê à região um nome acessível com `aria-label` ou `aria-labelledby`.

## Variantes

### Aparência da barra de rolagem

Aplique as classes à área com rolagem e combine-as conforme necessário. Em um contêiner `sf-scrollbar`, liste as palavras-chave correspondentes em `data-mode`, separadas por espaços, como em `data-mode="thin flush"`.

| Classe | Palavra-chave em `data-mode` | Efeito | Onde usar |
|:---|:---|:---|:---|
| `scrollbar-always` | `always` | Sempre visível | Tabelas, registros, código e feeds longos |
| `scrollbar-thin` | `thin` | Largura de 2 px, ampliada para 6 px junto à borda | Navegação lateral e sumários |
| `scrollbar-flush` | `flush` | Remove o espaço na borda externa | Áreas sem borda na extremidade de uma janela ou painel |
| `scrollbar-square` | `square` | Extremidades quadradas | Áreas retangulares e conteúdo de mídia |
| `scrollbar-hidden` | `hidden` | Oculta a barra | Linhas de tags ou abas com degradê nas bordas ou setas |

Use o padrão para menus, listas de opções, painéis laterais, diálogos, listas com borda, campos de texto e a própria página.

:::example {id="components/scrollbar/modes" label="Barras padrão, sempre visível, fina e oculta"}
:::

### Eixo

Para uma faixa horizontal, use `data-axis="horizontal"`. A área rola para os lados, e o efeito nas bordas acompanha a direção da escrita.

:::example {id="components/scrollbar/horizontal" label="Rolagem horizontal"}
:::

## Como usar

### Degradê nas bordas

Quando há mais conteúdo além de uma borda, um degradê indica que é possível continuar rolando. O script registra essas bordas em `data-sf-scrollbar-more` (`start`, `end` ou `both`). O degradê avança para dentro da área em `--sf-scrollbar-fade-size` (padrão `--sf-space-2`). Ele desaparece ao chegar à extremidade ou quando todo o conteúdo cabe na área. Defina o tamanho como `0px` para desativá-lo naquela região. A barra fica ao lado da área visível, fora do degradê.

### Nomes antigos

Estes nomes continuam disponíveis até 2027-01-01. `SF.deprecations` registra seu uso e indica a substituição:

| Nome do legado | Substituição |
|:---|:---|
| `data-mode="overlay"`, `data-mode="standard"` | Omita o atributo para usar o comportamento padrão. |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | Omita a classe. A barra é ocultada automaticamente. |
| `scroll-subtle`, `scroll-bg-*`, variantes de cor de `scroll-*` | Omita a classe. A superfície define a cor. |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | Omita a classe para manter as extremidades arredondadas ou use `scrollbar-square`. |
| `scroll-1…4`, `scroll-bg-1…4` | Omita a classe para manter a largura padrão ou use `scrollbar-thin`. |
| Classe `scrollbar` | Omita a classe. Todas as áreas com rolagem já recebem a barra. |

## Acessibilidade

- A área `sf-scrollbar__viewport` recebe o papel `region` e, se ainda não houver tabindex, `tabindex="0"`. O nome acessível vem primeiro de `aria-label` ou `aria-labelledby` na própria área, depois de `aria-label` no contêiner e, por fim, do equivalente a “Rolar” no idioma da página. É possível rolar com as setas, Page Up, Page Down, Home e End.
- Evite `scrollbar-hidden` quando a barra for o único indício de que há mais conteúdo. Deixe visível uma parte do conteúdo que continua além da borda.
- Com movimento reduzido, a barra aparece e desaparece sem animação.

## JavaScript

O script encontra raízes `.sf-scrollbar` no carregamento inicial e na marcação inserida depois. `SF.Scrollbar.init(target)` inicializa as raízes dentro de `target` e `SF.Scrollbar.destroy(root)` remove os manipuladores de eventos. O script define `data-sf-scrollbar-overflow` (`true` quando há conteúdo excedente) e `data-sf-scrollbar-more` na raiz. O componente não dispara eventos.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-scrollbar` |
| Peças | `sf-scrollbar__viewport` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas que o componente utiliza. A tabela mostra como elas controlam a aparência. Os nomes e a implementação podem mudar. Use os tokens compartilhados para personalizar o projeto. Para alterar a apresentação de um componente inteligente, edite seu template (consulte [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-scrollbar`). Apenas os modificadores definem as variáveis sem padrão.

| Variável | Valor padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-scrollbar--fade-direction` | Definida pelos modificadores, como `.sf-scrollbar__viewport`: `to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | Definida pelos modificadores, como `.sf-scrollbar__viewport`: `0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | Definida pelos modificadores, como `.sf-scrollbar__viewport`: `0px` | `mask-image` |

## Veja também

- [Sumário](/pt-br/smart/navigation/contents/)
