---
title: "Envio de arquivos"
description: "Permita escolher ou arrastar arquivos e exiba a lista, o progresso do envio e os erros de transferência."
---

# Envio de arquivos

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

A pessoa pode selecionar arquivos na janela do sistema ou arrastá-los até o campo. A lista mostra os arquivos escolhidos, o progresso e o estado de cada transferência. A aplicação valida e envia os arquivos.

O mesmo nos classes — [Envio de arquivos](/pt-br/components/forms/file-upload/): `<sf-file-upload>` reúne sua marcação a partir dos atributos.

## Exemplo

:::example {id="smart-components/file-upload/overview" label="Resultado" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## Marcação

A zona precisa de um nome acessível que nomeie a ação:

```html
<sf-file-upload aria-label="Escolher documentos"></sf-file-upload>
```

O texto do convite não é fornecido, portanto, `aria-label` deve ser sempre indicado. Sem atributos textuais, o componente exibe o convite na língua da página.

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` escolhe o nível da escala de dimensões: `1/2`, `1` ou `2`. A zona e as linhas de arquivos mudam juntas.

:::example {id="components/file-upload/smart-sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Elementos da área

`link-text`, `text`, `supporting-text` • [Referência](#atributos)

`link-text` — palavras da ligação na área («Escolha um arquivo»), `text` — palavras **após** a ligação na mesma linha («ou arraste-o para aqui»). `text` — não todo o convite e não substitui. `link-text`: o valor definido em vez da frase inteira, ele ficará ao lado das palavras da ligação. `supporting-text` — linha abaixo do convite; sem ela, o componente exibe `formats`, e sem `formats`, reúne a lista de `accept`. Se nenhum dos dois for definido, as linhas com formatação não serão exibidas: quais arquivos o campo aceita, o componente não sabe. `icon` altera o ícone da área; o valor neutro padrão é `upload_file`.

:::example {id="smart-components/file-upload/composition" label="Elementos da área"}
:::

### Um ou mais arquivos

`accept`, `multiple` • [Referência](#atributos)

O atributo `accept` filtra os tipos de arquivo no seletor do sistema e ao arrastar arquivos. O evento `sf-file-upload-rejected` informa quais foram recusados. Valide também o tamanho e o conteúdo no aplicativo e no servidor. Com `multiple`, cada seleção acrescenta arquivos à lista e ignora duplicatas. No modo de arquivo único, um novo arquivo aceito substitui o anterior.

:::example {id="components/file-upload/smart-selection" label="PDF e Word"}
:::

### Restrições

`max-files`, `max-size`, `max-total-size`, `required` • [Referência](#atributos)

`max-files` limita a quantidade de arquivos. `max-size` limita o tamanho de um arquivo e `max-total-size`, o tamanho de todos juntos, em bytes. `0` desativa o limite. Um arquivo recusado não entra na lista, e o motivo aparece abaixo do campo. `required` exige um arquivo para o envio, com “Adicione um arquivo” ou, com `multiple`, “Adicione pelo menos um arquivo”. Informe os limites na descrição para que a pessoa os conheça antes de escolher.

:::example {id="smart-components/file-upload/limits" label="Até três arquivos de 5 MB cada" log="sf-file-upload-rejected" log_open=false}
:::

### Aparência

`root-class` adiciona à zona de utilidades SIMAI Framework — superfície, margens, raio — sem seus estilos.

:::example {id="components/file-upload/smart-customization" label="Aparência"}
:::

## Estados

O estado de cada arquivo na lista é definido pelo aplicativo através do campo `state` do elemento por meio de `setItems()`.

### Transferência

`state: 'process'` exibe a barra de progresso; `progress` de 0 até 100 é exibido conforme definido.

:::example {id="smart-components/file-upload/state-process" label="Arquivo em transferência"}
:::

### Enviado

`state: 'done'` exibe a marcação de prontidão.

:::example {id="smart-components/file-upload/state-done" label="Arquivo enviado"}
:::

### Erro

`state: 'error'` exibe a causa de forma separada, em cor de erro — «Não carregou: …» do `errorMessage` — e um botão «Repetir» com o nome do arquivo.

:::example {id="smart-components/file-upload/state-error" label="Arquivo com erro de transferência"}
:::

### Desabilitada

`disabled` • [Referência](#atributos)

`disabled` desativa o selecionamento e arraste, remove a área da ordem `Tab` e desativa os botões nas linhas; a lista é mantida.

:::example {id="components/file-upload/smart-disabled" label="Área desabilitada"}
:::

## Comportamento

### Transferência e estados dos arquivos

A escolha do usuário envia um evento `sf-file-upload-attach` com `event.detail.files` — um array de elementos da lista — e `event.detail.source`: `input` para a janela sistema, `drop` para arrastar. Em cada elemento, o campo `file` — o objeto selecionado `File`, `name` e `fileSize` — rótulo da linha, `progress` de 0 a 100 e `state`: `process`, `done` ou `error`. O `getItems()` retorna a lista atual. O evento nativo `change` surge apenas ao selecionar na janela sistema, por isso inscreva-se em `sf-file-upload-attach` para ambos os caminhos.

O fluxo de transmissão do aplicativo exibe através de `setItems()`: para erro defina `state: 'error'` e a causa em `errorMessage`. O envio do arquivo para `done` envia `sf-file-upload-completed`, em `error` — `sf-file-upload-failed`; quando no estado `done`, todos os arquivos, chega em `sf-file-upload-finished`. Os eventos são considerados com base na diferença em relação à lista anterior, por isso envie em `setItems()` os novos objetos, e não os antigos modificados.

:::example {id="components/file-upload/smart-states" label="Três arquivos em transferência"}
:::

### Item da lista

Elemento da lista — um objeto comum. `getItems()` retorna esses objetos, `setItems()` os recebe, e cada evento transmite o elemento para `event.detail.item` juntamente com seu `index` e todo o lista `items`. A partir da escolha do usuário, o componente reúne automaticamente os elementos dessa forma e os armazena em cada objeto `File`.

| Chave | Valor |
| :--- | :--- |
| `id` | Identificador permanente do elemento entre chamadas `setItems()`: por meio dele, a mudança de estado se torna eventos `sf-file-upload-failed`, `sf-file-upload-completed` e `sf-file-upload-finished`. Para o arquivo selecionado, isso é `<nome>-<tamanho>-<lastModified>`. Sem `id`, o elemento é identificado pelo arquivo ou pelo nome e pela posição. |
| `name` (ou `fileName`) | Nome do arquivo na linha. Sem os dois exibidos, `File`. |
| `fileSize` (ou `sizeText`) | Texto pronto para o tamanho, por exemplo, “348 KB”, quando o item não fornece `File` nem `size` em bytes. Quando há bytes em `File` ou `size`, o componente formata o valor segundo o idioma e as unidades da página. |
| `progress` | De 0 até 100: a fração é mantida, o valor fora dos limites é empurrado para os bordos. `null` — a parte ainda é desconhecida, a barra avança sem número. 100 não transforma o elemento em `done`. |
| `state` (ou `status`) | `ready` indica um arquivo escolhido, ainda sem transferência ou barra de progresso. `process` mostra a barra, `done` indica conclusão e `error` informa o erro com um botão para tentar novamente. Escolher ou arrastar coloca os arquivos em `ready`. A aplicação ou `uploader` os coloca em `process`. |
| `errorMessage` (ou `error`) | Por que o arquivo no `error` não sumiu: linha própria com cor de erro, «Não foi carregado: …». |
| `retryText` | Rótulo do botão de repetição na linha nos classes; Smart-linha escreve "Repetir" com o nome do arquivo. |
| `icon` | Ícone da linha para classes. Smart-linha obtém o ícone do tipo de arquivo do `sf-file-preview`. |
| `imageUrl` | Imagem da linha para qualquer arquivo: miniatura, quadro do vídeo, página PDF.. A foto escolhida exibe-se e também sem ela. |
| `stored` | `true` — o arquivo já foi salvo: a remoção o apaga, a lixeira "Excluir" com o nome do arquivo pergunta primeiro. |
| `href` | Endereço do arquivo enviado (`done`): o nome se torna um link, a linha oferece baixar. |
| `file` | O próprio objeto `File` para transmissão pelo aplicativo. O componente não o lê. |

Defina `state` e `progress` explicitamente em cada elemento que você passar para `setItems()`. A transmissão, o progresso e a verificação no servidor permanecem com o aplicativo: ele altera `progress` e `state` através de `setItems()` durante a transmissão.

### Remoção e nova tentativa

Os botões na linha do arquivo removem o arquivo da lista e repetem a transmissão com erro. O componente envia `sf-file-upload-detach` e `sf-file-upload-retry` com `detail.item`, `detail.index` e `detail.items`, e o repetir devolve o arquivo para o estado `process` com progresso nulo. O próprio pedido cancela e repete o aplicativo. `removeItem({index})` e `clear()` removem os arquivos da lista do código sem eventos.

### Assinatura antes do registro do elemento

`onFileAdd()` e outros métodos `on…()` estão disponíveis quando o carregador registrou o elemento. No `<sf-file-upload>`, que ainda não foi registrado, a chamada falha com erro `… is not a function`. Dois métodos funcionam sempre:

```js
// 1. O evento se propaga a partir do elemento e não exige chamar um método.
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. Aguarde o registro para chamar os métodos.
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached` é disparado para cada arquivo adicionado. `sf-file-upload-attach` ocorre uma vez para a seleção inteira. Os métodos correspondem aos eventos `sf-file-upload-attached`, `sf-file-upload-failed`, `sf-file-upload-completed`, `sf-file-upload-detach`, `sf-file-upload-retry` e `sf-file-upload-finished`.

### Envio dos arquivos

Um campo com `name` adiciona ao `FormData` do formulário uma entrada por arquivo com esse nome: um objeto `File` para um arquivo local ou um identificador para um arquivo já salvo. Campos desabilitados ou sem nome não geram entradas. Para enviar os arquivos assim que forem selecionados, forneça uma função `uploader`. O exemplo espera uma resposta JSON com o campo `id`.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('O servidor recusou o arquivo');
  const {id} = await response.json();
  return {value: id};
};
```

### Importação no navegador sem servidor

Os arquivos são salvos em IndexedDB, e o componente indica que ocorreu: seleção, verificação, salvamento e repetição após erro.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → item

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // atualiza a barra de progresso
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('O arquivo excede 5 MB');
    await put(item.id, item.file); // grava no IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

A causa do `errorMessage` está em uma linha com o nome do arquivo, e o botão de repetição indica o arquivo: a pessoa lê por que não deu certo e clica em «Repetir» para enviar o mesmo arquivo novamente.

No exemplo da documentação, não há IndexedDB, portanto, `put()` mantém os arquivos na memória; o restante é como no código acima. Ative "Armazenamento cheio", escolha o arquivo, desative o interruptor e clique em "Repetir".

:::example {id="smart-components/file-upload/browser-import" label="Importação sem servidor" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## Acessibilidade

- Zona — botão com uma única parada. Os códigos `Tab`; `Enter` ou `Space` abrem a janela de sistema de seleção. Defina o `aria-label`, que indica a ação, por exemplo «Escolher documentos»: o texto do convite não fornece o nome.
- Botões de exclusão e repetição nas linhas — são botões comuns com seus nomes acessíveis; para o componente inacessível, eles estão desativados.
- Arrastar é apenas um dos métodos: a mesma opção está disponível com teclado através da janela do sistema.
- Informe sobre a conclusão da transmissão por texto, por exemplo, na área com `aria-live` — a mudança de ícone na linha não é informada.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `name` | texto | vazio | — | Nome no formulário, pelo qual os arquivos são enviados: conforme a gravação no arquivo — File do selecionado, salvo id (value) enviado. |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho na escala dos campos, como sf-input (`1/3`, `1/2`, `1`, `2`, `3`). O texto da área segue o tamanho escolhido, e os espaçamentos seguem a escala. O rótulo, o botão de ajuda e as mensagens de rejeição ficam um nível abaixo. As linhas dos arquivos mantêm os três tamanhos da família: `1/2` para `1/3` e `2` para `3`. |
| `label` | texto | vazio | — | Rótulo visível acima da área, cor do texto uma degradação abaixo do texto da área, como em qualquer campo (C153 (1)); ela nomeia a área se a página não fornecer `aria-label`. A partir de `required`, o rótulo adquire a cor «*». Vazio — não há linhas de rótulo. |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): na linha abaixo do texto da área, como um rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio ou sem sublinhada — o sinal não existe. |
| `icon` | texto | `upload_file` | — | — |
| `link-text` | texto | — | — | Vazio — texto da página (em inglês «Click to upload»). |
| `text` | texto | — | — | — |
| `formats` | texto | vazio | — | String de formatos ativo. Se não especificado, exibido a partir do `accept`; vazio, se nem um nem outro especificado: o componente não menciona formatos que não pode conhecer. |
| `supporting-text` | texto | vazio | — | Linha auxiliar; por padrão é obtida do formats. |
| `accept` | texto | vazio | — | — |
| `multiple` | booleano | não | — | — |
| `max-size` | número | `0` | — | Tamanho máximo do arquivo em bytes; 0 — sem limite. Arquivos maiores não serão adicionados, detalhes nesse caso estão na área (causa size). |
| `min-size` | número | `0` | — | Tamanho mínimo do arquivo em bytes. Zero desativa esse limite (motivo min-size). Um arquivo vazio sempre é recusado com o motivo empty. |
| `max-files` | número | `0` | — | Quantos arquivos a área para vários arquivos pode conter no máximo; 0 — sem limite (causa count). A área para um único arquivo armazena um e substitui ele. |
| `max-total-size` | número | `0` | — | Todos os arquivos da lista juntos em bytes; 0 — sem limite (causa total). |
| `disabled` | booleano | não | — | — |
| `required` | booleano | não | — | Impede o envio sem arquivo. value-missing informa “Adicione um arquivo” ou, com multiple, “Adicione pelo menos um arquivo”. O navegador indica a área correspondente. |
| `invalid` | booleano | não | — | Estado exibido do erro: borda tracejada da área de arrastre, com cor de erro. |
| `error-message` | texto | vazio | — | Texto abaixo do elemento, enquanto ele está no estado de erro, com cor de erro: o que está errado, conforme indicado por todos os campos do grupo ( `sf-input`, `sf-input-choice`); descreve o elemento de controle nativo. Sem `invalid` nada é exibido. |
| `aria-label` | texto | vazio | — | — |
| `items` | lista | `[]` | — | Arquivos e sua carga: a escolha ou arrastre coloca cada arquivo no ready (escolhido, não enviado); o aplicativo ou o carregador transfere-o para o process com progress 0–100, em seguida, para o done ou error.. Cada registro no process — fluxo. |
| `uploader` | objeto | `null` | — | Transmissão de arquivo pela página, propriedade: async-função (file, {signal, onProgress, item}), responsável pelo valor armazenado ({value, href} ou id). Com ela, o componente envia cada arquivo da lista (ready ou repetido) e mantém a linha: process com parcela de onProgress(done, total), done com valor, error com mensagem e causa da erro lançado. «Excluir» interrompe a transmissão por meio de signal.. Sem ela, o aplicativo mantém as linhas por meio de items e responde a retry. |
| `value` | lista | `[]` | — | Arquivos recebidos pelo formulário no formato sf-input-image. Um arquivo local enviado com o formulário usa {label, mime, size, file}. Um arquivo já armazenado usa {value, label, mime, size, href} e aparece como concluído. O atributo aceita uma lista JSON ou endereços separados por vírgulas. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `removeItem(args: object)` | objeto | Remove o item com este índice da lista; se o índice estiver fora da lista, nada é feito. Retorna o rótulo. |
| `clear()` | objeto | Limpa a lista. Retorna o rótulo. |
| `getItems()` | lista: objeto | Arquivos da lista no formato de objetos de itens. |
| `setItems(items: array)` | objeto | Substitui a lista por itens com name, fileSize, state, progress e errorMessage. Retorna o elemento. |
| `setState(state: object)` | objeto | Aplica size, icon, linkText, text, formats, supportingText, accept, multiple, disabled e items em uma única chamada. Retorna o elemento. |
| `onFileAdd(handler: function, options?: object)` | objeto | Registra um ouvinte de sf-file-upload-attached. O tratador recebe o evento. Retorna o elemento. |
| `onFileError(handler: function, options?: object)` | objeto | Registra um ouvinte de sf-file-upload-failed. O tratador recebe o evento. Retorna o elemento. |
| `onFileComplete(handler: function, options?: object)` | objeto | Registra um ouvinte de sf-file-upload-completed. O tratador recebe o evento. Retorna o elemento. |
| `onFileRemove(handler: function, options?: object)` | objeto | Registra um ouvinte de sf-file-upload-detach. O tratador recebe o evento. Retorna o elemento. |
| `onFileRetry(handler: function, options?: object)` | objeto | Registra um ouvinte de sf-file-upload-retry. O tratador recebe o evento. Retorna o elemento. |
| `onComplete(handler: function, options?: object)` | objeto | Registra um ouvinte de sf-file-upload-finished. O tratador recebe o evento. Retorna o elemento. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `{ files: array, source: "input" \| "drop" }` | Arquivos selecionados — através da janela de seleção ou arrastando (neste caso, no `detail` há o `files` e o `source: 'drop'`); o formulário detecta os dois casos. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | Arquivos selecionados para upload. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | O arquivo foi adicionado à lista. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | O arquivo foi removido da lista. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Informa os arquivos recusados ao selecionar ou arrastar. Cada um contém o motivo e a mensagem exibida abaixo da área: tipo ausente em accept, segundo arquivo em um campo de arquivo único ou arquivo que já consta na lista. O nome anterior sf-file-upload:reject envia o mesmo detail até 2026-12-01. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | Nova tentativa após erro. A linha volta a indicar transferência e progress fica null até haver uma fração conhecida. O carregador reenvia o arquivo. Se não houver carregador, a página trata o evento. O nome anterior sf-file-upload:retry envia o mesmo detail até 2026-12-01. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | A gravação foi movida para process — selecionada, arrastada ou enviada novamente: começou o seu fluxo de carregamento. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | O aplicativo deslocou o progresso do registro, enquanto ele estiver em process: `{id, done, total}` com total 100. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | Arquivo carregado. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | O arquivo não foi carregado. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | A gravação foi removida, estando em process — foi removida por uma pessoa ou aplicação: o fluxo dela acabou, não sendo concluído. |
| `sf-file-upload-finished` | `{ items: array }` | Todos os arquivos foram processados. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-file-upload>`, contrato `smart.file-upload`, versão `1.6.5` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | É lido como um botão; recomendável a presença de uma submissão ou `aria-label`; com teclado: `Tab`, `Enter`, `Espaço`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-upload` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-upload` |

## Veja também

- [Campo de imagem](/pt-br/smart/forms/image-field/) — uma imagem com miniatura.
- [Envio de arquivos](/pt-br/components/forms/file-upload/) — a mesma área na marcação estática.
- Exemplos de uso: [“Conseguir o arquivo com progresso”](/pt-br/recipes/progress/file-upload-progress/)
