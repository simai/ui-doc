---
title: "Exclusão"
description: "Escolha como confirmar a exclusão com base em quem é afetado e se a recuperação é possível: oferecer Desfazer, perguntar na linha ou abrir uma caixa de diálogo que exija o nome do item."
---

# Exclusão

Antes de escolher como excluir um item, verifique quem perderá o acesso a ele e se será possível recuperá-lo. Para um item pessoal recuperável, exclua imediatamente e ofereça “Desfazer” em uma notificação. Para um item compartilhado, peça confirmação na própria linha. Se a exclusão for irreversível e afetar várias pessoas, abra um diálogo, explique as consequências, diga que não será possível desfazer e peça que o usuário digite o nome do item.

## Exemplo

### Item pessoal: oferta Desfazer

Apagar o filtro do “⋯”. menu. Ele desaparece imediatamente, e um brinde no canto oferece Desfazer.

:::example {id="recipes/delete/own" label="Filtro pessoal" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### Artigo compartilhado: perguntar na linha

Ative o ícone do lixo. A linha se torna uma pergunta. Cancelar restaura a linha e retorna o foco para o botão de lixo.

:::example {id="recipes/delete/shared" label="Arquivo do projecto" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### Apagamento irreversível: abra uma janela

Ative o site Ativar Delete, em seguida, o botão vermelho sem digitar o nome do site. Foco se move para o campo, e uma explicação aparece abaixo dele.

:::example {id="recipes/delete/final" label="Apagar um site" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## Quando usar

| Item a apagar | Padrão de confirmação |
|:---|:---|
| Pessoal e recuperável: o filtro do usuário, rascunho ou visualização de tabela salva | Apague imediatamente e ofereça Desfazer em um brinde. |
| Compartilhado: arquivo do projeto, comentário ou membro | Pergunte na linha onde o usuário ativou Delete. |
| Irreversível ou afeta muitas pessoas: site, banco de dados ou todos os dados | Abra uma caixa de diálogo. Descreva as consequências, diga “Isso não pode ser desfeito” e exija o nome do item. |

Aplique as mesmas duas perguntas a outras ações destrutivas, como parar um site ou redefinir configurações.

## Estados

Eliminar um item pessoal e recuperável imediatamente e oferecer Desfazer em um brinde. Enquanto a exclusão estiver em andamento, mostre o botão como ocupado. Se a exclusão falhar, explique por que em um alerta e ofereça “Tentar novamente”. O estado vazio após a exclusão explica onde encontrar o item removido.

:::example {id="recipes/delete/states" label="Estados" preview=sandbox}
:::

## No celular

Nos telefones, abra a caixa de diálogo de confirmação em tela cheia. Empilhe botões de largura total com a ação destrutiva primeiro. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/delete/phone" label="Celular" preview=sandbox}
:::

## Densidade

Para confirmação do administrador, defina `data-sf-density="compact"` reduzir o texto, o campo e os botões por um passo de tamanho.

:::example {id="recipes/delete/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Apagar no menu de linha | [Lista](/pt-br/smart/content/list/) | Uma ação `{id: 'delete', destructive: true}` E `actions` |
| Desfazer | [Toast](/pt-br/smart/feedback/toast/) | `title` nomeia o item excluído. Definir `action-text="Undo"` e `duration="8000"`. |
| Botão de lixo na linha | [Botão de ícone](/pt-br/smart/actions/icon-buttons/) | `icon="delete"`, `appearance="ghost"`, `scheme="on-surface-variant"` e um `aria-label` nomeando o item |
| Confirmação inline | [Confirmação](/pt-br/smart/actions/confirm/) | Use `question` identificar o item e as pessoas que o perderão. Definir `status="danger"` e `accept-text="Excluir"`. |
| gatilho de diálogo | [Botão](/pt-br/smart/actions/buttons/) | `status="danger"` `appearance="outline"`, `data-sf-modal-open` |
| Diálogo | [Diálogo modal](/pt-br/smart/overlays/modal/) | Use uma pergunta nomeando o item para `heading`. Coloque o formulário em `slot="content"` e defina `show-footer="false"`. |
| Consequências | Callout | Use `bg-surface-container radius-surface p-1`. Coloque o aviso final em sua própria linha com `weight-5`. |
| Nome campo | [Campo de texto](/pt-br/smart/forms/inputs/) | Use o rótulo “Para confirmar, digite...” e use `error-message` para explicar o que fazer se o usuário ativar Excluir muito cedo. |
| Acções de diálogo | [Botão](/pt-br/smart/actions/buttons/) | Coloque um vermelho cheio `status="danger"` primeiro botão, depois Cancelar com `appearance="ghost"` e `scheme="on-surface"`. |

## Acessibilidade

- Use `role="alertdialog"` Coloque o foco inicial em Cancelar.
- `Escape` fecha a caixa de diálogo e retorna o foco para o botão que abriu.
- Associe o campo de nome com instruções especificando o que digitar.
- Dê ao botão Desfazer na torrada um nome claro e acessível. Mantenha a torrada visível enquanto ela contém foco.

## Boas práticas

:::example {id="recipes/delete/do-dont" label="Boas práticas"}
:::

- **Nomeie o item na pergunta.** “dezembro de Exclua estimate.xlsx?” dá ao usuário uma escolha concreta. Os usuários são susceptíveis de aceitar um genérico “Tem certeza?” sem lê-lo.
- **Distingue uma ação destrutiva de um erro.** Ambos usam vermelho. Botões e itens de menu usam `status="danger"` para ações destrutivas. Campos, mensagens e alertas usam `error` por erros.
- **Deixe os usuários desfazerem suas próprias alterações recuperáveis.** Solicitações de confirmação repetidas para itens facilmente restaurados treinam os usuários a descartar avisos sem lê-los.
- **Mantenha o botão de diálogo destrutivo preenchido e ativado.** Se o nome necessário estiver faltando, a ativação concentra o campo e explica o que entrar.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Exclusão, versão ui-1ed6b6c9a040.
Regras:
1. Escolha o nível de confirmação a partir de quem perde acesso ao item e da possibilidade de recuperação.
2. Se o item pertencer ao próprio usuário e a ação for reversível, exclua imediatamente. Mostre sf-toast com título como “Item excluído”, action-text="Desfazer" e duration="8000". Restaure o registro em sf-toast-action.
3. Para itens compartilhados, substitua a linha por sf-confirm. Em question, identifique o item e quem será afetado. Use status="danger" e accept-text="Excluir". “Cancelar” restaura a linha e devolve o foco ao botão da lixeira.
4. Para exclusão permanente, abra sf-modal com um título que pergunte pelo item específico. Insira o formulário em slot="content" e use show-footer="false". Mostre as consequências em bg-surface-container radius-surface p-1. Escreva “Esta ação não pode ser desfeita” em uma linha com weight-5. Rotule o campo com “Para confirmar, digite <nome>”.
5. Coloque primeiro o sf-button preenchido vermelho com native-type="submit" status="danger". Depois, coloque “Cancelar” com appearance="ghost" scheme="on-surface" data-sf-modal-close. Se o envio ocorrer cedo demais, defina invalid e foque o campo.
6. O diálogo exibe uma cópia do formulário. Registre os ouvintes de submit e input em document.
7. Use status="danger" para botões e itens de menu e error para campos e mensagens. Evite a pergunta genérica “Tem certeza?”. -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="Excluir site" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="Apagar o site de exemplo de loja?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">Isso excluirá o site, 3 bancos de dados, 1,2 GB de arquivos e 14 backups.</p>
        <p class="m-0 weight-medium">Esta ação é permanente.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="Para confirmar, digite shop-exemplo" autocomplete="off" error-message="Entre shop-exemplo para confirmar a exclusão"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="Excluir site"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="Cancelar" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

Definir a largura da caixa de diálogo com `width`. A página constrói a chamada explicando as consequências.

## Veja também

- [Lista de registros](/pt-br/recipes/find/resource-list/)
- [Cartão de registo](/pt-br/recipes/edit/record-card/) Com a exclusão no “⋯menu
