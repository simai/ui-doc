---
title: "Download de arquivo"
description: "Ofereça um arquivo para download e mostre o nome e o tamanho dele."
profile: reference
---

# Download de arquivo

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

O componente apresenta o arquivo como uma ação de download, com ícone, nome e tamanho na mesma linha. Use-o para anexos, relatórios e documentos que o leitor pode salvar.

## Exemplo

:::example {id="components/download-file/overview" label="Link para o arquivo"}
:::

## Marcação

A estrutura é `a.sf-download-file` → `sf-download-file__body` → `sf-download-file__main`, com o ícone `sf-download-file__icon` e o texto `sf-download-file__text`. O texto contém o nome `sf-download-file__name` e a linha `sf-download-file__meta` com o tipo `sf-download-file__type` e o tamanho `sf-download-file__size`.

- O tipo e o tamanho em `sf-download-file__meta` ficam visíveis, mas ocultos para leitores de tela (`aria-hidden="true"`). O leitor encontra a versão por extenso em `sf-download-file__said` dentro do nome, por exemplo, “, PDF, 2,4 megabytes”.
- Para um arquivo pronto, use um link `<a>` com um `href` válido. `download` define o nome do arquivo ao salvá-lo.
- Se o arquivo ainda precisar ser preparado e não tiver endereço, use `<button type="button">`. O script emite um evento e a aplicação inicia a preparação (consulte “JavaScript”). Quando o endereço já existe, mantenha o link.
- Informe o tamanho do arquivo na marcação. Se `sf-download-file__size` estiver vazio, o script consulta `content-length` por meio de uma requisição `HEAD` ao endereço `href`. Para um arquivo em outro domínio, isso depende da configuração de CORS nesse domínio.
- O ícone é decorativo e recebe `aria-hidden="true"`.
- A classe `DownloadFile` monta toda a linha e inclui os textos para leitores de tela (consulte “JavaScript”).

## Variantes

### Tamanho

Os tamanhos `1/3`, `1/2`, `1`, `2` e `3` ajustam juntos o espaçamento interno, o texto, o ícone e as distâncias entre eles. Cada variante tem a altura de um botão do mesmo tamanho: 28, 32, 40, 48 ou 56 px em telas largas. Sem uma classe explícita, o padrão é `1`. Escolha a escala conforme o texto ao redor: `1/2` para uma lista compacta de anexos, `1` ou `2` para um cartão de documento.

:::example {id="components/download-file/sizes" label="Tamanhos da linha de download"}
:::

### Largura

A linha ocupa a largura necessária para o texto, limitada à do contêiner. `sf-download-file--full-width` faz com que preencha toda a largura disponível. O nome quebra nos espaços em vez de ser cortado. Quando não couberem na linha, o tipo e o tamanho passam para baixo do nome. Em celulares, ficam sempre abaixo.

:::example {id="components/download-file/width" label="Largura da linha"}
:::

O [componente inteligente](/pt-br/smart/actions/download-file/) oferece preparação do arquivo com indicador circular de progresso, erro com a ação “Tentar novamente” e acesso ao arquivo pronto junto ao botão.

## Estados

Ao passar o ponteiro ou pressionar o controle, o componente muda a cor do fundo e da borda.

### Desativado

Desabilite um botão com o atributo nativo `disabled`. Em um link, remova `href` e aplique `disabled` e `aria-disabled="true"`. A linha fica cinza e não responde à ativação. Esse estado deve funcionar antes mesmo de o script carregar. Remova sempre o `href` de um link desabilitado.

:::example {id="components/download-file/disabled" label="Desativado"}
:::

### Foco

Ao navegar com Tab, `:focus-visible` exibe o contorno de foco da linha. O exemplo usa a classe `focus-visible`, que o CSS trata como `:focus-visible`.

:::example {id="components/download-file/state-focus" label="Linha de download em foco"}
:::

## Acessibilidade

