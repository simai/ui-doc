---
title: "Primeiros passos"
description: "Ofereça tarefas de configuração em qualquer ordem, mostre uma contagem como “3 de 5” e esconda a lista de verificação assim que cada tarefa estiver concluída."
---

# Primeiros passos

Ao instalar um site, conectar o SIMAI Pro ou criar uma conta no portal, o usuário pode precisar escolher um tema, adicionar um logotipo, criar uma página, conectar um domínio e convidar colegas. Permita realizar as tarefas em qualquer ordem e adiar algumas delas. Mostre uma lista com o número de tarefas concluídas. Cada linha abre a tarefa correspondente. Ao terminar, exiba “Tudo pronto” e deixe de mostrar a lista nas visitas seguintes.

## Exemplo

Clique em uma tarefa inacabada para marcá-la completa no exemplo. Em um produto, a linha abre a tarefa e o servidor a marca completa após o trabalho ser concluído. A barra de progresso e a contagem de “N de M” são atualizadas automaticamente. A marca de seleção final exibe “Tudo definido”.

:::example {id="recipes/onboarding-checklist/overview" label="Primeiros passos" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## Quando usar

| Cenário | Use |
|:---|:---|
| Várias tarefas de configuração em qualquer ordem | Use um cartão com a [lista](/pt-br/smart/content/list/)uma contagem “N de M”, e um [barra de progresso](/pt-br/smart/feedback/progress-bar/). |
| Uma tarefa abre uma seção sem conteúdo ainda | Mostrar um estado vazio de primeira utilização com um botão principal. Ver [Estado vazio](/pt-br/recipes/progress/empty-state/). |
| Todas as tarefas concluídas | Mostrar “Tudo pronto” e Ocultar checklist imediatamente após a marca de seleção final. Omitir a lista na próxima visita. |

Use outro padrão nos seguintes casos:

- Para uma sequência rigorosa, como instalação ou check-out, use [Etapas](/pt-br/smart/navigation/steps/).
- Para o trabalho realizado pelo servidor, veja [Operação demorada](/pt-br/recipes/progress/long-job/).
- Para uma parte de uma tela, use um [Alerta](/pt-br/smart/feedback/alert/).

## Estados

:::example {id="recipes/onboarding-checklist/states" label="Estados" preview=sandbox}
:::

Mostrar a lista de configuração para administradores do site. Omití-lo inteiramente para editores e convidados. Um estado negado de acesso adicionaria desordem desnecessária. Se uma tarefa leva a uma seção restrita, deixe essa seção explicar a restrição.

## No celular

O cartão preenche a largura, “3 de 5” permanece à direita do título, e a barra fica abaixo da descrição. Enrole nomes longos de tarefas sem quebrar palavras. Alinhe Ocultar lista de verificação abaixo da lista à direita. Abra o exemplo em tela cheia e selecione uma janela de exibição do telefone.

:::example {id="recipes/onboarding-checklist/phone" label="Celular" preview=sandbox}
:::

## Densidade

Use densidade compacta em interfaces de administração e SIMAI Pro. Defina `data-sf-density="compact"` na raiz da tela para reduzir linhas, texto e a barra por um passo. O exemplo compara a densidade regular à esquerda com a densidade compacta à direita.

:::example {id="recipes/onboarding-checklist/density" label="Densidade" preview=sandbox}
:::

## Mensagens

| Localização | Use | Evite |
|:---|:---|:---|
| Cabeçalho | “Começando” ou “Por onde começar” | “Onboarding” ou “Feiticeiro de Configuração” |
| Tarefa | Use um verbo e um objeto: “Adicione um logotipo” ou “Conecte um domínio”. | “Logo” ou “Domínio” sem uma ação clara |
| Linha de apoio | Tempo estimado, como “2 minutos” ou “Concluído” | “Incompleto” ou “Obrigatório!” |
| Progresso | “3 de 5” | “60%” para uma lista de cinco tarefas |
| Conclusão | “Tudo pronto. Seu site está ao vivo.” | “Parabéns! A integração está 100% completa.” |
| Esconder | “Ocultar checklist.” Para restaurá-lo, use Ajuda → Começando. | “Nunca mais mostrar” sem nenhuma maneira de restaurar a lista |

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Título e “3 de 5” | Marcação da página | Use um título no nível do cartão. Dê à contagem uma cor muda e esconda-a dos leitores de tela porque a barra de progresso anuncia isso. |
| Uma linha que explica o propósito | Texto | “Complete estas cinco tarefas para lançar seu site. Faça-as em qualquer ordem.” |
| Progressos globais | [Barra de progresso](/pt-br/smart/feedback/progress-bar/) | Defina `value` como tarefas concluídas ÷ total × 100. Acrescente `value-text="3 of 5 tasks"` e `label` e defina `status="success"` quando todas as tarefas estiverem concluídas. |
| Tarefas | [Lista](/pt-br/smart/content/list/) | Crie linhas em um script com `text`, `supporting`, e `icon`. Para um uso de tarefa concluída `check_circle` e “Feito.” Para um próximo uso de tarefa `radio_button_unchecked` e uma estimativa de tempo. Uso `sf-list-open` para abrir a tarefa. |
| Esconder | [Botão](/pt-br/smart/actions/buttons/) | `appearance="ghost"` e `scheme="on-surface"` Ocultar checklist, disponível a qualquer momento |
| Seção de destino vazio | [Estado vazio](/pt-br/smart/feedback/empty-state/) | `kind="first-use"`, a seção `icon` e uma ação como Conectar um domínio |

Marcar uma tarefa concluída com um ícone e uma palavra em sua linha. Nenhum estado concluído separado é necessário. Os usuários podem distinguir a forma do ícone e ler a palavra sem depender da cor.

## Acessibilidade

- Use um real Introdução ao título e nomeie a região do cartão com `aria-labelledby`.
- Dê à barra de progresso o nome “Iniciar” e um valor como “3 de 5 tarefas”. Esconda a contagem ao lado do cabeçalho dos leitores de tela para evitar anúncios duplicados.
- Anuncie cada nome de tarefa e sua linha de apoio, como “Concluído” ou “2 minutos”, para que a conclusão seja transmitida em palavras.
- Use uma região educada ao vivo (`role="status"`) para atualizações como “Concluído: Adicione um logotipo. 4 de 5.” Anuncie “Tudo definido” educadamente também.
- Ordem do teclado: `Tab` Na lista, as setas se movem entre linhas, e `Enter` abre uma tarefa. Ocultar checklist vem a seguir. Depois de se esconder, mova o foco para a mensagem explicando como restaurar a lista.
- Use uma barra verde apenas para “All set”.

## Boas práticas

:::example {id="recipes/onboarding-checklist/do-dont" label="Boas práticas"}
:::

- **A lista de verificação permite qualquer ordem. Passos numerados implicam que o usuário deve adicionar um logotipo antes de conectar um domínio.
- **Contar tarefas.** “3 de 5” torna o progresso tangível para uma lista de cinco tarefas.
- ** Mostrar a conclusão uma vez.** Mostrar “Tudo pronto” imediatamente após a marca de verificação final, em seguida, omitir a lista de verificação na próxima visita.
- **Permitir esconder-se a qualquer momento.** Ofereça ocultar lista de verificação e fornecer uma maneira de restaurá-la da Ajuda.

## Bloco para IA

Copie o bloco inteiro para a marcação do cartão e as regras para montá-lo.

```html
<!-- Receita do SIMAI Framework: Primeiros passos, versão ui-1ed6b6c9a040.
Regras:
1. Se a ordem das tarefas for livre, use um cartão com sf-list e sf-progress-bar. Use sf-steps quando houver uma sequência obrigatória.
2. Escolha o nível de título apropriado para o cartão. Ao lado, mostre “N de M” em cor discreta com aria-hidden="true". A barra anuncia o progresso.
3. Em sf-progress-bar, defina value como tarefas concluídas ÷ total × 100, value-text como “N de M tarefas” e label como nome do cartão. Use status="success" quando tudo estiver concluído.
4. Em cada linha de sf-list, escreva a ação e o objeto em text. Nas concluídas, use icon check_circle e supporting “Concluído”. Nas pendentes, use icon radio_button_unchecked e uma estimativa em supporting. Dispense novos estados de linha.
5. Abra a tarefa em sf-list-open. O servidor marca a conclusão depois que o trabalho termina.
6. Anuncie as alterações em uma região da página com role="status", por exemplo, “Concluído: adicionar logotipo. 4 de 5.”
7. Após a última tarefa, exiba “Tudo pronto”. Na próxima visita, omita a lista. Para “Ocultar lista”, use sf-button appearance="ghost" scheme="on-surface". Permita restaurá-la pela Ajuda.
8. Se a tarefa abrir uma seção vazia, use sf-empty-state kind="first-use" com uma ação. No painel administrativo, use data-sf-density="compact". -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">Primeiros passos</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 de 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">Complete estas cinco tarefas em qualquer ordem para lançar seu site.</p>
  <sf-progress-bar value="60" label="Primeiros passos" value-text="3 de 5 tarefas"></sf-progress-bar>
  <sf-list id="start-list" label="Tarefas de início"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="Ocultar lista"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: 'Escolher um tema', supporting: 'Concluído', icon: 'check_circle'},
    {id: 'logo', text: 'Adicionar um logotipo', supporting: 'Concluído', icon: 'check_circle'},
    {id: 'page', text: 'Criar a primeira página', supporting: 'Concluído', icon: 'check_circle'},
    {id: 'domain', text: 'Conectar um domínio', supporting: '5 minutos', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Convidar colegas', supporting: '1 minuto', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| Larena admin | Primeiro lançamento do site |
| SIMAI Pro | Primeiros passos |
| simai.io portal | Por onde começar |

## Veja também

- [Lista](/pt-br/smart/content/list/) para linhas, ícones e texto de apoio.
- [Barra de progresso](/pt-br/smart/feedback/progress-bar/) para conclusão e um valor legível pelo ser humano.
- [Estado vazio e primeira ação](/pt-br/recipes/progress/empty-state/) para um destino de tarefa.
- [Operação demorada](/pt-br/recipes/progress/long-job/) quando o servidor realiza o trabalho.
