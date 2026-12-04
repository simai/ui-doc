---
title: "Navegação por regiões da página"
description: "`SF.RegionNavigation` substitui apenas a região de conteúdo ao seguir um link. A estrutura ao redor permanece, o endereço entra no histórico e, se houver alguma divergência, a página inteira é carregada."
---

# Navegação por regiões da página

Em uma interface de trabalho, a **estrutura da página** reúne menu, perfil e cabeçalho ao redor do conteúdo. Ao seguir um link, basta substituir o conteúdo e manter o restante no lugar. O núcleo do Framework oferece `SF.RegionNavigation` para isso. O objeto fica disponível assim que `core.js` é executado e permanece inativo até que a página habilite a navegação. O servidor do produto prepara a resposta da região. O Framework define o contrato.

## Ativação

A página habilita a navegação uma vez, informando a região, seu elemento na página, o cabeçalho da requisição e a metatag com a revisão da estrutura:

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>…menu e perfil…</header>
<main id="shop-content">
  <h1>Pedidos</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| Configuração | Função | Padrão |
|:---|:---|:---|
| `region` | Nome da região solicitada pela navegação e devolvida pelo servidor | `content` |
| `root` | Seletor ou elemento da região na página | Obrigatório |
| `header` | Nome do cabeçalho da requisição usado para solicitar a região. Seu valor é o nome da região | Obrigatório |
| `revisionMeta` | Nome da tag `<meta>` cujo atributo `content` contém a revisão da estrutura | Obrigatório |
| `scope` | Prefixo do caminho. A navegação só trata endereços cujo caminho começa com ele | `/` |
| `onFullLoad` | Função `(url, reason)` chamada no lugar do carregamento completo da página | — |

Se faltar `root`, `header` ou `revisionMeta`, a chamada lança um `TypeError`. Uma nova chamada a `enable()` substitui as configurações anteriores. O produto escolhe o nome do cabeçalho e o da metatag. O Framework independe do nome do produto.

## Quais links a navegação intercepta

A navegação trata cliques com o botão esquerdo em `a[href]`, sem as teclas `Ctrl`, `Cmd`, `Shift` ou `Alt`, quando o endereço:

- tem a mesma origem da página;
- está dentro de `scope`;
- não aponta para uma âncora na própria página.

O navegador continua tratando links com `download`, links com `target` diferente de `_self`, links dentro de um elemento com `data-full-load` e cliques já tratados por outro código com `preventDefault()`.

```html
<a href="/admin/orders">Pedidos</a>            <!-- a região é substituída -->
<a href="/admin/reports" data-full-load>Relatórios</a> <!-- a página inteira é carregada -->
```

## Requisição e resposta do servidor

A navegação envia um `GET` para o endereço do link com os cookies do site e dois cabeçalhos: o cabeçalho definido em `header` com o valor de `region` e `Accept: application/json`. O servidor responde com status 200 e JSON do tipo `application/json`:

