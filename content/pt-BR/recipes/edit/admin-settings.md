---
title: "Configurações do painel administrativo"
description: "Crie uma seção de configurações de administrador com sf-form, valores herdados, uma barra de Salvar e Cancelar pegajosa, confirmação de mudanças arriscadas, publicação e um guarda não salvo."
---

# Configurações do painel administrativo

Nas áreas administrativas do Larena e do SIMAI Pro, cada seção de configurações do site tem uma página própria e uma entrada na coluna “Site” do menu. Use um único `sf-form`, com a barra “Salvar” e “Cancelar” no rodapé. Indique de onde vem cada valor. Enquanto a solicitação estiver em andamento, mostre o botão “Salvar” ocupado. Após a resposta, informe o horário, por exemplo, “Salvo às 14:35”. Se houver alterações pendentes, peça confirmação antes de sair.

## Exemplo

O campo mostra a substituição do site e seu valor herdado, como “Personalizado para simai.ru · Todos os sites: Brasília, UTC−3”, com uma ação de valor herdada Restaurar. O campo de linguagem explica por que está bloqueado em um nível superior. Ligue o modo de manutenção e selecione Salvar para ver uma confirmação que explica a mudança. A visualização na barra superior mostra o que os visitantes verão. Publicar torna público.

:::example {id="recipes/admin-settings/overview" label="Seções de configuração geral" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## Quando usar

- Um site usa o valor Todos os sites até que ele forneça uma substituição.
- Um grupo de mudanças salvas com um botão, incluindo valores cujas consequências exigem confirmação.

Para preferências de tela, como densidade e colunas, use o [menu de configurações](/pt-br/smart/navigation/settings/). Para configurações pessoais de um usuário, veja [Perfil](/pt-br/recipes/edit/profile/).

## Fonte de valor

Mostrar uma linha abaixo de um campo em dois casos:

- **O site é substituído.** Mostrar texto como “Personalizado para simai.ru · Todos os sites: Brasília, UTC−3” e uma ação de valor herdada da restauração de baixa ênfase. Ele define o valor compartilhado e emite `sf-form-reset-field`, que a página pode cancelar.
- ** Bloqueado em um nível superior.** Faça o campo somente leitura e explique por que, por exemplo, “Locked for all sites. Only an installation administrator can change this setting.”

Os valores herdados comuns não precisam de rótulo individual. Uma única linha acima do formulário indica o escopo, por exemplo “As alterações se aplicam a simai.ru” A forma `origin` O texto do texto é definido. O campo `origin` Especifica o valor herdado (`{value}`) ou um bloqueio (`{locked, reason}`).

## Poupança

- Coloque uma única ação Salvar em um rodapé pegajoso na parte inferior do formulário (`footer="sticky"`).
- A página chama `preventDefault()` no evento `sf-form-submit` para controlar o salvamento, em seguida, define `busy`. Salvar mostra um indicador de carregamento, Cancelar não está disponível e os campos tornam-se somente leitura. O evento contém `value` e `inherited`, as chaves dos campos usando um valor de nível superior.
- No sucesso, chamada `saved()` Para exibir “Salvado às 14:35” na linha de status até a próxima edição. Passe os erros de campo para `setErrors({errors})`. Na falha da conexão, ajuste `busy = false` e mostrar uma notificação com “Tentar novamente”. Mantenha as edições no formulário.
- Confirme uma configuração consequencial, como ativar o modo de manutenção ou desabilitar um código de login, antes de salvar. Use uma caixa de diálogo de perguntas (`sf-modal size="question"`) com `sf-confirm status="danger"`. Explique a consequência e ofereça Save and Cancel.

## Publicação

As alterações que afetam os visitantes são inicialmente visíveis apenas para administradores. Até a publicação, mostrar um [barra de alerta](/pt-br/smart/feedback/alert-bar/) com uma explicação, Preview (um diálogo com [confirmação da alteração](/pt-br/smart/actions/confirm-change/) antes e depois), e publicar.

## Sem sair sem poupar

Com `guard`, clicando em um link de menu ou breadcrumb enquanto as edições não são salvas pergunta “Deixar sem salvar?” A ação Red Discard sai e restaura os valores salvos. A ação de edição de baixa ênfase, inicialmente focada Continue editando a ação permanece na página. O navegador lida com o fechamento de uma guia. Um roteador personalizado pode chamar `confirmLeave()`.

## Acesso somente leitura

Mostrar “Apenas leitura: ...” na barra de alerta e no defina `readonly` com a `readonly-reason` Exibir valores como texto e omitir Editar e Salvar.

:::example {id="recipes/admin-settings/read-only" label="Configurações somente leitura" preview=sandbox}
:::

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| layout de administrador | `sf-admin-shell` (pacote SIMAI Admin) | `width="read"`. As seções de configurações são linhas na coluna Site de `sf-admin-menu`. |
| Cabeça e migalhas | [Cabeçalho de página](/pt-br/smart/composite/page-header/) | Defina `heading` A trilha vai do site para as configurações do Site. |
| Formulário | [Formulário](/pt-br/smart/forms/form/) | `labels="start"`, `footer="sticky"`, e `guard`. O formulário `origin` fornece o texto. Uso `origin: {value}` ou `{locked, reason}` em um campo. Uso `propertyType: "email"` para um endereço de e-mail. |
| Configuração arriscada | [Diálogo modal](/pt-br/smart/overlays/modal/), [Confirmação](/pt-br/smart/actions/confirm/) | `size="question"` e `sf-confirm appearance="window" status="danger"` |
| Publicação | [Faixa de aviso](/pt-br/smart/feedback/alert-bar/), [Alteração de confirmação](/pt-br/smart/actions/confirm-change/) | Item com `level: "info"`, Pré-visual como o `action` e publicar como `acknowledge` |
| Falha da ligação | [Toast](/pt-br/smart/feedback/toast/) | `status="error"` e uma ação de repetição |

## Acessibilidade

- Dê a linha de valor-fonte `role="status"` É anunciado quando uma edição faz aparecer.
- Ao mesmo tempo que a forma tem `aria-busy="true"` A Save anuncia que está a carregar.
- Continue a editar no diálogo “Deixar sem salvar?” para que um Enter acidental preserve as edições.
- Explique o acesso somente leitura em texto para que os usuários possam dizer por que a edição não está disponível.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Configurações do painel administrativo.
Regras:
1. Dê a cada seção de configurações sua página com sf-admin-shell width="read". Represente cada seção como uma linha da coluna “Site” em sf-admin-menu.
2. Use um sf-form por página com labels="start", footer="sticky" e guard. Defina em origin {own, above} os rótulos dos níveis de configuração.
3. Para valores herdados, defina origin {value: <valor herdado>}. Para os bloqueados em nível superior, use origin {locked: true, reason}.
4. Em sf-form-submit, chame preventDefault(). Confirme valores destrutivos com sf-modal size="question" e sf-confirm status="danger". Defina form.busy = true. Em caso de sucesso, chame form.saved(). Para erros de validação, use form.setErrors({errors}). Se a solicitação falhar, defina form.busy = false e ofereça “Tentar novamente”.
5. Represente alterações não publicadas em sf-alert-bar. A ação “Ver” abre sf-confirm-change em um diálogo. Use “Publicar” em acknowledge.
6. Se faltar permissão, informe o motivo em um item da faixa e use readonly e readonly-reason="…" no sf-form. -->
<sf-form labels="start" footer="sticky" guard label="Geral">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "Sobreposição para simai.ru", "above": "em todos os sites"},
     "fields": [
       {"key": "name", "label": "Nome do site", "propertyType": "string", "required": true},
       {"key": "from", "label": "Endereço do remetente", "propertyType": "email", "required": true},
       {"key": "tz", "label": "Fuso horário", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "msk", "label": "Brasília, UTC−3"}, {"value": "ekb", "label": "Manaus, UTC−4"}],
        "origin": {"value": "msk"}},
       {"key": "lang", "label": "Idioma do site", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "ru", "label": "Russo"}, {"value": "en", "label": "Inglês"}],
        "origin": {"locked": true, "reason": "Fechado no nível de todos os sites."}}],
     "value": {"name": "SIMAI", "from": "noreply@simai.ru", "tz": "ekb", "lang": "ru"}}
  </script>
</sf-form>
```
