---
title: "Superfícies e sombras"
description: "Combine a superfície com a sombra correspondente ao nível de elevação, do cartão no fluxo da página à janela modal sobre um fundo escurecido."
---

# Superfícies e sombras

A sombra indica a posição de um elemento em relação à página. Ele pode fazer parte do fluxo normal, ficar levemente elevado, flutuar sobre o conteúdo ou bloquear a interação até ser fechado. Em cada um desses quatro níveis, o framework associa uma superfície a uma sombra. Os componentes usam os mesmos pares em todos os produtos e temas. Para os fundos e suas sobreposições, veja [Superfícies](/pt-br/guide/colour/surfaces/).

## Quatro níveis

| Nível | Sombra | Superfície | Exemplos |
|:---|:---|:---|:---|
| Sem elevação | `--sf-shadow-flat`: sem sombra. Use o `--sf-outline-variant` para a borda. | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | Página, região ou cartão em repouso |
| Elevado | `--sf-shadow-raised` | `--sf-surface-raised` | Hivered link de cartão, cabeçalho do site com conteúdo rolando por baixo dele, polegar deslizante ou segmento selecionado |
| Flutuante | `--sf-shadow-overlay` | `--sf-surface-popup` | Lista dropdown, menu, menu de contexto, popover, dica de ferramentas, calendário ou notificação |
| Modal | `--sf-shadow-modal` | `--sf-surface-popup` | Janela modal ou painel lateral sobre um fundo escurecido |

Os desvios das sombras e os raios de borrão usam passos na escala de tamanho:

| Sombra | Curta (principal) | Ampla (ambiente) |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

Nos níveis superiores, a sombra se estende e fica mais suave. Os quatro níveis se distinguem visualmente. Incrementos menores seriam difíceis de perceber.

## Duas cores de sombra

Cada sombra tem duas camadas, cada uma com o seu próprio valor preto do [Escala de opacidade](/pt-br/guide/colour/transparency/):

| Cor | Tema claro | Tema escuro | Efeito |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | Preto a 16% | Preto em 28% | Uma borda curta e escura diretamente abaixo do elemento |
| `--sf-shadow-ambient-color` | Preto em 8% | Nenhuma | Uma sombra ampla e suave ao redor do elemento |

O tema escuro dispensa a sombra ambiente, que desapareceria sobre o fundo quase preto da página. Em vez disso, a superfície do cartão, a elevada e a de sobreposição ficam progressivamente mais claras. Use sempre **a sombra e a superfície correspondentes ao nível**.

As sombras são neutras. Um brilho colorido pode sugerir foco ou status. Para o foco, use [anel de foco](/pt-br/utilities/outline/ring/). Para o status, use a cor do próprio elemento.

## Fundo escurecido

Enquanto uma caixa de diálogo modal ou gaveta estiver aberta, a página atrás dela fica indisponível. O fundo `--sf-scrim-color` indica esse estado com preto a 64% de opacidade nos dois temas. Esse fundo separa a caixa da página e permite usar a sombra padrão `--sf-shadow-modal`.

## Posição dos componentes

| Nível | Componentes |
|:---|:---|
| Sem elevação | Cartão em repouso, cabeçalho do site no topo da página e barra de menu de administração inferior separada por uma linha |
| Elevado | Cartão com link ou botão sob o ponteiro, cabeçalho durante a rolagem, segmento selecionado, barra de paginação, botão de inserção em uma lista reordenável, setas e pontos de um carrossel, alças de um controle deslizante e ícone em destaque |
| Flutuante | Dica, popover, menu suspenso, submenu, menu de contexto, seletor de código do país, calendário, notificação, sumário, indicador de ajuda, seletor de perfil, busca, campo com busca, navegação do feed, editores em sobreposição e valor de um controle deslizante |
| Modal | Janela (`sf-modal`), gaveta (`sf-drawer`), painel de cabeçalho do site móvel e gaveta do editor de composição |

## Como aplicar a elevação

Defina o nível com um [utilitário de sombra](/pt-br/utilities/shadows/element-shadow/): `shadow-flat`, `shadow-raised`, `shadow-overlay` ou `shadow-modal`. Os [utilitários de sombra projetada](/pt-br/utilities/shadows/drop-shadow/) usam os mesmos nomes de nível. Uma [utilitário de fundo](/pt-br/utilities/background/background-color/) como `bg-surface-card`, `bg-surface-popup` ou `bg-surface-popup-nested` também fornece a cor do texto secundário correspondente à superfície. Combine-a com a sombra, por exemplo, `bg-surface-popup shadow-overlay`. Os nomes antigos de [Classes `elevation-N`](/pt-br/utilities/shadows/elevation/) funcionam até 1º de janeiro de 2027.

No projeto CSS, use uma superfície e sombra do mesmo nível:

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

Regras:

- Utilize um dos quatro papéis de sombra. Evite valores personalizados do `rgb()`, `color-mix`, ou desvios em componentes.
- Um cartão no fluxo da página usa o `--sf-outline-variant` para marcar a sua borda. Um link de cartão ganha a sua sombra no hover.
- Abra as caixas de diálogo modais e gavetas sobre um fundo de proteção.

## Personalizar sombras em um tema

Substitua as duas cores de sombra nas classes de tema para alterar as sombras sem editar os componentes. O exemplo suaviza a sombra principal no tema claro:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

Você também pode substituir toda a definição de sombra de um nível. Todos os componentes usando esse nível pegar a mudança:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## Veja também

- [Superfícies](/pt-br/guide/colour/surfaces/) — cinco colocações de superfície, sobreposição, seleção e status.
- [Superfícies e seu conteúdo](/pt-br/guide/colour/colour-roles/#superfícies-e-seu-conteúdo) — papéis de superfície.
- [Contraste dos papéis neutros](/pt-br/guide/colour/contrast/#contraste-dos-papéis-neutros) — texto secundário em superfícies levantadas.
- [Elevação](/pt-br/guide/size-and-type/borders-and-radii/#elevação) — escolhendo um nível para um elemento.
- [Sombra de elementos](/pt-br/utilities/shadows/element-shadow/) e [Cor de fundo](/pt-br/utilities/background/background-color/) — as referências dos utilitários. Veja [Elevação](/pt-br/utilities/shadows/elevation/) para classes hereditárias.
- [Temas personalizados do projeto](/pt-br/guide/colour/themes/#temas-personalizados-do-projeto) — sombras de temas superiores.