```json
{
  "region": "content",
  "html": "<h1>Pedidos</h1><shop-order-list></shop-order-list>",
  "title": "Pedidos — Loja",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| Campo | Significado |
|:---|:---|
| `region` | Nome da região. Deve coincidir com o valor de `region` na configuração |
| `html` | Marcação da região, em uma string |
| `title` | Título do documento após a navegação (opcional) |
| `assets` | Recursos da região, com `href`, `kind` (`css` ou `javascript`) e uma `key` opcional usada no atributo `data-sf-asset`. O campo `assets` é opcional |
| `shell_revision` | Revisão da estrutura em uma string. Deve coincidir com a revisão registrada na tag `<meta>` da página |
| `url` | Endereço registrado no histórico. Se estiver ausente ou tiver outra origem, a navegação registra o endereço do link |

Sem o cabeçalho da região, o mesmo endereço devolve uma página HTML comum. Como o endereço serve tanto HTML quanto JSON, o servidor inclui o nome do cabeçalho da região em `Vary` para que o cache distinga as respostas. Se o servidor redirecionar para o login, a navegação detecta o redirecionamento e carrega a página inteira.

## Quando a página inteira é carregada

A navegação evita deixar a página parcialmente atualizada. Ela carrega a página inteira quando:

- a revisão da estrutura na resposta difere da revisão na página, o que indica que a própria estrutura mudou;
- o status da resposta é diferente de 200, houve um redirecionamento ou o tipo da resposta é diferente de `application/json`;
- a resposta indica outra região, `html` não é uma string, falta `shell_revision` ou `assets` não é uma lista;
- a resposta demora mais de 15 segundos ou a requisição falha;
- a página não contém o elemento da região ou a tag `<meta>` com a revisão.

Antes do carregamento completo, `document` recebe o evento `sf-region-fallback` com `detail: {url, reason}`. Se houver um `onFullLoad`, a navegação chama essa função e a página permanece como está.

## O que acontece durante a navegação

1. `document` recebe o evento cancelável `sf-region-navigate` com `detail: {url, region}`. `preventDefault()` cancela a navegação.
2. A navegação interrompe qualquer requisição anterior ainda em andamento e aplica somente a resposta da mais recente.
3. Se a resposta demorar mais de 150 ms, a região recebe `aria-busy` e um esqueleto de carregamento com `data-sf-region-loading`. O restante da página permanece no lugar.
4. As folhas de estilo da região são carregadas antes da substituição para que o novo conteúdo já apareça com os estilos aplicados.
5. O endereço entra no histórico e o conteúdo da região é substituído. A navegação usa a API View Transitions quando o navegador a suporta e a pessoa não solicitou a redução de movimento. Os elementos removidos são desconectados e liberam rotas, ouvintes e temporizadores. O título do documento vem de `title`.
6. Após a substituição, os scripts da região são carregados e seus elementos tornam-se interativos.
7. A página rola até o início e o primeiro `h1` da região recebe o foco. Se o título ainda não tiver `tabindex`, recebe `tabindex="-1"`.
8. `document` recebe o evento `sf-region-load` com `detail: {url, region, title}`.

## Cada recurso é carregado apenas uma vez

Os recursos vêm de `assets` na resposta e das tags `<link rel="stylesheet">` e `<script src>` em `html`. A navegação extrai essas tags da marcação e carrega cada endereço uma vez durante a vida da página. Um recurso já presente na página dispensa outra requisição. Se duas regiões precisarem do mesmo arquivo, ambas aguardam a mesma requisição. A navegação remove qualquer `<script>` inline sem `src` sem executá-lo. O código da região é fornecido em arquivos.

Se um arquivo falhar ao carregar, a região ainda será exibida. O componente que dependia dele informa seu próprio estado.

## Voltar e avançar

A navegação marca cada entrada do histórico, inclusive a da abertura da página. Ao voltar ou avançar, ela solicita novamente a região no endereço da entrada e a substitui pelo mesmo processo. Ao voltar, também restaura a posição de rolagem registrada. A própria navegação controla essa restauração com `history.scrollRestoration = 'manual'`.

## Controle pelo código

| Membro | Função |
|:---|:---|
| `enable(options)` | Habilita a navegação e retorna `true` |
| `navigate(url)` | Abre o endereço como se a pessoa tivesse seguido um link. Retorna uma promessa que resulta em `true` se a região foi substituída ou em `false` se a navegação foi cancelada ou a página inteira será carregada. Com a navegação desabilitada, simplesmente abre o endereço |
| `disable()` | Remove os ouvintes de clique e histórico e interrompe a requisição em andamento |
| `enabled` | Vale `true` enquanto a navegação estiver habilitada |

| Evento | `detail` | Quando ocorre |
|:---|:---|:---|
| `sf-region-navigate` | `{url, region}` | Antes da requisição. Pode ser cancelado |
| `sf-region-load` | `{url, region, title}` | Após a substituição da região, o carregamento dos scripts e a transferência do foco para o título |
| `sf-region-fallback` | `{url, reason}` | Antes do carregamento completo da página |

Os três eventos são disparados em `document`.

## Veja também

- [Fragmentos de interface](/pt-br/guide/layouts/building/interface-fragments/): o que a região contém e como os fragmentos liberam recursos.
- [Tipos de valores de rota](/pt-br/guide/layouts/reference/value-types/): `navigation` representa a navegação dentro de uma região como valor de rota.
- [Como funciona o Loader](/pt-br/guide/connection/loader/): quando cada objeto `SF.*` fica disponível.
- [Fragmento de interface (`simai.interface-fragment`)](/pt-br/guide/standards/map/#fragmento-de-interface-simai-interface-fragment): requisitos `region-navigation` e `full-load-fallback`.
