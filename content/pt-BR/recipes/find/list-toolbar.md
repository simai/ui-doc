---
title: "Barra de ferramentas da lista"
description: "Combine pesquisa, filtros, colunas, visualizações salvas, layouts de tabela e lista e um botão Adicionar com um menu em uma barra de ferramentas acima de uma longa lista."
---

# Barra de ferramentas da lista

Reúna os controles de listas longas em uma barra. O usuário pode buscar por nome, aplicar filtros, escolher colunas, restaurar uma visualização salva, alternar entre tabela e lista e criar um registro. Deixe “Adicionar produto” disponível com um clique. Agrupe ações menos frequentes, como “Adicionar seção” e “Importar de arquivo”, no menu do mesmo botão.

## Exemplo

Procure por “pu-erh”, abra filtros ou colunas, ou selecione uma visualização salva no botão “Todos os produtos”. Use o interruptor acima do exemplo para ver outros estados de barra de ferramentas e tabela.

:::example {id="recipes/list-toolbar/overview" label="Produtos" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

O exemplo usa o Pro [visualização de dados](/pt-br/sets/view/table/) mesa com sua barra de ferramentas embutida desligada (`toolbar="false"`). A página fornece a barra de ferramentas acima dela.

## Quando usar

| Se | Use |
|:---|:---|
| Usuários pesquisam mais registros do que cabem na tela | Pesquisar e filtros |
| Os usuários retornam às seleções salvas | Vistas guardadas num botão de menu após os controlos de filtro e coluna |
| Os usuários criam dois ou três tipos de registro, com uma escolha frequente | Um botão “Adicionar...” com um menu |
| Até 20 registros | Pesquisar sozinho. Omitir filtros e controles de coluna. |
| Pesquisa em todo o produto | Pesquisar no cabeçalho |
| Linhas selecionadas | Substituir a barra de ferramentas por uma barra de seleção (ver [Seleção de linhas e ações em massa](/pt-br/recipes/remove/bulk-actions/)). |

## Estados

:::example {id="recipes/list-toolbar/states" label="Estados" preview=sandbox}
:::

## No celular

No celular, mostre apenas o layout da lista. A pesquisa leva uma fila completa. Filtro, Colunas e Adicionar tornam-se botões de ícone e seus painéis abrem em gavetas inferiores. Abra o exemplo em tela cheia e selecione uma largura de telefone.

:::example {id="recipes/list-toolbar/phone" label="Celular" preview=sandbox}
:::

## Densidade

As listas de administradores usam densidade compacta. Defina `data-sf-density="compact"` na raiz da tela para reduzir as lacunas do campo de pesquisa, botões e barra de ferramentas por um passo.

:::example {id="recipes/list-toolbar/density" label="Densidade" preview=sandbox}
:::

## Textos da interface

- **Dica de pesquisa:** nomeie os campos pesquisados, como “Pesquisar pelo nome ou SKU”.
- ** Botão principal:** nomeie o que ele cria, como “Adicionar produto”. Use “Adicionar seção” e “Importar do arquivo” no menu.
- ** Vista salva:** use um nome escolhido pelo usuário, como “Meus rascunhos” ou “Fora de estoque”.
- **Resultados vazios:** descrever o resultado e a próxima ação: “Não há correspondência. Remover uma condição de filtro.”

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Pesquisar com um campo preenchido | [Campo de texto](/pt-br/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| Filtro com “Aplicar (N)” e “Reset” | [Configurações](/pt-br/smart/navigation/settings/) | `look="panel"` e `apply="button"`. Seu próprio botão abre o painel. |
| Colunas: selecione, reordene, pine e pesquise. As alterações se aplicam imediatamente. | [Configurações](/pt-br/smart/navigation/settings/) | `look="panel"`, `search` e um item com `type: 'fields'` |
| Visualizações salvas após filtros e colunas | [Botão](/pt-br/smart/actions/buttons/) | Use `menu`, com a vista selecionada em `text` e “Salvar como vista...” por último. |
| Tabela ou lista | [Controle segmentado](/pt-br/smart/actions/segmented/) | Muda a mesa `layout`. Salve a escolha na vista. |
| Adicionar produto com um menu | [Botão](/pt-br/smart/actions/buttons/) | Use `split` com `menu` ações menos frequentes. |
| Quadro | [Visualização de dados](/pt-br/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| Espaçamento | Página | 8 px entre botões (`gap-1/3` e 16 px entre grupos (`gap-1`) |

## Acessibilidade

- Nomeie o campo “Produtos de pesquisa” e anuncie o resultado, como “12 produtos encontrados”.
- O botão de produto split Add tem duas paradas de tabulação: a ação e sua seta de menu. A seta anuncia que abre um menu.
- O seletor de layout é um grupo de botões que permite navegar com ← e →.
- Os botões abrem os painéis. Esc fecha um painel e restaura o foco ao botão.
- ordem: busca → Filtro → colunas → visualizações salvas → layout da lista → Adicionar → menu seta → mesa.

## Boas práticas

- **Use um botão principal da barra de ferramentas.** Descreva os outros. Coloque ações de criação menos frequentes no menu do botão principal.
- **Nome de visualizações salvas.** Mostrar o nome da visualização atual no botão.
- ** Controles de grupo com espaçamento.** Use 8 px entre botões e 16 px entre os grupos de pesquisa, configurações e criação.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Barra de ferramentas da lista, versão ui-1ed6b6c9a040.
Regras:
1. Ordene os controles: busca (sf-input appearance="filled" icon-start="search"), filtros (sf-settings look="panel" apply="button"), colunas (sf-settings look="panel" search, item do tipo fields), visualizações salvas (sf-button com menu e nome da visualização atual), layout (sf-segmented) e “Adicionar…” (sf-button split com menu).
2. Use gap-1/3 (8 px) dentro dos grupos de botões e gap-1 (16 px) entre grupos. Alinhe a ação de criação à extremidade final.
3. Com filtros ativos, exiba “Filtros · N” e “Redefinir”.
4. Na tabela Pro, defina sf-view-table toolbar="false" para que a página forneça a barra.
5. No celular, mantenha apenas a visualização em lista. Mostre filtros, colunas e adição como ícones e abra os respectivos painéis pela parte inferior. -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="Pesquisar por nome ou SKU" aria-label="Pesquisar produtos"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="Filtrar"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtrar"></sf-button></sf-settings>
    <sf-settings look="panel" search label="Colunas e vista da lista"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="Colunas e vista da lista"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="Todos os produtos"
      menu='[{"id":"all","text":"Todos os produtos"},{"id":"drafts","text":"Meus rascunhos"},{"kind":"separator"},{"id":"save","text":"Guardar como vista..."}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="Visualização da lista" value="table" items='[{"value":"table","label":"Quadro"},{"value":"list","label":"Lista"}]'></sf-segmented>
    <sf-button text="Adicionar produto" icon-start="add" split
      menu='[{"id":"section","text":"Adicionar seção"},{"id":"import","text":"Upload do arquivo"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## Onde se aplica

- Listas de registros de administração da Larena para produtos, notícias e páginas.
- Mesas SIMAI Pro.

## Observações de implementação

O menu de ação em linha usa densidade compacta mesmo em uma tabela de densidade regular. A receita desabilita a barra de ferramentas de visualização de dados integrada, que fornece sua própria pesquisa e configurações.

## Veja também

- [Seleção de linhas e ações em massa](/pt-br/recipes/remove/bulk-actions/)
- [Lista de registros](/pt-br/recipes/find/resource-list/) e [Filtros em um painel lateral](/pt-br/recipes/find/filter-drawer/)
- [Configurações](/pt-br/smart/navigation/settings/) e [Visualização de dados](/pt-br/sets/view/table/)
