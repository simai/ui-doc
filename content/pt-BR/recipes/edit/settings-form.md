---
title: "Formulário de configurações"
description: "Configurações de registro ou aplicativo de grupo em cartões com campos e caixas de seleção rotulados, forneça uma ação Salvar e notifique o usuário do resultado."
---

# Formulário de configurações

Use esta página para configurações de um site, projeto ou perfil. Dê a cada seção um cartão com título. Coloque “Salvar” e “Cancelar” após a última seção, mostre erros junto aos campos e confirme o salvamento com uma notificação breve no canto da tela.

## Exemplo

Limpar o nome e selecione Salvar. O campo explica o que corrigir e recebe foco. Digite um nome e salve para ver a confirmação no canto. Cancelar restaura os valores originais.

:::example {id="recipes/settings-form/overview" label="Definições do site" preview=sandbox log="change" log_console=true log_open=false}
:::

## Quando usar

- Mais de cinco ou seis configurações se enquadram em seções significativas.
- O usuário aplica as alterações junto com um botão.

Para uma ou duas configurações que se aplicam imediatamente, coloque interruptores na página sem um botão Salvar. Use o [menu de configurações](/pt-br/smart/navigation/settings/) para visualizar preferências como densidade, colunas e ordem de classificação. Coloque um formulário curto com dois ou três campos em uma caixa de diálogo. Para configurações herdadas de todos os sites, veja [Página de configurações do administrador](/pt-br/recipes/edit/admin-settings/).

## Estados

Depois de salvar, exibir um erro em cada campo inválido com instruções para corrigi-lo. Ao salvar, marque o botão como ocupado e ignorar pressionamentos repetidos. Confirme o sucesso brevemente. Se a economia falhar, mantenha as edições no formulário e ofereça Retry na notificação.

:::example {id="recipes/settings-form/states" label="Estados de formulário de configurações" preview=sandbox}
:::

## No celular

No celular, seções de pilha verticalmente. Os campos abrangem toda a largura com rótulos acima deles. Mantenha Salvar e Cancelar em uma linha abaixo do formulário. Abra o exemplo em tela cheia e selecione a largura do telefone.

:::example {id="recipes/settings-form/phone" label="Celular" preview=sandbox}
:::

## Densidade

Use densidade compacta para configurações de administração. Defina `data-sf-density="compact"` na raiz da tela para reduzir campos, caixas de seleção e botões por um passo de tamanho.

