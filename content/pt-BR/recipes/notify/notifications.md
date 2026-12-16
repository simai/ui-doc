---
title: "Lista de notificações"
description: "Coloque notificações sob um sino no cabeçalho, com uma contagem não lida, grupos diários, um novo rótulo, marque tudo como lido e um filtro não lido."
---

# Lista de notificações

Reúna eventos ocorridos enquanto o usuário estava em outro lugar, como um novo pedido ou uma falha no backup. O sino no cabeçalho mostra quantas notificações estão por ler e abre um painel agrupado por dia. Identifique as não lidas com o rótulo “Nova”. Abrir uma notificação a marca como lida; “Marcar todas como lidas” resolve as restantes.

## Exemplo

Abra uma linha para limpar o seu novo rótulo e reduzir a contagem com o sino. Selecione Não lido para mostrar apenas entradas não lidas. Clique fora para fechar o painel e ativar o sino para reabri-lo.

:::example {id="recipes/notifications/overview" label="Alertas" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## Quando usar

- Os eventos ocorrem independentemente do usuário, que precisa aprender sobre eles mesmo depois de sair da tela.
- Os usuários precisam ser capazes de lê-los mais tarde.

Mostrar o resultado da própria ação de um usuário, como “Salved” ou “Excluído”, em uma [torrada](/pt-br/smart/feedback/toast/) Coloque um problema que precisa ser corrigido no painel de controle [Precisa de lista de atenção](/pt-br/recipes/notify/dashboard/).

## Estados

Sem notificações, use um estado vazio para explicar o que aparecerá aqui. Sem notificações não lidas, forneça um botão para mostrar todas as entradas novamente. O sino mostra a contagem não lida. Use linhas de esqueleto enquanto a lista carrega.

:::example {id="recipes/notifications/states" label="Estados" preview=sandbox}
:::

## No celular

No celular, as notificações abrem em uma folha de tela cheia. O switcher Tudo / Não lido abrange toda a largura. Abra o exemplo em tela cheia e selecione uma janela de visualização de telefone.

:::example {id="recipes/notifications/phone" label="Celular" preview=sandbox}
:::

## Densidade

Para notificações de administrador, definir `data-sf-density="compact"` para reduzir linhas, o switcher e botões por um passo de tamanho.

:::example {id="recipes/notifications/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Bell | [Botão de ícone](/pt-br/smart/actions/icon-buttons/) | `icon="notifications"`, `appearance="ghost"`, e `scheme="on-surface"`. Use `badge-count` para a contagem não lida e `badge-label` para expressá-lo em palavras. |
| Painel | [Popover](/pt-br/smart/overlays/popover/) | Coloque o sino dentro `slot="trigger"` e o painel em `slot="content"`. Use `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"` e `placement="bottom-end"`. Coloque o sino por último em sua linha. O popover não muda automaticamente para a janela de visualização, portanto, esse arranjo mantém o painel na tela quando aberto da borda em um telefone. |
| Cabeçalho do painel | An `h2` e a [botão](/pt-br/smart/actions/buttons/) | Use todos os marcadores como lidos com `appearance="ghost"`, `scheme="on-surface"`, e `size="1/2"`. Desabilite-o quando nada permanecer ilegível. |
| Filtrar | [Controle segmentado](/pt-br/smart/actions/segmented/) | Defina `size="1/2"` e `full-width`. Dê ao segmento não lido a `count`. |
| Linhas | [Lista](/pt-br/smart/content/list/) | `group-by="day"` e `size="1/2"`. Use `text` pelo evento, `supporting` para o item relacionado, e `date` Marcar linhas não lidas com `badge: {text: 'Novo', tone: 'info'}`. |
| Rolando | wrapper | `max-h-g4 overflow-auto` mantém o cabeçalho do painel no lugar enquanto as linhas rolam. |

## Acessibilidade

- Nomeie o sino “Notificações” e inclua a contagem não lida, por exemplo “3 não lida”.
- O painel é um diálogo com um título. `Escape` Fecha-o e retorna o foco para o sino.
- Marque itens não lidos com uma palavra que um leitor de tela pode anunciar, bem como um ponto.
- Cada linha é uma `Tab` Pára. `Enter` abre o item a que a notificação se refere.

## Boas práticas

:::example {id="recipes/notifications/do-dont" label="Boas práticas"}
:::

- **Contar apenas entradas não lidas.** Uma contagem de todos os tempos, como “128”, desaparece no fundo. Deixe a contagem cair para zero quando tudo for lido.
- **Descrever o evento em cada linha.** Use um título específico como “Novo pedido 1042” e identifique o item relacionado na segunda linha. Títulos genéricos como “Notificação” ou “Mensagem do sistema” adicionam pouco.
- **Label novas entradas em palavras.** “Novo” funciona em escala de cinza e para leitores de tela.
- **Mantenha as notificações em uma lista.** Um brinde desaparece automaticamente, levando informações não lidas com ele.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Lista de notificações, versão ui-1ed6b6c9a040.
Regras:
1. Para o sino, use sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="Notificações". Informe o número de não lidas em badge-count e o equivalente textual em badge-label. Zero oculta o indicador.
2. Use sf-popover label="Notificações" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))". Coloque o sino em slot="trigger" e o painel em slot="content". Posicione o sino no final da linha para manter o popover dentro da tela no celular, pois ele não se reposiciona automaticamente.
3. No cabeçalho do painel, coloque h2 class="flex-1 m-0 text-1 weight-medium" e sf-button appearance="ghost" scheme="on-surface" size="1/2" com “Marcar todas como lidas”. Use disabled quando não houver não lidas. Abaixo, use sf-segmented size="1/2" full-width com “Todas”, “Não lidas” e count.
4. Use sf-list group-by="day" size="1/2" dentro de max-h-g4 overflow-auto. Em text, descreva o ocorrido; em supporting, identifique o item afetado; em date, informe a data ISO. Para não lidas, use badge {text: 'Nova', tone: 'info'}.
5. Em sf-list-open, abra o evento, marque-o como lido e recalcule badge-count e count.
6. Para confirmar a ação do próprio usuário, use sf-toast. Não a adicione à lista de notificações. -->
<sf-popover label="Notificações" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 não lida" aria-label="Notificações"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">Notificações</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Marcar todas como lidas"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="Notificações a exibir" value="all" items='[{"value":"all","label":"Todos"},{"value":"unread","label":"Não lidas","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="Notificações" group-by="day" size="1/2" empty-text="Sem notificações não lidas"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: 'Novo pedido 1042', supporting: 'Ana Barros · R$ 3.490,00', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: 'Novo', tone: 'info'}},
    {id: 'n2', text: 'Pedido 1039 pago', supporting: 'Olavo Silva · R$ 6.750,00', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## Veja também

- [Painel com telhas métricas](/pt-br/recipes/notify/dashboard/) problemas que precisam de atenção
- [Exclusão](/pt-br/recipes/remove/delete/) para uma notificação com o Desfazer