- O nome visível do arquivo fornece o nome acessível. Se não bastar, use `aria-label` para indicar nome e formato, por exemplo, “Baixar relatório, PDF, 2,4 MB”.
- Mantenha os elementos nativos: Enter aciona um link; Enter ou a barra de espaço aciona um botão.
- Um link sem `href` sai da ordem de Tab. Se o arquivo estiver indisponível, explique o motivo em um texto ao lado.
- Quando um botão iniciar a preparação de um arquivo, informe o andamento e o resultado em uma região de status (`role="status"`).
- O alinhamento do texto acompanha a direção da escrita.

## JavaScript

O script inicializa os elementos `.sf-download-file` presentes ao carregar a página. Use `SF.DownloadFile.bind(element)` para a marcação inserida depois, `SF.DownloadFile.unbind(element)` para desconectar uma linha e `SF.DownloadFile.initAll(root)` para inicializar as linhas dentro de `root` (por padrão, o documento inteiro). A ativação dispara o evento `sf-download-file:click`, que se propaga e inclui `detail`:

| Campo | Valor |
|:---|:---|
| `href` | Endereço do arquivo ou string vazia. |
| `fileName` | Valor de `download`, seguido de `data-file-name` se o primeiro estiver ausente. Na ausência de ambos, usa o texto do nome. |
| `download` | Indica se `download` ou `data-download="true"` está presente. |

Em um link, o evento não impede a navegação. Se houver um endereço em `href` no botão, o script inicia o download. Sem endereço, o botão apenas emite o evento, e a aplicação prepara o arquivo. Uma linha desabilitada não emite o evento.

:::example {id="components/download-file/action" label="Botão que pede ao aplicativo para preparar um arquivo"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('Arquivo solicitado', event.detail.fileName);
});
```

O componente registra a classe `DownloadFile`, que monta a linha usando `fileName`, `fileSize`, `fileType` (tipo visível e para o leitor de tela: `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target` e `fullWidth` (largura total). A classe cria um link quando há endereço e um botão quando não há endereço ou quando o controle está desabilitado. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('DownloadFile', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: 'Relatório_do_3º_trimestre.pdf', fileType: 'PDF', fileSize: '2,4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-download-file` |
| Partes | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| Modificadores | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| Tamanhos | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

O [componente inteligente](/pt-br/smart/actions/download-file/) controla os estados de preparação e erro. Ele aplica `--preparing`, `--offer`, `--ready`, `--error`, `--retry-icon` e `--narrow` e cria as partes `__ring`, `__spinner`, `__stack`, `__status`, `__reason`, `__tip`, `__live` e `__end`. Não é preciso incluí-las manualmente.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis. Mudanças de nome ou remoções exigem aviso prévio no histórico de alterações, assim como nos atributos. Por padrão, o Framework não as define. Configure-as em `.sf-download-file` ou em um ancestral para alterar a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-file-download-background-color` | Fundo do cartão em repouso. Os estados de ponteiro, pressionamento e desabilitado têm preenchimentos próprios. | `transparent` |
| `--sf-file-download-border-color` | Borda do cartão em repouso. Os estados de ponteiro e desabilitado têm bordas próprias. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | Raio dos cantos do cartão. | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | Distância entre o conteúdo e a borda: usa a escala de altura e o espaçamento lateral do botão, descontada a borda. Assim, o cartão tem a mesma altura que um botão do mesmo tamanho. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`, conforme o tamanho |
| `--sf-file-download-gap` | Distância do ícone ao nome e do nome ao tamanho do arquivo. Equivale ao espaçamento do rótulo de um botão do mesmo tamanho. | `var(--sf-ui-1--text-space-x)`, conforme o tamanho |
| `--sf-file-download-icon-size` | Tamanho do ícone de download. Corresponde ao ícone de um botão do mesmo tamanho (altura do texto). | `var(--sf-text-height-1)`, conforme o tamanho |
| `--sf-file-download-icon-color` | Cor do ícone de download. O estado desabilitado tem uma cor própria. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### Funcionamento interno

Estas variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de `.sf-download-file`. Quando não há valor padrão, apenas os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## Veja também

- [Pré-visualização de arquivos](/pt-br/components/content/file-preview/)
- [Componente inteligente de download de arquivo](/pt-br/smart/actions/download-file/)
