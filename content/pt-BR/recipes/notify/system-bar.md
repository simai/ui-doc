---
title: "Faixa de aviso do sistema"
description: "Mostrar condições de todo o produto que precisam de atenção, como expiração da licença, espaço em disco baixo, um site não responsivo ou manutenção programada, em uma barra acima do cabeçalho. Mostrar primeiro o aviso mais grave e o resto em Mais N."
---

# Faixa de aviso do sistema

Alguns avisos precisam acompanhar o usuário em todas as páginas: licença perto do vencimento, disco quase cheio, site de cliente fora do ar ou manutenção programada. Acima do cabeçalho, mostre primeiro o aviso mais grave e uma ação para resolvê-lo. Agrupe os demais em “Mais N”. Mantenha a faixa visível enquanto a situação persistir.

## Exemplo

Escolha o que o servidor relata. A barra mostra o aviso mais severo e toma sua cor. “3 mais” abre os avisos restantes. Marcar como lido remove o aviso.

:::example {id="recipes/system-bar/overview" label="Painel do servidor" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Quando usar

| O que aconteceu | Onde mostrá-lo |
|:---|:---|
| Uma condição de produto ou servidor precisa de ação, como uma licença expirante, espaço em disco baixo ou um site não responsivo | Barra acima do cabeçalho |
| Uma condição afeta uma página ou seção, como uma seção somente leitura ou registros filtrados | An [Alerta](/pt-br/smart/feedback/alert/) No início da página |
| A ação do usuário foi bem sucedida ou falhou, como salvar um registro ou enviar uma mensagem | [Toast](/pt-br/smart/feedback/toast/) |
| Uma história de eventos e quem realizou cada ação | Centro de notificação no menu de administração |

Mantenha a barra durante o tempo que a condição persistir. Por exemplo, mantenha-a enquanto o disco estiver cheio. Use um controle separado para consentimento de cookies. Veja [Escolha do tipo de mensagem](/pt-br/recipes/notify/which-message/) para outras colocações.

## Variações

### Manutenção programada

Anuncie a manutenção com antecedência com um aviso informativo. Marque como lido esconde-o por um dia. Uma hora antes da manutenção começar, ele reaparece e permanece visível. Ative o Mark como lido e, em seguida, avance o relógio.

:::example {id="recipes/system-bar/variants" label="Manutenção programada" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## Estados

Todos os estados usam a mesma barra com listas diferentes. Até que o servidor forneça a lista, a barra está ausente. Ele aparece acima do cabeçalho sem alterar o conteúdo abaixo.

- ** Tudo limpo.** Uma lista vazia não deixa bar e não ocupa espaço. Omita uma confirmação separada de que tudo está bem.
- **Primeiro pintura.** O servidor transforma a lista na página para que a barra seja visível imediatamente. Se a lista chegar mais tarde, a barra aparece e um leitor de tela anuncia.
- **Não é possível recuperar o status.** Omitir a barra e registrar a falha no registro da página. Um pedido de status falhado não estabelece uma condição do produto.

:::example {id="recipes/system-bar/states" label="Estados" preview=sandbox}
:::

## No celular

O movimento de botões abaixo do texto e alinhar com o seu início. O espaço abaixo do último botão corresponde ao espaço acima do ícone. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/system-bar/phone" label="Celular" preview=sandbox}
:::

## Densidade

Na interface de administração, definir `data-sf-density="compact"` na raiz para reduzir o texto, espaçamento e botões da barra por um passo junto com o resto da tela.

:::example {id="recipes/system-bar/density" label="Densidade" preview=sandbox}
:::

## Como redigir a mensagem

| Situação | Use | Evite |
|:---|:---|:---|
| Licença | “A sua licença SIMAI Pro expira em 30 de novembro. Você deixará de receber atualizações após essa data.” · “nova” | “Atenção! Licença!” |
| Disco | “O disco está 98% cheio. Sites vão parar de salvar arquivos e bancos de dados.” · “Liberar espaço” | “Erro de disco” |
| Site | “shop.example.ru não responde há 12 minutos.” · “Site aberto” | “Site indisponível (código 502)” |
| Manutenção | “O painel não estará disponível durante a manutenção programada em 16 de novembro, das 02:00h às 03:00h, horário de Brasília.” | “Manutenção!!!” |
| Reconhecimento | “Marcar como ler” | “Marca que você viu isso” |

Descreva o que aconteceu e suas consequências. Nomeie a ação no botão. Evite marcas de exclamação e códigos de erro.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Barra de largura total com um preenchimento forte acima do cabeçalho | [Faixa de aviso](/pt-br/smart/feedback/alert-bar/) | Use `size="1/2"` na interface de administração e `size="1"` em um site. `label` nomeia a região. |
| Mensagem mais grave primeiro | [Faixa de aviso](/pt-br/smart/feedback/alert-bar/) | `items[].level` em ordem: `error`, `warning`, `info`. Os artigos mais novos vêm primeiramente por `time` dentro de cada nível. |
| Botão de ação e Marcar como lido | [Faixa de aviso](/pt-br/smart/feedback/alert-bar/) | `action: {label, href}`, `acknowledge: {label: 'Mark as read'}`. Use botões de baixa altura. |
| “Mais N” | [Faixa de aviso](/pt-br/smart/feedback/alert-bar/) | Aparece automaticamente quando mais de um aviso existe. |
| Manter os erros visíveis | [Faixa de aviso](/pt-br/smart/feedback/alert-bar/) | Um item com `level: 'error'` Tem apenas Minimizar. Não tem reconhecimento ou botão de fechar. |
| Ocultar manutenção programada por um dia | Página | Ligado `sf-alert-bar-acknowledge`, armazenar o tempo de expiração: um dia a partir de agora ou uma hora antes da manutenção, o que vier primeiro. |
| O Switcher no exemplo | [Controle segmentado](/pt-br/smart/actions/segmented/) | Para demonstrar apenas os Estados |

## Acessibilidade

- A barra é uma região chamada “Avisos importantes” (`label`). Não é anunciado na carga inicial.
- Um novo erro é anunciado imediatamente. Outros novos avisos são anunciados educadamente. O bar deixa o foco no lugar.
- Ordem do teclado: botão de ação, Marcar como lido, Mais N, em seguida Minimizar. Enter e Espaço ativar controles. Esc fecha a lista Mais N e retorna o foco para o seu botão.
- Declare a gravidade em palavras como “Erro” ou “Aviso”, bem como com cor.

## Boas práticas

- **Use uma única barra para o produto.** Mostrar o aviso mais sério na barra e agrupar os outros em Mais N.
- **Reserve a barra para o status do produto.** Use um brinde para resultados de ação como “Salvado” ou “Não foi possível enviar”.
- **Mantenha os erros visíveis.** Enquanto o disco estiver cheio, a barra permanece disponível mesmo que minimizada.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Faixa de aviso do sistema, versão ui-1ed6b6c9a040.
Regras:
1. Para uma situação do produto inteiro que exige ação, use sf-alert-bar e mantenha a faixa visível enquanto a condição persistir. Para um problema da página, use sf-alert. Para confirmar uma ação, use sf-toast.
2. Coloque uma única faixa antes do cabeçalho, com size="1/2" no painel administrativo ou size="1" no site. Defina label="Avisos importantes".
3. Use items com {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: 'Marcar como lida'}}. Mostre o mais grave primeiro e agrupe os demais em “Mais N”.
4. Omita acknowledge nos erros. O usuário só poderá recolher a faixa.
5. Para manutenção programada, trate sf-alert-bar-acknowledge ocultando o aviso até min(agora + 24 horas, início − 1 hora). Uma hora antes do início, exiba-o sem acknowledge.
6. Explique o ocorrido e seu impacto. Use um verbo no botão. Omita exclamações e códigos de erro. -->
<sf-alert-bar id="system-bar" size="1/2" label="Notificações importantes"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: 'O painel ficará indisponível durante a manutenção programada para 16 de novembro, das 2h às 3h, horário de Brasília.'};
  bar.items = [
    {id: 'disk', level: 'error', text: 'O disco está 98% cheio. Em breve, os sites não terão espaço para salvar arquivos e bancos de dados.', source: 'Servidor', action: {label: 'Liberar espaço', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'Your SIMAI Pro license expires on 30 de novembro.', action: {label: 'Renovar', href: '/licence'}, acknowledge: {label: 'Marcar como lida'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: 'Marcar como lida'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## Onde se aplica

- Painel de servidor SIMAI Pro para problemas de licença, disco ou disponibilidade do site.
- Interface de administração da Larena para licença, período experimental e avisos de manutenção.
- Sites de clientes para manutenção e interrupções, com `size="1"`.

## Cuidados com o layout

A lista Mais N expande abaixo da barra no fluxo de página e empurra o conteúdo para baixo. Para muitos eventos que os usuários podem ler mais tarde, use o centro de notificação, que abre um painel sobre a página.

## Veja também

- [Faixa de aviso](/pt-br/smart/feedback/alert-bar/) componente
- [Escolha do tipo de mensagem](/pt-br/recipes/notify/which-message/)
- [Alerta](/pt-br/smart/feedback/alert/) e [torrada](/pt-br/smart/feedback/toast/)
