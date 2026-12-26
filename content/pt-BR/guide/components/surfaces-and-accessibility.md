---
title: "Superfícies e acessibilidade"
description: "Veja como os componentes compartilham papéis de cor para bordas e ícones e combinam superfícies e sombras."
---

# Superfícies e acessibilidade

Esta página explica quais papéis de cores de borda, elevação e ícone a usar para cada componente. Também descreve as funcionalidades de acessibilidade integradas em componentes e as que você fornece no marcador.

## Superfícies, elevação e bordas

Os componentes compartilham papéis de borda, pares de elevação e papéis de cores de ícones. Escolha o papel de acordo com o que a parte faz.

### Bordas de controles e de regiões

Os componentes usam dois [papéis de fronteira](/pt-br/guide/colour/colour-roles/#bordas) neutros. Use o `--sf-outline` para **limites de controle** nos campos, listas suspensas, caixas de seleção, interruptores e botões de contorno. As pessoas precisam reconhecer um controle antes de passar ou focar, incluindo em telas sensíveis ao toque sem passar. Em repouso, a fronteira mantém pelo menos 3:1 [contraste](/pt-br/guide/colour/contrast/) em ambos os temas. Use o `--sf-outline-variant` para **limites de região**, tais como divisores, bordas de cartões e bordas de painel. Este papel é muito sutil para um controle. Os controles desativados usam o `--sf-outline-disabled`, uma borda mais suave que mantém a forma de controle.

### Combinar superfície e sombra para indicar elevação

Quando um componente levanta uma lista, menu de contexto ou painel flutuante acima da página, use a **superfície e sombra para essa elevação**, como `--sf-surface-popup` e `--sf-shadow-overlay`. Veja o [Superfície e sombra](/pt-br/guide/colour/elevation/) para saber como funciona o par e o [Superfícies](/pt-br/guide/colour/surfaces/) para seleção de fundo. Os componentes usam sombras atribuídas à sua elevação. O `elevation-shadow` documenta as exceções e as suas razões: um controle deslizante, um indicador do interruptor, ícone de destaque e uma visualização de arraste.

### Cor dos ícones

Um ícone dentro de um componente usa um dos três papéis: `on-surface` para o texto primário, `on-surface-variant` para conteúdo mudo ou `on-surface-disabled` para um elemento desabilitado. Veja o [Três papéis de cores de ícones](/pt-br/guide/colour/colour-roles/#três-papéis-de-cor-para-ícones).

**Veja também:** [Bordas](/pt-br/guide/colour/colour-roles/#bordas), [Superfície e sombra](/pt-br/guide/colour/elevation/), [Elevação](/pt-br/guide/size-and-type/borders-and-radii/#elevação) e [Três papéis de cores de ícones](/pt-br/guide/colour/colour-roles/#três-papéis-de-cor-para-ícones).

## Acessibilidade dos componentes

Os componentes implementam alguns recursos de acessibilidade diretamente. Outros dependem de como você usa o componente no marcador.

O componente fornece:

- Um anel de foco visível com uma variante de cores forçadas.
- Controle o contraste de borda de pelo menos 3:1.
- As associações entre um controle de formulário e sua etiqueta, dica e mensagem de erro.
- Um `type="button"` padrão no construtor de botão para evitar a submissão acidental do formulário.
- Lados lógicos, assim o mesmo marcador funciona em layouts de esquerda para direita e de direita para esquerda.
- Suporte para desativar a animação de acordo com a preferência do sistema do usuário.

Ao escrever o marcador:

- **Escolha um elemento nativo para a tarefa.** Use o `<button>` para uma ação, o `<a>` para navegação e o `<input>` para entrada. Evite construir um botão a partir de um `<div>`. Para navegação que se pareça com um botão, use um link com as classes e partes do botão: `<a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-1"><span class="sf-button-text-container">Get started</span></a>`. O Loader reconhece a classe de botão em qualquer elemento, e as cores comuns do link não sobrepõem este estilo do botão do link. Os links não têm atributo `disabled` ou aspecto desativado. Se um destino estiver indisponível, omita o link.
- **Dê a cada controle um nome acessível.** Use uma etiqueta como o. Salvar que descreve o resultado. Dê um botão apenas para ícones um `aria-label`.
- **Oculte ícones decorativos da tecnologia assistiva** com o `aria-hidden="true"`.
- **Identifique a opção.** Use o `active` junto com o `aria-pressed` apenas nos botões que interferem num estado.
- **Explicar como corrigir um erro** na mensagem de erro.
- **Relatar o resultado de uma ação** ao lado do botão ou em uma região de status.
- **botões deshabilitados para o estilo focalizado.** Um `.sf-button` recebe cores desabilitadas do atributo `disabled`. A classe `disabled` remove efeitos de sobrescalamento e pressão, mas apenas a aparência `surface` recebe cores desativadas da classe. A configuração do `aria-disabled="true"` isoladamente não altera a aparência. Se um botão usar o `aria-disabled` para permanecer na ordem da guia, aplique `--sf-surface-disabled`, `--sf-on-surface-disabled` e `--sf-outline-disabled` no projeto CSS. Veja [Estado desativado](/pt-br/guide/colour/colour-roles/#estado-desabilitado).

**Passeiro numérico personalizado.** Para entrada numérico, comece com o [campo de quantidade](/pt-br/components/forms/quantity/) (`sf-quantity`) ou um `<input type="number">`. O input nativo armazena o valor, e o navegador fornece seu papel e comportamento de teclado. Se você criar um controle personalizado com botões menos e mais em ambos os lados de um valor, dê o elemento de valor `role="spinbutton"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` e `tabindex="0"`. Implemente estas chaves:

| Chave | Ação |
|:---|:---|
| Arrow para cima | Aumentar por um passo. |
| Seta para baixo | Diminuir em um passo. |
| Página para cima / página para baixo | Aumentar ou diminuir em um grande passo, se definido. |
| Início | Vá para o valor mínimo. |
| Fim | Vá para o valor máximo. |

Use elementos nativos do `<button>` com nomes acessíveis para menos e mais. Desactive o botão correspondente em cada extremidade do intervalo. Mande um evento `change` quando a alteração de valor for comprometida (ver [Evento change](/pt-br/guide/smart-components/page/#evento-change)).

Ao implementar o seu próprio passo, conte o seguinte:

- **Nome e valor.** Use o `aria-labelledby` no grupo e o elemento de valor para referenciar a etiqueta visível. Se um número nu é ambíguo, adicione o `aria-valuetext` com as unidades, como os tickets... Gere identificações de etiqueta únicas por instância, por exemplo com um contador de módulos (`project-counter-${++sequence}`). A classe base não tem ajudante para isso.
- **Foco nos limites.** Se o botão focado se desativar num limite de intervalo, o navegador move o foco para `<body>` e os usuários do teclado perdem o seu lugar. Mova o foco para o elemento de valor antes de desativar o botão.
- **Anuncios.** Os leitores de tela anunciam alterações no teclado através do `aria-valuenow`. Evite repeti-las em uma região de status. Para uma tecla pressionar, anunciar o resultado em uma única região `role="status"` dentro do controle, usando o valor.. Esconda visualmente esta região com o `sr-only` porque o elemento de valor já mostra o número.
- **A armação de um botão.** A repetição automática é opcional. O `sf-quantity` incorporado muda por um passo por pressionamento.
- **Aplicando o valor.** Para um valor bordado, use o `sf-quantity`. O Framework não tem classe de campo para um elemento de valor independente. Em um elemento personalizado, use o `border-1 border-solid border-outline` para o limite de controle.
- **Flecha esquerda e direita.** Estas teclas são opcionais. Se suportadas, reverta o seu comportamento para o [texto direito-esquerdo](/pt-br/guide/size-and-type/directions/). Leia a direção no momento da tecla com o `element.matches(':dir(rtl)')`. O Framework não tem ajuda dedicada.
- **Passos mais grandes.** Atuar com as páginas para cima e para baixo apenas quando o projeto define um grande passo. Caso contrário, eles não têm efeito.
- **Intervalos não limitados.** Sem um máximo, omitir `aria-valuemax` e deixar o End inativo. Sem um mínimo, omitir o `aria-valuemin` e sair do Home inativo.
- **Controle desabilitado.** Defina o `disabled` em ambos os botões e o `aria-disabled="true"` no elemento de valor. Pare a entrada do teclado de alterar o valor. Mantenha o valor na ordem da aba com o `tabindex="0"` e mostre o seu anel de foco para que os usuários do teclado ainda possam alcançá-lo e lê-lo.

Teste o componente no seu projeto com a Aba, Entrar e Espaço. Verifique foco visível, desativado e estados de carregamento, ambos os temas, um viewport estreito e ambas as direções de escrita.

**Veja também:** [Foco](/pt-br/guide/size-and-type/focus/), [Estados](/pt-br/guide/components/states/) e [Nome, rótulo e texto de ajuda](/pt-br/guide/components/form-fields/#nome-rótulo-e-texto-de-ajuda).
