---
title: "Rodapé da lista"
description: "Mostrar a contagem de registros, posição atual, tamanho da página e uma maneira de continuar com os números da página, um campo de página, Próximo ou Mostrar mais."
---

# Rodapé da lista

Abaixo da lista, mostre o total de registros, a posição atual e como avançar. Escolha a navegação conforme o uso: um campo de número de página para tabelas administrativas, números de página com links para catálogos ou “Mostrar mais” para um feed.

## Exemplo

Navegue pelas ordens da loja na área de administração. Use uma seta ou digite um número de página. Selecionar “20 por página” altera o tamanho da página e retorna à primeira página. Mude as visualizações acima da lista para comparar os rodapés do catálogo e do feed.

:::example {id="recipes/list-bottom/overview" label="Pedidos" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## Quando usar

| Lista | Footer |
|:---|:---|
| tabela ou lista com uma contagem de registros conhecida | Uma linha: “41–60 de 240 · 20 por página ▾ · ‹ [3] de 12 ›” usando `field` |
| Catálogo ou pesquisa de site | Use `numbers` com servidor fornecido `?page=` links que também funcionam sem scripts. Mostre até sete posições, ou cinco no celular. |
| Contagem desconhecida de páginas | “Voltar / Próximo” com `arrows`, `count-known="false"`, e `has-next` |
| Servidor usa cursors e não tem última página | “Start · “com `cursor` |
| Feed, mensagens ou comentários | “Mostrar mais” com `more`, separado das flechas |
| Cartão de registro ou artigo | Use o [página de documento adjacente](/pt-br/smart/navigation/pager/) com “‹ 3 de 240 ›ou ”Anterior / Próximo”. |

## Estados

:::example {id="recipes/list-bottom/states" label="Estados rodapé" preview=sandbox}
:::

## No celular

Abra o exemplo na largura do telefone. O rodapé do administrador envolve em duas linhas: “1–20 de 340” e “20 por página” acima da navegação de página centralizada. Paginação de catálogo encolhe para cinco posições, e “Mostrar mais” permanece centrado.

:::example {id="recipes/list-bottom/phone" label="Lister em um telefone" preview=sandbox}
:::

## Densidade

Use densidade compacta na área de administração com botões tamanho 1/2 e entrada e espaçamento mais apertado botão. Use o tamanho regular em um site.

:::example {id="recipes/list-bottom/density" label="Densidade regular e compacta" preview=sandbox}
:::

## Textos da interface

- Escreva o intervalo como “41–60 de 240” sem um prefixo “Total”.
- Use um til para indicar uma estimativa: “cerca de 12.000” aparece como “∼12.000”. Ofereça a ação “Mostrar contagem” para obter o número exato.
- Use “20 por página”, com opções de menu para 10, 20, 50 e 100.
- Explique o que falhou: “Não poderia carregar mais 20 mensagens”, com um botão “Tentar novamente”.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Gama | Texto da página | “41–60 de 240” em texto mudo com dígitos tabulares |
| Tamanho da página | [Botão](/pt-br/smart/actions/buttons/) | `appearance="ghost"`, `scheme="on-surface"`, e `menu`. Ligado `sf-button-select`, volte para a primeira página. |
| Navegação da página | [Paginação](/pt-br/smart/navigation/pagination/) | Defina `appearance` Para a lista, com `total`, `page-size`, e `current`. Um explícito `appearance` Coloca o intervalo e o tamanho da página ao lado dele. |
| Mostrar mais | [Paginação](/pt-br/smart/navigation/pagination/) | `appearance="more"`, `show-more-busy` enquanto carrega, e `sf-pagination-load-more` |
| Vazio | [Estado vazio](/pt-br/smart/feedback/empty-state/) | `kind="nothing-found"` Omitir o rodapé. |
| Layout de telefone | Estilo da página | Centro de navegação em sua própria linha com `flex-basis: 100%`. |

## Acessibilidade

Navegação pelo teclado:

1. Após a última linha da lista, Enter abre o menu “20 por página”. Use as setas e Enter para escolher. Em seguida, venha primeiro, anterior, o campo de número da página, Próximo e último.
2. Digite um número no campo da página e pressione Enter. Um número inválido restaura a página atual.
3. Após a navegação, mantenha o foco no botão ativado. Depois de Mostrar mais, mova o foco para a primeira nova linha.

| Elemento | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Navegação da página | Navegação “Páginas de Pedido” | `aria-label` |
| Número da página | “Página 5, atual” | Paginação |
| Anterior | “Página anterior, indisponível” | Paginação |
| Tamanho | “20 por página, menu” | Botão com `menu` |

## Boas práticas

:::example {id="recipes/list-bottom/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Desabilite as setas indisponíveis nas extremidades.** Mantenha-as no lugar para que a linha permaneça com a mesma largura e os alvos de toque permaneçam estáveis.
- **Omita o rodapé para uma lista vazia.** Use o estado vazio para explicar o que fazer em vez de mostrar “0 de 0” e setas desativadas.
- **Use links para páginas de catálogo.** Os motores de busca e os usuários sem scripts podem seguir `?page=`.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Rodapé da lista, versão ui-1ed6b6c9a040.
Regras:
1. Escolha appearance de sf-pagination conforme a lista: "field" para tabelas administrativas, "numbers" com links ?page= fornecidos pelo servidor para catálogos, "arrows" com count-known="false" e has-next se o total for desconhecido, "cursor" para paginação por cursor ou "more" centralizado em uma linha própria para feeds.
2. No painel administrativo, reúna em uma linha o intervalo em cor discreta (“41–60 de 240”), sf-button (“20 por página”) com appearance="ghost", scheme="on-surface" e menu, e sf-pagination na extremidade oposta. Quando appearance é explícito, o componente renderiza apenas a navegação. Use gap-1/3.
3. No celular, coloque intervalo e tamanho de página acima da navegação centralizada (flex-basis: 100%).
4. Ao alterar o tamanho da página, volte à primeira. Mantenha visíveis os botões dos extremos, desabilitando-os quando não houver página anterior ou seguinte.
5. Em listas vazias, mostre sf-empty-state e omita o rodapé. Use show-more-busy durante o carregamento. Se falhar, indique o motivo e ofereça “Tentar novamente”.
6. No painel administrativo, use data-sf-density="compact" e size="1/2". -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 de 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="20 por página" icon-end="expand_more" menu='[{"id":"20","text":"20 por página"},{"id":"50","text":"50 por página"},{"id":"100","text":"100 por página"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="Páginas de ordem"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| Larena admin | Ordens, páginas e usuários: campo ou cursor da página |
| Sites e lojas Larena e Bitrix | Catálogo e pesquisa: números de página vinculados |
| SIMAI Pro mail e chat | Lista de mensagens: Mostrar mais |

## Observações de implementação

A [Tabela de visualização de dados](/pt-br/sets/view/table/) renderiza o alcance, o tamanho da página e a navegação em uma linha de rodapé. Para uma lista simples, monte as peças como mostrado aqui. Paginação lida apenas com a navegação.

## Veja também

- [Paginação](/pt-br/smart/navigation/pagination/) — variantes e configurações
- [Documento adjacente](/pt-br/smart/navigation/pager/) — Movimento entre registros ou artigos
- [Lista de registros](/pt-br/recipes/find/resource-list/) — a tela de lista completa
