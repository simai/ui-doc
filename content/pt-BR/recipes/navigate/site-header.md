---
title: "Cabeçalho do site"
description: "Mantenha o logotipo, seções, pesquisa, idioma, tema e carrinho em uma linha. No celular, mova os links da seção em um menu."
---

# Cabeçalho do site

Reúna logotipo, seções e ferramentas em uma linha. O visitante deve conseguir identificar onde está, navegar, pesquisar e mudar o idioma ou o tema. No celular, mova as seções para o menu e mantenha busca e carrinho no cabeçalho.

## Exemplo

Experimente o cabeçalho da loja de bombas. A seta ao lado de “Catálogo” abre as subseções. Use a busca ou ⌘K / Ctrl+K para procurar uma bomba. Ative “Busca indisponível” e abra a busca para ver o erro no diálogo. As demais funções do cabeçalho continuam disponíveis.

:::example {id="recipes/site-header/overview" label="Aquabur loja" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## Quando usar

| Contexto | Use |
|:---|:---|
| Um site, loja, site de documentação ou portal | Use esta receita |
| Uma aplicação dividida em seções, como uma interface de administrador ou área da conta | Use a receita de shell de aplicação Admin para uma barra lateral à esquerda. |
| Mais de sete seções de nível superior | Defina `overflow="more"` Itens que não se encaixam se movem em Mais, mas a seção que contém a página atual permanece na linha. |
| site em língua única | Omitir o seletor de idioma. |
| Site sem loja | Omita o carrinho. Mantenha a pesquisa, idioma e tema. |

## Estados

:::example {id="recipes/site-header/states" label="Estados Cabeçalho" preview=sandbox}
:::

Lidar com uma falha de pesquisa dentro da caixa de diálogo de pesquisa. Ative a Pesquisa indisponível no primeiro exemplo e, em seguida, abra a pesquisa.

## No celular

Abra o exemplo na largura de um celular. As seções e o seletor de idioma ficam no menu. A linha mantém busca, tema, carrinho e ☰, nessa ordem. No tablet e no computador, o idioma fica entre a busca e o tema. Para o idioma, use um botão de menu (`mode="menu"`). Coloque-o no cabeçalho `tools` slot com `hidden sm:inline-flex` e adicionar um seletor de segunda língua no menu `actions` slot com `sm:hidden`. O site escolhe o lado para o botão de menu. O padrão é deixado. Nesta loja, ele vai durar à direita, após o carrinho. A gaveta abre do lado do botão, com seu botão de fechar na mesma posição.

:::example {id="recipes/site-header/phone" label="botão de menu à esquerda ou à direita" preview=sandbox}
:::

## Densidade

Para um cabeçalho de catálogo ou documentação estreito, aplique densidade compacta no recipiente do cabeçalho.

:::example {id="recipes/site-header/density" label="Regular e compacto" preview=sandbox}
:::

## Como redigir a mensagem

- Use nomes de seção que correspondam aos nomes das páginas, como “Catálogo”, “Entrega” e “Contato”.
- Diga o que os visitantes podem procurar, por exemplo, “Encontrar uma bomba, filtro ou artigo”.
- Botões somente de ícone para leitores de tela, como “Pesquisar” ou “Carrinho”. Explique a contagem do carrinho com um rótulo como “itens no carrinho”.
- Deixe claro que uma falha está limitada à pesquisa, por exemplo “Pesquisa não está disponível. Tente novamente mais tarde.”

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Cabeçalho | [Cabeçalho do site](/pt-br/smart/composite/site-header/) | Use o `brand`, `nav`, e `tools` Para uma loja, definir `menu-placement="inline-end"`. |
| Logo | Link | Coloque em `slot="brand"` e link para a home page. |
| Seções | [Menu](/pt-br/smart/navigation/menu/) | Defina `orientation="horizontal"` e `appearance="navigation"`. Use um painel aberto por uma seta para subseções e `current` para o item ativo. |
| Ferramentas | [Botão de ícone](/pt-br/smart/actions/icon-buttons/) e [Língua](/pt-br/smart/navigation/language/) | Na `tools` , local de busca, idioma, tema e carrinho nessa ordem. Coloque o botão do menu por último, com `gap-1/3` entre controles. |
| Idioma no celular | [Língua](/pt-br/smart/navigation/language/) | Use `sm:hidden` na `actions` para mover o seletor de idioma para o menu ☰ junto com as seções. O seletor na linha do cabeçalho usa `hidden sm:inline-flex`. |
| Tema | [Botão de ícone](/pt-br/smart/actions/icon-buttons/) | `theme-cycle` usa um botão para percorrer o oposto do tema visível, o outro tema e a preferência do sistema. |
| Buscar | [Buscar](/pt-br/smart/composite/search/) | Use o `sf-search` diálogo com dados fornecidos através de `provider`. Atalho: ⌘K / Ctrl+K. |

## Acessibilidade

Navegação pelo teclado:

1. Tab percorre logotipo, seções, busca, idioma, tema e carrinho. No celular, o idioma fica no menu ☰. Uma seção com subseções tem um link e um botão de seta separado.
2. Pressione Enter ou Espaço na seta para abrir o painel. Escape fecha o painel e retorna o foco para a seta.
3. ⌘K / Ctrl+K abre a busca em qualquer ponto da página. Escape limpa a consulta. Pressione Escape novamente para fechar o diálogo.
4. Nos telefones, o botão de menu indica se a gaveta é expandida. A gaveta contém foco. Seu botão de fechar descarta e retorna o foco para o abridor.

| Papel | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Secção actual | “Catálogo, página atual” | Menu `current` estado |
| Carrinho | “Carrinho, 2 itens no carrinho” | `aria-label` e `badge-label` |
| Tema | “Tema: luz. Ativar para o escuro.” | `theme-cycle` |
| Língua | “Língua do site: Inglês” | Seletor de idioma `label` |
| Janela de diálogo | Janela de diálogo chamada “Search store” | Buscar `label` |

## Boas práticas

:::example {id="recipes/site-header/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Use um botão de tema.** Um botão de ciclismo leva um slot e nomeia o tema que a ativação selecionará.
- **Mantenha o carrinho na borda.** Faça a pesquisa primeiro, depois as configurações da página e depois o carrinho como a ação principal da loja. O botão do menu segue o carrinho nos telefones.
- **Link o logotipo para a página inicial.** Isso elimina a necessidade de um item Home separado no menu da seção.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Cabeçalho do site, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-header-site. Coloque o logotipo em slot="brand" com um link para a página inicial.
2. Para as seções, use sf-menu orientation="horizontal" appearance="navigation". Marque a seção atual com current. Acima de sete seções, defina overflow="more".
3. Em slot="tools", ordene busca, idioma, tema e carrinho. Em sites sem loja, omita o carrinho. Use gap-1/3.
4. Para o tema, use um sf-button-icon theme-cycle. Em sites multilíngues, use sf-language mode="menu" para o idioma.
5. No celular, mova o idioma para o menu ☰. Em slot="tools", envolva o seletor em class="hidden sm:inline-flex". Coloque outro sf-language em slot="actions" com class="sm:hidden". No tablet e no computador, o idioma permanece na linha do cabeçalho.
6. O botão de menu aparece à esquerda no celular por padrão. Para lojas, use menu-placement="inline-end" para colocá-lo à direita, após o carrinho.
7. Defina aria-label nos botões que contêm apenas ícones e badge-label para a contagem do carrinho.
8. Use sf-search com provider. Mostre erros dentro do diálogo de busca para manter o restante do cabeçalho utilizável. -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">Aquabur</a>
  <sf-menu label="Seções da loja" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"Catálogo","href":"/catalog/"},{"id":"delivery","label":"Entrega","href":"/delivery/"},{"id":"contacts","label":"Contato","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="Buscar"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="ru en" mode="menu" label="Idioma do site"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="Carrinho" badge-count="2" badge-label="itens no carrinho"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="ru en" mode="menu" label="Idioma do site"></sf-language></div>
</sf-header-site>
<sf-search label="Pesquisar a loja" placeholder="Encontre uma bomba, filtro ou artigo"></sf-search>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| simai.io e sites SIMAI | Cabeçalho em cada página |
| Sites e lojas Larena | cabeçalho tema site |
| Docara | Cabeçalho de documentação com o botão do menu à esquerda |
| ui- efeitos | Cabeçalho de catálogo de efeitos |

## Botão de idioma

O seletor de idioma combina um ícone e um código, por exemplo, “PT ▾”. No celular, ele vai para o menu ☰ e deixa espaço no cabeçalho para busca, tema e carrinho.

## Veja também

- [Cabeçalho do site](/pt-br/smart/composite/site-header/) para todas as configurações de cabeçalho
- [Menu](/pt-br/smart/navigation/menu/) para a linha de seção e subseções
- [Buscar](/pt-br/smart/composite/search/) para o diálogo de pesquisa e seus dados
