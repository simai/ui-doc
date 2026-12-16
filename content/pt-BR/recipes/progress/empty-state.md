---
title: "Seção vazia e primeira ação"
description: "Explique uma seção vazia, uma pesquisa mal sucedida ou uma carga falhada. Mostre o motivo e a próxima ação."
---

# Seção vazia e primeira ação

Ao abrir uma seção nova, o usuário precisa entender por que ela está vazia e como começar. Ofereça uma ação, como “Adicionar produto”, “Criar site” ou “Convidar membro”. Adapte a explicação e a ação a outras causas de uma tela vazia: dados em preparação, filtro sem resultados, perda de conexão, falha na solicitação ou falta de permissão.

## Exemplo

Clique em Adicionar produto. O primeiro produto aparece e o título ganha uma contagem e seu próprio botão Adicionar produto. Comece de novo restaura o estado vazio.

:::example {id="recipes/empty-state/overview" label="Primeiro produto" preview=sandbox log_console=true log_open=false}
:::

## Quando usar

| Motivo | `kind` | Ação |
|:---|:---|:---|
| Ainda não há registros | `no-data` | Ofereça uma ação primária para criar o primeiro registro. |
| Primeira visita a uma seção | `first-use` | Explique a seção e ofereça uma ação, como Criar primeiro site. |
| Os dados estão sendo preparados | `processing` | Explique o que está acontecendo e quanto tempo levará. Nenhuma ação é necessária. |
| Sem filtro ou busca de correspondências | `nothing-found` | Ofereça filtros de redefinição ou Mostrar tudo. |
| Sem conexão | `offline` | Explique o que verificar e oferecer “Tentar novamente”. |
| Dados não foram carregados | `error` | O componente fornece “Tentar novamente”. |
| Acesso negado | `no-access` | Ofereça acesso a solicitação, se aplicável, ou omita a ação. |

Um estado vazio de seção completa usa tamanho `2` dentro de uma fronteira onde a lista aparecerá. Use `1/2` em painéis e mesas, ou uma única linha (`layout="inline"`) em dropdowns e pesquisa.

## Estados

Combine a mensagem com a causa. Para uma primeira visita, explique a seção e ofereça uma ação. Ao preparar dados, explique o que está acontecendo e quanto tempo esperar. Para não correspondências, sugira como ajustar a pesquisa. Para uma conexão perdida, diga o que verificar. Uma falha de carga exibe um alerta com “Tentar novamente”.

:::example {id="recipes/empty-state/states" label="Estados" preview=sandbox}
:::

## No celular

No celular, coloque o estado vazio abaixo do título e faça seu botão de ação largura total. Abra o exemplo em tela cheia e selecione uma janela de visualização de telefone.

:::example {id="recipes/empty-state/phone" label="Celular" preview=sandbox}
:::

## Densidade

Use densidade compacta para administrar estados vazios. Configuração `data-sf-density="compact"` reduz a ilustração, texto e botão por um passo de tamanho.

:::example {id="recipes/empty-state/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Título da seção | [Cabeçalho da página](/pt-br/smart/composite/page-header/) | Enquanto não houver registros, sem `count` e sem botão em `actions`: a única ação fica na tela vazia |
| Estado vazio | [Estado vazio](/pt-br/smart/feedback/empty-state/) | `kind="no-data"`, `size="2"`, `heading-level="2"` e costume `heading` e `text` |
| Primeira acção | [Botão](/pt-br/smart/actions/buttons/) | Lugar na `actions` slot usando o estilo padrão. |
| Fenda | Fronteira | `radius-surface border border-outline-variant` espaço reservado para a lista |
| Primeiro registro | [Lista](/pt-br/smart/content/list/) | Substitui o estado vazio. Mover Adicionar no cabeçalho. |

## Acessibilidade

- Use uma seção que se dirige para o estado vazio (`heading-level`) para que os usuários de leitores de tela possam encontrá-lo através da navegação de cabeçalho.
- Ocultar a ilustração decorativa dos leitores de tela. Transmita seu significado no título e no texto.
- Nomeie o objeto no botão de ação, por exemplo “Adicionar produto”.
- Mova o foco para o primeiro registro quando ele aparecer.

## Boas práticas

:::example {id="recipes/empty-state/do-dont" label="Boas práticas"}
:::

- **Ofereça uma ação.** Leve os usuários a um único próximo passo. Coloque links de importação e ajuda no texto ou mostre-os após a criação do primeiro registro. Evite apresentar três botões igualmente proeminentes.
- **Identifique a causa.** Se um filtro ocultar todos os produtos, explique isso e ofereça-se para redefinir o filtro. Dizer “Ainda não há produtos” pode fazer com que os usuários pensem que seus produtos desapareceram.
- **Mostre o botão uma vez.** Mantenha Adicionar em estado vazio até que o primeiro registro apareça, depois mova-o para o cabeçalho.
- **Distinguir erros de resultados vazios.**Utilização `kind="error"` Retente com Retry quando os dados não carregarem. Reserve “Nenhum resultado” para uma pesquisa bem-sucedida sem correspondências.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Seção vazia e primeira ação, versão ui-1ed6b6c9a040.
Regras:
1. Escolha kind conforme a causa: no-data para ausência de registros; first-use na primeira visita com uma ação de criação; processing enquanto os dados são preparados, com explicação da espera e sem ação; nothing-found para busca ou filtros sem resultados; offline para perda de conexão, com nova tentativa manual e automática; error para falha de carregamento, com nova tentativa fornecida pelo componente; no-access para falta de permissão.
2. Na seção vazia, coloque sf-empty-state size="2" heading-level="2" dentro de radius-surface border border-outline-variant, no espaço destinado à lista. Use size="1/2" em um painel e layout="inline" em uma lista suspensa.
3. Ofereça uma ação em slot="actions": para no-data, use a aparência padrão de sf-button. Para nothing-found, use appearance="outline" scheme="on-surface" com “Redefinir filtros”.
4. Sem registros, omita count e oculte as ações de sf-header-page. Após criar o primeiro registro, mova “Adicionar” para o cabeçalho. Como sf-header-page lê os slots na inicialização, inclua o botão na marcação inicial em <div slot="actions" hidden> e remova hidden para mostrá-lo sem recarregar. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Produtos">
      <sf-breadcrumbs slot="path" aria-label="Caminho da página" items='[{"label":"Loja","href":"/shop/"},{"label":"Produtos"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="Ainda não há produtos" text="Adicione seu primeiro produto para começar a receber pedidos.">
        <sf-button slot="actions" icon-start="add" text="Adicionar produto" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## Veja também

- [Lista de registros](/pt-br/recipes/find/resource-list/) para um resultado de pesquisa vazio.
- [Filtros em um painel lateral](/pt-br/recipes/find/filter-drawer/) para uma lista filtrada vazia.
