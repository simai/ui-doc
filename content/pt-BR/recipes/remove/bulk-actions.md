---
title: "Seleção de linhas e ações em lote"
description: "Substitua a barra de ferramentas por uma barra “N selecionada”, mantenha até três ícones de ação por linha e peça confirmação antes de uma mudança irreversível."
---

# Seleção de linhas e ações em lote

Em listas, tabelas e caixas de entrada, o usuário pode selecionar várias linhas para publicar, despublicar ou excluir. Assim que houver uma seleção, substitua a barra da lista por “N selecionados” e exiba as ações em lote. Reserve até três ícones por linha para ações frequentes e coloque as demais no menu “⋯”. Antes de uma alteração difícil de desfazer, peça confirmação com um botão vermelho preenchido. Depois, mostre o resultado, como “3 notícias excluídas”, com a opção “Desfazer”.

## Exemplo

Selecione dois ou três itens de notícias. A barra “N selecionada” aparece acima da tabela. A publicação é reversível e entra em vigor imediatamente. Excluir pede confirmação e depois oferece Desfazer.

:::example {id="recipes/bulk-actions/overview" label="Notícias" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

A tabela utiliza [Visualização de dados](/pt-br/sets/view/table/) A página constrói a barra “N selecionada” quando recebe um evento de seleção.

## Quando usar

| Contexto | Use |
|:---|:---|
| Uma ação se aplica a vários registros, como publicação, movimento ou exclusão. | Caixas de seleção de linhas e uma barra “N selecionada” |
| Muitos registros, com busca ou filtros para restringir a seleção | Use o mesmo padrão mais Selecione tudo no cabeçalho da tabela. |
| Uma linha tem uma a três ações comuns. | Mostre-os como ícones de linha. Coloque outras ações em “⋯”. |
| Uma ação sempre se aplica a todos os itens, como lixo vazio. | Coloque um botão acima da lista. Nenhuma seleção é necessária. |
| A seleção fornece um valor de formulário, como um destinatário. | Use um campo de seleção. |
| Itens pessoais, reversíveis, como uma vista salva ou filtro | Faça o desfazer sem uma pergunta. Veja [Exclusão](/pt-br/recipes/remove/delete/). |

## Estados

:::example {id="recipes/bulk-actions/states" label="Estados" preview=sandbox}
:::

## No celular

No celular, mostre apenas a vista da lista. Selecione com uma caixa de seleção ou pressione longa. A barra “N selecionada” fica acima da lista com ações abaixo dela. Use uma caixa de diálogo para confirmação. Abra o exemplo em tela cheia e selecione uma janela de visualização do telefone.

:::example {id="recipes/bulk-actions/phone" label="Celular" preview=sandbox}
:::

## Densidade

Para uma mesa de administração, definir `data-sf-density="compact"` na raiz da tela para reduzir caixas de seleção, ícones e a barra de seleção por um passo de tamanho.

:::example {id="recipes/bulk-actions/density" label="Densidade" preview=sandbox}
:::

## Como redigir a mensagem

| Colocação | Use | Evite |
|:---|:---|:---|
| Barra de seleção | “3 selecionados” · “Limpar seleção” | “3 itens marcados” |
| Pergunta | “Excluir 3 notícias?” | “Tem certeza?” |
| Consequência | “Eles desaparecerão do site e os resultados da pesquisa. Você pode restaurá-los do lixo por 30 dias.” | “Essa ação é irreversível!” |
| Botão | “Excluir 3 itens de notícias” / “Cancelar” | “Sim” / “Não” |
| Depois | “3 notícias itens excluídos” · “Desfazer” | “Operação concluída com sucesso” |

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Caixas de seleção e Selecionar tudo no cabeçalho | [Visualização de dados](/pt-br/sets/view/table/) | A seleção está incorporada. Ouça `sf-view-table-select` com `ids`. |
| Barra “N selecionada” substitui a barra de ferramentas | Página | Ligado `sf-view-table-select`, mostrar a contagem, seleção clara e ações espaçadas 8 px separados. |
| Botões de ação em massa delineados, com a ação destrutiva última | [Botão](/pt-br/smart/actions/buttons/) | `appearance="outline"` e `scheme="on-surface"`. Use `status="danger"` para deletar. |
| Exiba até três ícones na linha e reúna as outras ações em “⋯” | [Visualização de dados](/pt-br/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| Confirmação com a exclusão preenchida e subjugada Cancelar, com foco inicial em Cancelar | [Diálogo modal](/pt-br/smart/overlays/modal/) e [Confirmação](/pt-br/smart/actions/confirm/) | Use `sf-modal size="question" initial-focus="safe"` contendo `sf-confirm status="danger" destructive appearance="window"`. |
| Depois, mostre “N excluído” com Desfazer. | [`SF.notify`](/pt-br/guide/functions/actions/notify/) | `action: {label: 'Undo'}` |

## Acessibilidade

- A tabela recebe foco com uma única parada de Tab. Use ↑ e ↓ para navegar pelas linhas, Espaço para selecionar e Shift+F10 ou a tecla Menu para abrir o menu da linha.
- Inclua o título da linha no nome da caixa de seleção, por exemplo “Selecione a venda de outono”.
- Anuncie a contagem selecionada, por exemplo “3 selecionado”.
- Na caixa de diálogo de confirmação, focus Cancel para que Enter e Space não excluam. Esc cancela. Após a resposta, restaure o foco no botão de ação.

## Boas práticas

- **Ações em grandes quantidades.** Mantenha um botão primário preenchido na tela. Coloque Delete por último com uma borda de cor de perigo.
- **Nomeie os itens a serem excluídos.** Pergunte “Excluir 3 itens de notícias?” e marque o botão “Excluir 3 itens de notícias”.
- **Limpar a seleção após a ação.** Remova a barra “N selecionada” e restaure a barra de ferramentas.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Seleção de linhas e ações em lote, versão ui-1ed6b6c9a040.
Regras:
1. Use a tabela Pro sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always". Omita bulkActions, pois a página monta a barra de seleção.
2. Em sf-view-table-select, leia detail.ids. Se ids.length > 0, substitua a barra por “N selecionados”, “Limpar seleção” (ghost on-surface) e ações separadas por 8 px. Use outline on-surface para ações comuns. Coloque “Excluir” por último com outline status="danger".
3. Aplique imediatamente ações reversíveis, como retirar uma publicação do ar, e ofereça “Desfazer” com SF.notify.
4. Para excluir, abra sf-modal size="question" initial-focus="safe" com sf-confirm status="danger" destructive appearance="window". Use “Excluir N notícias?” em question, explique em consequence o que será removido e se há recuperação, e defina accept-text como “Excluir N notícias”.
5. Depois, chame SF.notify({status: 'neutral', icon: 'delete', title: 'N notícias excluídas', action: {label: 'Desfazer'}}) e limpe a seleção com clearSelection. -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="Limpar seleção"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="Publicar"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="Excluir"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `${ids.length} ${ids.length === 1 ? 'selecionado' : 'selecionados'}`;
  });
</script>
```

## Onde se aplica

- Gravar listas em Larena admin para notícias, produtos e páginas.
- Mesas SIMAI Pro.
- Ações de caixa de correio, como arquivo, marca como lida e excluir.

## Cuidados com o layout

Construa a barra “N selecionada” na página como no exemplo. Evite as ações em massa da própria mesa aqui: ela os torna três botões preenchidos.

## Veja também

- [Listar barra de ferramentas](/pt-br/recipes/find/list-toolbar/)
- [Exclusão](/pt-br/recipes/remove/delete/)
- [Escolha do tipo de mensagem](/pt-br/recipes/notify/which-message/)
- [Visualização de dados](/pt-br/sets/view/table/) e [Confirmação](/pt-br/smart/actions/confirm/)
