---
title: "Operação demorada"
description: "Acompanhe uma importação, backup, criação de site ou compilação. Mostre o trabalho concluído, o tempo restante, pause e cancele ações, erros e um relatório final."
---

# Operação demorada

Importar produtos, fazer backup, criar um site, compilar documentação ou enviar uma campanha pode levar de um minuto a várias horas. Mostre o avanço e o que ainda falta. Permita sair e voltar depois e, se o servidor oferecer suporte, pausar a tarefa. Se apenas parte do trabalho falhar, indique as primeiras falhas e ofereça o relatório completo.

## Exemplo

Escolha um cenário. Os botões do cartão funcionam e a página responde como um servidor faria. Pausa suspende o trabalho, Minimizar move o progresso para um painel de canto e Cancelar pára o trabalho.

:::example {id="recipes/long-job/overview" label="Importação de produtos" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## Quando usar

| Cenário | Use |
|:---|:---|
| Servidor de trabalho com duração de segundos a horas, com passos ou uma contagem “N de M” | Use [Progresso da operação](/pt-br/smart/feedback/progress-run/) na página de trabalho, como nesta receita. |
| O usuário deixa a página de trabalho enquanto o trabalho continua | Minimizar move o progresso para um painel de canto (`look="notice"`). Um brinde nomeia o trabalho quando ele termina. |
| Vários trabalhos em uma mesa, como backups ou correspondências | Use `look="row"` em uma célula de mesa para uma barra fina e “62% · 3 min. |
| O trabalho afeta todo o produto, como manutenção ou atualização | também exibir a [acima da barra de cabeçalho](/pt-br/smart/feedback/alert-bar/) com um botão Detalhes. |
| A quantidade de trabalho ainda é desconhecida | Omit `total` para uma barra indeterminada. A mesma barra preenche uma vez que o total é conhecido. |

Use outro padrão nos seguintes casos:

- Para uploads com progresso conhecido por arquivo, veja [Uploads de arquivos com progresso](/pt-br/recipes/progress/file-upload-progress/).
- Para as etapas que o usuário completa em ordem, veja [Etapas](/pt-br/smart/navigation/steps/).
- Para tarefas que o usuário pode concluir em qualquer ordem, veja [Lista de verificação inicial](/pt-br/recipes/progress/onboarding-checklist/).
- Para um resultado que leva alguns minutos sem passos visíveis, use o estado de processamento de [Estado vazio e primeira ação](/pt-br/recipes/progress/empty-state/).
- Para uma ação de botão que dura de um a três segundos, defina o próprio botão `loading` Estado.

Evite uma caixa de diálogo de bloqueio, uma porcentagem sozinha sem “N de M”, ou ícones de status extra ao lado do cartão. O componente de progresso já explica o que está acontecendo.

## Estados

Use o mesmo componente para cada estado. O servidor renderiza o cartão com seus passos e botões imediatamente, reservando sua altura final sem um espaço reservado para carregamento separado.

:::example {id="recipes/long-job/states" label="Estados" preview=sandbox}
:::

Desabilite Pausar e Cancelar enquanto estiver offline porque os comandos não podem chegar ao servidor. Mantenha o último progresso conhecido na tela e explique o que verificar acima dele.

## No celular

O cartão preenche a coluna. Os botões enrolam para uma linha abaixo do progresso. Nos telefones, o painel de canto se move para o fundo e leva quase toda a largura. Enrole os nomes dos arquivos como palavras inteiras. Abra o exemplo em tela cheia e selecione uma janela de exibição do telefone.

:::example {id="recipes/long-job/phone" label="Celular" preview=sandbox}
:::

## Densidade

Use densidade compacta em uma interface de administração. `data-sf-density="compact"` na raiz da tela reduz o texto, as linhas de etapa e espaçamento por uma etapa. O exemplo mostra a densidade regular à esquerda e densidade compacta à direita.

:::example {id="recipes/long-job/density" label="Densidade" preview=sandbox}
:::

## Mensagens

| Localização | Use | Evite |
|:---|:---|:---|
| Cabeçalho | Nome do trabalho e seu assunto: “Importar produtos de November_prices.xlsxou “Back Up shop.test” | “Operação”, “Tarefa #4812” ou “Por favor, aguarde” |
| Progresso | 4,812 de 12.000 produtos · “Cerca de 40%” e “Cerca de 6 min restantes” | “40%” sozinho ou “5 min 47 seg restante” |
| Falha parcial | “18 linhas não puderam ser importadas. Corrigir-los e tentar novamente as linhas fracassadas.” | “Completado com sucesso” quando alguns itens falharam |
| Falha | Dê a razão e um próximo passo: “espaço em disco insuficiente. Liberte 2 GB e tente novamente.” | “Erro 500” ou “Algo deu errado” |
| Mensagem de conclusão | Nomeie o trabalho: “Importação de produto completada com erros”. | “Feito” |

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Cabeçalho e legenda | [Progresso da operação](/pt-br/smart/feedback/progress-run/) | `label` nomeia o trabalho em termos familiares, `caption` A localização e o tempo, e `heading-level` define seu nível no esboço da página. |
| “N de M · “e tempo aproximado restante | [Progresso da operação](/pt-br/smart/feedback/progress-run/) | `value`, `total`, `unit` (formas separadas por `\|`), e `remaining` em milissegundos ou estimado a partir da taxa de processamento |
| Contadores em uma única linha | [Progresso da operação](/pt-br/smart/feedback/progress-run/) | `counters` propriedade: `{id, label, value, status, zero}` |
| Passos e passos log | [Progresso da operação](/pt-br/smart/feedback/progress-run/) | `steps` propriedade e `step({id, state, value})` método. Adicione entradas de log com `chunk({text, step})`. |
| Pausar, Cancelar e Minimizar | [Progresso da operação](/pt-br/smart/feedback/progress-run/) | Use `pausable` somente quando o servidor puder pausar. Definir `cancelable` e `minimizable` conforme apropriado. |
| Resultado com resultado, primeiros erros e relatório | [Progresso da operação](/pt-br/smart/feedback/progress-run/) | `run-state`, `result-text`, `errors`, `errors-total`, `retryable`, `hideable` e o `sf-progress-run-report` evento |
| Painel de canto | Comportamento da página | Lugar `look="notice"` em um recipiente perto da borda da porta de visualização. Minimizar e expandir alterar a apresentação. |
| Mensagem de conclusão | [`SF.notify`](/pt-br/guide/functions/actions/notify/) | Defina `status` de acordo com o resultado. O sucesso é descartado automaticamente. Falhas parciais e erros permanecem visíveis até serem descartados. |

A página monta o painel de canto. O produto escolhe sua posição, sombra e como empilhar vários trabalhos.

## Acessibilidade

- O cartão é uma região chamada por `label`. A sua posição utiliza `heading-level` e aparece no contorno da página.
- Nomeie a barra de progresso após o trabalho. Anuncie “pausado” durante uma pausa. Omita o valor do progresso até que o total seja conhecido.
- Anuncie mudanças de estado, como pausadas, completas, completas com erros e falhas através de uma região ao vivo educada (`role="status"`), como no exemplo. Evite anunciar cada atualização percentual.
- Disponibilizar o registro de passos mediante solicitação sem anunciar automaticamente suas entradas.
- Ordem do teclado: título → Pause → Cancelar → Minimizar → Após Minimizar, a página move o foco para Expandir no painel de canto.
- Identifique estados com palavras, bem como cor. Use a cor de aviso para falhas parciais e verde apenas para o sucesso total.

## Boas práticas

:::example {id="recipes/long-job/do-dont" label="Boas práticas"}
:::

- **Relatar o resultado real.** Para falhas parciais, mostre um aviso, o número de erros, os primeiros erros e os itens que falharam.
- **Ofereça Pausar somente quando for suportado.** O botão deve pausar o trabalho no servidor.
- **Mantenha o trabalho em execução enquanto o painel é minimizado ou o usuário visita outra página. Evite bloquear a interface com uma caixa de diálogo.

## Bloco para IA

Copie todo o bloco para a marcação de progresso e as regras para montá-lo.

```html
<!-- Receita do SIMAI Framework: Operação demorada, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-progress-run na página da tarefa executada no servidor. Em label, informe o nome que o usuário reconhece; em caption, indique o local e o horário.
2. Expresse value e total em unidades de trabalho. Separe as formas de unit com “|”. Informe remaining em milissegundos ou calcule-o pela taxa de processamento. Enquanto o total for desconhecido, omita total; a mesma barra pode passar de indeterminada a determinada.
3. Em steps, use entradas {id, title, state: waiting|running|done|failed|skipped}. Atualize uma etapa com step({id, state, value}).
4. Use pausable somente se o servidor aceitar pausas. Habilite cancelable e minimizable quando fizer sentido. Os eventos sf-progress-run-pause, sf-progress-run-resume e sf-progress-run-cancel solicitam ações; a página define run-state.
5. Ao terminar, defina run-state como done, partial, failed ou cancelled. Em falhas parciais, use partial, errors com os cinco primeiros erros, errors-total e retryable.
6. Ao minimizar (sf-progress-run-minimize), apresente look="notice" em um painel da página no canto. Ao expandir (sf-progress-run-expand), restaure a versão completa. O painel é de responsabilidade da página.
7. Se o usuário já saiu da página da tarefa, chame SF.notify ao terminar e identifique a tarefa. Sucessos desaparecem automaticamente. Falhas totais ou parciais permanecem até serem dispensadas.
8. Anuncie mudanças em uma região da página com role="status". No painel administrativo, use data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="Importando produtos de November_prices.xlsx" caption="Catálogo de eletrônicos · Início às 2:02 PM"
    value="4812" total="12000" unit="product|products|products" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "Lendo o arquivo", "state": "done", "duration": 8200},
        {"id": "write", "title": "Salvando os produtos", "state": "running"},
        {"id": "images", "title": "Imagens", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "Adicionado", "value": 3610},
        {"id": "updated", "label": "Atualizado", "value": 1202},
        {"id": "errors", "label": "{n} erro|{n} erros|{n} erros", "value": 0, "status": "error", "zero": "no errors"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = 'Importação pausada'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // a página move o indicador para um painel no canto
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| Larena admin | Importação de produtos, backups, atualizações |
| Docara | Documentação build |
| SIMAI Pro Mail | Mailing |
| Painel de controle do servidor | Criação de Site |

## Observações de implementação

A página monta o painel de canto a partir de componentes existentes.

## Veja também

- [Progresso da operação](/pt-br/smart/feedback/progress-run/) para todas as configurações de componentes.
- [Uploads de arquivos com progresso](/pt-br/recipes/progress/file-upload-progress/) para transferências de arquivos.
- [Lista de verificação inicial](/pt-br/recipes/progress/onboarding-checklist/) para tarefas que os usuários podem completar em qualquer ordem.
- [Barra acima do cabeçalho](/pt-br/smart/feedback/alert-bar/) para o trabalho que afeta todo o produto.
