---
title: "Prévia de arquivo"
description: "Exiba um arquivo selecionado ou anexado com nome, tamanho, prévia e ações para baixar ou remover."
---

# Prévia de arquivo

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

A prévia apresenta um arquivo já selecionado ou anexado com ícone ou miniatura, nome, tamanho e botões para baixar e remover. Para escolher e enviar arquivos, use [carregamento de arquivo](/pt-br/smart/forms/file-upload/).

O componente usa [classes de visualização de arquivos](/pt-br/components/content/file-preview/), que também funcionam em marcação estática sem JavaScript.

## Exemplo

:::example {id="smart-components/file-preview/overview" label="Arquivos em uma lista" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## Marcação

Dê ao item um nome de arquivo e tamanho:

```html
<sf-file-preview file-name="Relatório trimestral.pdf" file-size="1,2 MB"></sf-file-preview>
```

`file-name` é o nome visível. Forneça `file-size` como texto formatado (“1,2 MB”). O componente não o calcula. `href` é a URL de download. A área inicial exibe o `icon` (padrão `description`) ou um miniatura.

## Variantes

### Miniatura

`kind`, `mime-type`, `image-url` • [referência](#atributos)

`kind` seleciona o visual principal:

- `auto` exibe um miniatura se `mime-type` começar com `image/` ou se a fonte (`image-url`, em seguida `href`, em seguida o nome do arquivo) terminar com uma extensão de imagem. Caso contrário, exibe um ícone.
- O `image` exibe sempre uma miniatura do `image-url`, recaindo no `href`.
- O `icon` sempre exibe um ícone.

Para uma URL sem extensão, como uma `data:` ou URL de armazenamento, defina explicitamente a `kind="image"`.

:::example {id="smart-components/file-preview/thumbnail" label="Miniatura"}
:::

### Superfície

`surface` • [referência](#atributos)

O `surface` adiciona um fundo para uma linha de arquivo independente.

:::example {id="smart-components/file-preview/surface" label="Superfície"}
:::

### Ações

`download-action`, `remove-action`, `actions` • [referência](#atributos)

Defina `download-action="false"` ou `remove-action="false"` para ocultar um botão. `actions="false"` oculta os dois.

:::example {id="smart-components/file-preview/actions" label="Ações"}
:::

### Compacto

`compact` • [referência](#atributos)

O `compact` exibe apenas o visual principal na altura da linha da lista: uma imagem ou um tile com a extensão do arquivo. Use-o em uma célula de tabela.

:::example {id="smart-components/file-preview/compact" label="Prévia compacta"}
:::

## Estados

### Desativado

`disabled` • [referência](#atributos)

O `disabled` desativa os botões.

:::example {id="smart-components/file-preview/state-disabled" label="Arquivo desativado"}
:::

## Comportamento

### Download e remoção

Ao ativar um botão, dispara um evento bubbling, cancelável `sf-file-preview-download` ou `sf-file-preview-detach`. Em `event.detail`:

| Campo | Conteúdo |
|:---|:---|
| `action` | `download` ou `remove` |
| `value` | Dados do arquivo: `fileName`, `fileSize`, `icon`, `href`, `type`, `mimeType`, `imageUrl`, `target` |

Se o evento de download não for cancelado e o `href` estiver presente, o componente segue a URL. Com `download` (padrão), o navegador salva o arquivo sob `file-name`. Com `download="false"`, ele abre o arquivo em `target` (padrão `_blank`). A remoção é uma solicitação. A aplicação remove a linha após confirmação.

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

O exemplo simula um servidor confirmando a remoção após meio segundo. A linha desaparece apenas então. A página intercepta a solicitação de download e exibe o nome do arquivo.

:::example {id="smart-components/file-preview/remove" label="Remoção após confirmação do servidor" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### Dados do arquivo

`getValue()` retorna os mesmos dados de arquivo que `event.detail.value`.

## Acessibilidade

- Quando uma linha possui botões, trata-se de um grupo (`role="group"`) nomeado pelo nome do arquivo. `aria-label` sobrescreve o nome.
- Os nomes de botão padrão são localizados (`Baixe o arquivo` e 'Remove o arquivo' em inglês). Em uma lista, definir `download-label` e `remove-label` para incluir cada nome de arquivo, como no exemplo.
- O ícone e a miniatura são decorativos. O texto visível indica o nome do arquivo.
- Após remover uma linha, mova o foco para um arquivo vizinho ou para o selecionador de arquivo. O botão removido não pode manter o foco.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `file-name` | string | `File` | — | O nome do arquivo, mostrado como o título da linha e usado como seu nome acessível e como o nome do arquivo do download. |
| `file-size` | string | vazio | — | Forneça um contador de bytes, por exemplo 2457600, para formatação localizada com o formatador de tamanho de arquivo (“2,3 MB”) e uma unidade sonora (“2,3 megabytes”). Uma string pré-formatada, como “12 KB”, será exibida conforme fornecida. |
| `file-date` | string | vazio | — | Data do arquivo, se conhecida pela página. Aceita ISO 8601, uma data como 2026-11-12 ou um timestamp. Exibe após o tipo e o tamanho na língua da página, por exemplo "Nov 12", incluindo o ano se diferente do ano atual (C149 (7)). Vazio omite a data. |
| `icon` | string | `description` | — | O ícone no elemento hospedeiro quando nenhuma imagem estiver exibida (um nome de Material Symbols). Sem definição: o ícone do tipo do arquivo -- a partir do tipo MIME, caso contrário a partir da extensão do nome (PDF, uma planilha, apresentação, arquivação, etc., cada um com sua própria regra; decisão C81), caso contrário a descrição. |
| `href` | string | vazio | — | O endereço do arquivo: o nome é um link para ele (decisão C51; ele baixa na mesma aba, ou abre no alvo quando o download é falso) e a ação de download o recupera. Vazio: o nome é texto e a ação de download não faz nada. |
| `kind` | string | `auto` | `auto`, `icon`, `image` | O que a visualização mostra: um ícone, a imagem em si, ou qualquer que se ajuste ao arquivo. |
| `mime-type` | string | vazio | — | O tipo MIME do arquivo, que ajuda a kind="auto" a indicar uma imagem de outro arquivo. |
| `image-url` | string | vazio | — | Uma imagem para o hospedeiro, para qualquer arquivo (decisão C149 (4)): um thumbail de foto, a primeira página de PDF ou um quadro de vídeo gerado pelo servidor; o componente nunca desenha um PDF por si. Sobre a imagem de um arquivo que não é uma imagem, o tipo aparece em um marcador no canto; um vídeo adiciona o ícone de reprodução e sua duração. Vazio: uma imagem exibe seu próprio href. |
| `duration` | string | vazio | — | Um vídeo de comprimento: segundos (84), desenhado como 1: 24 no distintivo do canto da imagem ao lado do sinal de reprodução, ou texto conforme escrito (decisão C149 (4)). |
| `surface` | booleano | não | — | Desenhar a linha em um preenchimento, como um bloco próprio: o tamanho 3 altura de controle em torno do suporte (56 em uma área de trabalho, 52 em um telefone). |
| `appearance` | string | `row` | `row`, `chip`, `tile` | Aparência (C149 (1)). O padrão reserva `view`, então este eixo é chamado de `appearance`, como com o `inline \| card \| window` no `sf-confirm`. O `row` usa uma visualização de 48 px, um nome de arquivo de duas linhas, tipo · tamanho · data abaixo dele e ações de rastreamento para registros ou listas. O `chip` é um anexo de mensagem alto 48 px, até o `--sf-f8` (288 px), com uma visualização de 32 px, nome de uma linha, tamanho do tipo · e apenas um botão fechado. O `tile` é um cartão de biblioteca de mídia com uma imagem 4:3 acima de um nome de arquivo de uma linha e detalhes ao lado dos botões. O `compact` continua a ser um cartão de célula de mesa. |
| `download` | booleano | sim | — | true (o padrão): a ação de download salva o arquivo sob o nome do arquivo, na mesma aba. false: ele abre o arquivo em vez disso, no alvo -- a mesma aba a menos que um alvo seja dado (C25). |
| `target` | string | vazio | — | Onde um arquivo aberto vai quando o download é falso e onde o link nome vai: vazio (o padrão) é a mesma aba, como C25 pede por um link de arquivo; _blank abre uma nova aba e a ação mostra o sinal de novo tab. |
| `actions` | booleano | sim | — | Mostra os botões de ação no final da linha (descarregar e remover, conforme a ação de download e remover- ação permitir). |
| `download-action` | booleano | sim | — | Mostra a ação de download entre as ações. |
| `remove-action` | booleano | sim | — | Mostre uma ação de remoção que solicita a desconexão por meio do `detach`. O botão de fechar (“Remover &lt;name>”) remove imediatamente um anexo de um rascunho ou campo de formulário. A página oferece Desfazer na notificação (C25). Com o `stored`, um botão de lixeira (“Excluir &lt;name>”) solicita confirmação primeiro (C149 (8)). |
| `stored` | booleano | não | — | Para um arquivo de mídia armazenado, o botão lixeira pede "Excluir &lt;name&gt;?" no inline usando sf-confirm com confirmação destrutiva. Apenas solicitações de confirmação provocam a exclusão (`detach` com `action` definido como `delete`). Caso contrário, um botão de fechar remove o arquivo imediatamente (C149 (8), C25). |
| `disabled` | booleano | não | — | Faz a linha indisponível: as ações não fazem nada e a linha tem o olhar deshabilitado. |
| `state` | string | `ready` | `ready`, `uploading`, `error` | O estado do arquivo segue o núcleo de upload (C81). `ready` exibe o nome do arquivo vinculado com o tamanho abaixo, download e remover. `uploading` exibe o nome do arquivo como texto, uma barra de progresso com porcentagem acompanhante (`value`, ou indeterminada se ausente), e `aria-busy`. O botão remover permanece disponível para cancelamento pelo elemento hospedeiro. O download está oculto. `error` exibe o nome, "Upload falhou" e `error-text` na cor de erro, remover e um botão "Retry" (evento `retry`) com tamanho igual aos botões vizinhos. Abaixo do tamanho do container g2, "Retry" usa um ícone chamado "Tentar novamente: nome do arquivo" com dica de tooltip "Retry" (C260). |
| `value` | número | — | 0 a 100 | Enquanto carregamento: a parte enviada, por cento (0 a 100, apertada), desenhada pela barra e seu por cento. Ausente: a barra corre sem uma partilha. |
| `error-text` | string | vazio | — | Motivo do falha, exibido após “Upload falhou:” em uma linha de erro. |
| `download-label` | string | — | — | Vazia utiliza um rótulo localizado com o nome do arquivo, como “Download Report.pdf.” |
| `remove-label` | string | — | — | Vazio utiliza um rótulo localizado com o nome do arquivo: “Remover Report.pdf” para anexo ou “Excluir Report.pdf” para um arquivo armazenado (C51, C149 (8)). |
| `compact` | booleano | não | — | Apenas o visual principal, tão alto quanto a linha de uma linha de lista: a imagem, ou a extensão do arquivo em um cartão. Para um arquivo em uma célula de tabela. |
| `aria-label` | string | vazio | — | Vazio: o texto da língua da página ("Arquivo" em inglês). |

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
| `getValue()` | objeto | Retornar o valor atual de identidade e apresentação do arquivo. |
| `setOpen()` | objeto | Compatibilidade com o legado com o comando; as ações permanecem viáveis. |
| `toggleOpen()` | objeto | Compatibilidade com o legado com o comando; as ações permanecem viáveis. |
| `onDownload()` | objeto | Registre um ouvinte de eventos de download. |
| `onRemove()` | objeto | Registre um ouvinte de evento remove. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | O usuário ativado Retest em uma linha falhada. O aplicativo carrega o arquivo novamente e define seu estado. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-file-preview>`, contrato `smart.file-preview`, versão `1.6.1` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de blocos ocupa o espaço do componente. O servidor define o `data-sf-skeleton="block"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como um grupo. Forneça uma etiqueta ou `aria-label`. Teclado: `Tab`, `Enter`, `Space`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-preview` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-preview` |

## Veja também

- [Prévia de arquivo baseada em classes](/pt-br/components/content/file-preview/) — a mesma linha de arquivo em HTML estático.
- [Envio de arquivos](/pt-br/smart/forms/file-upload/) — selecione e carregue arquivos.
