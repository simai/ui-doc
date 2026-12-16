---
title: "Estrutura do painel administrativo"
description: "Coloque uma barra lateral da seção à esquerda e as migalhas de pão acima do cabeçalho da página para que os usuários possam ver onde estão e onde ir. Nos telefones, um botão de menu abre a barra lateral."
---

# Estrutura do painel administrativo

Liste as seções na barra lateral esquerda e use uma trilha de navegação acima do título para indicar a localização atual. Mantenha a densidade compacta em todo o aplicativo. No celular, um botão de menu abre um painel pelo mesmo lado da barra lateral.

## Exemplo

Tente o administrador da loja Larena. Selecione uma seção na barra lateral para marcá-la como atual e alterar o título da página. Expanda o Catálogo para ver suas subseções. Limite o exemplo a uma largura do telefone para substituir a barra lateral por um botão de menu.

:::example {id="recipes/admin-frame/overview" label="Administrador da loja" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## Quando usar

| Contexto | Use |
|:---|:---|
| Uma aplicação com secções, como a administração do site, SIMAI Pro ou uma área de conta | Use esta receita |
| Um site, loja ou site de documentação | Use a receita de cabeçalho do site para organizar links de seção em todo o cabeçalho. |
| Grupos e itens lado a lado em duas colunas | A concha atual fornece uma única barra lateral com dois níveis. |

## Estados

O shell permanece no lugar em todos os estados. O menu permanece utilizável e apenas o conteúdo da página muda.

:::example {id="recipes/admin-frame/states" label="Estados de shell de aplicação" preview=sandbox}
:::

## No celular

Abra o primeiro exemplo na largura do telefone. Um botão de menu à esquerda substitui a barra lateral. Abre uma gaveta contendo o mesmo menu no mesmo lado. Selecionar uma seção fecha a gaveta. Breadcrumbs acima do colapso do título para “... › ”pai” em uma única linha.

## Densidade

As interfaces de administração usam densidade compacta: as linhas e os botões do menu têm 32 px de altura. O tamanho da fonte é 14 px.
Use densidade regular somente quando o produto pedir, como uma área de conta em um site. A coluna do menu permanece com 16rem de largura em ambas as densidades.

:::example {id="recipes/admin-frame/density" label="Regular e compacto" preview=sandbox}
:::

## Como redigir a mensagem

- Seções com substantivos, como “Páginas”, “Orders” e “Backups”.
- Itens de menu de grupo por finalidade, como “Site” e “Gerenciamento”.
- Inclua apenas páginas ancestrais nas migalhas de pão. O título já nomeia a página atual.
- Nomeie a ação principal no botão da página, por exemplo “Criar página”.
- Explique o que ainda funciona quando ocorre um erro, por exemplo “O servidor não respondeu. Outras seções estão disponíveis”.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| barra lateral | [Menu](/pt-br/smart/navigation/menu/) | Use `appearance="navigation"` e grupos de `{group: true, label, items}`. Use ícones somente no primeiro nível, `current` para o item ativo, e `search` para filtragem. |
| Largura da coluna | Regra de estilo da página | `16rem` Abaixo de 60rem, use um botão de menu e uma gaveta. |
| Caminho | [Trilha de navegação](/pt-br/smart/navigation/breadcrumbs/) | Defina `slot="path"` e `current="none"` mostrar apenas antepassados. |
| Cabeça, Conta e Ação | [Cabeçalho de página](/pt-br/smart/composite/page-header/) | Defina `heading` e `count`. Coloque o botão principal no `actions` slot. |
| Estado vazio e erro | [Estado vazio](/pt-br/smart/feedback/empty-state/) | `kind="no-data"`, `kind="error"` |
| botão e gaveta do menu | [Botão de ícone](/pt-br/smart/actions/icon-buttons/) e [Gaveta](/pt-br/smart/overlays/drawer/) | Referência a identificação da gaveta com `aria-controls`. Defina `placement="inline-start"` e `controlled`. |
| Densidade | `data-sf-density="compact"` | Aplicar em toda a aplicação. |

## Acessibilidade

Navegação pelo teclado:

1. O item ativo é anunciado como a página atual. A página atual é exibida na página inicial.
2. Pressione Enter ou Espaço no botão Catálogo para expandi-lo e, em seguida, Tab através de seus links.
3. Continue até as migalhas de pão, cabeçalho da página, botão Criar página e conteúdo.
4. Nos telefones, o botão de menu indica se a gaveta é expandida. A gaveta contém foco. Escape fecha e retorna o foco para o botão.

| Papel | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Menu | Região de navegação denominada “Seções administrativas” | Menu `label` |
| Contar ao lado de Ordens | “Ordem, 12” | Artigo `count` campo |
| botão Menu | “Seções, colapsadas” | `aria-label`, `aria-controls` |
| Painel | Diálogo chamado “shop.example.ru” | Gaveta `heading` |

## Boas práticas

:::example {id="recipes/admin-frame/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Marque a seção atual com um texto preenchido e semi-bold.** Os usuários podem ver sua localização rapidamente.
- **Mantenha a casca estável.** Mostrar erros e estados de carregamento na área de conteúdo enquanto o menu e o cabeçalho permanecem no lugar.
- ** Abra a gaveta do mesmo lado que o botão.** Os usuários podem manter as mãos e a atenção no mesmo lado da tela.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Estrutura do painel administrativo, versão ui-1ed6b6c9a040.
Regras:
1. Aplique data-sf-density="compact" em todo o aplicativo.
2. Na coluna esquerda de 16rem, use sf-menu appearance="navigation". Organize os grupos como {group: true, label, items}, limite a hierarquia a dois níveis e exiba ícones apenas no primeiro nível. Defina current na seção ativa. Habilite a busca em menus longos.
3. Acima do título em sf-header-page, use sf-breadcrumbs slot="path" current="none" para mostrar apenas os níveis anteriores. Coloque a contagem em count e a ação principal sf-button em slot="actions".
4. Abaixo de 60rem, substitua a coluna por sf-button-icon icon="menu" aria-label="Seções" aria-controls="<id-do-painel>" e sf-drawer placement="inline-start" controlled com o mesmo menu. Feche o painel quando uma seção for selecionada.
5. Exiba estados vazios e erros em sf-empty-state na área de conteúdo. Mantenha menu e cabeçalho visíveis. Durante o carregamento, reserve as dimensões das linhas com sf-skeleton. -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="Seções do painel administrativo">
    <sf-menu appearance="navigation" label="Seções do painel administrativo" current="pages" items='[{"group":true,"label":"O site","items":[{"id":"pages","label":"Páginas","href":"/admin/pages","icon":"description"},{"id":"orders","label":"Pedidos","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="Páginas" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"O site","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="Criar página"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="shop.example.ru">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| interface de administração Larena | Todas as seções do site e da loja |
| SIMAI Pro | Aplicação inteira |
| simai.io portal | Área da conta (densidade regular) |

## Cuidados com o layout

Nos telefones, o botão de fechar da gaveta fica no canto mais distante. Para um menu agrupado que destaca a seção atual com um preenchimento, ajuste `appearance="navigation"` como no exemplo.

## Veja também

- [Menu](/pt-br/smart/navigation/menu/) para grupos, níveis e busca
- [Cabeçalho de página](/pt-br/smart/composite/page-header/) para as migalhas de pão, contagens e ações
- [Gaveta](/pt-br/smart/overlays/drawer/) para o menu do telefone
