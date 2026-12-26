---
title: "Escolha do tipo de mensagem"
description: "Escolha o lugar certo para uma mensagem com base no que aconteceu: uma barra de alerta, alerta inline, brinde, centro de notificação ou aviso de confirmação."
---

# Escolha do tipo de mensagem

Toda mensagem deve explicar o que aconteceu e o que fazer em seguida. Escolha o local conforme o assunto: o produto inteiro, a página atual, uma ação recente, um histórico ou uma decisão pendente. Um erro de salvamento em uma faixa global pode alarmar quem não foi afetado. Um aviso de disco cheio em uma mensagem temporária pode passar despercebido.

## Exemplo

Escolha um evento para ver onde sua mensagem pertence. “Gravar salvo” e “Sem conexão” mostram um brinde em um canto da janela.

:::example {id="recipes/which-message/overview" label="O que aconteceu" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## Quando usar

| O que aconteceu | Colocação | Componente | Quando desaparece |
|:---|:---|:---|:---|
| Uma condição de todo o produto precisa de ação: espaço em disco, uma licença expirante ou um site não responsivo | Barra acima do cabeçalho | [Faixa de aviso](/pt-br/smart/feedback/alert-bar/) | Quando a condição é limpa. Erros só podem ser minimizados. |
| Condição de página ou seção: modo somente leitura, registros ocultos por um filtro ou acesso parcial | Início da página ou seção | [Alerta](/pt-br/smart/feedback/alert/) | Quando a condição desaparece |
| Um resultado de ação: salvo, enviado ou falhado por causa de um problema de conexão | Empilhado em um canto da janela | [`SF.notify`](/pt-br/guide/functions/actions/notify/) exibe a [torrada](/pt-br/smart/feedback/toast/) | O sucesso desaparece automaticamente. Descarte um erro com o botão fechar. |
| Erros de campo do formulário após salvar | Resumo acima do formulário e texto ao lado de cada campo | [Alerta](/pt-br/smart/feedback/alert/) e [campo](/pt-br/smart/forms/inputs/) | Quando os erros são corrigidos |
| História dos eventos e quem realizou cada ação | menu de administração | Centro de notificação Larena | Retido na História |
| É necessária uma decisão: excluir, substituir ou sair sem salvar | Ao lado do botão ou em uma caixa de diálogo | [Confirmação](/pt-br/smart/actions/confirm/) | Depois que o usuário responde |

Distinções comuns:

- Use feedback local para uma ação de botão. Mostrar “Salvado” acima de todo o produto dá-lhe proeminência indevida.
- Mostrar erros de campo ao lado dos campos relevantes e em um resumo acima do formulário. Reserve um brinde para uma poupança que falhou porque o servidor era inacessível ou o acesso foi negado.
- Para exclusão reversível do próprio item de um usuário, ofereça Desfazer sem pedir confirmação. [Exclusão](/pt-br/recipes/remove/delete/).
- Para uma chamada dentro de um artigo, use um `info` Alerta sem botões.

## Componentes

Os componentes da mensagem compartilham estas convenções:

| Parte | Convenção Partilhada | Configuração |
|:---|:---|:---|
| Estado transmitido em palavras e cores | O mesmo vocabulário em todo | `status`: `neutral`, `info`, `success`, `warning`, `error` |
| Botão primário tonal e botão secundário moderado | Um par consistente de estilos de botões | `action-text`, `secondary-action-text` |
| Ações ao lado do texto, movendo-se abaixo dele em larguras estreitas | Uma regra de layout | `actions-layout="auto"` ou `"under"` |
| Reserve o link inline para “Saiba mais” | Uma localização | Em `supporting-text` |
| Altura consistente do botão | Baixa altura na barra de alerta | Automático |

## Estados

Cada estado nesta receita é representado pela mensagem em seu local apropriado.

:::example {id="recipes/which-message/states" label="Estados" preview=sandbox}
:::

## No celular

Em telas estreitas, os botões se movem abaixo do texto e se alinham com o início. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/which-message/phone" label="Celular" preview=sandbox}
:::

## Densidade

Na interface de administração, definir `data-sf-density="compact"` na raiz para reduzir o texto da mensagem, preenchimento e botões por um passo.

:::example {id="recipes/which-message/density" label="Densidade" preview=sandbox}
:::

## Como redigir a mensagem

- **Cabeça:** dizer o que aconteceu, por exemplo, “Registro salvo” ou “Disco 98% cheio”.
- ** Texto de suporte:** explicar o impacto e o que fazer, por exemplo “Sites pararão de salvar arquivos”.
- **Button:** use um verbo de ação como “Repetir”, “Cancelar” ou “Libertar espaço”. Evite um genérico “OK”.
- Mantenha as marcas de exclamação e códigos de erro fora do cabeçalho. Se o suporte precisar de um código, inclua-o no texto de apoio.

## Acessibilidade

- A região de notificação de página compartilhada anuncia torradas de erro imediatamente e outros brindes educadamente. O temporizador pausa enquanto o ponteiro ou o foco do teclado está no brinde.
- A barra de alerta é uma região chamada “Avisos importantes”. Permanece em silêncio na carga inicial e anuncia novas mensagens.
- Um alerta em linha deixa o foco no lugar. Seus botões são controles nativos acessíveis com Tab.
- Após um Save mal sucedido, mova o foco para o resumo de erros acima do formulário. “Vá para o primeiro erro” concentra o primeiro campo inválido.
- Em um prompt de confirmação, concentre a resposta segura. Esc cancela e Enter não exclui.

## Boas práticas

- **Dê a cada resultado um local.** Mostrar “Salvado” uma vez, seja em um brinde ou em um alerta inline.
- **Mantenha erros de formulário ao lado dos campos.** Um brinde genérico “Forma inválida” pode desaparecer antes que o usuário encontre o campo.
- **Reserve a barra de alerta para o status do produto.** Use feedback local para resultados de ação.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Escolha do tipo de mensagem, versão ui-1ed6b6c9a040.
Regras:
1. Para uma condição do produto inteiro que exige ação, use sf-alert-bar acima do cabeçalho até a situação ser resolvida.
2. Para uma condição da página ou seção, coloque sf-alert no início da página e remova-o quando a condição deixar de existir.
3. Após uma ação, use SF.notify({status, title, text, action}). Deixe mensagens de sucesso desaparecerem automaticamente. Para erros, defina duration: 0.
4. Para erros de campo, mostre acima do formulário sf-alert status="error", o resumo “Falha ao salvar: N erros” e a ação “Ir para o primeiro erro”. Use invalid e error-message nos campos. Reserve SF.notify para falhas que impeçam o salvamento no servidor, como falta de conexão ou permissão.
5. Mantenha o histórico na central de notificações do produto. Evite empilhar mensagens temporárias.
6. Para uma decisão, use sf-confirm. Para opções destrutivas, use status="danger" e destructive e foque “Cancelar”. Para uma ação pessoal reversível, execute-a e ofereça “Desfazer”.
7. No título, descreva o ocorrido; no botão, use um verbo. Omita exclamações e códigos no título. -->
<sf-alert status="warning" heading="A seção de catálogo é somente leitura"
  supporting-text="Os produtos estão sendo transferidos para um novo armazém. A edição deve ser retomada por volta das 15:00."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="Apagar a secção Promoções?"
  consequence="Isso excluirá permanentemente todos os 24 registros na seção." accept-text="Delete seção" decline-text="Cancelar"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: 'Registro salvo'});
      else showSummary(await answer.json()); // resumo acima do formulário e erros ao lado dos campos
    } catch {
      SF.notify({status: 'error', title: 'Não foi possível salvar: conexão perdida', text: 'As alterações continuam no formulário.', duration: 0,
        action: {label: 'Tentar novamente', onSelect: () => save(record)}});
    }
  }
</script>
```

## Onde se aplica

Ao longo da interface de administração Larena, SIMAI Pro painel do servidor, correio, portal e sites de clientes.

## Veja também

- [Barra de alerta do sistema](/pt-br/recipes/notify/system-bar/)
- [Erros de salvamento e de formulário](/pt-br/recipes/edit/save-and-errors/)
- [Exclusão](/pt-br/recipes/remove/delete/)
- [Notificações com `SF.notify`](/pt-br/guide/functions/actions/notify/)