:::example {id="recipes/settings-form/density" label="Densidade" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Cabeça e migalhas | [Cabeçalho de página](/pt-br/smart/composite/page-header/) | `heading` e uma trilha através do registro que possui essas configurações |
| Seção | [Cartão](/pt-br/components/content/card/) | `section.sf-card` com um `h2`. Use `gap-3` entre os cartões e o seu próprio preenchimento no interior. Limite a coluna do formulário a `max-w-h0`. |
| Campos de texto | [Campo de texto](/pt-br/smart/forms/inputs/), [Área de texto](/pt-br/smart/forms/textarea/) | Lugar `label` acima do campo. Orientação de fornecimento com `hint` e uso `required` e `error-message` campos obrigatórios. |
| Uma escolha | [Botões de rádio](/pt-br/smart/forms/radio/) | Grupo em a `fieldset` com a `legend`. Dar opções a `description`. |
| Ligado ou desligado | [Caixa de seleção](/pt-br/smart/forms/checkbox/) | Use `label` e `description`. Use uma caixa de seleção para um valor enviado com Salvar. Um interruptor entra em vigor imediatamente. |
| Partes de uma resposta | [Campo de texto](/pt-br/smart/forms/inputs/) | Cidade e código postal em um `flex flex-wrap gap-1` Linha. Tamanho o campo wrappers para a resposta: `w-e6` pelo código postal e `flex-auto w-f6` para a cidade. |
| Acções | [Botão](/pt-br/smart/actions/buttons/) | Salvar usos `native-type="submit"` com a aparência padrão. Cancelar usos `native-type="reset"`, `appearance="ghost"`, e `scheme="on-surface"`. |
| Resultado | [Toast](/pt-br/smart/feedback/toast/) | `status="success"` e `duration="5000"` em um recipiente de canto com `role="status"` |

## Acessibilidade

- Dê a cada campo um rótulo visível. Associe a dica e o erro com o campo para que um leitor de tela os anuncie juntos.
- Após salvar com erros, mova o foco para o primeiro campo inválido.
- Usar a `fieldset` e `legend` para o grupo de rádio “Quem pode ver o site?”
- Anuncie o resultado salvo, por exemplo, “Configurações salvas”.
- A ordem do teclado segue os campos em cada seção, em seguida, Salvar e Cancelar.

## Boas práticas

:::example {id="recipes/settings-form/do-dont" label="Boas práticas"}
:::

- **Use pouca ênfase para Cancelar.** Vermelho implica exclusão ou uma ação irreversível. Dê Cancelar uma aparência não preenchida.
- **Explique a correção no campo.** Um banner de erro genérico acima do formulário força o usuário a procurar pelo problema.
- **Coloque as etiquetas acima dos campos.** Eles permanecem visíveis enquanto o usuário digita. Reserve o espaço reservado para um exemplo de formato.
- **Use um botão Salvar por formulário.** Botões separados em cada cartão deixam os usuários inseguros sobre quais configurações foram salvas.
- **Reserve campos preenchidos para pesquisa e filtros acima de uma tabela. Coloque campos em um cartão de seção antes de colocá-los em uma área cinza. Veja [Formas: fundos e agrupamento](/pt-br/guide/colour/forms/).

Quando as mesmas configurações aparecem em uma gaveta, grupos separados com cabeçalhos e divisores, como em [Filtros em um painel lateral](/pt-br/recipes/find/filter-drawer/). Omitir cartões aninhados. No celular, empilhar os campos da cidade e código postal e manter os botões no final do formulário.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Formulário de configurações, versão ui-1ed6b6c9a040.
Regras:
1. Defina data-sf-density="compact" na raiz. Use sf-header-page com a trilha até o registro.
2. Organize o formulário em uma coluna max-w-h0. Para cada seção, use section.sf-card com h2 class="m-0 text-1 weight-medium".
3. Coloque um rótulo acima de cada campo. Use placeholder para exemplos de formato e hint para instruções. Use a borda padrão, sem appearance="filled". Agrupe partes da mesma resposta em uma linha flex flex-wrap gap-1, com largura adequada ao valor. Por exemplo, div class="w-e6" para o CEP e div class="flex-auto w-f6" para a cidade.
4. Em campos obrigatórios, defina required e error-message. Ao detectar um erro, a página define invalid e foca o campo. Dispense uma faixa global de erro.
5. Para uma única escolha, agrupe sf-radio em fieldset com legend. Para uma opção ligada ou desligada, use sf-checkbox com label e description. Evite sf-switch em formulários com “Salvar”, pois o interruptor aplica a alteração imediatamente.
6. Use um único conjunto de ações após a última seção. Para salvar, use sf-button native-type="submit" text="Salvar" com a aparência padrão. Para cancelar, use native-type="reset", appearance="ghost", scheme="on-surface" e text="Cancelar". Omita status="danger".
7. Após salvar, exiba sf-toast status="success" icon="check_circle" duration="5000" em um contêiner role="status" no canto. -->
<div data-sf-density="compact">
  <sf-header-page heading="Definições do site">
    <sf-breadcrumbs slot="path" aria-label="Caminho da página" items='[{"label":"Sites","href":"/sites/"},{"label":"Loja de vento norte","href":"/sites/s1/"},{"label":"Configurações"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">Geral</h2>
      <sf-input id="settings-name" name="name" label="Nome do site" required error-message="Introduza um nome"></sf-input>
      <sf-input name="domain" label="Endereço" input-type="url" placeholder="https://example.ru" hint="Os visitantes usam este endereço para abrir o site"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">Acesso</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">Quem pode ver o site</legend>
        <sf-radio name="access" value="all" label="Todos os visitantes" checked></sf-radio>
        <sf-radio name="access" value="link" label="Qualquer pessoa com o link" description="O site está excluído da pesquisa"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="Exibir nos mecanismos de busca" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">Endereço postal</h2>
      <sf-input name="street" label="Endereço da rua"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="Cidade"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="Código postal" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="Salvar"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Cancelar"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'Configurações salvas');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## Veja também

- [Detalhes do registro](/pt-br/recipes/edit/record-card/) — onde os usuários abrem as configurações
- [Exclusão](/pt-br/recipes/remove/delete/) — configurações destrutivas, como excluir um site ou redefinir seus dados
