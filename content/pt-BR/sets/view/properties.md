---
title: "Ficha do registro"
description: "Consulte e edite os campos de um objeto por seção e área. A aplicação salva de uma vez as alterações da área usando a revisão correspondente."
---

# Ficha do registro

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.2]{variant=outline scheme=on-surface size=1/2}

A ficha reúne os dados de um único objeto, como pedido, produto, perfil ou configurações do site. Os campos são agrupados em áreas, e as áreas, em seções. A pessoa lê a ficha e altera uma área de cada vez; a aplicação salva os dados da área em uma única operação. Para mostrar vários registros, use [Representação de dados](/pt-br/sets/view/table/).

**Componente do conjunto `view`.** O componente é distribuído em [SIMAI View](/pt-br/sets/view/) (`simai/ui-view`, pacote npm `@simai-studio/view`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Visualizações de dados](/pt-br/sets/view/#versão-do-conjunto) para ver as versões dos componentes.

## Exemplo

:::example {id="smart-components/property-view/overview" label="Ficha da solução"}
:::

## Quando usar

### Como carregar um conjunto

Do conjunto `view`, um elemento adiciona uma linha no script do núcleo `data-sf-sets="view"` (ver [Como carregar um conjunto](/pt-br/sets/connect/)). Projetos que mantêm o antigo pacote `pro`, incluem sua cópia, conforme descrito na página [Pro](/pt-br/pro/).

### Registro e porta de propriedade

A aplicação possui os dados. A marcação identifica apenas o objeto: `record-id` especifica o objeto a ler, e `collection` é o seu tipo no vocabulário da aplicação. A aplicação fornece valores, revisão, permissões e endpoints via `simai.property-view-port`. A mudança do `record-id` carrega o novo objeto e descarta o estado do objeto anterior.

A porta é um objeto com `version`, `capabilities` e um método `raise(intent, payload, {signal})` que retorna a resposta da aplicação. O componente aceita versões portuárias `1.0.0` através de `1.22.1`. Passe a porta para `setHostPort` ou forneça-o em resposta ao `sf-host-port-request`, que dispara na conexão se nenhum porta estiver definido.

O exemplo acima atua como a aplicação: `record.load` fornece um registro e `group.save` aceita campos alterados e retorna a próxima revisão. Selecione o lápis ao lado de uma área, altere um valor e salve. O painel permanece no modo de edição até receber a resposta.

### Capacidades e Intenções

`capabilities` lista o que a aplicação suporta. O componente mostra controles apenas para recursos suportados. Quando a aplicação não tem uma capacidade, o campo correspondente permanece somente leitura.

| Intenção | Recurso | Trigger | Resposta `applied` |
|:---|:---|:---|:---|
| `record.load` | — | Na conexão e quando `record-id` muda | `{answer, record}` |
| `group.save` | — | Salvando uma área | Registro na próxima revisão |
| `record.save` | — | Salvando o objeto inteiro no modo `edit` | Registro na próxima revisão |
| `record.create` | — | Criando um objeto no modo `create` | Registro criado |
| `record.delete` | — | Exclusão, se `record.actions` inclui `record.delete` | Confirmação de exclusão |
| `field.options` | `field-options` | Um campo de referência abre sua lista de candidatos | Uma página de opções |
| `field.upload` | `field-upload` | O usuário seleciona um arquivo, uma intenção por arquivo | Ficheiro guardado |
| `record.open` | `record-open` | O usuário ativa um valor de referência | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | O usuário muda o layout ou reinicia uma camada | Layout na nova revisão |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | Gerenciando pontos de vista nomeados | Gravar através da vista selecionada |

A resposta tem um campo `answer` contendo `applied`, `conflict`, `refused`, ou `unavailable`. O `conflict` preserva o rascunho e mostra a mensagem de aplicação (ou `conflict-text`). `refused` com um mapa `errors` coloca erros ao lado dos campos correspondentes. `unavailable` coloca o cartão em seu estado de erro. Se a revisão do registro tiver mudado, a aplicação pode rejeitar um save com `refused` ou `conflict`, tanto com razão `revision_moved` como com a revisão atual. O cartão lida com ambas as respostas.

### Ver, editar e criar modos

A mesma superfície funciona para qualquer objeto. Seus controles dependem do modo `mode` e das permissões no registro.

- `view` apresenta o objeto sem edição, um rodapé, exclusão ou personalização de layout, independentemente das permissões.
- `auto` (padrão) exibe o objeto e oferece operações permitidas: edição se `record.actions` inclui `record.edit`, ações de ciclo de vida e camadas de visualização graváveis.
- `edit` abre todas as áreas para edição e salva todo o objeto em uma intenção `record.save` contra uma revisão.
- `create` — `record.load` e `create` modo de retorno de um objeto vazio organizado de acordo com o layout da coleção. Todos os campos estão abertos. Um `record.create` a intenção cria o objeto. O componente então o exibe em `auto` modo. A aplicação pode navegar para a página do novo objeto.

O cancelamento nos modos `edit` e `create` emite `sf-property-view-cancel`. Um cartão em linha descarta o rascunho. Um painel (`panel`) solicita o encerramento da mesma forma que seu botão de fechar e `Escape`: emite `sf-property-view-close` com razão `cancelled` e o número de campos não salvos. Ele mantém o rascunho até que a aplicação remova o painel, de modo que a recusa da confirmação da aplicação preserva toda a entrada. Estes modos exigem a versão portu `1.12.0`.

O exemplo usa o modo `edit`. Todas as áreas estão abertas e o Save envia a ordem inteira com uma intenção `record.save`.

:::example {id="smart-components/property-view/edit" label="Pedido em edição" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### Salvar uma área

Edite e salve uma área inteira juntos. Um clique envia uma intenção `group.save` contra uma revisão. Mover o foco ou mudar um único campo não o submete. A intenção carrega apenas campos alterados e a revisão lida no tempo de carregamento. A aplicação compara revisões.

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: 'Novo nome' },
  revision: 4
}
```

#### Salvar com confirmação

Um aplicação pode exigir confirmação antes de salvar, por exemplo, quando as mudanças afetam outros objetos. Recusa `group.save` ou `save` com razão `confirm_required` e um objeto `confirm` contendo `summary`, uma explicação voltada para o usuário, e `digest`, uma impressão digital para esta exata salvar. Não ocorreu nenhuma escrita. O componente mostra `summary` e mantém o rascunho. Após a confirmação, ele repete o mesmo save com `confirm` definido para `digest`. A aplicação verifica a impressão digital contra o salvamento descrito. Se tiver expirado, a aplicação solicita confirmação novamente.

```js
// Resposta da aplicação para o primeiro salvamento.
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: 'O tipo de contrato será alterado. 12 registros', digest: 'c41f…' } }
```

Mude o tipo de produto e salve. O pedido pede confirmação antes de aplicar a alteração.

:::example {id="smart-components/property-view/confirm" label="Salvar com confirmação" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Estrutura de registro

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: 'Geral.', groups: [
      { key: 'main', label: 'Principal', columns: 2, fields: [
        { key: 'title', label: 'Nome', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections` é necessário mesmo para uma única seção. Uma única seção aparece sem uma lista de seções. Um campo abrange metade ou toda a área (`width`), e uma área usa uma ou duas colunas (`columns`). `propertyType` determina o renderizador independentemente do nome do componente. Veja [Renderizadores de campos por tipo de propriedade](/pt-br/guide/smart-components/field-renderers/) para tipos de propriedade, valores e editores. Um campo multivalor (`choices`) envolve seus rótulos em modo de leitura, cada um dimensionado para o seu texto. No modo de edição, 13 ou mais opções usam uma lista de seleção.

