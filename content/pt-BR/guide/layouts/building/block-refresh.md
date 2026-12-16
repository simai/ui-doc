---
title: "Atualizar um bloco"
description: "SF.FragmentRefresh atualiza um bloco da página, como um gráfico, uma tabela ou um contador, usando seus próprios links e formulários. O restante da página permanece no lugar e os links também funcionam sem JavaScript."
---

# Atualizar um bloco

Páginas de trabalho costumam ter blocos com controles próprios: um gráfico com seleção de semana ou mês, uma tabela com filtro ou um contador. Quando o usuário segue um link desse tipo, basta redesenhar o bloco. O núcleo do Framework faz isso com `SF.FragmentRefresh`, de acordo com o padrão de [fragmentos de interface](/pt-br/guide/layouts/building/interface-fragments/) (`simai.interface-fragment` 1.1.1, contrato 1).

O produto declara o bloco na marcação, sem escrever código específico para ele. Os links e formulários continuam sendo `<a href>` e `<form method="get">` comuns. Sem JavaScript, cada um carrega a página com os parâmetros da URL correspondente.

## Ativação

A estrutura principal da página ativa a atualização uma única vez:

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| Configuração | Função | Padrão |
|:---|:---|:---|
| `scope` | Prefixo dos caminhos em que a atualização funciona | `/` |
| `onFullLoad` | Função `(url, reason)` usada no lugar da carga completa da página | — |
| `timeoutMs` | Tempo limite de espera, em milissegundos | `10000` |

| Membro | Função |
|:---|:---|
| `enable(options)` | Ativa a atualização dos blocos. Chamadas posteriores substituem as configurações. |
| `disable()` | Desativa a atualização e cancela requisições pendentes. |
| `refresh(element, url, {history})` | Atualiza o bloco via script na URL indicada. `history` pode ser `push` (padrão), `replace` ou `none`. |
| `contract` | `1`, a versão do contrato aceita pelo núcleo. |
| `enabled` | `true` enquanto a atualização estiver ativa. |

O objeto fica disponível assim que `core.js` executa, a partir de `core.runtime` 1.69.0. Ele só começa a agir após `enable()`.

## Marcação do bloco

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="Período">
    <a href="?period=7d">Semana</a>
    <a href="?period=30d">Mês</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="Escala">
    <a href="?scale=linear">Linear</a>
    <a href="?scale=log">Logarítmica</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| Atributo | Função |
|:---|:---|
| `data-sf-fragment` | Nome do bloco, único na página e com ponto, como `env.load-history`. |
| `data-sf-fragment-keys` | Parâmetros de URL pertencentes ao bloco, separados por espaço, até 16. |
| `data-sf-fragment-mode` | `data`: o servidor responde com dados para as partes do bloco. `html`: responde com a marcação do bloco inteiro. |
| `data-sf-fragment-contract` | `1`, a versão do contrato. |
| `data-sf-fragment-reads` | Parâmetros de outro bloco dos quais este depende. Opcional. |
| `data-sf-fragment-port` | Porta de dados no formato `<padrão>@<versão principal>`. Opcional. |
| `data-sf-fragment-part` | Parte do bloco que recebe os campos enviados pelo servidor no modo `data`. |
| `<script type="application/json" data-sf-fragment-data>` | Dados iniciais no modo `data`, no mesmo formato da resposta do servidor. |
| `data-sf-fragment-history="replace"` | Links do grupo substituem a entrada atual do histórico. |
| `data-sf-fragment-sets` | Parâmetros definidos pelo link ou grupo quando não for possível deduzi-los dos links do grupo. |
| `data-full-load` | O link ou formulário dentro do bloco carrega a página inteira. |

Cada parâmetro de URL tem um único proprietário. Se dois blocos declararem o mesmo parâmetro ou nome, ambos voltam a funcionar como blocos comuns: seus links carregam a página inteira, um único erro aparece no console e o documento recebe `sf-fragment-conflict`.

## Quais links acionam a atualização

