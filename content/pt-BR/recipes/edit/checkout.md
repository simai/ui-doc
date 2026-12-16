---
title: "Finalização da compra"
description: "Guia de compradores através do carrinho, entrega, pagamento e confirmação. Mostrar preços e prazos de entrega, restringir datas de entrega, incluir o código de chamada do país e manter o total no botão principal nos telefones."
---

# Finalização da compra

O cliente confere o carrinho, escolhe o método e a data de entrega, informa telefone e endereço, seleciona o pagamento e confirma o pedido. Indique quantas etapas faltam e permita voltar às etapas concluídas sem perder dados. Mostre preços e prazos em cada opção de entrega e permita selecionar apenas datas disponíveis. Mantenha o total visível na coluna da direita no computador e no botão principal no celular.

## Exemplo

Selecione Avançar ou selecione uma etapa concluída para revisitá-la. Escolha um método de entrega diferente para recalcular o total. Limite o exemplo à largura do telefone. O total se move da coluna lateral para o botão Avançar.

:::example {id="recipes/checkout/overview" label="loja chá" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## Quando usar

| Situação | O que usar |
|:---|:---|
| Os compradores fazem suas próprias encomendas no site da loja | Esta receita |
| Dois a seis métodos de entrega e pagamento diferem em preço e tempo | Linhas em um quadro com um preço e tempo em cada linha |
| A entrega não está disponível em algumas datas | Um selecionador de data com limites |
| Reorder de um clique de uma ordem anterior | Um botão e confirmação |
| Um gerente entra na ordem na interface de administração | [Erros de salvamento e de formulário](/pt-br/recipes/edit/save-and-errors/) |
| Passos para acompanhar a ordem após o pagamento | [Status do pedido](/pt-br/recipes/progress/order-status/) |

## Carrinho

Coloque uma caixa de seleção ao lado de cada item, uma caixa de seleção do fabricante acima dos itens do fabricante e selecione tudo acima do carrinho. Remover os itens selecionados remove todos os itens verificados. O controle de quantidade também remove um único item: em uma quantidade de um, o botão menos se torna um botão de lixo. A remoção de itens do carrinho do próprio comprador é reversível, portanto, aplique-o imediatamente e ofereça Desfazer em um brinde.

Selecione um fabricante para selecionar seus itens. Desmarque um item para colocar o fabricante e selecione todas as caixas de seleção em seu estado misto. Selecione Remover selecionado e Desfazer no brinde.

:::example {id="recipes/checkout/cart" label="Carrinho" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## Estados

:::example {id="recipes/checkout/states" label="Estados de checkout" preview=sandbox}
:::

## No celular

A linha de etapa torna-se “Passo 2 de 4.” Os campos formam uma coluna. O total se move da coluna de resumo para o botão principal, por exemplo “Next · Abra o exemplo em tela cheia e selecione a largura do telefone.

:::example {id="recipes/checkout/phone" label="Celular" preview=sandbox}
:::

## Densidade

O checkout da loja usa a densidade padrão. Use a densidade compacta somente quando um gerente fizer as mesmas escolhas na interface do administrador.

:::example {id="recipes/checkout/density" label="Densidade" preview=sandbox}
:::

## Textos da interface

- **Cart.** Use “Selecionar tudo” e “Remover selecionado.” Nomeie o que foi removido na torrada, por exemplo “2 itens removidos do carrinho” ou “Removido do carrinho: tigela de chá, 80 ml”. Incluir Desfazer.
- **Método.** Descreva o serviço que o cliente recebe, por exemplo, “Entrega de curso”, “Ponto de compra” ou “Serviço postal”. Adicione uma breve explicação como “Entregue durante o horário escolhido”.
- **Timing.** Use frases como “2–3 dias” ou “amanhã”. **Preço.** Use um valor como “R$ 350,00” ou “Grátis”.
- **Error.** Explique o que fazer, por exemplo “Escolha um método de pagamento” ou “Introduza o número de telefone completo”.
- ** Botão principal.** No passo final, use “Place order”. Nos telefones, inclua o total, por exemplo “Next · R$ 5.070,00.”

## Componentes

| Parte | Componente | Configuração |
|:---|:---|:---|
| Selecione um item, itens de um fabricante ou todos os itens | [Caixa de seleção](/pt-br/smart/forms/checkbox/) | `checked`. Use `indeterminate` para seleção parcial. |
| Remover todos os itens selecionados | [Botão](/pt-br/smart/actions/buttons/) | Remover utilizações seleccionadas `appearance="ghost"`, `scheme="on-surface"`, e `icon-start="delete"`. Defina `disabled` quando nada é selecionado. |
| Alterar quantidade ou remover um item | [Quantidade](/pt-br/smart/forms/quantity/) | `min="1"`, `removable`, e `remove-label="Remove from cart"` A página que você está procurando não foi encontrada. `sf-input-quantity-remove`. |
| Desfazer após a remoção | [Toast](/pt-br/smart/feedback/toast/) | `SF.notify({action: {label: 'Undo', onSelect}})` |
| Mostrar progresso e revisitar etapas concluídas | [Etapas](/pt-br/smart/navigation/steps/) | `navigation="visited"` e `current`. No celular, use `layout="count"`. |
| Opções de entrega e pagamento em um quadro, com preço e tempo no final de cada linha | [Cartões de seleção](/pt-br/smart/forms/input-choice/) | `layout="list"`, `items[].price`, `term`, `caption`, `badge` |
| Escolha apenas uma data disponível | [Seletor de datas](/pt-br/smart/forms/datepicker/) | `min-date`, `max-date` |
| Feriado ou folga do armazém no calendário | [Data](/pt-br/smart/forms/datepicker/) | `holidays`: `{date, kind, name?}`; o dia é marcado com um ponto e seu nome aparece em uma linha abaixo da grade |
| Campo de telefone com bandeira do país e código de chamada | [Celular](/pt-br/smart/forms/country-code/) | `iso2="br"`, `preferred` |
| Campos de coluna única | Grade da página | `max-w-g8` |
| No início, depois no fim | [Botão](/pt-br/smart/actions/buttons/) | Utilização de costas `appearance="ghost"` e `scheme="on-surface"`. O próximo é primário. |
| Total da ordem à direita ou no botão principal nos telefones | Cartão de página | `bg-surface-card` texto da coluna e botão mostrando “Next” e o total da ordem |
| Resumo antes de colocar a ordem | [Lista de descrição](/pt-br/smart/content/list-description/) | `items[].label`, `value` |

## Acessibilidade

- Nomeie cada caixa de seleção item após o seu item e cada caixa de seleção fabricante após o fabricante. Leitores de tela anunciar uma seleção parcial como misturado.
- O botão de lixo no campo de quantidade tem sua própria parada de tabulação e o nome “Remover do carrinho.” Entrando 0 e pressionando Enter também remove o item.
- Após a remoção, mova o foco para Selecionar tudo. O brinde com Desfazer usa um anúncio educado.

- Métodos presentes como um grupo de rádio rotulado. Para cima e para baixo selecione um método. Tab move-se para o próximo campo.
- Marque a etapa atual e faça os botões de etapas concluídas para que os usuários possam retornar a eles.
- Os dias indisponíveis não podem ser selecionados e são anunciados como indisponíveis.
- Dê à região de resumo o nome “Seu pedido”. Anuncie o total na confirmação, sem repeti-lo a cada alteração. No celular, inclua o total no nome acessível do botão, por exemplo, “Avançar, R$ 5.070,00”.

## Boas práticas

- ** Mostrar preço e tempo na linha de método. ** Os compradores podem comparar métodos sem abrir cada um.
- **Explicar opções indisponíveis.** Manter um método que não pode ser entregue ao endereço da lista, com deficiência e por um motivo.
- **Mantenha o total visível.** Em uma tela estreita, coloque-a no botão principal, onde os usuários podem vê-la sem expandir um painel.

## Bloco para IA

```html
<!-- Receita do SIMAI Framework: Finalização da compra, versão ui-1ed6b6c9a040.
Regras:
1. Mostre Carrinho, Entrega, Pagamento e Confirmação em sf-steps navigation="visited". Em telas estreitas, use layout="count".
2. Para entrega e pagamento, use sf-input-choice layout="list" com label, caption, price, term e badge. Marque opções indisponíveis com disabled e explique o motivo em caption.
3. Para a entrega, use sf-input-date com min-date e max-date. Para um telefone brasileiro, use sf-input-country com iso2="br".
4. Organize os campos em uma coluna com max-w-g8. Coloque “Voltar” no início, com ghost e on-surface, e a ação principal no fim. Na última etapa, use “Finalizar pedido”.
5. No computador, apresente o resumo à direita. Abaixo de 44rem, remova essa coluna e inclua o total no botão principal, por exemplo, “Avançar · R$ 5.070,00”.
6. No carrinho, coloque um sf-checkbox com o nome do produto à esquerda de cada item. Acima de cada fabricante, inclua a seleção do grupo e, acima do carrinho, “Selecionar tudo”. Use indeterminate na seleção parcial. Para excluir os selecionados, use sf-button com ghost, on-surface e icon-start="delete". Sem seleção, use disabled.
7. Use sf-input-quantity com min="1", removable e remove-label="Remover do carrinho". A página remove a linha em sf-input-quantity-remove.
8. Remova imediatamente, sem pedir confirmação. Em seguida, chame SF.notify com “Desfazer” para devolver os itens às posições originais. -->
<sf-steps aria-label="Finalização da compra" navigation="visited" current="1"
  items='[{"label":"Carrinho"},{"label":"Entrega"},{"label":"Pagamento"},{"label":"Confirmação"}]'></sf-steps>
<sf-input-choice layout="list" label="Método de envio" name="delivery" required items='[
  {"value":"courier","label":"Entrega de correio","caption":"Escolha uma janela de entrega conveniente","price":"R$ 350,00","term":"2–3 dias"},
  {"value":"pickup","label":"Local de pickup","caption":"Mais de 2.000 locais","price":"R$ 150,00","term":"1–2 dias","badge":"Melhor custo-benefício"}]'></sf-input-choice>
<sf-input-date label="Data de entrega" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="Celular" iso2="br" required></sf-input-country>
<sf-button id="next" text="Avançar"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? 'Next · R$ 5.070,00' : 'Avançar');
  narrow.addEventListener('change', label);
  label();
</script>
```

## Onde se aplica

Lojas Larena e sites de clientes com carrinhos de compras.

## Observações

Use `min-date` e `max-date` para limites de data indisponível e `weekend` para fins de semana.

## Veja também

- [Estado da ordem ou pedido](/pt-br/recipes/progress/order-status/)
- [Cartões de seleção](/pt-br/smart/forms/input-choice/), [Seletor de datas](/pt-br/smart/forms/datepicker/), [Celular](/pt-br/smart/forms/country-code/)
- [Etapas](/pt-br/smart/navigation/steps/)
