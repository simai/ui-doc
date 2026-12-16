---
title: "Fragmento de página por URL"
description: "Carregue um fragmento de página a partir de uma URL do site, imediatamente ou quando ele se aproximar da tela, com indicação de carregamento e nova tentativa em caso de erro."
---

# Fragmento de página por URL

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

Carregue conteúdo fornecido separadamente pelo servidor do site, como um bloco de notícias, uma lista renderizada no servidor ou um rodapé que só deve carregar quando o usuário se aproximar dele durante a rolagem.

## Exemplo

:::example {id="smart-components/include/overview" label="Notícias"}
:::

O bloco superior carrega notícias de uma URL. O bloco inferior carrega um fragmento contendo componentes, que se inicializam automaticamente.

## Marcação

O fragment só precisa de uma URL:

```html
<sf-include src="/parts/news/"></sf-include>
```

O `src` fornece a URL do fragment e resolve o relativo à página como um link. Alterar o `src` carrega um novo fragment no local. Um `src` vazio deixa o placeholder em posição sem fazer uma requisição. Coloque um placeholder personalizado no slot `placeholder`:

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>Carregando notícias…</p></div>
</sf-include>
```

## Estados

### Carregamento

`lines` • padrão `3` • [referência](#atributos)

Enquanto carrega, o componente exibe um [esqueleto](/pt-br/smart/feedback/skeleton/) com linhas `lines`, de 1 a 20 (padrão 3), com a última linha mais curta. Sem URL, mantém o placeholder. O conteúdo no slot `placeholder` substitui o esqueleto.

O placeholder também aparece durante uma atualização. Se a altura do fragmento for conhecida, defina `--sf-include-min-block-size` para evitar um deslocamento de layout quando ele chegar.

:::example {id="smart-components/include/state-loading" label="Espaço reservado com quatro linhas"}
:::

### Erro

Um falha na rede, recusa CORS ou resposta fora do intervalo 200–299 exibe um ícone, a mensagem “Não foi possível carregar esta parte da página” e um botão “Retry” que invoca `refresh()`.

:::example {id="smart-components/include/state-error" label="Falha ao carregar a URL"}
:::

## Comportamento

### Quando carregar

Use `load` para escolher quando solicitar o fragmento:

- `now` (padrão) solicita assim que o elemento entra na página.
- O `view` é solicitado uma vez quando o bloco estiver dentro de 200 px da área de visualização. Navegadores sem rastreamento de visibilidade o carregam imediatamente.

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### Conteúdo inserido

A resposta é lida como texto e inserida como HTML. Para um documento HTML completo, o componente utiliza o `<body>`.

- **Os scripts não são executados.** O componente remove o código `<script>`, manipuladores como `onclick` e URLs `javascript:`. Preserva apenas as configurações no formato JSON (`<script type="application/json" data-sf-settings>`), que podem ser lidas pelos componentes do fragment. Implemente o comportamento nos componentes.
- **Os componentes inicializam automaticamente.** Componentes inteligentes, componentes baseados em classe e utilitários carregam e renderizam da mesma forma que em outros lugares da página.
- **HTML ainda precisa de uma fonte confiável.** Esse componente espera o markup próprio do site. Use [`SF.sanitizeHtml`](/pt-br/guide/functions/text/sanitize-html/) para sanitizar HTML proveniente de fontes não confiáveis.

### Requisição

O componente chama `fetch(src)` com `credentials: 'same-origin'` e `Accept: text/html`. Solicitações de mesma origem incluem cookies da página. Solicitações de origem diferente omitem os cookies e exigem que o servidor permita CORS. Apenas uma solicitação é executada de cada vez. A criação de um novo `src`, `refresh()` ou a remoção do elemento cancela a solicitação anterior. O servidor impõe o acesso retornando o markup ou negando a solicitação com um status HTTP.

### Nova tentativa

`refresh()` recarrega o fragmento e retorna uma promessa resolvendo em `{outcome: 'applied'}`, `{outcome: 'refused', reason}` com `no-src`, `network` ou `http`, ou `{outcome: 'cancelled'}` se outra carga a substituiu ou o elemento foi removido. Um botão de página pode chamá-lo declarativamente com `data-sf-action="<id>.refresh"`.

### Eventos

- `sf-include-loaded` carrega `{src, status}`. O fragment já está presente dentro do elemento quando os ouvintes são executados.
- `sf-include-load-failed` carrega `{src, status, reason}`. Para `network`, `status` é `null`. Para `http`, é o status de resposta do servidor.

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('Não foi possível carregar as notícias', event.detail.status);
});
```

## Acessibilidade

- Enquanto está carregando, a região tem `aria-busy="true"`.
- A mensagem de erro aparece em uma região de status educada para leitores de tela.
- Se o foco estiver em “Retry”, a recarga mantém o foco dentro do componente.
- Os rótulos e marcos de fragmento devem se adaptar à estrutura do documento ao redor, pois o fragment se torna marcação padrão de página.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `src` | string | vazio | — | O endereço da parte: uma página do próprio servidor do site que responde com o HTML. A mesma origem por padrão; outra origem somente quando o seu servidor o permite pelo CORS. Mudá-lo carrega a nova parte; vazio, nada é recuperado e o marcador de localização fica |
| `load` | string | `now` | `now`, `view` | Quando a peça for captada: agora, assim que o elemento estiver na página; veja, uma vez, quando ele estiver dentro de 200 px do viewport (um Observador Intersecção; onde não há nenhum, de uma vez) |
| `lines` | inteiro | `3` | 1 a 20 | Quantas linhas de texto o esqueleto do texto de exemploes desenham enquanto a parte carrega, quando a página não dá nenhum texto de exemploes próprio |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Devolve | Comportamento |
|:---|:---|:---|
| `refresh()` | objeto | Recarrega `src` imediatamente independentemente de `load`. Retorna `applied` em caso de sucesso, `refused {reason: no-src \| network \| http}` em caso de URL ausente ou requisição falha, ou `cancelled` quando substituído por outro `src` ou `refresh` ou quando o elemento é removido. O botão "Retry" chama esse método. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-include-loaded` | `{ src: string, status: number }` | A parte chegada e está na página: src é o endereço como indicado, o status HTTP. Enviado após a marcação ser inserida, por isso um ouvinte encontra-o no elemento |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | A parte não chegou: rede de razão (o pedido falhou, ou outra origem o rejeitou pelo CORS; status null) ou http (o servidor respondido fora de 200-299; status é o seu código). O elemento mostra o estado de erro com Retry |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-include>`, contrato `smart.include`, versão `1.2.4` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de blocos ocupa o espaço do componente. O servidor define o `data-sf-skeleton="block"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Sem papel de leitor de tela explícito. O componente define o próprio nome. Quando um erro é visível, `Tab` atinge "Retry" e `Enter` ou `Space` ativa-o. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/include` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-include` |

## Veja também

- [Esqueleto de carregamento](/pt-br/smart/feedback/skeleton/) — o indicador exibido durante o carregamento.
- [Tipo de animação](/pt-br/utilities/animation/animation-type/) — revela um bloco quando ele entra na área visível.
