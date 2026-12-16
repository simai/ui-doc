---
title: "Download de arquivo"
description: "Exibe o nome e o tamanho de um arquivo para download e informa quando o usuário o solicita."
---

# Download de arquivo

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

O componente exibe um ícone de download e o nome, o tipo e o tamanho do arquivo. Com uma URL, funciona como link para baixar o arquivo. Sem URL, funciona como botão que solicita ao aplicativo a preparação do arquivo.

Para marcação estática sem JavaScript, consulte o [download de arquivo baseado em classes](/pt-br/components/actions/download-file/).

## Exemplo

Clique na estimativa CSV ou logo SVG para descarregá-la no navegador. Clicando na reconciliação CSV pede ao aplicativo para gerar e passar para o navegador quando pronto. O log abaixo do exemplo mostra os eventos.

:::example {id="smart-components/download-file/overview" label="Anexos" preview=sandbox log_console=true log_open=false}
:::

Para um arquivo existente, forneça uma ligação com uma URL, nome e tamanho:

```html
<sf-file-download href="/files/smeta.csv"
  file-name="Orçamento.csv" file-type="CSV" file-size="112 B"></sf-file-download>
```

## Quando usar

- **O arquivo já tem um URL.** Definir `href` para que o navegador o baixe diretamente.
- **O aplicativo gera o arquivo.** Omita `href`. Clicar emite um pedido para o arquivo. Veja [Arquivos gerados por aplicativos](#arquivos-gerados-por-aplicativos).

## Quando escolher outro componente

- **Ação sem um arquivo:** use um [botão](/pt-br/smart/actions/buttons/) normal.
- **Previsualizar ou gerenciar um arquivo:** use [Prévia de arquivo](/pt-br/smart/content/file-preview/) para uma miniatura, remoção ou substituição.
- **Escolha e carregue arquivos:** use [Envio de arquivos](/pt-br/smart/forms/file-upload/).

## Tarefas comuns

### Ligação de arquivo

`href`, `target` • [referência](#atributos)

O link baixa o arquivo na mesma aba, com o nome definido em `file-name`. Defina `target="_blank"` para abrir uma prévia em outra aba. Nesse caso, o link mostra um ícone de nova aba e os leitores de tela anunciam “abre em uma nova aba”.

:::example {id="smart-components/download-file/link" label="Links" preview=sandbox}
:::

Defina sempre `file-name` com o nome de arquivo que será exibido. Em `file-type`, informe o tipo, como “PDF” ou “XLSX”. Ele aparece antes do tamanho, por exemplo “PDF · 2,4 MB”. Use `file-size` apenas para o tamanho legível, como “2,4 MB”. Se o tamanho for omitido, o componente poderá consultá-lo uma vez pela URL do arquivo. Informe o tamanho conhecido para evitar essa consulta.

### Arquivos gerados por aplicativos

`sf-file-download-request`, `state` • [referência](#eventos)

Sem `href`, o clique emite um evento e o aplicativo gera o relatório, a exportação ou o arquivo solicitado. Defina `state="preparing"` para substituir o ícone por um indicador de carregamento, mostrar “Preparando arquivo…” e bloquear cliques repetidos. Quando o arquivo ficar pronto, defina `file-size` e `href` e restaure `state="ready"` para baixar o arquivo solicitado uma única vez.

:::example {id="smart-components/download-file/prepare" label="Exportar" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| Campo `detail` | Conteúdo |
|:---|:---|
| `href` | URL de arquivo, ou uma string vazia para um botão sem URL |
| `fileName` | Nome do arquivo |

#### Preparação de longa duração

`value`, `cancelable`, `sf-file-download-cancel` • [referência](#atributos)

Para operações demoradas, informe o percentual concluído em `value`, de 0 a 100. Um anel de progresso substitui o ícone e o texto passa a mostrar, por exemplo, “Preparando… 45%”. Sem `value`, o componente mostra um indicador de carregamento e “Preparando arquivo…”.

Defina o `cancelable` para mostrar Cancelar ao lado da linha durante a preparação. Clicando nele emite o `sf-file-download-cancel`. O aplicativo para a operação e a linha fica pronta imediatamente novamente. Se o aplicativo cancelar o evento, ele deve definir o próprio `state="ready"`.

:::example {id="smart-components/download-file/progress" label="Preparação de longa duração" preview=sandbox log_console=true log_open=false}
:::

## Aparência

### Tamanho

`size` • default `1` • [referência](#atributos)

Corresponde à linha com o texto e os botões adjacentes. Cada tamanho tem a mesma altura do botão correspondente: 28, 32, 40, 48 ou 56 px em telas largas. O exemplo combina cada arquivo com um botão de ícone do mesmo tamanho.

:::example {id="smart-components/download-file/sizes" label="Tamanhos" preview=inline}
:::

### Largura total

`full-width` • [referência](#atributos)

Por padrão, a largura da linha acompanha a do texto até o limite do contêiner. Defina `full-width` para ocupar toda a largura e alinhar os anexos em uma coluna de linhas igualmente largas.

:::example {id="smart-components/download-file/full-width" label="Largura total" preview=sandbox}
:::

### Tipo de arquivo

`file-type` • [referência](#atributos)

Mostrar um rótulo de tipo antes do tamanho para identificar o formato enquanto mantém o ícone de download no lugar.

:::example {id="smart-components/download-file/icons" label="Tipo de arquivo" preview=inline}
:::

## Estados

### Preparação e erros

`state`, `error-text` • padrão `state="ready"` • [referência](#atributos)

Mostre o estado de preparação enquanto o aplicativo gera o arquivo. Se a geração falhar, o componente mostra “Não foi possível preparar o arquivo” e o botão “Tentar novamente”. Ao clicar nele, o componente emite `sf-file-download-retry` para que o aplicativo faça uma nova tentativa. Use `error-text` para explicar o que aconteceu e como prosseguir.

:::example {id="smart-components/download-file/states" label="Estados" preview=sandbox log_console=true log_open=false}
:::

### Desativado

`disabled` • [referência](#atributos)

Um arquivo desabilitado renderiza como um botão sem URL, mesmo quando o `href` está definido. Ele não emite eventos.

:::example {id="smart-components/download-file/state-disabled" label="Desativado"}
:::

## Acessibilidade

O nome acessível do link ou botão inclui o nome e o tamanho do arquivo. `aria-label` substitui o nome completo, portanto inclua o nome do arquivo, por exemplo, “Baixar relatório trimestral, PDF, 2,4 MB”.

O link ou botão leva uma parada de Aba. Digite ativa um link. Digite ou Espaço ativa um botão. Os leitores de tela pulam os ícones.

Um link com o `target="_blank"` anuncia que abre uma nova aba. O componente define o `aria-busy` durante a preparação e mostra erros abaixo do arquivo. Clicando sozinho não produz nenhum anúncio.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho do controle. Números maiores produzem controles maiores. |
| `full-width` | booleano | falso | — | Ocupa toda a largura do contêiner. Por padrão, assim como em sf-button com o atributo full-width omitido, a linha acompanha a largura do texto até o limite do contêiner. |
| `file-name` | string | vazio | — | Nome do arquivo exibido e nome sugerido para o download. O padrão é o último segmento da URL ou, se ele não estiver disponível, “Arquivo” no idioma da página. |
| `file-size` | string | vazio | — | Tamanho legível nas unidades usadas pela página, por exemplo “2,4 MB”. Leitores de tela anunciam a unidade por extenso (“2,4 megabytes”). Se o tamanho for omitido e o href tiver a mesma origem, o componente faz uma única requisição HEAD e formata o resultado no idioma da página. Informe o tamanho para arquivos de outras origens e URLs data: ou blob:, que não são consultados. |
| `file-type` | string | vazio | — | rótulo do tipo de arquivo, como PDF ou XLSX, mostrado antes do tamanho ( indígena PDF · 2,4 MB). Mantenha o tipo fora do tamanho do arquivo. |
| `href` | string | vazio | — | URL do arquivo. |
| `download` | booleano | falso | — | Retirado para compatibilidade. Os downloads usam a mesma aba, quer este atributo esteja presente ou não. Apenas o alvo="_blank" abre uma nova aba. |
| `disabled` | booleano | falso | — | Desativar o botão ou link. |
| `state` | string | `ready` | `ready`, `preparing`, `error` | ready: o arquivo está disponível. preparing: o aplicativo está gerando o arquivo. Um indicador de carregamento ou, quando há value, um anel de progresso substitui o ícone. O componente define aria-busy, bloqueia a ativação e mostra “Preparando arquivo…” ou “Preparando… 45%”. A ação “Cancelar” aparece se a operação puder ser cancelada. O início e o término da preparação são anunciados. Quando o aplicativo restaura ready com href, o download começa automaticamente se o arquivo ficou pronto em até 10 segundos e a página está visível. Caso contrário, a linha mostra “Pronto” e oferece “Baixar”. error: o ícone de erro, o texto e “Tentar novamente” aparecem na mesma grade. O ícone se alinha à primeira linha do nome, que pode ocupar até duas linhas. A dica e o nome acessível contêm o nome completo do arquivo. Dentro da borda e abaixo do nome, “Não foi possível preparar” e error-text aparecem um nível tipográfico abaixo. “Tentar novamente” fica no fim da primeira linha. Se a coluna tiver menos de 360 px ou restar espaço para menos de 16 caracteres do nome, a ação passa para baixo do texto. Se ainda não couber, aparece como ícone com nome acessível e dica. Os erros são anunciados imediatamente. |
| `error-text` | string | vazio | — | Motivo da falha e próximo passo. Aparece na última linha do erro, um nível tipográfico abaixo do nome do arquivo. Exemplo: “O servidor não respondeu. O arquivo será gerado novamente”. |
| `target` | string | vazio | — | Onde abrir o arquivo. Sem valor, o download ocorre na mesma aba. O valor _blank abre uma prévia em outra aba e mostra um ícone. O leitor de tela anuncia “abre em uma nova aba”. |
| `value` | número | — | 0 a 100 | Percentual concluído na preparação, limitado a 0–100. Um anel substitui o ícone, e o texto informa o progresso, por exemplo “Preparando… 45%”. Sem valor, aparecem um indicador de carregamento e “Preparando arquivo…”. |
| `cancelable` | booleano | falso | — | Mostra Cancelar ao lado da linha durante a preparação. Ao acionar o botão, o componente emite o evento cancelável `cancel`. Se o manipulador não cancelar o evento, a linha volta ao estado `ready`, como no cancelamento de `sf-progress-run`. |
| `aria-label` | string | vazio | — | Nome acessível do link ou botão, substituindo o nome e tamanho do arquivo. Inclua o nome do arquivo. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

Em métodos públicos.

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos herdados, consulte [base interface](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | O usuário solicitou o arquivo (`sf-file-download-request`). Cancele o evento para assumir o download. Use `state="preparing"` durante a geração e atualize `value` conforme o trabalho avança. Em seguida, use `ready` com `href` ou indique `error`. O nome anterior do evento, `sf-file-download-download`, funciona até 2027-01-01. |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | O usuário clicou em Reexperimentar após a preparação falhou. Gere o arquivo novamente e defina o estado. Uma vez pronto, o arquivo baixa como faria após o clique inicial. |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | O usuário clicou em Cancelar durante a preparação. Parar a operação. O evento é cancelável. A menos que o manipulador o cancele, a linha retorna imediatamente à lista. Um manipulador que cancela deve configurar-se. O cancelamento é anunciado em qualquer dos casos. |

### Variáveis

Os nomes das variáveis públicas estão estáveis. Defina os seus valores no elemento ou em qualquer ancestral.

| Variável | Finalidade |
|:---|:---|
| `--sf-file-download-background-color` | Preenchimento padrão. Os estados de reserva, pressionados e desativados usam seus próprios preenchimentos. |
| `--sf-file-download-border-color` | Cor padrão da borda. |
| `--sf-file-download-radius` | Raio de canto. |
| `--sf-file-download-padding` | Revestimento. |
| `--sf-file-download-gap` | Lacuna entre o ícone, nome do arquivo e tamanho. |
| `--sf-file-download-icon-size` | Tamanho de ícones. |
| `--sf-file-download-icon-color` | Cor do Ícone. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-file-download>`, contrato `smart.file-download` versão `1.6.3` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Seu comportamento foi documentado e testado no cenário próprio do componente. A integração em produtos ainda precisa ser verificada. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o componente como um link. Forneça um rótulo ou `aria-label` sempre que possível. Teclas de navegação: `Tab`, `Enter` e `Space`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-download` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-download` |

## Veja também

- [Botões](/pt-br/smart/actions/buttons/) para uma ação sem um arquivo.
- [Baixe de arquivo baseado em classes](/pt-br/components/actions/download-file/) para o mesmo controle em marcação estática.
