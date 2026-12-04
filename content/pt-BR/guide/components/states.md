---
title: "Estados"
description: "Os estados do componente mostram o hover, pressiona, foca o teclado, desativa e apenas leitura controles, carregamento e erros."
---

# Estados

Um estado do componente mostra o que está acontecendo com ele. A tabela lista o que ativa cada estado e como reconhecê-lo.

| Estado | Activador | Aparência ou comportamento |
|:---|:---|:---|
| Histórico | `:hover` | A borda ou preenchimento torna-se um passo mais forte. |
| Pressionado | `:active`, ou a classe `active` para uma opção | O preenchimento ou a borda torna-se um passo mais forte novamente. |
| Foco do teclado | `:focus-visible` | Um anel de foco aparece. |
| Desabilitado | Atributo `disabled` nativo, ou classe `disabled` em elementos que não são controles de formulário | A preenchimento, borda e texto são silenciados. O hover e a pressão não têm efeito. |
| Apenas leitura | Atributo `readonly` nativo | O usuário pode focar o controle e selecionar o seu conteúdo. O Hover não tem efeito. |
| Carregamento | A classe `loading`, `aria-busy="true"` e `disabled` | O controle parece desativado. Um girador substitui o ícone ou sobrepõe a etiqueta. |
| Erro | A classe `error` na raiz e no controle, mais `aria-invalid="true"` | A borda e a mensagem usam a cor do erro. |

Use estas regras quando implementar estados:

- **Use primeiro os atributos nativos.** Defina o `disabled` num botão para que o navegador impeça a ativação e os estilos `:disabled` do botão se apliquem. Define o `aria-disabled="true"` comunica o estado à tecnologia assistiva sem alterar a aparência. A adição da classe `disabled` a um botão suprime o paira e os efeitos da pressão, mas apenas a aparência `surface` recebe estilo desativado dessa classe. Veja o [Superfícies e acessibilidade](/pt-br/guide/components/surfaces-and-accessibility/#acessibilidade-dos-componentes).
- **Elementos desativados ignoram a interação.** O Hover e as regras de pressionamento excluem os elementos desabilitados, por isso um botão desativado permanece visualmente inalterado quando o ponteiro se move sobre ele.
- **Desabilitar um botão enquanto ele está carregando.** Use o `disabled` para evitar que um segundo clique inicie a ação novamente. Cada variante de botão assume a sua aparência desativada enquanto a ação está em andamento. O [spinner](/pt-br/components/feedback/spinner/) é o único indicador de carga. Tem o mesmo tamanho do ícone e substitui-o ou sobrepõe-o à etiqueta. A etiqueta permanece no lugar, preservando a largura do botão. O aplicativo limpa o estado de carga porque possui o pedido.
- **Explicar erros no texto.** Ao lado do limite de erro, exibir uma mensagem que diz ao usuário como corrigir o valor. Veja o [Campos de formulário](/pt-br/guide/components/form-fields/).
- **Desenhar um anel de foco por componente.** Coloque-o em torno da parte que o usuário vê. Para um campo de entrada, desenhe-o em torno do `sf-input-field`, que contém o `<input>` nativo. O anel usa um `outline` definido por `--sf-focus--width`, `--sf-focus--style`, `--sf-focus--color` e `--sf-focus--offset`, preservando a sombra num elemento levantado. Um botão preenchido adiciona uma linha interna na cor da etiqueta para manter o anel distinto do preenchimento num tema escuro.
- **Respeitar as preferências do sistema.** No modo cores forçadas, o anel usa uma cor do sistema. Quando o usuário solicita um movimento reduzido, as transições são desativadas e o spinner mostra um quadro quieto.

Para saber como um componente inteligente declara seus estados, incluindo estados de carregamento, vazios e erros de dados, consulte [Sete estados dos dados](/pt-br/guide/smart-components/data/#sete-estados-dos-dados).

**Veja também:** [Foco](/pt-br/guide/size-and-type/focus/), [Erros de campo](/pt-br/guide/components/form-fields/#erro) e [Sete estados dos dados](/pt-br/guide/smart-components/data/#sete-estados-dos-dados).
