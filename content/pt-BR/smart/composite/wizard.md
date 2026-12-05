---
title: "Assistente por etapas"
description: "Oriente o usuário em um processo por etapas, com indicador de progresso, formulário ou ação em cada etapa e uma única linha de botões."
---

# Assistente por etapas

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

Use um assistente em tarefas pontuais nas quais o aplicativo executa operações entre as etapas, como a configuração inicial de um servidor, a instalação, a importação de um CSV, a inclusão de um pacote ou a criação de um site. `sf-wizard` exibe o progresso, o título, a descrição e o conteúdo da etapa atual, além de uma linha de botões. Cada elemento filho `sf-wizard-step` contém o corpo de uma etapa: campos de formulário Framework, uma imagem, um estado ou uma lista de alterações propostas.

O aplicativo controla o processo. Os atributos de cada etapa guardam seu estado, `value` contém as respostas e o assistente emite eventos de navegação e de acionamento dos botões. Use [Progresso de uma tarefa](/pt-br/smart/feedback/progress-run/) para operações que avançam sem intervenção do usuário e [Etapas](/pt-br/smart/navigation/steps/) para etapas que não têm conteúdo próprio.

## Exemplo

:::example {id="smart-components/wizard/overview" label="Crie um site: formulário, modelo, revisão e resultado" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## Marcação

```html
<sf-wizard heading="Novo site">
  <sf-wizard-step name="name" label="Nome" type="form"
    description="Nome que aparecerá no painel e no cabeçalho da página.">
    <form>
      <sf-input name="title" label="Nome do site" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="Modelo" type="info">
    <p>Modelo “Loja”: catálogo, carrinho e pagamento já estão configurados.</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="Concluído" type="result">
    <p>Site criado.</p>
  </sf-wizard-step>
</sf-wizard>
```

Atributos do passo:

| Atributo `sf-wizard-step` | Finalidade |
|:---|:---|
| `name` | Chave de passo utilizada no `current`, eventos e no assistente `value`. Padroniza-se em `step-1`, `step-2` e assim por diante. |
| `label` | Nome curto no indicador de progresso. |
| `heading` | Cabeçalho acima do corpo do passo. Valor padrão `label`. |
| `description` | Uma ou duas frases abaixo do cabeçalho explicando o propósito do passo. |
| `type` | `info`, `form`, `action`, `review` ou `result`. Veja abaixo. |
| `optional` | Mostra o botão “Pular” para permitir que o usuário pule a etapa. |
| `href` | URL de passo no modo `pages`. |
| `action-text` | Rótulo do botão primário personalizado para este passo. |
| `message` | Uma descrição em uma única frase do resultado da ação. |
| `state` | `done`, `skipped`, `running` ou `error`. Um valor vazio significa não iniciado. |

O assistente gera o título, descrição, indicador de progresso, resultado e botões a partir dos atributos. Coloque apenas o conteúdo específico de cada etapa no corpo. Os usuários inserem dados e executam ações dentro do assistente. Se precisarem de outra seção, abrem um diálogo acima do assistente ou fornecem um link com uma opção de voltar.

Tipos de passo e botões principais:

| `type` | Comportamento | Botão principal |
|:---|:---|:---|
| `info` | Mostrar texto ou uma imagem. | Avançar |
| `form` | Valida os campos do Framework e mostra os erros ao lado deles. O botão “Avançar” salva a etapa. | Avançar |
| `action` | Inicie uma operação de longa duração. | “Executar”, indicador de carregamento durante a operação, “Avançar” em caso de sucesso ou “Tentar novamente” em caso de falha |
| `review` | Resuma as respostas com uma ação Editar para cada item. | Aplicar |
| `result` | Mostre o resultado e onde prosseguir. Não há botão Voltar. | Concluir |

Na última etapa, o botão principal mostra “Concluir”, independentemente do tipo da etapa. Use `action-text` para definir um rótulo específico, como “Emitir certificado” ou “Importar”. Depois de uma ação, “Tentar novamente” e “Avançar” mantêm seus rótulos.

Construa o corpo do passo de revisão como uma lista `ul.sf-wizard-plan`, com uma linha para cada alteração. Coloque os valores atuais e propostos à esquerda e um botão de edição (`sf-button` com `data-wizard-step`) à direita. Separe as linhas com uma linha fina, como no passo de revisão acima.

## Variantes

### Indicador de progresso

Com o padrão `progress="auto"`, até sete etapas aparecem em linha acima do corpo, se caberem. Se houver mais etapas ou a linha for muito larga, o assistente exibe um contador como "Etapa 4 de 12", uma barra de progresso e um botão "Todas as etapas" que abre a lista completa. O assistente mede o tamanho da linha quando sua própria largura muda e restaura o tamanho quando há espaço disponível. Escolha `progress="row"` ou `progress="count"` para especificar um dos layouts. Se uma linha explicitamente selecionada for necessária, ela será deslocada horizontalmente. Com `progress="column"`, as etapas aparecem em uma coluna à esquerda quando o assistente tiver pelo menos 40rem de largura. Em menos de 40rem, exibe um cabeçalho compacto com a etapa atual e uma barra de progresso.

:::example {id="smart-components/wizard/count" label="Doze passos com contagem, barra de progresso e lista de passos" preview=sandbox}
:::

`navigation` controla quais etapas os usuários podem selecionar no indicador de progresso. O valor padrão, `linear`, permite navegação até a primeira etapa não concluída e não pulada. Utilize `free` para qualquer etapa ou `visited` para etapas anteriormente visitadas e a etapa atual. Próximo e Voltar sempre seguem a sequência. Um elemento com `data-wizard-step="<name>"` abre a etapa nomeada sob as mesmas regras.

### Posicionamento

`place` • padrão: `inline` • [referência](#atributos)

- `inline` incorpora o assistente à página. “Avançar” valida os campos e emite `sf-wizard-submit`. Se a página não cancelar o evento, o assistente marca a etapa como concluída e mostra a próxima.
- `modal` abre uma janela de 36rem, ou 48rem quando há uma coluna de etapas. No celular, ela ocupa a tela inteira. Para abri-la, use um elemento da página identificado por `for` ou o método `open()`. Essa opção atende à maioria dos assistentes. Depois da última etapa, a janela fecha e o assistente emite `sf-wizard-completed`.
- `drawer` abre da mesma forma um painel lateral de 30rem na borda final do eixo de escrita. Use-o para processos curtos, com duas a quatro etapas, dentro de um registro.
- O `pages` utiliza uma página renderizada no servidor por etapa e não armazena nada no navegador. Veja [Uma página por etapa](#uma-página-por-etapa).

:::example {id="smart-components/wizard/modal" label="Importar CSV em um diálogo" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## Estados

### Ação da etapa

Uma etapa pode estar por iniciar, ser a atual, estar concluída (`done`), ter sido pulada (`skipped`), estar em execução (`running`) ou ter falhado (`error`). O atributo `current` identifica a etapa atual independentemente desse estado. Nos modos `inline` e `modal`, o assistente marca a etapa como `done` ou `skipped` quando o usuário avança. Nas etapas de ação, o aplicativo define `state` e `message`.

Durante a execução, a etapa mostra um indicador de carregamento e seu `message` ou `running-text`. O corpo recebe `aria-busy`. O botão principal exibe seu próprio indicador e impede solicitações duplicadas. Ao terminar, um aviso informa se houve sucesso ou falha. No exemplo, a primeira tentativa falha e a segunda funciona.

:::example {id="smart-components/wizard/action" label="Falha na importação, tentativa de repetição e resultado" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // Ação executada pelo aplicativo
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', '124 contatos adicionados.');
    step.setAttribute('state', 'done');  // Resultado e botão “Avançar”
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // Resultado e botão “Tentar novamente”
  }
});
```

## Comportamento

### Validação de campo

“Avançar” usa a validação nativa do navegador para `required`, `type`, `pattern`, `min`, `max` e as restrições dos campos personalizados. Cada campo Framework inválido recebe `invalid` e uma mensagem no idioma da página: “Preencha este campo” para um campo obrigatório vazio ou “Verifique o valor” para outros erros. O assistente move o foco para o primeiro campo inválido, emite `sf-wizard-invalid` e mantém a etapa aberta. Quando o usuário edita o campo, o assistente limpa os erros que ele mesmo definiu e mantém os enviados pelo servidor. Pressionar `Enter` em um campo envia a etapa, assim como o botão principal.

### Botões

O rodapé possui uma única linha, em ordem fixa: "Voltar" no início (exceto no passo inicial ou de resultado), "Pular" para um passo opcional, e um botão principal no final. Todos os botões utilizam `sf-button`. Para ponteiros grosseiros, como toque, os botões do cabeçalho e do rodapé, os passos dentro da linha e as linhas da lista têm altura mínima de 44 px.

Em janelas e painéis com menos de 30rem de largura, o rodapé permanece fixo na parte inferior enquanto o conteúdo da etapa rola. “Voltar” e o botão principal ficam em extremidades opostas da mesma linha. Isso vale tanto para uma janela de tela cheia no celular quanto para uma janela estreita em uma tela larga. Com pelo menos 30rem, o assistente mantém o layout normal mesmo em telas estreitas.

### Continuar mais tarde e fechar

Defina `later` ou `later-href` para exibir "Continuar mais tarde". Ativar essa opção emite `sf-wizard-close` juntamente com `reason: later`, o passo atual, o estado de cada passo e todas as respostas. O diálogo então fecha ou o navegador segue `later-href`. O botão de fechar, a tecla Escape e o fundo também salvam o rascunho antes de fechar, sem exibir um aviso de confirmação.

Nos modos `inline`, `modal` e `drawer`, o assistente salva um rascunho após cada transição e logo após cada edição. O rascunho contém o passo atual, os estados dos passos e as respostas. Ele utiliza o [preferências pessoais](/pt-br/guide/smart-components/view-preferences/) sob o `sf-wizard/<key>`. Defina o `remember` para especificar a chave. Caso contrário, o elemento `id` fornece a chave. Sem um `id`, o rascunho persiste apenas enquanto a página estiver aberta. Na próxima abertura, o assistente recomeça no mesmo passo. Uma linha abaixo dos botões exibe o momento em que o rascunho foi salvo. Ao finalizar o assistente, o rascunho é removido.

### Um único valor

`value` contém todas as respostas, organizadas pelo nome da etapa e pelo nome do campo:

```json
{"address": {"host": "panel.example.ru"}, "backups": {"keep": "7", "daily": "1"}}
```

O assistente coleta respostas a partir de campos nomeados. Nomes de campo repetidos geram uma lista. A propriedade `value` é de leitura somente e acompanha os eventos `change`, `submit`, `close` e `completed`. No modo `modal`, os passos são movidos para o diálogo aberto. Localize um passo por meio do `id`, em vez de usar o `wizard.querySelector`.

## Como usar

### Uma página por etapa

Com `place="pages"`, cada etapa possui sua própria página renderizada no servidor. Renderize o assistente com os elementos `name`, `label`, `href` e `state` de cada etapa, mas inclua apenas o conteúdo do corpo para a etapa indicada em `current`:

```html
<sf-wizard place="pages" heading="Configuração do servidor" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="Endereço do painel" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="Notificações" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="Proteção" type="action" href="/setup/protection"
    action-text="Emitir certificado" state="error"
    message="O Let’s Encrypt não respondeu: o domínio ainda não aponta para este servidor.">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="Cópias" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- O botão principal envia o formulário de etapa. Trata-se de um `sf-button` com `native-type="submit"`, `form` apontando para o formulário de etapa, `name="wizard-action"`, e um `value` de `next`, `run`, `retry`, `apply` ou `done`. O navegador inclui o valor do botão ativado na submissão. O assistente de etapas não adiciona campos ocultos. Utilize `action-name` para alterar o nome do parâmetro. O assistente atribui um ID a um formulário que não possuía.
- Skip envia `skip` sem validar os campos.
- Volta e o link do indicador de progresso apontam para os valores `href` dos passos.
- Um passo sem formulário segue o `href` do próximo passo, ou o `done-href` no último passo.
- O servidor retorna o mesmo assistente com erros de campo (`invalid`, `error-message`), um resultado de ação (`state`, `message`) ou o próximo passo. Use `focus-title` para focar o cabeçalho do passo.

Para evitar piscar, o servidor renderiza o quadro, o indicador de progresso e os botões como markup estático (`data-sf-static`). Renderize os passos uma única vez dentro de um contêiner `data-sf-live` no quadro. O assistente de passos adota esses passos ativos no mesmo quadro em que é renderizado. A página mantém um único formulário, incluindo seus valores de campo e erros do servidor. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código).

## Acessibilidade

- O assistente é uma região (`role="region"`) nomeada por `heading`, em seguida por `label` ou "Configuração passo a passo".
- O passo atual possui `aria-current="step"` na linha e na lista, e o nome acessível de cada passo inclui seu estado.
- Após a navegação, o foco passa para o título da etapa. Uma linha de status oculta visualmente anuncia, por exemplo, “Etapa 3 de 6: Notificações”.
- Enquanto um passo está sendo executado, seu corpo possui `aria-busy`.
- Todos os controles utilizam `sf-button` com botões e links nativos.

## Referência

### `<sf-wizard>`

#### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `place` | string | `inline` | `inline`, `modal`, `drawer`, `pages` | No modo inline, o assistente fica dentro da página. O modo modal abre uma caixa de diálogo de 36rem (48rem com uma coluna de etapas e tela cheia em celulares) e atende à maioria das tarefas. Use um acionador ou chame open(). O modo drawer abre da mesma forma um painel de 30rem na borda final do eixo em linha (sf-drawer de tamanho 2), indicado para processos de duas a quatro etapas dentro de um registro. No modo pages, o servidor renderiza o formulário da etapa atual e devolve os erros dos campos ou a próxima etapa. O navegador não armazena o progresso. |
| `navigation` | string | `linear` | `linear`, `free`, `visited` | Define quais etapas o usuário pode selecionar. O modo linear permite navegar até a primeira etapa que ainda não foi concluída nem pulada. O modo free permite acessar qualquer etapa. O modo visited permite acessar as etapas concluídas, puladas, com falha e a atual. O botão “Avançar” sempre segue a sequência. |
| `progress` | string | `auto` | `auto`, `row`, `count`, `column` | Define o formato do indicador de progresso. O modo row usa sf-steps em uma linha no topo. O modo count mostra a contagem, uma barra de progresso e uma lista que o usuário pode abrir. O modo column mostra as etapas à esquerda quando a largura do assistente é de pelo menos 40rem. O modo auto mede a linha a cada redimensionamento. Se ela comportar até sete etapas, usa row. Caso contrário, usa count. Abaixo de 40rem, um cabeçalho compacto mostra a etapa atual e uma barra. |
| `size` | string | `1` | `1/2`, `1` | Passo de tamanho para o indicador de progresso, botões, texto e espaçamento. |
| `heading` | string | Vazio | — | Título acima do indicador de progresso, por exemplo, “Configuração do servidor”. Omita-o para ocultar a linha do título. |
| `label` | string | — | — | Nome acessível da região. O assistente usa o título quando disponível; caso contrário, usa “Configuração por etapas”. |
| `level` | inteiro | `2` | 1–6 | Nível de cabeçalho, exposto através do papel de cabeçalho e aria-level. |
| `for` | string | Vazio | — | Para posicionamento de modal e drawer, IDs separados por espaço dos elementos da página que abrem o assistente. |
| `later` | booleano | falso | — | Mostra “Continuar mais tarde”. Ao acionar o botão, o assistente salva o rascunho, emite close com o motivo later, a etapa atual e as respostas. Em seguida, fecha ou segue para later-href. O botão de fechar da caixa de diálogo também salva o rascunho. |
| `later-href` | string | Vazio | — | Destino para Continuar mais tarde. Definir isso exibe também o botão. |
| `remember` | string | Vazio | — | Chave do rascunho nos modos inline, modal e drawer. SF.Preferences salva a etapa atual, os estados e as respostas após a navegação e logo após cada edição (chave sf-pref:sf-wizard/&lt;key&gt; no localStorage do navegador). Produtos que gerenciam as preferências do usuário também recebem o rascunho. Ao reabrir, o assistente retoma o rascunho e mostra quando foi salvo. Concluir o processo remove o rascunho. A chave padrão é o ID do elemento. Sem chave nem ID, o rascunho só persiste na página atual. No modo pages, o servidor acompanha o progresso. |
| `done-href` | string | Vazio | — | Destino do botão “Concluir” em uma etapa final sem formulário. |
| `action-name` | string | `wizard-action` | — | No modo pages, nome do parâmetro usado pelo botão do rodapé para enviar a ação (next, run, retry, apply, done ou skip). |
| `running-text` | string | — | — | Texto ao lado do indicador de execução quando a etapa não fornece uma mensagem. O padrão é “Em execução…”, no idioma da página. |
| `focus-title` | booleano | falso | — | No modo de páginas, focar o cabeçalho do passo após a renderização. Incluir este atributo na resposta do servidor para um formulário de passo. |
| `current` | string | Vazio | — | Nome da etapa exibida. O padrão é a primeira etapa ainda não concluída nem pulada. Se todas já tiverem sido concluídas ou puladas, usa a primeira etapa. A navegação pelo usuário atualiza current e emite change. |
| `open` | booleano | falso | — | Se o diálogo modal está aberto. |
| `value` | Objeto | `{}` | — | Respostas somente para leitura, organizadas por etapa e campo, por exemplo, {address: {host: "panel.example.ru"}, notify: {email: "…"}}. O assistente atualiza o objeto quando os campos mudam e o inclui nos eventos change, submit, close e completed. |

##### Atributos de componentes compartilhados

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | Vazio | — | Classes CSS adicionais aplicadas ao elemento renderizado. |
| `root-style` | string | Vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente em camelCase no elemento, como `iconStart` para `icon-start`. A propriedade correspondente a `template` é `templateName`.

#### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `open()` | Objeto | No modo modal, abre a etapa atual. A chamada é recusada se o modo não for modal ou se a página cancelar sf-wizard-open. |
| `close()` | Objeto | No modo modal, fecha a caixa de diálogo com o motivo api. A chamada é recusada se ela já estiver fechada ou se a página cancelar sf-wizard-close. |
| `goToStep(args: object\|string)` | Objeto | Exibe a etapa indicada, independentemente das regras de navegação. Retorna refused com o motivo missing se o nome for desconhecido ou current se a etapa já estiver em exibição. A navegação programática não emite change. |
| `next()` | Objeto | Aciona o botão principal para validar, enviar e avançar. Retorna refused com o motivo busy se houver uma operação em andamento, invalid se houver campos inválidos ou prevented se o envio tiver sido cancelado. |

#### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos comuns do elemento base, consulte [Modelo de componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | O usuário navegou pelo botão “Avançar”, “Voltar” ou “Pular”, pelo indicador de progresso ou por “Editar” na revisão. O campo current identifica a etapa que passou a ser exibida. Chamar goToStep ou definir current por código não emite esse evento. |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | O usuário acionou o botão principal ou “Pular”. O campo values contém as respostas desta etapa e value contém todas as respostas. Cancele o evento para que o aplicativo trate a operação. Para uma etapa do tipo action, defina running e, em seguida, done ou error com uma mensagem. Por padrão, pages envia o formulário. Nos modos inline e modal, o assistente marca a etapa como concluída ou pulada e avança. Na última etapa, emite completed. |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | A validação falhou após a ação principal. Cada campo inválido mostra sua mensagem. O primeiro recebe o foco e fields lista os nomes dos campos inválidos. Nenhum dado é enviado. |
| `sf-wizard-navigate` | `{ id: string, href: string }` | No modo pages, o usuário seguiu a URL de uma etapa pelo botão “Voltar”, pelo indicador ou por “Avançar” ou “Concluir” em uma etapa sem formulário. O campo id identifica a etapa. Cancele o evento para que o aplicativo trate a navegação. Caso contrário, o navegador segue a URL. |
| `sf-wizard-open` | Objeto vazio | Um gatilho ou abertura (open()) solicitou o diálogo modal. Cancelar para mantê-lo fechado. |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | O usuário sai por “Continuar mais tarde”, pelo botão de fechar, pela tecla Escape, por um clique no fundo ou por close(). O assistente salva o rascunho sem pedir confirmação. O array steps contém o nome e o estado de cada etapa. O campo value contém todas as respostas, para que o produto possa armazená-las junto com os rascunhos. |
| `sf-wizard-completed` | `{ steps: array, value: object }` | No modos inline e modal, o passo final foi enviado. No modo modal, o diálogo é fechado então. |

#### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-wizard>`, contrato `smart.wizard` versão `1.5.5` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente de teste. Documentado e testado em sua própria cena. Ainda não foi testado em produtos e pode sofrer alterações em versões futuras. |
| Antes do código carregar | Um bloco de carregamento reserva espaço enquanto o código é carregado. O servidor escreve `data-sf-skeleton="block"`. Consulte [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Os leitores de tela anunciam o assistente como uma região nomeada. Tab percorre “Continuar mais tarde”, as etapas disponíveis, os campos, “Voltar”, “Pular” e a ação principal. Enter em um campo envia a etapa. Escape em uma caixa de diálogo ou painel lateral salva o rascunho e fecha sem pedir confirmação, emitindo close com o motivo escape. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/wizard` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `name` | string | Vazio | — | Chave de passo utilizada pelo valor atual, eventos e pelo valor do assistente. Padroniza-se como o nome posicional step-1, step-2, etc. |
| `label` | string | Vazio | — | Curto nome do passo no indicador de progresso, por exemplo, “Endereço do painel.” |
| `heading` | string | Vazio | — | Cabeçalho acima do corpo do passo. Padronizado para rótulo. |
| `description` | string | Vazio | — | Uma ou duas frases abaixo do cabeçalho explicando o propósito do passo. |
| `type` | string | `info` | `info`, `form`, `action`, `review`, `result` | Define o tipo de etapa e sua ação principal. O tipo info exibe conteúdo (“Avançar”). O tipo form valida os campos e salva a etapa (“Avançar”). O tipo action inicia uma operação (“Executar”, seguido de “Avançar” em caso de sucesso ou “Tentar novamente” em caso de falha). O tipo review resume as alterações e oferece links de volta a cada etapa (“Aplicar”). O tipo result mostra o resultado (“Concluir”). |
| `optional` | booleano | falso | — | Exibir o salto e anunciar um passo pulado como pulado. |
| `href` | string | Vazio | — | O URL do passo no modo de páginas, utilizado pelo botão Voltar e pelo indicador de progresso. |
| `action-text` | string | Vazio | — | Rótulo de ação primária personalizado, como "Emitir certificado" ou "Importar". Padrão é o rótulo do tipo de etapa. A ação de tentar novamente e as navegações subsequentes mantêm seus rótulos. |
| `message` | string | Vazio | — | Frase que descreve o resultado. Um sf-alert indica sucesso para done ou falha para error. Durante a execução, o texto aparece ao lado do indicador. |
| `state` | string | Vazio | Vazio, `done`, `skipped`, `running`, `error` | Se o estado estiver vazio, a etapa ainda não começou. O aplicativo define done, skipped, running ou error. Nos modos inline e modal, o assistente define done e skipped conforme o usuário avança. |

##### Atributos de componentes compartilhados

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | Vazio | — | Classes CSS adicionais aplicadas ao elemento renderizado. |
| `root-style` | string | Vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente em camelCase no elemento, como `iconStart` para `icon-start`. A propriedade correspondente a `template` é `templateName`.

#### Métodos

Não há métodos públicos.

#### Eventos

O passo não emite eventos específicos de componente. Consulte [Modelo de componente](/pt-br/guide/smart-components/model/#interface-básica) para eventos do elemento base compartilhado.

#### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-wizard-step>`, contrato `smart.wizard-step` versão `1.0.9` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente de teste. Documentado e testado em sua própria cena. Ainda não foi testado em produtos e pode sofrer alterações em versões futuras. |
| Antes do código carregar | Um bloco de carregamento reserva espaço enquanto o código é carregado. O servidor escreve `data-sf-skeleton="block"`. Consulte [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | O componente fornece o próprio nome e não tem função específica para leitores de tela. Navegação pelo teclado: Tab. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/wizard-step` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-wizard-step` |

## Veja também

- [Etapas](/pt-br/smart/navigation/steps/)
- [Progresso de uma tarefa](/pt-br/smart/feedback/progress-run/)
- [Caixa de diálogo modal](/pt-br/smart/overlays/modal/)
