---
title: "Lista de registros"
description: "Crie uma página de administração para sites, pedidos ou usuários com contagem de registros, ação primária, pesquisa, filtro de status e linhas que abrem registros."
---

# Lista de registros

Reúna em uma página os registros de um mesmo tipo: sites, pedidos, usuários ou mensagens. No cabeçalho, mostre a contagem e uma ação principal. Em seguida, apresente a busca, os filtros e as linhas. Clicar na linha abre o registro. Coloque as demais ações no menu dessa linha.

## Exemplo

Procure por “blog” ou selecione “Com problemas”. Uma pesquisa sem correspondências mostra um estado vazio e um botão Mostrar tudo. Clique em uma linha para abri-lo ou use seu “⋯”Menu.

:::example {id="recipes/resource-list/overview" label="Sites" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## Quando usar

- Há mais registros de um tipo do que cabem na tela, e os usuários precisam encontrar e abrir um em particular.
- Cada registro tem um nome e uma segunda linha curta, como domínio e tipo, autor e data, ou quantidade e cliente.

Usar a [Tabela de visualização de dados](/pt-br/sets/view/table/) Para três a cinco registros sem pesquisa, use uma [lista](/pt-br/smart/content/list/) dentro de um cartão sem cabeçalho de página.

## Estados

Manuseie quatro estados. Se não houver registros, mostre um estado vazio com uma ação Criar. Se uma pesquisa não tiver correspondências, identifique a consulta e ofereça-se para mostrar todos os registros. Enquanto estiver carregando, reserve espaço na linha com esqueletos. Se o carregamento falhar, mostre um erro com um botão “Tentar novamente”.

:::example {id="recipes/resource-list/states" label="Estados" preview=sandbox}
:::

## No celular

Nos telefones, o cabeçalho mantém a contagem e um botão Criar ícone. A pesquisa preenche a linha e o seletor leva toda a largura abaixo dela. Listar linhas manter seu layout. Abra o exemplo tela cheia e selecione uma largura do telefone.

:::example {id="recipes/resource-list/phone" label="Celular" preview=sandbox}
:::

## Densidade

telas de administração usar densidade compacta. Put `data-sf-density="compact"` na raiz da tela para reduzir campos, seletores, botões e linhas por um tamanho.

:::example {id="recipes/resource-list/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Título, caminho e contagem | [Cabeçalho da página](/pt-br/smart/composite/page-header/) | `heading`, `count`; o caminho é a [trilha de navegação](/pt-br/smart/navigation/breadcrumbs/) no slot `path` |
| Acção primária | [Botão](/pt-br/smart/actions/buttons/) | Na `actions` Use o slot padrão primary-filled Variante uma vez na tela. |
| Acção secundária | [Botão](/pt-br/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| Buscar | [Campo de texto](/pt-br/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Filtrar | [Controle segmentado](/pt-br/smart/actions/segmented/) | Use a faixa com uma seleção destacada e duas ou três opções curtas com `count`. Mantenha-os em uma linha nos telefones. |
| Linhas | [Lista](/pt-br/smart/content/list/) | Fornecimento `text`, `supporting`, e `icon` Com o script, com `badge` apenas para registros com problemas. Uso `actions` para o menu de linha. |
| Nenhum resultado | [Estado vazio](/pt-br/smart/feedback/empty-state/) | Use a lista `empty` slot com `kind="nothing-found"` e um Mostre toda a ação. |

Defina `data-sf-density="compact"` na raiz da tela de administração para reduzir todas as partes juntas por um tamanho (veja [Densidade](/pt-br/guide/size-and-type/density/)).

## Acessibilidade

- Nomeie o campo “Sites de pesquisa” e anuncie resultados, por exemplo “3 sites encontrados”.
- O seletor “Todos / Com problemas” é um grupo de botões que permite navegar com ← e →.
- Uma linha tem um `Tab` Pára. `Enter` abre o registro. Seu “⋯O menu é um botão separado chamado “Ações do site”.
- Indique a questão em texto de crachá, como “Certificado” ou “Sem backup”, então a cor é apenas uma sugestão de apoio.
- Ordem do teclado: breadcrumbs → Exportação → Criar site → search → seletor → linhas.

## Boas práticas

:::example {id="recipes/resource-list/do-dont" label="Boas práticas"}
:::

- **Use uma ação preenchida.** Dê Criar o preenchimento primário. Descreva Exportar e Importar para que os usuários possam distinguir a ação principal.
- **Reserve crachás para problemas.** Deixe registros saudáveis sem marcação. Bandeira parou sites, expirando certificados ou falta de backups para que os problemas se destaquem.
- **Abra o registro de sua linha.** Mantenha a própria linha clicável e coloque ações secundárias e destrutivas em “⋯.”

## Bloco para IA

Copie o bloco completo para as regras de marcação e montagem da tela.

```html
<!-- Receita do SIMAI Framework: Lista de registros, versão ui-1ed6b6c9a040.
Regras:
1. Na raiz do painel administrativo, defina data-sf-density="compact".
2. Use sf-header-page com o tipo de registro em heading e a contagem em count. Coloque sf-breadcrumbs em slot="path".
3. Em slot="actions", use o botão preenchido padrão para a ação principal. Nos demais, use appearance="outline" scheme="on-surface".
4. Use sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" com aria-label. Use sf-segmented com duas ou três opções curtas e count. Elas devem caber em uma linha no celular.
5. Cada linha de sf-list contém o nome em text e uma linha de detalhes em supporting, como “domínio · tipo”. Reserve badge {text, tone} para registros com problemas e use rótulos de uma ou duas palavras.
6. Ao ativar a linha (sf-list-open), abra o registro. Dispense um botão “Abrir” separado. Coloque as outras ações em list.actions.
7. Sem correspondências, use sf-empty-state slot="empty" kind="nothing-found" com uma ação para mostrar todos os registros.
8. Peça confirmação antes de excluir. Consulte a receita de exclusão. -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="Sites" count="9">
    <sf-breadcrumbs slot="path" aria-label="Caminho da página" items='[{"label":"Hospedagem de Hospedagem","href":"/hosting/"},{"label":"Sites"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="Exportação"></sf-button>
    <sf-button slot="actions" icon-start="add" text="Criar site"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Nome ou domínio" aria-label="sites de busca"></sf-input>
    <sf-segmented aria-label="Sites para exibir" value="all" items='[{"value":"all","label":"Todos","count":9},{"value":"problems","label":"Com questões","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="Sites">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Altere a sua pesquisa ou mostrar todos os sites."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'Abrir site', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: 'Vento Norte store', supporting: 'vento-norte.example.com.br · Loja', icon: 'storefront'},
    {id: 's3', text: 'Blog de viagens', supporting: 'viagens.example.com.br · Blog', icon: 'article', badge: {text: 'Certificado', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## Veja também

- [Cartão de registo](/pt-br/recipes/edit/record-card/) — O destino aberto por uma linha
- [Lista vazia](/pt-br/recipes/progress/empty-state/) — A primeira tela antes de qualquer registro existir
- [Filtros em um painel lateral](/pt-br/recipes/find/filter-drawer/) — combinar múltiplos critérios
- [Exclusão](/pt-br/recipes/remove/delete/)
