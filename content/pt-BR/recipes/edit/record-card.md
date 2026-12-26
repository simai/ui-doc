---
title: "Ficha de registro"
description: "Mostrar um registro com um caminho de volta para a lista, um título com ações, rótulo–detalhes de valor e um histórico de mudanças."
---

# Ficha de registro

Ao selecionar uma linha da lista, o usuário abre a ficha de um registro, como um site, pedido ou usuário. No topo, mostre o caminho de volta à lista e as ações do registro. Abaixo, agrupe os pares de rótulo e valor em um cartão com o botão “Editar”. Depois, apresente o histórico de alterações.

## Exemplo

Coloque ações secundárias no título ⋯ Menu. Coloque a ação destrutiva por último, abaixo de um divisor. Em telas estreitas, a história se move abaixo dos detalhes.

:::example {id="recipes/record-card/overview" label="Site" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## Quando usar

- O usuário quer inspecionar um único registro e pode precisar editá-lo.
- Seus detalhes são valores curtos, como endereço, tipo, prazo, proprietário ou valor.

Se os usuários frequentemente mudam um campo de cada vez, use [Propriedades de registro](/pt-br/sets/view/properties/) para edição inline. Uso [telhas da dashboard](/pt-br/recipes/notify/dashboard/) para um resumo de duas a quatro figuras sem uma coluna de rótulos.

## Estados

Durante o carregamento, mostre um espaço reservado no topo da seção. Exiba valores ausentes como “Não especificado”. Marque um problema com um status de linha e uma breve explicação. Se o registro estiver faltando ou o acesso for negado, mostre um estado vazio que explique o que fazer.

:::example {id="recipes/record-card/states" label="Estados recorde" preview=sandbox}
:::

## No celular

No celular, as seções empilham em uma coluna com histórico abaixo dos detalhes. Manter ⋯ no título e mostrar Editar como um ícone ao lado da seção. Abra o exemplo em tela cheia e selecione a largura do telefone.

:::example {id="recipes/record-card/phone" label="Celular" preview=sandbox}
:::

## Densidade

Para densidade compacta na interface admin, ajuste `data-sf-density="compact"` Na raiz da tela. Detalhes linhas e botões tornam-se um passo de tamanho menor.

:::example {id="recipes/record-card/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Caminho e título | [Cabeçalho da página](/pt-br/smart/composite/page-header/) | `heading` é o nome do registro; o caminho é a [trilha de navegação](/pt-br/smart/navigation/breadcrumbs/) no slot `path`, com o último item sem link |
| Abrir site | [Botão](/pt-br/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, e `href` |
| Acções adicionais | [Botão de ícone](/pt-br/smart/actions/icon-buttons/) e [menu de contexto](/pt-br/smart/navigation/context-menu/) | `icon="more_horiz"`, `aria-label`, `aria-haspopup="menu"`. Coloque o item destrutivo em último com `danger: true`. |
| Seção | [Cartão](/pt-br/components/content/card/) | `section.sf-card` com um `h2` e um botão Editar usando `appearance="ghost"` e `scheme="on-surface"` |
| Detalhes | [Lista de descrição](/pt-br/smart/content/list-description/) | Use `empty-text="Not specified"` para valores em falta, `status` em uma linha, e `mono` e `copy` para um caminho. |
| Histórico | [Linha do Tempo](/pt-br/smart/content/list-timeline/) | `size="1/2"` com os eventos mais recentes primeiro |

## Acessibilidade

- Cada seção marca como `section` com um `h2` para que os leitores possam navegar no cartão por cabeçalho.
- Apresentar detalhes como rótulo–pares de valores que um leitor de tela pode anunciar juntos. Dê aos status das linhas rótulos de texto.
- Dar ⋯ um nome acessível, como “Mais ações do site”, indica que ele abre um menu e coloca a ação destrutiva por último.
- O botão de cópia do caminho anuncia “Copiado”.
- Ordem do teclado: breadcrumbs, site aberto, ⋯, Edite, em seguida, detalha linhas com ações.

## Boas práticas

:::example {id="recipes/record-card/do-dont" label="Boas práticas"}
:::

- ** Solte valores em falta.** Use “Não especificado.” Um traço pode parecer com dados que não foram carregados.
- **Edite os valores através da ação Editar da seção. Inputs somente leitura fazem o registro parecer um formulário que os usuários não podem preencher.
- **Use uma lista de descrição.** As fronteiras entre células de mesa dividem um rótulo e um valor que deve ser lido como uma única linha.
- * Mantenha um botão de link e um ⋯ * Coloque Excluir no menu, longe de Editar.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Ficha de registro, versão ui-1ed6b6c9a040.
Regras:
1. Defina data-sf-density="compact" na raiz do painel administrativo.
2. Use o nome do registro em heading de sf-header-page. Coloque sf-breadcrumbs em slot="path" e omita href no último item.
3. Em slot="actions", use sf-button com appearance="outline", scheme="on-surface" e href para navegar. Agrupe outras ações em sf-menu-context popup, acionado por sf-button-icon com icon="more_horiz", aria-label e aria-haspopup="menu". Coloque o item destrutivo por último, após um separador, com danger: true.
4. Use section.sf-card para cada seção. Inclua h2 com class="m-0 text-1 weight-medium" e sf-button com appearance="ghost", scheme="on-surface", icon-start="edit" e text="Editar".
5. Em sf-list-description, use empty-text="Não informado". Aplique status na linha de estado e mono e copy no caminho e na chave. Evite campos somente leitura e tabelas com bordas.
6. Coloque sf-list-timeline size="1/2" ao lado dos detalhes. Use md:grid-col-3 e md:col-span-2 nos detalhes. Em telas estreitas, posicione o histórico abaixo. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Loja de vento norte">
      <sf-breadcrumbs slot="path" aria-label="Caminho da página" items='[{"label":"Sites","href":"/sites/"},{"label":"Loja de vento norte"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="Abrir site" href="https://nord-wind.ru/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="Mais ações do site" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="Ações do site"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">Detalhes</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Editar"></sf-button>
        </div>
        <sf-list-description empty-text="Não especificado">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "Endereço", "value": "nord-wind.ru", "href": "https://nord-wind.ru/"},
            {"label": "Certificado", "value": "Válido até 14 de dezembro", "status": "success"},
            {"label": "Raiz do site", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "Responsável", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">Histórico</h2>
        <sf-list-timeline size="1/2" label="Histórico do site">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "Backup criado"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: 'Parar', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Excluir site', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

Cada seção tem sua própria lista de descrição e coluna de rótulo.

## Veja também

- [Lista de registros](/pt-br/recipes/find/resource-list/) — onde o usuário abre um registro
- [Formulário de configurações](/pt-br/recipes/edit/settings-form/) — Onde Editar leads
- [Exclusão](/pt-br/recipes/remove/delete/) — O item delete no ⋯ menu