O núcleo só intercepta um link ou formulário `GET` do bloco se a URL tiver a mesma origem e o mesmo caminho da página e só diferir nos parâmetros declarados pelos blocos. A âncora não conta. Parâmetros não declarados pertencem à página. Alterações nesses parâmetros, outros caminhos, `POST`, teclas `Ctrl`, `Cmd`, `Shift` ou `Alt`, e os atributos `target`, `download` e `data-full-load` ficam a cargo do navegador ou da [navegação por regiões](/pt-br/guide/layouts/building/region-navigation/).

## Requisição e resposta do servidor

O núcleo envia `GET` à URL do link, preservando os parâmetros dos outros blocos. A requisição inclui `X-SIMAI-Fragment: <nome do bloco>`, `X-SIMAI-Fragment-Mode: data` ou `html` e `X-SIMAI-Fragment-Contract: 1`. O servidor responde com status 200, sem redirecionar, devolve os mesmos `X-SIMAI-Fragment` e `X-SIMAI-Fragment-Contract`, inclui esses dois cabeçalhos em `Vary` e define `Cache-Control: private, no-store`.

No modo `data`, a resposta é um JSON de até 256 KB:

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` pode ser `populated`, `empty` ou `no-access`. O bloco recebe `data-sf-fragment-state` e as partes sem estado próprio recebem `data-state`.
- `url` e `keys` indicam o endereço aplicado pelo servidor. O núcleo o registra na barra de endereços.
- `parts` contém apenas as partes deste bloco e seus campos: propriedades do elemento ou atributos `data-*`.

No modo `html`, a resposta contém o elemento externo do bloco inteiro, com uma única raiz e o mesmo nome de bloco.

O núcleo valida toda a resposta antes de redesenhar o bloco de uma só vez. Em seguida, adiciona a URL ao histórico ou substitui a entrada atual se o grupo tiver `data-sf-fragment-history="replace"`. A rolagem se mantém, o foco fica no link acionado e `aria-current` passa para os links com os valores aplicados.

## Espera e erros

- Só há uma requisição por bloco. Uma nova cancela a anterior e respostas atrasadas são descartadas.
- Após 150 ms, aparece um esqueleto dentro do bloco, preservando sua altura.
- Falha de rede, espera superior a 10 segundos ou resposta 5xx mostram um erro no bloco com um botão de nova tentativa (`sf-fragment-error`).
- Resposta 4xx, redirecionamento, cabeçalho de confirmação ausente ou divergente, nome, raiz, parte, porta ou contrato incorreto, tipo de conteúdo diferente ou JSON inválido provocam uma carga completa da URL (`sf-fragment-fallback` com o motivo). Assim, o servidor pode exibir login, acesso negado ou página não encontrada. O bloco nunca fica parcialmente atualizado.
- O contrato 1 não prevê atualizações periódicas.

## Blocos relacionados e navegação pelo histórico

Quando um bloco altera seus parâmetros, emite `sf-fragment-parameters`. Cada bloco que lê esses parâmetros (`data-sf-fragment-reads`) envia sua própria requisição de atualização. A URL é registrada apenas uma vez, pelo proprietário dos parâmetros.

Ao usar Voltar ou Avançar entre entradas que diferem apenas nos parâmetros dos blocos, somente os blocos afetados são atualizados. O núcleo marca suas próprias entradas de histórico e não altera as criadas pelo produto.

## Eventos

| Evento | Quando ocorre | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | Antes da requisição. Pode ser cancelado | `{fragment, url, mode}` |
| `sf-fragment-load` | O bloco foi renderizado | `{fragment, url, mode, state}` |
| `sf-fragment-error` | Estado de erro com opção de tentar de novo | `{fragment, url, reason}` |
| `sf-fragment-fallback` | A página inteira será carregada | `{fragment, url, reason}` |
| `sf-fragment-parameters` | O bloco alterou seus parâmetros | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | Dois blocos declararam o mesmo nome ou parâmetro | `{kind, name, ids}` |

## Conteúdo relacionado

- [Navegação por regiões da página](/pt-br/guide/layouts/building/region-navigation/): substituição da região de conteúdo inteira.
- [Fragmentos de interface](/pt-br/guide/layouts/building/interface-fragments/): padrão que define o comportamento do bloco.
