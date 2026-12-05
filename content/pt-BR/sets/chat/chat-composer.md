---
title: "Campo de mensagem"
description: "Escreva perguntas, anexe arquivos e acompanhe a contagem de caracteres e o estado do envio."
---

# Campo de mensagem

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

O campo de mensagem permite digitar perguntas e anexar arquivos. O campo de texto cresce até oito linhas. Pressione Enter para enviar ou Shift+Enter para inserir uma quebra de linha. O componente valida os arquivos e informa a seleção. O aplicativo envia os arquivos e decide quais aceitar. Use este campo para montar um chat personalizado. A janela de chat já o inclui.

**Componente do conjunto `chat`.** O componente é distribuído em [SIMAI Chat](/pt-br/sets/chat/) (`simai/ui-chat`, pacote npm `@simai-studio/chat`), sob a licença [Pro](/pt-br/sets/licence/). O exemplo e a referência desta página usam a versão do conjunto carregada pelo site. O selo indica a versão do componente nessa distribuição. Consulte [Chat](/pt-br/sets/chat/#versão-do-conjunto) para ver as versões dos demais componentes.

## Exemplo

:::example {id="smart-components/chat-composer/overview" label="Campo de mensagem vazio com anexos"}
:::

## Marcação

Na marcação, há uma tag com limites: `maxlength`, `attachments`, `accept`, `max-files` e `max-bytes`. O texto e os chips são transmitidos através das propriedades da aplicação.

- `placeholder` — um guia em um campo vazio, `maxlength` — limite de comprimento.
- `attachments` permite arquivos, `accept` lista as extensões separadas por vírgula, `max-files` e `max-bytes` limita o número e o tamanho.
- `value` — texto de campo: o atributo define o valor inicial, a leitura e a escrita dele, como se o texto tivesse sido digitado.
- `files` detém fichas de arquivo: `[{id, localId, name, bytes, progress, error}]`. Durante o upload `progress` varia de 0 a 1. `error` dá a razão de rejeição do servidor.

## Variações

### Arquivos

Adicione arquivos com o botão, arrastando ou colando. O compositor verifica as extensões contra `accept`, tamanhos contra `max-bytes` e a contagem contra `max-files`, contabilizando os arquivos já adicionados. Ele lista rejeições abaixo do campo e inclui arquivos aceitos no `attach`. Cada chip mostra o nome do arquivo, tamanho, progresso de upload, uma segunda linha para qualquer erro do servidor e um botão Remover arquivo.

:::example {id="smart-components/chat-composer/files" label="Arquivos prontos, em envio e recusados"}
:::

## Estados

### Aguardando resposta

Enquanto aguarda a resposta, `busy` transforma ”Enviar” em ”Parar de Esperar”: ao pressionar ”Enter” com o texto, nada é enviado, e a dica abaixo do campo explica o motivo. ”Parar de Esperar” retorna o foco para o campo.

:::example {id="smart-components/chat-composer/busy" label="Resposta em andamento"}
:::

### Não se pode escrever.

O `disabled` desativa a entrada, por exemplo, enquanto aguarda o consentimento. O envio também está inativo quando o campo está vazio, enquanto um anexo está sendo carregado ou quando o texto excede o `maxlength`.

:::example {id="smart-components/chat-composer/disabled" label="Campo de mensagem desativado"}
:::

## Quando usar

### Como carregar o conjunto

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### Envio e limpeza

O campo não carrega nada e não se limpa sozinho após o envio: a aplicação exibe `clear()` ao receber a mensagem. A ação `setFiles(files)` faz o mesmo que a propriedade `files`.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: 'Contrato.pdf', bytes: 48213}];
```

Na demonstração, a aplicação envia a mensagem após uma breve pausa, exibe-a sobre o campo e chama `clear()`; também carrega e retorna os arquivos anexados através dos chips.

:::example {id="smart-components/chat-composer/send" label="Enviar a mensagem e limpar o campo" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### Contador de caracteres

Após atingir 80% do `maxlength`, um contador de caracteres aparece abaixo do campo; quando ultrapassa o limite, a área e o contador ficam vermelhos, e a ação é desativada.

### Aparência

Variáveis abertas: `--sf-chat-composer-background-color`, `--sf-chat-composer-border-color`, `--sf-chat-composer-hint-color` e `--sf-chat-composer-height`. Os chips de arquivos são representados pelas classes da família `sf-chat-attachment…`.

## Acessibilidade

- A raiz é `form`; o campo tem o nome ”Contador de Caracteres” e descreve seu contador de caracteres. A área viva indica um limite, e não cada tecla pressionada.
- Recusa em relação aos arquivos e recusa do servidor no chip – `role="alert"`; dica ao lado do campo – área amigável e viva.
- O círculo de foco define a área de interação, visível apenas no teclado. Na tela tátil, os botões têm 44px de tamanho, e a indicação de ”Enter” está oculta.
- A entrada dentro do conjunto de hieróglifos (IME) não é enviada.

## Referência da API

Esta referência vem do manifesto componente do pacote `chat` no lançamento `chat-1b76c55e12c8`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-composer>` |
| Finalidade | Um campo para compor perguntas e adicionar anexos. Enter envia e Shift+Enter insere uma quebra de linha. A composição do IME continua ininterrupta. Enquanto aguarda uma resposta, o botão de envio torna-se Parar de esperar. O compositor relata arquivos para a aplicação, que os carrega e retorna seus chips via `files`. |
| Contrato | `smart.chat-composer`, versão `1.3.1` |
| Distribuição | Pacote `chat` ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |

### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `placeholder` — `string`. O vazio assume a palavra: ”Pergunte algo”.
- `maxlength` — `integer`, por padrão `4000`, valores: a partir de 1. `bootstrap.limits.message_chars`.
- `max-files` — `integer`, por padrão `5`, valores: de 1.
- `max-bytes` — `integer`, por padrão `0`, valores: de 0.0 – o tamanho não é verificado.
- `accept` — `string`, por padrão, vazio. Extensões separadas por vírgula, por exemplo, `.pdf,.docx`.
- `attachments` — `boolean`, por padrão `false`. É possível adicionar arquivos.
- `busy` — `boolean`, por padrão `false`. Aguardando resposta: ”Enviar” se torna ”Parar de aguardar”.
- `queue` — `boolean`, por padrão `false`. Enquanto a resposta é enviada, a mensagem permanece no texto: a aplicação a mantém até que a resposta seja completa. Mensagens com arquivos aguardam, como antes.
- `disabled` — `boolean`, por padrão, `false`. Não é permitido escrever, por exemplo, até que haja concordância.
- `no-stop` — `boolean`, por padrão `false`. Enquanto o processo está em andamento, não há botão de parada: para uma aplicação onde a parada ocorre em outro lugar.
- `value` — `string`, por padrão, está vazio. O texto no campo é (”rascunho”). A inserção nele equivale a digitar: campo cresce abaixo dele. O atributo define o primeiro texto, a propriedade lê o campo.
- `files` — `array` de `object`. Padrão: `[]`. Chips na representação da aplicação. Forneça-os através da propriedade, o `set-files` ação, ou a JSON ilha.

### Métodos

- `setFiles(args: object)` — retorna `object`. Os chips, como propriedade `files` (ação `set-files`).
- `clear()` — retorna `object`. Limpa o campo e exibe um aviso (ação `clear`).
- `focus(options?: object)` — retorna `null`. Redireciona o foco para o campo (foco do elemento básico, enviado para o campo).

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-chat-composer-submit` — `detail`: `{ text: string, attachmentIds: array }`. Envio: texto sem espaços em branco excessivos e arquivos prontos. Enquanto a resposta está a chegar – apenas a fila e apenas a mensagem do texto. A anulação do evento preserva a notificação.
- `sf-chat-composer-stop` — sem dados adicionais. O usuário selecionou Parar de esperar.
- `sf-chat-composer-attach` — `detail`: `{ files: array, rejected: array }`. Os arquivos podem ser adicionados através de um botão, arrastando ou inserção. Os arquivos rejeitados são listados por tipo, tamanho ou quantidade, com a respectiva razão.
- `sf-chat-composer-detach` — `detail`: `{ id: any, name?: string }`. Clicamos em ”Remover arquivo” no chip.
- `sf-chat-composer-retry` — `detail`: `{ id: any, name?: string }`. Ao tentar novamente em um chip que não inicializou, foi clicado ”Repetir”: a aplicação envia o arquivo novamente (`id` — `id` do chip, evitando que ele `localId`).

### Acessibilidade

- Função: forma (`form`)
- Nome acessível: fornecido pelo componente.
- Teclas: `Enter`, `Shift+Enter`, `Tab`.
- Foco: O campo é identificado e descrito por um contador de caracteres, que aparece após 80% do limite; uma mensagem breve é exibida apenas ao ultrapassar o limite. Um arquivo rejeitado exibe um alerta. Digite (Enter) para indicar que está aguardando a resposta, explicando por que nada foi enviado, e com a opção ”queue”, indicando que a mensagem será enviada após a resposta. ”Não esperar” retorna o foco para o campo.

### Marcação mínima

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### Origem

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## Veja também

- [Mensagem do chat](/pt-br/sets/chat/chat-message/) — Uma única mensagem do feed.
- [Janela de conversa](/pt-br/sets/chat/chat-window/) — A janela completa usando um porta aplicação.
- [Feed](/pt-br/smart/content/list-feed/) - O feed que contém a mensagem.
