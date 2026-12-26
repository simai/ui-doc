---
title: "Filtros em um painel lateral"
description: "Filtre uma lista em vários critérios com um botão Filtros, um painel lateral de controles, uma contagem de resultados e tags removíveis acima da lista."
---

# Filtros em um painel lateral

Quando a busca combina critérios como status, entrega e responsável, coloque os filtros em um painel lateral e mantenha a lista visível ao lado. O botão do painel indica quantos registros correspondem aos critérios. Acima da lista, mostre cada filtro aplicado como uma etiqueta que pode ser removida com um clique.

## Exemplo

Selecione Filtros, escolha Pago e Entrega por transportadora ou informe um preço máximo. O botão do painel atualiza a contagem de pedidos. Mostrar aplica os filtros e fecha o painel. Use as tags acima da lista para limpar os filtros individualmente.

:::example {id="recipes/filter-drawer/overview" label="Pedidos" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## Quando usar

- Os usuários combinam três ou mais critérios.
- A lista é longa e os usuários mudam de filtro ocasionalmente.

Para um critério com dois a cinco valores, use um [controle segmentado](/pt-br/smart/actions/segmented/) acima da lista, como em [Lista de registros](/pt-br/recipes/find/resource-list/). Use uma visão salva em [Visualização de dados](/pt-br/sets/view/table/) para uma combinação de filtro que os usuários salvar e reutilizar.

## Estados

Os filtros aplicados permanecem visíveis quando a gaveta fecha: o botão diz “Filters · 2”, e cada condição tem uma etiqueta removível. Se nenhum item corresponder, mostre um estado vazio com o botão ”Repor filtros“. O botão de aplicação está ocupado enquanto a lista é atualizada.

:::example {id="recipes/filter-drawer/states" label="Estados" preview=sandbox}
:::

## No celular

No celular, exibir Filtros como um ícone ao lado da pesquisa. Abra a gaveta de baixo na largura total e coloque etiquetas de filtro aplicadas abaixo da pesquisa. Abra o exemplo em tela cheia e selecione uma largura de telefone.

:::example {id="recipes/filter-drawer/phone" label="Celular" preview=sandbox}
:::

## Densidade

Os filtros de administração usam densidade compacta. `data-sf-density="compact"` Reduz caixas de seleção de gaveta, interruptores e botões por um tamanho.

:::example {id="recipes/filter-drawer/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Buscar | [Campo de texto](/pt-br/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Botão Filtros | [Botão](/pt-br/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, `icon-start="filter_list"`, `data-drawer="toggle"`. Ponto `aria-controls` para o painel de `id`. |
| Painel | [Gaveta](/pt-br/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="Filtros"` |
| Múltiplos valores por critério | [Caixa de seleção](/pt-br/smart/forms/checkbox/) | Dentro de um `fieldset` com uma `legend` |
| Um valor por critério | [Botões de rádio](/pt-br/smart/forms/radio/) | Dentro de a `fieldset` “Qualquer” como primeira opção |
| Faixa de preço | [Faixa deslizante](/pt-br/smart/forms/range-slider/) | Defina `field` e `label="Preço, R$"` em a `measure-narrow` Os campos mínimo e máximo compartilham a largura igualmente abaixo da faixa, inclusive no painel de telefone de largura total. Coloque a unidade no rótulo e no defina `lower-label` e `upper-label`. |
| Ações do painel | [Botão](/pt-br/smart/actions/buttons/) | “Mostrar pedidos N” usa a variante padrão e atualizações após cada escolha. Redefinir usos `appearance="ghost"` e `scheme="on-surface"`. |
| Filtros aplicados | [Marca](/pt-br/smart/content/tags/) | `kind="default"` e `closable`, com o nome da condição em `close-label`. Siga com Limpar todos os usando `appearance="ghost"` e `size="1/2"`. |
| Não há jogos | [Estado vazio](/pt-br/smart/feedback/empty-state/) | Na lista de `empty` slot, uso `kind="nothing-found"` e uma ação de “Reset filters”. |

## Acessibilidade

- O botão Filtros identifica a gaveta através `aria-controls` e indica o número de condições ativas: “Filtros, 2 selecionados”.
- A gaveta é um diálogo chamado “Filters”. `Escape` Fecha-o e retorna o foco para o botão.
- Condições de grupo em a `fieldset` com a `legend`.
- Nomeie os identificadores de preço e as duas entradas: “Preço mínimo” e “Preço máximo”.
- Dê a cada botão de remoção um nome como “Remover: Pago.” Anuncie o número de ordens correspondentes após a aplicação de filtros.

## Boas práticas

:::example {id="recipes/filter-drawer/do-dont" label="Boas práticas"}
:::

- **Mantenha os filtros aplicados visíveis.** As etiquetas acima da lista explicam por que menos registros aparecem.
- **Mostrar a contagem de resultados antes de aplicar filtros.** “Mostrar 3 ordens” pré-visualiza o resultado. “Nenhum pedido” diz ao usuário que aplicar os filtros retornaria uma lista vazia.
- **Distingue as ações.** Faça Mostrar a ação primária e Redefina uma ação secundária subjugada.
- **Mantenha a lista visível.** Uma gaveta não-modal (`modal="false"`) deixa a lista visível ao lado sem um pano de fundo.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Filtros em um painel lateral, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-drawer modal="false" placement="inline-end" size="1/2" heading="Filtros". Abra-o com sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" aria-controls="<id-do-painel>".
2. Quando o critério aceitar vários valores, agrupe sf-checkbox em fieldset com legend. Para um único valor, use sf-radio em fieldset e coloque “Qualquer” primeiro.
3. Ao fim do painel, mostre “Mostrar N registros” na variante padrão. Atualize N a cada escolha. Com zero resultados, indique “Nenhum registro”. Use “Redefinir” com appearance="ghost" scheme="on-surface". Evite o rótulo genérico “Aplicar”.
4. Acima da lista, mostre cada filtro em sf-tag kind="default" closable com um close-label distinto. Acrescente “Limpar tudo” em sf-button appearance="ghost" scheme="on-surface" size="1/2". Sem filtros ativos, omita a linha.
5. Se não houver resultados, use sf-empty-state slot="empty" kind="nothing-found" com “Redefinir filtros”.
6. O painel pode mover seu conteúdo. Resolva os campos ao tratar o evento e registre os ouvintes em document.
7. Use sf-slider-range field label="Preço, R$" lower-label="Preço mínimo" upper-label="Preço máximo". Defina class="measure-narrow" no contêiner para manter os dois campos sob a trilha, inclusive no celular. Informe a unidade no rótulo, sem suffix. Represente a faixa limitada por uma etiqueta como “até R$ 5.000,00”. -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Número de ordem ou cliente" aria-label="Buscar pedidos"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtros" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="Filtros selecionados">
    <sf-tag kind="default" closable text="Pago" close-label="Remover o filtro Pago"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Limpar tudo"></sf-button>
  </div>
  <sf-list id="orders" label="Pedidos">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Nenhuma ordem corresponde a esses filtros."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="Filtros">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Status</legend>
        <sf-checkbox name="status" value="new" label="Novo"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="Pago" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Entrega</legend>
        <sf-radio name="delivery" value="any" label="Qualquer" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="Entrega de correio"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="Preço, R$" min="0" max="20000" step="500" value="0,20000" field lower-label="Preço mínimo" upper-label="Preço máximo" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="Mostrar 3 encomendas"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="Redefinir"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## Veja também

- [Lista de registros](/pt-br/recipes/find/resource-list/) — Filtro em um critério
- [Seção vazia e primeira ação](/pt-br/recipes/progress/empty-state/)
