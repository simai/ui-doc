---
title: "Formulário em uma janela de diálogo"
description: "Salve um formulário curto sem sair da página. Mostrar erros ao lado dos campos e perguntar antes de fechar uma caixa de diálogo com edições não salvas."
---

# Formulário em uma janela de diálogo

Abra um diálogo quando for possível concluir a tarefa com dois ou três campos sem sair da lista. Apresente os erros junto aos campos e aguarde a resposta do servidor ao salvar. Se houver alterações pendentes quando o usuário pressionar Escape, peça confirmação antes de fechar.

## Exemplo

Selecione uma nova página e, em seguida, crie uma página sem inserir nada. O campo Título mostra um erro e recebe foco. Digite um espaço no Endereço para acionar um segundo erro. Um resumo acima dos campos agora vincula a ambos. Comece a digitar e pressione Escape para ver a confirmação de descarte. Ative a opção de erro do servidor para tentar salvar uma falha.

:::example {id="recipes/dialog-form/overview" label="Nova página" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## Quando usar

| Situação | O que usar |
|:---|:---|
| Criar ou renomear um registro com um a cinco campos sem sair de uma lista | Esta receita |
| Mais de cinco campos, guias ou seções | Uma página separada como [Formulário de configurações](/pt-br/recipes/edit/settings-form/) ou um lado [gaveta](/pt-br/smart/overlays/drawer/) |
| Uma pergunta sim ou não sem campos | Uma pergunta de diálogo ou [confirmação](/pt-br/smart/actions/confirm/) |
| Editar um valor em uma linha de lista | Editar inline no [lista](/pt-br/smart/content/list/) |

## Estados

Os exemplos abaixo estão em linha para que você possa comparar seus estados. Em um produto, estes são estados de um único diálogo modal acima da página.

:::example {id="recipes/dialog-form/states" label="Estados de diálogo" preview=sandbox}
:::

Limite uma caixa de diálogo a cinco campos. Use uma página para formulários mais longos.

## No celular

Abra o exemplo na largura do telefone. As ações do rodapé compartilham a linha igualmente, com a ação primária em primeiro lugar. Uma caixa de diálogo de um campo aparece acima da página, enquanto uma caixa de diálogo de quatro campos preenche a tela.

:::example {id="recipes/dialog-form/phone" label="Dialogs no celular" preview=sandbox}
:::

## Densidade

Em uma interface de administração compacta, o diálogo é um passo de largura mais estreito, seus campos e botões são mais curtos e as ações do rodapé estão mais próximas. Defina a densidade uma vez para a aplicação.

:::example {id="recipes/dialog-form/density" label="Densidade padrão e compacta" preview=sandbox}
:::

## Textos da interface

- Nomeie a tarefa e seu objeto no título: “Nova página” ou “Seção Renomear”.
- Nomeie o botão principal após a ação, como “Criar página” ou “Salvar”.
- Explique a correção sob o campo: “Introduza um título de página” ou “Use apenas letras, números e hífens latinos”.
- Dê a contagem no resumo, como “campos de correção 2” e link para os campos afetados.
- Explique que a entrada foi retida após uma falha no servidor: “O servidor não respondeu. Suas entradas ainda estão aqui. Selecione Criar página para tentar novamente.”
- Pergunte “Fechar sem salvar?” e ofereça Descartar e Continuar a edição.
- Omitir um aviso separado não salvo-alterações. A confirmação no fechamento já protege as edições.

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Diálogo | [Diálogo modal](/pt-br/smart/overlays/modal/) | Defina `heading` para a tarefa e `initial-focus="first"`. Use `close-on-overlay="false"` para manter um diálogo de formulário aberto quando seu pano de fundo é clicado. |
| Resumo do erro | [Alerta](/pt-br/smart/feedback/alert/) | Use `status="error"` com links de campo. Concentre o invólucro com `tabindex="-1"`. Mostre-o para dois ou mais erros. |
| Campos | [Campo de texto](/pt-br/smart/forms/inputs/), [Dropdown](/pt-br/smart/navigation/dropdown/), [Caixa de seleção](/pt-br/smart/forms/checkbox/) | Coluna única com etiquetas acima dos campos. Uso `required` e `error-message` para um campo necessário. |
| Acções | [Botão](/pt-br/smart/actions/buttons/) | Primeiro, coloque a ação primária em primeiro lugar no início, com `native-type="submit"` e `form`. Coloque Cancelar por último, com `appearance="ghost"` e `scheme="on-surface"` Separe-os com `gap-1/3`. |
| Poupança | [Botão](/pt-br/smart/actions/buttons/) | Defina `loading` sobre a ação primária, fazer campos `readonly`, desabilite Cancelar e mantenha a caixa de diálogo aberta. |
| Fechar sem poupar? | [Diálogo modal](/pt-br/smart/overlays/modal/) | Use um segundo diálogo com `size="question"`. Ligado `sf-modal-close` com edições pendentes, chamada `preventDefault()` e pedir confirmação. Coloque Descartar primeiro com `status="danger"`. Dê a ênfase baixa Continue editando o foco da ação. |

## Acessibilidade

Sequência do teclado:

1. A caixa de diálogo abre, o foco move-se para Título e o foco permanece na caixa de diálogo.
2. Abar através dos campos, Criar página, Cancelar e o botão Fechar.
3. Digite um campo de linha única envia o formulário. Para um erro, concentre o campo. Para dois ou mais, concentre o resumo e use seus links para chegar aos campos.
4. Escape fecha uma caixa de diálogo inalterada. Se houver edições, abra a confirmação com foco em Continuar edição. Na demissão, retorne o foco ao botão de abertura.

| Elemento | O que o leitor de tela anuncia | Origem |
|:---|:---|:---|
| Diálogo | “Nova página”, diálogo | `heading` |
| botão Fechar | “Fechado” | Diálogo, no idioma da página |
| Campo inválido | “Título, obrigatório, entrada inválida, Digite um título da página” | `required`, `invalid`, `error-message` |
| Poupança | “Criar página, ocupado” | `loading` |
| Resultado | Página “Bombas de jardim” criada | Linha de status com `role="status"` na página |

## Boas práticas

:::example {id="recipes/dialog-form/do-dont" label="Boas práticas" preview=sandbox}
:::

- **Mantenha a ação primária ativada.** Em uma submissão inválida, explique o problema e mova o foco para o campo. Um botão desativado não dá ao usuário nenhuma maneira de descobrir o que está faltando.
- **Prevenir a demissão de fundo para diálogos de formulário.**Um clique acidental fora do diálogo deve preservar a entrada.
- **Mostrar cada erro ao lado do seu campo.** Adicionar um resumo vinculado acima dos campos para dois ou mais erros.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Formulário em uma janela de diálogo, versão ui-1ed6b6c9a040.
Regras:
1. Use sf-modal com um título de ação, initial-focus="first" e close-on-overlay="false". Organize até cinco campos em uma coluna, com rótulos acima.
2. Use <form slot="content" novalidate>. No rodapé, use um sf-button principal com native-type="submit" e form="<id-do-formulario>". Enter também envia quando o foco está em um campo de linha única.
3. Coloque a ação principal no início do rodapé e “Cancelar” por último com appearance="ghost", scheme="on-surface" e gap-1/3. Posicione ações independentes do registro, como “Excluir produto”, na extremidade oposta.
4. Marque os campos com invalid e error-message. Para um erro, mova o foco para o campo. Para dois ou mais, mostre sf-alert status="error" com links acima dos campos e foque o contêiner com tabindex="-1". Mantenha a ação principal habilitada.
5. Enquanto aguarda o servidor, use loading no botão principal, readonly nos campos e disabled em “Cancelar”. Cancele sf-modal-close durante a solicitação. Em caso de falha, mostre sf-alert status="error" no diálogo e preserve os dados.
6. Se houver edições, marque o diálogo como unsaved. Em sf-modal-close, chame preventDefault() e abra outro diálogo com size="question". Ofereça “Descartar alterações” primeiro, com status="danger". Dê menor ênfase a “Continuar editando” e foque essa ação com data-sf-safe e initial-focus="safe".
7. Omita o aviso de alterações não salvas dentro do diálogo. -->
<sf-modal id="new-page" heading="Nova página" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="Título" required error-message="Digite um título de página"></sf-input>
    <sf-input name="slug" label="Endereço" hint="Pré-visualização: shop.example.ru/catálogo/slug"></sf-input>
    <sf-dropdown name="parent" label="Seção" options='[{"text":"Catálogo","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="Mostrar no menu do site"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Criar página" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="Cancelar" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="Fechar sem poupar?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">O título da nova página e o endereço serão perdidos.</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Descartar alterações" status="danger"></sf-button>
    <sf-button text="Continue editando" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## Onde se aplica

| Produto | Tela |
|:---|:---|
| Administração Larena | Criar uma página ou seção de catálogo, ou renomear um item |
| SIMAI Pro | Criar uma pasta ou editar propriedades de registro |
| simai.io portal | Criar um site ou convidar alguém para um projeto |

## Observações

Monte o formulário a partir dos campos. A página lida com a confirmação de descarte e o layout do telefone, como nos exemplos acima.

## Veja também

- [Diálogo modal](/pt-br/smart/overlays/modal/) — Configurações da caixa de diálogo
- [Formulário de configurações](/pt-br/recipes/edit/settings-form/) — com mais de cinco campos
- [Exclusão](/pt-br/recipes/remove/delete/) — um diálogo confirmando uma ação destrutiva
