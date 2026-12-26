---
title: "Salvamento e erros no formulário"
description: "Mostrar progresso enquanto um formulário salva, confirmar o sucesso, vincular erros de validação a campos entre guias e lidar com um registro alterado por outro usuário."
---

# Salvamento e erros no formulário

Um registro pode exigir edições em várias abas. Ao salvar, deixe claro se as alterações foram gravadas, onde está o primeiro erro e se outra pessoa alterou o mesmo registro. Durante a solicitação, mostre que o botão está ocupado. Em caso de sucesso, exiba brevemente “Salvo” no canto. Em caso de erro, apresente um resumo acima do formulário, mensagens junto aos campos e contadores nas abas. Se houver uma edição concorrente, apresente um alerta com as duas ações disponíveis.

## Exemplo

Escolha uma resposta do servidor e selecione Salvar. Com três erros, o foco se move para o resumo. Vá para o primeiro erro abre a guia relevante e concentra o campo.

:::example {id="recipes/save-and-errors/overview" label="Artigo de notícias" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## Quando usar

| Situação | O que usar |
|:---|:---|
| O usuário envia o registro com Salvar | Esta receita |
| Muitos campos estão espalhados entre abas | Esta receita com erro conta nas abas |
| Dois usuários podem editar o registro ao mesmo tempo | Esta receita com uma notificação de conflito |

Use outro padrão quando:

- Uma configuração se aplica imediatamente, como um interruptor ou aparência de mesa. Nenhuma mensagem salva é necessária.
- O formulário tem um campo, como pesquisa ou assinatura. Mostre o erro ao lado do campo e omita o resumo.
- Muitos passos devem ser concluídos em ordem. Use um assistente com [Passos](/pt-br/smart/navigation/steps/).

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Resumo acima do formulário com a contagem de erros e um link para o primeiro erro, mostrado para dois ou mais erros | [Alerta](/pt-br/smart/feedback/alert/) | `status="error"`, `action-text="Ir para o primeiro erro"`. Mova o foco para o resumo. |
| Conta de erro em cada guia | [Tabs](/pt-br/smart/navigation/tabs/) | `items[].errors` e `goToError()` |
| Borda de campo vermelho e texto de erro abaixo do campo | [Campo de texto](/pt-br/smart/forms/inputs/) | `invalid`, `error-message` |
| Salvar os restos disponíveis e mostra progresso durante a submissão | [Botão](/pt-br/smart/actions/buttons/) | `loading` |
| Cancel, separado por uma lacuna de 8 | [Botão](/pt-br/smart/actions/buttons/) | `appearance="ghost"`, `scheme="on-surface"` |
| Alterações não salvas abaixo dos botões | Linha de status da página | `text-1/2 color-on-surface-variant` |
| A resposta bem sucedida do servidor é descartada automaticamente. Uma falha de salvamento permanece até ser descartada. | [`SF.notify`](/pt-br/guide/functions/actions/notify/) | `status`, `title`, `action`. Para erros, use `duration: 0`. |
| Alerta de conflito acima do formulário com duas respostas | [Alerta](/pt-br/smart/feedback/alert/) | `status="warning"`, veja sua versão em `action-text` e salvar o meu em `secondary-action-text` |

## Estados

:::example {id="recipes/save-and-errors/states" label="Salvar estados" preview=sandbox}
:::

Abra um novo registro com campos vazios. Mostrar erros somente após a primeira Salvar, permitindo que o usuário digite antes da validação aparecer.

## No celular

Use uma coluna, abas igualmente largas e botões em uma única linha abaixo do formulário. Abra o exemplo em tela cheia e selecione a largura do telefone.

:::example {id="recipes/save-and-errors/phone" label="Celular" preview=sandbox}
:::

## Densidade

Defina `data-sf-density="compact"` Campos, guias e botões todos se movem para baixo uma etapa de tamanho.

:::example {id="recipes/save-and-errors/density" label="Densidade" preview=sandbox}
:::

## Textos da interface

| Situação | Use | Evite |
|:---|:---|:---|
| Sucesso | “salva” | “Os dados foram salvos com sucesso!” |
| Resumo | “Não salvo: 3 erros” · “Vá para o primeiro erro” | “Form preenchido incorretamente” |
| Campo | “Use apenas letras, números e hífens latinos.” | “Formato inválido” |
| Edição simultânea | Ana editou este registro às 14:32 · “Ver a versão” · “Salve o meu” | “Conflito de versão (409)” |
| Sem conexão | “Não salvo: sem conexão. Suas edições ainda estão no formulário.” · “Repetir” | “Erro de rede” |

## Acessibilidade

- Após um Save mal sucedido, concentre o resumo em dois ou mais erros ou o campo inválido em um único erro.
- Marque campos inválidos e ligue cada mensagem de erro ao seu campo para que os leitores de tela os anunciem juntos.
- Inclua a contagem de erros no nome acessível de uma guia, como “Pesquisar, 2 erros”.
- Um botão ocupado anuncia que o trabalho está em andamento. Prensas repetidas não enviam nenhum pedido adicional.
- Ordem do teclado: campos na guia, Salvar e Cancelar. Mover para a esquerda e para a direita entre as guias.

## Boas práticas

- **Manter o Salvar ativado.** A apresentação de entrada inválida exibe o resumo e leva ao primeiro erro para que o usuário possa encontrar o problema.
- **Coloque erros de validação ao lado de seus campos.** Reserve um brinde para uma solicitação de salvamento que não pôde chegar ao servidor.
- **Deixe o usuário resolver as mudanças simultâneas.** Ofereça-se para ver a outra versão ou salvar a sua própria.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Salvamento e erros no formulário, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-button para “Salvar”. Durante a solicitação, use loading e mantenha o botão habilitado; omita disabled.
2. Após salvar, chame SF.notify({status: 'success', title: 'Salvo'}) e aguarde o fechamento automático.
3. Para erros de validação do servidor, aplique invalid e error-message nos campos e tabs.items[].errors nas abas afetadas. Com dois ou mais erros, mostre sf-alert status="error" acima do formulário com “Falha ao salvar: N erros” e action-text="Ir para o primeiro erro". Ligue a ação a tabs.goToError() e foque o resumo. Com um único erro, foque diretamente o campo.
4. Se a conexão ou a permissão falhar, chame SF.notify({status: 'error', duration: 0, action: {label: 'Tentar novamente'}}). Preserve a edição e mostre “Há alterações não salvas” abaixo dos botões.
5. Se outra pessoa alterou o registro, exiba sf-alert status="warning" acima do formulário com “<nome> editou este registro às <hora>”, action-text="Ver a outra versão" e secondary-action-text="Salvar a minha".
6. Após “Salvar”, coloque “Cancelar” com espaço de 8, appearance="ghost" e scheme="on-surface". -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="Seções de registro" items='[{"id":"main","label":"Geral"},{"id":"seo","label":"Buscar"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="Endereço da página" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="Descrição da pesquisa" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="Salvar"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="Cancelar"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: 'Salvo'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `Falha ao salvar: ${errors.length} erros`);
        alert.setAttribute('action-text', 'Ir para o primeiro erro');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // o elemento hospedeiro renderiza o contorno de forma assíncrona
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: 'Não foi possível salvar: conexão perdida', text: 'As alterações continuam no formulário.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## Onde se aplica

- Formulários de registro Larena para notícias, produtos e páginas.
- SIMAI Pro detalhes do registro.
- Email rascunhos e envio.

## Observações

Monte os campos, guias e alertas como no exemplo. A página fornece o resumo de erros, o tratamento de foco e o aviso de alterações não salvas.

## Veja também

- [Escolha do tipo de mensagem](/pt-br/recipes/notify/which-message/)
- [Detalhes do registro](/pt-br/recipes/edit/record-card/)
- [Tabs](/pt-br/smart/navigation/tabs/), [Campo de texto](/pt-br/smart/forms/inputs/), [Alerta](/pt-br/smart/feedback/alert/)