Seções, áreas e campos com `rare: true` permanecem escondidos até que o `show-rare` esteja definido. A aplicação sempre os envia, de modo que revelar campos raramente usados não requer recarga e deixa seus valores intactos. Campos com `hidden: true` são omitidos.

### Seções e layout

Use `sections-as="list"` para uma lista de seções ao lado dos campos em uma tela de configurações com muitas seções. Use `sections-as="tabs"` para guias acima dos campos em um registro com algumas seções. Em telas estreitas, uma seção abre em sua própria tela com um botão de volta para retornar à lista (`back-label`).

O cabeçalho e o rodapé permanecem fixos. Apenas as colunas de seção e campo rolam.

O exemplo exibe seções como guias. O campo de apartamentos sob Entrega e a área interna sob História são raramente usados. Selecione Mostrar campos usados com pouca frequência para revelá-los.

:::example {id="smart-components/property-view/sections" label="Seções em abas e campos de uso ocasional" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Painel ao lado da lista

`panel` exibe o cartão em um painel não-modal ao lado da lista que o abriu. A lista permanece visível e interativa. `panel-label` fornece o título e o nome acessível. Defina a largura com `panel-size` ( `1/2`, `1`, `2`, `full` ) ou um comprimento exato em `panel-width`.

O painel reserva sua etapa de largura total (44, 52 ou 64 caracteres para `1/2`, `1` ou `2`) para campos. A coluna de seção adiciona largura ao lado dela. Em uma tela ampla, um painel `1` com uma coluna de seção usa 416 + 240 px, deixando todos os 416 px para campos. Se a largura combinada exceder 60% da janela de visualização, as seções tornam-se guias acima dos campos e o painel mantém sua etapa de largura. As atualizações de layout em redimensionar. Nos telefones, o painel preenche a tela. As guias horizontais nunca aparecem dentro da coluna de seção.

:::example {id="smart-components/property-view/record-panel" label="Painel do registro com seções" preview=sandbox log_console=true log_open=false}
:::

O cabeçalho do painel oferece ações permitidas pela aplicação.

- Fechar emite `sf-property-view-close` com `{reason, record_id, unsaved_fields}`. A aplicação fecha o painel (veja Fechar o painel abaixo).
- A estrela favorita emite `sf-property-view-favourite` com `{record_id, collection, favourite}`. Ele é atualizado quando a aplicação define `favourite`. Quando pressionado, este botão de alternância tem um fundo primário macio e uma borda fina. A estrela permanece delineada diretamente após o título do recorde de linha única.
- Link de cópia, disponível quando o registro tem `address`, emite `sf-property-view-address-copy` com `{address, url, copied, record_id}`.
- Aberto em uma página separada, disponível com `address` e a capacidade `record-open`, emite `sf-property-view-open-full` com `{address, record_id}`.
- Apagar está disponível quando `record.actions` inclui `record.delete`. Após a resposta, o cartão emite `sf-property-view-delete` com `{record_id, collection, revision, answer}`. O pedido decide se deve solicitar a confirmação. O evento legado `sf-property-view-delete-record` segue até 2026-12-01.

#### Fechando o painel

A aplicação lida com todos os encerramentos do painel. Cada caminho de saída emite `sf-property-view-close` e `reason` identifica o gatilho.

| `reason` | Quando ocorre |
|:---|:---|
| `close` | O usuário clica no botão fechar no cabeçalho |
| `escape` | O usuário pressiona `Escape` sem calendário ou lista aberta no painel |
| `cancelled` | O usuário seleciona Cancelar no modo `edit` ou `create` |
| `deleted` | O usuário exclui o registro do menu do painel |

Todos os caminhos de saída calculam `unsaved_fields` da mesma maneira. Inclui campos alterados e valores parcialmente inseridos, como a parte da data de um campo de data-hora sem tempo ainda. O campo focado compromete sua entrada primeiro, então um tempo digitado sem sair do campo também conta. A aplicação decide se deve perguntar ”Fechar? Suas mudanças serão perdidas”.

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

A ativação de uma referência levanta `record.open` e emite `sf-property-view-open` com `{field, value, answer}`. Mudanças de estado do cartão (carregamento, pronto, edição, erro) emitem `sf-property-view-state` com `{state, message}`.

Feche o painel com o botão fechar ou `Escape`. O registro mostra a razão e contagem de campo não salvo, e a página esconde o painel.

:::example {id="smart-components/property-view/panel" label="Abrir e fechar o painel do pedido" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### Vistas nomeadas

Cada vista é um layout completo com um identificador estável. O usuário seleciona a partir de uma lista plana, como Standard, Expert, Sales e Personal. As camadas compartilhadas e pessoais resolvem-se dentro da visão selecionada. O registro inclui a lista de visualizações.

```js
view: {
  profiles: [
    {id: 'default', label: 'Regular', shared: true},
    {id: 'expert', label: 'Especial', shared: true},
    {id: 'mine', label: 'Pessoal', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- Renomear uma visão muda apenas seu rótulo. A sua identificação e todas as referências permanecem válidas.
- `shared` identifica o proprietário. Todos podem ver vistas compartilhadas, enquanto as opiniões pessoais são visíveis apenas para seus proprietários. `editable` especifica quem pode escrever a camada compartilhada.
- A vista selecionada é uma preferência do usuário (porta 1.13.0). A aplicação armazena por usuário e coleta e o usa para respostas `record.load` e `record.open` até que o usuário escolha outra visualização ou a visualização seja excluída. Recarregar restaura a seleção.
- Quando uma única visualização está disponível, o componente omite o seletor.
- A última visão compartilhada não pode ser excluída. O componente esconde Delete e a aplicação rejeita um pedido direto.

As seguintes decisões estão fora do componente.

- Visão padrão: a aplicação escolhe a visualização inicial ou um fallback após a exclusão, por exemplo, com base no grupo do usuário.
- Persistência de seleção: a aplicação armazena a seleção do usuário para que ele funcione em todos os navegadores.
- Herança de visão: cada visão define seu layout completo.

| Intenção | Quando ocorre | Resposta da aplicação |
|:---|:---|:---|
| `view.profile` | O usuário seleciona uma visão diferente | Gravar lido através dessa visão. A aplicação lembra a seleção por usuário e coleção. |
| `view.create` | O usuário cria uma visão | Record lido através da nova visão. A aplicação atribui o seu ID. |
| `view.rename` | O usuário muda o rótulo | Registro com a mesma ID de vista |
| `view.delete` | O usuário exclui uma vista | Recorde lido através da nova visão atual |

O exemplo tem três visões de produto compartilhadas. O padrão esconde o custo e o fornecedor, as vendas colocam o preço e o estoque em primeiro lugar, e o especialista mostra todos os campos. Use Personalizar visualização para criar, renomear ou remover visualizações. O registro mostra as intenções resultantes.

:::example {id="smart-components/property-view/views" label="Visualizações da ficha do produto" preview=sandbox log_console=true log_open=false}
:::

### Personalizar o layout da vista

Se a aplicação declara `view-settings` e o usuário pode escrever pelo menos uma camada, o cabeçalho oferece Personalizar vista (`configure-text`). No modo de layout:

- Arraste os campos entre grupos ou para uma seção na lista à esquerda. Em um painel estreito onde a lista de seções ocupa sua própria tela, os movimentos são limitados a grupos.
- Reordenar grupos arrastando ou usando Move up e Move down.
- Use controles ao lado de grupos e campos para adicionar, renomear ou excluir uma área ou remover um campo de um. Renomeie uma seção, altere seu ícone ou exclua-a para mover suas áreas para uma seção restante.
- Os campos ausentes da vista aparecem sob Unplaced. A remoção de um campo move-o para lá e preserva seu valor.
- As configurações de campo definem a largura do campo (completa ou meia linha), exibem o nome nesta visualização, modelo e dica.

Cada mudança imediatamente envia `view.save` com a camada alvo (compartilhada ou pessoal) e sua revisão. Modo de layout de saídas. Cancele o layout do início da sessão. Reset pede confirmação, em seguida, usa `view.reset` para remover toda a camada e revelar a camada abaixo. Se outro usuário alterou a camada, o componente recarrega o layout e relata a mudança (`view-conflict-text`). As camadas somente leitura são desativadas com uma razão da aplicação.

No exemplo, a visão compartilhada do departamento esconde o campo Advogado e é somente leitura para o usuário atual. Selecione Personalizar exibição para mover um campo, renomear uma área ou mover um campo para Deslocado. Cada mudança salva para a camada pessoal via `view.save`. Repor essa camada.

:::example {id="smart-components/property-view/layout" label="Organização dos campos do contrato" preview=sandbox log_console=true log_open=false}
:::

### Campos de pesquisa

E `lookup` valor vem de um diretório gerenciado por aplicaçãos: `{value, label}`ou uma lista de valores com `multiple`Para um pequeno diretório, `options` fornece opções com o campo para seleção local. Para um diretório grande, o campo identifica-lo em `source`. O componente solicita opções via `field.options` com `source` e `limit`. As páginas de aplicação e pesquisa todo o diretório. No modo de leitura, o campo mostra os rótulos de valor sem abrir um seletor.

```js
{ key: 'region', label: 'Região', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: 'São Paulo' } }
```

Neste exemplo, o tipo de armazém usa uma pequena lista local. Região usa um diretório maior com cinco opções por página a partir da aplicação.

:::example {id="smart-components/property-view/lookup" label="Listas de opções locais e fornecidas pela aplicação" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Campos condicionais

O `when` de um campo controla a visibilidade, o estado necessário e a disponibilidade. Chaves `visible`, `required` e `enabled` especificam uma condição em outros valores de forma visível. Uma condição é `{field, op, value}` com os operadores `eq`, `ne`, `in`, `not_in`, `empty` e `not_empty`. Combine condições com `all`, `any` e `not`. O componente os reavalia durante a edição. O campo condicionalmente escondido mantém seu valor, mas é omitido de renderização e poupança. `required` marca o campo necessário. A aplicação valida o valor. `enabled: false` desativa o campo como `readonly`.

```js
{ key: 'valid_until', label: 'Válido até', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

Comece a editar e alterar o tipo de compra para o varejo. O número do contrato e a data de expiração desaparecem e o campo de desconto fica desativado.

:::example {id="smart-components/property-view/when" label="Campos condicionais do contrato" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Dicas de campo

`hint` de um campo aparece ao lado de seu rótulo como um [sf-help-mark](/pt-br/smart/feedback/help-mark/). Ative o ponto de interrogação por clique, toque, `Enter` ou Espaço para exibir a dica e anunciá-la em uma região educada ao vivo. A dica também é o nome acessível da marca, então os leitores de tela anunciam o mesmo texto em foco. O pacote carrega `sf-help-mark` automaticamente.

Selecione ”?” ao lado de um rótulo de campo para ler sua dica.

:::example {id="smart-components/property-view/hints" label="Dicas nos campos de configuração" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Data e hora

Os campos `date`, `datetime` e `time` usam um único controle `sf-input-date` no modo correspondente. Em `datetime`, digite a data e a hora juntas, como “15.11.2026 10:30”. O calendário mostra a linha da hora abaixo do seletor do dia. O modo `time` mostra apenas o controle de hora. Seu nome acessível vem do rótulo do campo.

A aplicação fornece o valor em ISO 8601. Alterar apenas a data preserva a hora e o fuso horário do registro. Alterar a hora preserva o fuso. Um novo valor sem fuso é gravado sem fuso. Campos que continuam ou voltam ao valor original ficam de fora ao salvar. O controle emite apenas valores completos. Um campo `datetime` com `readonly` é exibido somente para leitura.

No modo de leitura, o SIMAI Framework exibe o valor no idioma da página com `format-date`, a menos que a aplicação o formate por `formatFieldValue`. Edite o período da promoção para ver a data e a hora em um único campo.

:::example {id="smart-components/property-view/datetime" label="Início e fim da promoção" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Rótulos

O componente usa a linguagem da página para botões, dicas e estados. Substitua-os com atributos `*-text` e `*-label`, como `edit-text`, `save-text`, `empty-text` e `close-label`, a partir da referência abaixo, por exemplo, para fornecer palavras específicas do domínio.

## Acessibilidade

- O cartão é uma região `region`. Dê um nome a ele com `aria-label`. Para um painel, use `panel-label`, que também aparece no cabeçalho para que os usuários possam identificar o registro ativo em uma pilha de painéis.
- Campos e botões usam controles nativos e componentes inteligentes para crianças na ordem normal do `Tab`. Cada campo tem um rótulo visível de `label`. O painel processa o rótulo e passa-lo até à data, telefone, e controles sim / não via `aria-label` para evitar uma etiqueta duplicada.
- A recarga do registro preserva o foco.
- Erros específicos de campo de um salvo rejeitado aparecem ao lado dos campos. A barra de ação mostra sua contagem (`errors-text`).
- Controles somente ícones para Fechar, Copiar link, Favorite e o menu ”...” têm nomes acessíveis no idioma da página. Superá-los com `close-label`, `copy-link-label`, `favourite-label` e `menu-label`.

## Referência da API

Esta referência vem do manifesto componente do pacote `view` no lançamento `view-b3726e054f88`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-properties>` |
| Finalidade | Exibe um objeto por seção, grupo e campo. Cada campo usa os renderizadores de seu tipo. Os dados vêm através de uma porta de aplicação dedicada. Um grupo é editado e salvo como uma revisão sob demanda. Os candidatos de campo de referência são paginados. Este componente exibe um objeto e complementa a visualização de dados, que exibe uma coleção. |
| Contrato | `smart.view-properties`, versão `1.33.2` |
| Distribuição | Pacote `view` ( `SF_BOOT_CONFIG.packages.view` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |
| Preparação antes da chegada do código. | O servidor está exibindo `data-sf-skeleton="record"`; enquanto aguarda os dados, ele está desenhando seu esqueleto ([Espaço reservado antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)). |

### Atributos

- `template` — `string`. Padrão: `default`. Modelo para renderizar a vista.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `add-field-text` — `string`Abre uma lista de campos disponíveis para o grupo, incluindo campos não colocados e campos em outro grupo.
- `add-group-text` — `string`. Etiqueta para o botão que cria uma área no final do layout.
- `add-section-text` — `string`. Etiqueta para o botão que cria uma seção.
- `back-label` — `string`. Botão de trás de uma seção para a lista de seção em telas estreitas. Em seções de telas largas aparecem ao lado de grupos.
- `cancel-configuring-text` — `string`. Etiqueta para o botão que sai do modo de layout e restaura o layout desde o início da sessão. Redefinir remove a camada em vez disso.
- `cancel-name-text` — `string`. Nome do botão fechar que deixa o nome inalterado.
- `cancel-text` — `string`. Etiqueta para descartar a entrada antes que qualquer coisa seja escrita.
- `changed-text` — `string`. Etiqueta que precede a contagem de campos alterados na barra de ação.
- `close-label` — `string`. Nome acessível para o painel de controle de fechamento. Padrão para o idioma da página e pode ser substituído.
- `collection` — `string`. Vazio por padrão. Tipo de objeto no vocabulário da aplicação. O componente passa-o para trás sem interpretá-lo.
- `collection-icon` — `string`. Vazio por padrão. Ícone ao lado do nome da coleção, a partir da fonte ícone Framework.
- `collection-label` — `string`. Vazio por padrão. Nome da coleção em uma linha separada acima do título do registro. A porta fornece a chave de coleta. A aplicação fornece seu nome legível aqui.
- `configure-hint-narrow-text` — `string`. Texto de banner do modo de layout para um painel estreito, onde a lista de seções ocupa sua própria tela e não pode receber campos arrastados.
- `configure-hint-text` — `string`Banner de modo de layout explicando como o arrasto funciona e que as mudanças se aplicam imediatamente.
- `configure-text` — `string`. Etiqueta para o botão de personalização. Disponível somente quando a aplicação suporta personalização de layout e o usuário pode editar pelo menos uma camada.
- `conflict-text` — `string`. Mensagem de conflito de retorno quando a aplicação não fornece nenhum.
- `copy-link-label` — `string`. Nome acessível da cópia. Disponível somente quando a aplicação fornece um URL.
- `delete-text` — `string`. Etiqueta para o botão que solicita exclusão de registro. Disponível somente se as ações de registro incluirem `record.delete`.
- `done-configuring-text` — `string`. Sai do modo de layout. As alterações já estão salvas, portanto, nenhuma confirmação é necessária.
- `edit-text` — `string`. Etiqueta para editar um grupo. Substitui o padrão no idioma da página.
- `empty-record-text` — `string`. Estado vazio quando a aplicação retorna um registro sem conteúdo visível. Sem ele, o quadro vazio pode parecer um estado de carregamento.
- `empty-text` — `string`. Texto para um valor vazio. Substitui o padrão no idioma da página.
- `errors-text` — `string`. Etiqueta antes da contagem de erro de campo após a aplicação rejeita uma salvar.
- `favourite` — `boolean`. Padrão: `false`. Se este registro é um favorito do usuário. A estrela relata o clique e atualiza quando a aplicação escreve de volta esse valor. A aplicação persiste.
- `favourite-label` — `string`. Nome acessível para a estrela ao lado do título do registro.
- `field-label-text` — `string`. Etiqueta em configurações de campo para o nome do campo nesta visão. A coleção mantém seu nome original, restaurado na redefinição da camada.
- `field-settings-text` — `string`. Nome do painel para personalizar a largura do campo, modelo e dica no modo de layout.
- `hidden-text` — `string`. Esconde um item nesta camada. Desativado se uma camada superior já o esconde. A aplicação especifica isso por item.
- `hide-rare-text` — `string`. Etiqueta para esconder itens usados com pouca frequência novamente.
- `hint-text` — `string`. Dica armazenada para o campo nesta camada.
- `in-this-group-text` — `string`. Na lista Adicionar campos para campos já nesta área. Cada local aparece uma vez acima de seus campos.
- `inherited-text` — `string`. Marca um valor herdado do pacote ou tema. Como o registro não tem sobreposição, as alterações na fonte também alteram esse valor.
- `link-copied-label` — `string`. Copiar rótulo do botão enquanto ele mostra uma marca de seleção, como “Copiado”. O botão então retorna ao seu estado habitual.
- `menu-label` — `string`. Nome acessível para o menu de cabeçalho “...”
- `move-down-text` — `string`. Move um grupo para baixo uma posição.
- `move-up-text` — `string`Move um grupo para cima uma posição dentro de sua seção como uma alternativa ao arrasto.
- `new-group-title` — `string`. Nome inicial para uma nova área antes de o usuário entrar em uma.
- `new-section-title` — `string`. Nome inicial para uma nova seção antes que o usuário insira uma.
- `no-match-text` — `string`. Mensagem exibida em vez da lista quando nenhum campo corresponde à pesquisa.
- `open-full-label` — `string`. Nome acessível para a página aberta completa. Disponível somente se a aplicação fornecer um URL.
- `panel` — `boolean`. Padrão: `false`. Exiba o registro em um painel não-modal ao lado da lista de origem. A lista permanece visível e interativa.
- `panel-label` — `string`. Vazio por padrão. Título do registro no cabeçalho do painel e seu nome acessível. Um título visível identifica o registro, especialmente em uma pilha de painéis. O cabeçalho completo com coleção e estrela favorita é configurado separadamente.
- `panel-size` — `string`. Padrão: `2`. Valores: `1/2`, `1`, `2`, `full`. Largura do painel. `1/2`, `1`, e `2` as medidas de texto correspondem a 44, 52 e 64 caracteres. Na densidade normal, as larguras do painel são 352, 416 e 512 px, deixando 320, 384 e 480 px dentro do preenchimento. Uma coluna de seção esquerda adiciona à largura. `full` preenche a tela. Cartões de registro padrão para 64 caracteres.
- `size` — `string`. Padrão: `1`. Valores: `1`, `1/2`. Tamanho do texto, rótulos de campo, títulos e botões. `1/2` tamanho da tabela de jogos `1/2`.
- `mode` — `string`. Padrão: `auto`. Valores: `view`, `auto`, `edit`, `create`. Modo de superfície. vista exibe o objeto sem edição, rodapé, exclusão ou personalização do layout, independentemente das permissões. auto oferece ações permitidas do usuário (record.edit, ações de ciclo de vida, camadas graváveis). edit abre todos os grupos para um record.save. criar cargas um objeto de coleção vazio via record.load criar no modo, abrir todos os campos e submeter um record.create.
- `personal-layer-text` — `string`. Nome da camada visível apenas para o usuário atual. Ele aparece entre as vistas nomeadas ao lado de Standard e Expert, então use um rótulo que identifique a visão.
- `rare-text` — `string`. Rótulo ao lado do nome de um item que a coleção marca como raramente usado.
- `record-id` — `string`. Vazio por padrão. Objetivo de ler. Alterá-lo recarrega dados através da porta e limpa o estado do objeto anterior.
- `remove-field-text` — `string`. Etiqueta para remover um campo de uma área. O campo se move para Unplaced, onde pode ser restaurado.
- `remove-group-text` — `string`. Rótulo para remover uma área. Seus campos se movem para Deslocados e permanecem disponíveis.
- `remove-section-text` — `string`. Etiqueta para remover uma seção. Suas áreas se movem para uma seção restante.
- `rename-text` — `string`. Nome do lápis ao lado de uma área ou nome da seção no modo de layout e para a entrada que ele abre.
- `reset-view-ask-text` — `string`. Confirmação antes de redefinir uma camada. Redefinir remove toda personalização nessa camada e requer confirmação além de um único clique ao lado de Concluído.
- `reset-view-text` — `string`. Restaura a camada selecionada para o layout abaixo dela.
- `save-name-text` — `string`. Nome da marca de seleção que salva o nome inserido na camada.
- `save-text` — `string`. Etiqueta para salvar o grupo aberto. Uma imprensa salva uma revisão.
- `section-icon-text` — `string`. Nome do seletor de ícones da seção no modo de layout.
- `section-icons` — `string`, por padrão, está vazio. Os ícones que podem ser usados para marcar a seção são os nomes separados por espaço ou vírgula, como `star flag`. ”Vazio” representa os 120 ícones mais importantes; ele substitui a lista existente, e não a complementa.
- `sections-as` — `string`. Padrão: `list`. Valores: `list`, `tabs`. Exiba seções como uma lista à esquerda dos grupos para muitas seções, ou como guias acima dos campos para algumas seções. O padrão depende da colocação: lista em um painel lateral (`panel`), abas em uma página. Uma configuração explícita tem precedência. O painel lateral adiciona a largura da coluna de seção para preservar `panel-size` para campos. Seu layout empilha verticalmente, um tamanho `full` painel mantém a coluna e os telefones mostram uma lista de linhas.
- `sections-label` — `string`. Nome acessível da lista de seções. Substitui o padrão no idioma da página.
- `shared-layer-text` — `string`. Nome da camada visível para todos. Se um usuário não puder editá-la, exiba-a como desativada com o motivo da aplicação.
- `show-rare` — `boolean`. Padrão: `false`. Mostra seções, grupos e campos marcados com pouca frequência usados pela aplicação. Esta opção de exibição não grava dados e deixa os valores inalterados.
- `show-rare-text` — `string`. Oferece mostrar itens usados com pouca frequência. Disponível apenas para registros que contêm um.
- `shown-text` — `string`. Rótulo para mostrar ou esconder um item nesta camada.
- `unplaced-title` — `string`. Nome da área que contém campos atribuídos a nenhum grupo. Visível apenas no modo de layout.
- `variant-text` — `string`. Seleciona uma variante de modelo daqueles que a aplicação oferece para este campo.
- `view-conflict-text` — `string`. Mensagem mostrada quando outro usuário muda a camada e o layout é recarregado.
- `view-denied-text` — `string`. Razão de retorno para uma camada somente leitura quando a aplicação não fornece nenhum.
- `width-text` — `string`. Nome da alternância que faz com que o campo se enrole uma linha completa em vez de metade.
- `view-profile-label` — `string`. Nome acessível para o seletor de visualização nomeado. Padrão para o idioma da página.
- `add-view-text` — `string`. Etiqueta para salvar o layout atual como uma nova visão. Padrão para o idioma da página.
- `new-view-text` — `string`. Nome inicial de uma nova visão. O nome abre imediatamente para edição para que possa ser distinguido das vistas existentes.
- `delete-view-text` — `string`. Nome acessível para o botão Excluir vista.
- `last-shared-view-text` — `string`. Motivo mostrado no botão Excluir desativado para a última visualização compartilhada. Usuários sem visualizações pessoais precisam de uma visualização compartilhada.
- `full` — `boolean`. Padrão: `false`. Exibe o registro como uma página, com o painel em linha (component.json settings.full).
- `open` — `boolean`. Padrão: `true`. O painel é visível enquanto aberto e mostrado. `open=false` e `hidden` fecha a gaveta e remove-a da pilha, ou traz-a de volta (component.json settings.open, simai/ui-pro#4).
- `edit` — `string`. Padrão: `group+quick`. Valores: `group`, `group+quick`, `none`. Comportamento de edição. `group` abre um grupo de cada vez com o seu próprio botão Salvar. `group+quick`, o padrão para registros editáveis, também abre campos curtos próximos ao valor como células de tabela (única escolha, data, hora, sim / não, pessoa, número ou um campo declarando `quick`). Usos de poupança `group.save` com um valor, a mesma revisão e confirmação. `none` é somente leitura. Edite tudo no menu “ ⋯ ” abre todos os grupos.
- `history` — `string`. Padrão: `auto`. Valores: `auto`, `off`. Histórico de mudanças de registro. `auto` que a aplicação oferece história quando a aplicação lida com `record.history` (capacidade `record-history`). Selecione “ ⋯ → Change history” para abri-lo um nível mais profundo no mesmo painel. Em uma tela cheia pelo menos 80rem de largura, tem uma coluna dedicada. `off` nunca oferece história.
- `modal` — `string`. Padrão: `auto`. Valores: `auto`, `true`. Colocação do painel. De 64rem, `auto` coloca-o ao lado da lista (`sf-drawer` na doca, lista marcada com `data-sf-drawer-dock-host`). A lista permanece ativa e outros registros abrem no mesmo painel. Em telas mais estreitas e telefones, abre-se sobre um pano de fundo. `true` um painel de tela cheia sempre sobrepõe a página.
- `aria-label` — `string`. Vazio por padrão.

### Propriedades no documento de layout.

O nó do tipo `smart.view-properties` em [Layout do documento](/pt-br/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) aceita:

- Propriedades: `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

Os valores das propriedades são os mesmos dos atributos correspondentes, e do mesmo tipo que na lista de atributos: um valor de string é escrito como `"size": "1"`, e não como `1` — um número é desviado com a detecção `schema_enum` ou `schema_type`, e um valor lógico é `true` ou `false`.

### Métodos

- `refresh()` — retorna `object`. A ação de atualização.
- `load(args?: object|string)` — retorna `object`. Recarrega o objeto através da porta.
- `editGroup(args: object)` — retorna `object`. Abre um grupo para edição.
- `cancelEdit()` — retorna `object`. Fecha o grupo aberto e descarta seu rascunho sem salvar.
- `saveGroup(args?: object)` — retorna `object`. Salva os campos alterados do grupo aberto contra uma revisão.
- `selectSection(args: object|string)` — retorna `object`. Abre uma seção.
- `closePanel(args?: object|string)` — retorna `object`. Solicita o encerramento do painel. A aplicação decide se deve fechá-lo.
- `copyAddress()` — retorna `object`. Copia a aplicação fornecida URL e informa se o navegador permitiu.
- `openFullPage()` — retorna `object`. Solicita a abertura do objeto em uma página separada.
- `confirmSave()` — retorna `object`. Repete a gravação após confirmação com a impressão digital fornecida pela aplicação (porta 1.14.0).
- `cancelConfirmation()` — retorna `object`. Retorna de uma confirmação solicitada para edição, preservando cada valor do rascunho e não enviando nada.
- `openHistory()` — retorna `object`. Abre a história de registro um nível mais profundo no painel. Retorna `unavailable` se a aplicação não lidar `record.history`.
- `editField(args: object)` — retorna `object`. Edita um campo. Um campo curto abre um popover ao lado de seu valor. Qualquer outro campo abre seu grupo e recebe foco.
- `step(args: object)` — retorna `object`. Solicita o próximo ou anterior registro na vista (`sf-view-properties-step`). Promessa primeiro se houver entrada não salva.
- `setHostPort(host: object)` — retorna `object`. Conecta um adaptador de aplicação fornecendo `raise(intent, payload, {signal})`, `version`, e `capabilities`.
- `changeField(field: object, value: any)` — retorna `object`. Registra uma mudança de campo. `undefined` reverte-lo para que um save omite esse campo. Chamado pelo modelo de edição e desnecessário para o código da aplicação.
- `getFieldOptionsPage(field: object)` — retorna `object` | `null`. A última página de candidatos retornados pelo pedido para um campo.
- `getFieldOptionSearch(field: object)` — retorna `string`. Texto inserido no seletor de um campo.
- `setFieldOptionSearch(field: object, text: string)` — retorna `object`. Armazena o texto de entrada sem entrar em contato com a aplicação.
- `loadFieldOptions(field: object, options?: object)` — retorna `object`. Solicita uma página de candidatos para um campo.
- `getFieldUploads(field: object)` — retorna `array`. Arquivos atualmente fazendo upload para um campo no formato sf-file-upload le.
- `startFieldUpload(field: object, items: array)` — retorna `object`. Passa arquivos selecionados para a aplicação, uma intenção por arquivo.
- `retryFieldUpload(field: object, index: number)` — retorna `object`. Retries um upload para um arquivo falhado.
- `openReference(field: object, value: any)` — retorna `object`. Solicita a abertura da referência que o usuário ativou.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-view-properties-close` — `detail`: `{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`. O painel solicita o encerramento via Close, Esc, o pano de fundo ou Cancelar, informando quantos valores de campo alterados ou incompletos seriam perdidos. Se houver alterações pendentes, o cartão pede confirmação antes de fechar. `asked` é `true` se o usuário já tiver escolhido Fechar sem salvar, então a aplicação pode pular um segundo prompt.
- `sf-view-properties-open-full` — `detail`: `{ id: any, address: string, record_id: any }`. O usuário solicitou o objeto em uma página inteira no URL fornecido pela aplicação.
- `sf-view-properties-saved` — `detail`: `{ id: any, revision?: string }`. Notificação após uma poupança bem sucedida (`group.save` e `record.save`): `{id, revision}`.
- `sf-view-properties-failed` — `detail`: `{ reason: string, message?: string }`. Notificação após um registro não ter sido carregado, `{reason, message}`: o código da aplicação (registro desconhecido para uma referência obsoleta) e sua mensagem.
- `sf-view-properties-open` — `detail`: `{ field: string, value: object, answer: string }`. Solicita a abertura de um registro relacionado, vocabulário da seção 5 `open`: `{field, value, answer}`. O legado `sf-property-view-open-record` fogos uma vez até 2027-01-01 (aliases.json).
- `sf-view-properties-delete` — `detail`: `{ collection: string, revision: string, answer: string, record_id: any }`. A exclusão foi solicitada e respondida, vocabulário da seção 5 `delete`: `{record_id, collection, revision, answer}`. O legado `sf-property-view-delete-record` fogos uma vez até 2027-01-01 (aliases.json).
- `sf-view-properties-created` — `detail`: `{ collection: string|null, record_id: any }`. O formulário de criação criou um objeto. A aplicação pode navegar até ele. O componente mostra o novo objeto no modo automático.
- `sf-view-properties-cancel` — `detail`: `{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`. A edição foi cancelada e a entrada descartada. Um formulário completo (`edit`, `create`) omite `scope`. A aplicação decide o que acontece a seguir, por exemplo, fechando o painel. Cancelar um único grupo inclui `scope` `group` com sua seção e grupo para que a aplicação possa rastrear as alterações descartadas.
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` — sem dados adicionais. A janela URL foi copiado ou o navegador negou acesso à área de transferência.
- `sf-view-properties-favourite` — `detail`: `{ collection: string|null, favourite: boolean, record_id: any }`. O usuário selecionou a estrela. Relata o registro, coleta e estado solicitado. O componente aguarda a aplicação para escrever de volta favorito.
- `sf-view-properties-step` — `detail`: `{ direction: "next" | "previous", record_id: any, next_record_id: any }`. Alt+↓ / Alt+↑ (ou `step()`) solicita o próximo ou anterior registro da vista que abriu o painel. Um aplicação declarando `record-neighbours` vizinho na sua visão atual (`record.neighbours {record_id, collection}` de regresso `{listed, previous: {record_id}, next: {record_id}}`). O evento carrega-o como `next_record_id` e o cartão abre a menos que a página cancele o evento. Caso contrário, a página abre o vizinho (`recordBeside` de `sf-view`) no mesmo painel por `record-id`. A entrada não salva solicita a confirmação primeiramente.
- `sf-view-properties-history` — `detail`: `{ record_id: any }`. O nível da história aberto. O cartão lê a história através da porta (`record.history`). O evento notifica a página.
- `sf-view-properties-structure` — `detail`: `{ collection: string|null, section: string|null, group: string|null }`. Novo campo no modo de layout solicita uma alteração na estrutura dos dados. O cartão fornece a coleta e a colocação, e a aplicação abre o editor de campo do proprietário dos dados.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Solicita a porta de aplicação uma vez por conexão enquanto o elemento não tem nenhum. Aplica-se a todos os componentes que aceitam `setHostPort`. Chamar `setHostPort` no alvo do evento imediatamente ou mais tarde para responder.

### Acessibilidade

- Função: região (`region`).
- Nome acessível: obrigatório.
- Teclas: controles de formulário padrão e componentes aninhados.
- Foco: Recarregar preserva o foco.

### Marcação mínima

```html
<sf-view-properties collection="storage" record-id="42" aria-label="Notação"></sf-view-properties>
```

### Origem

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-properties`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## Veja também

- [A apresentação de dados](/pt-br/sets/view/table/) A coleção que abre um cartão de registro.
- [Menu administrativo](/pt-br/sets/admin/admin-menu/) — navegação administrativa a partir do `admin` conjunto.
