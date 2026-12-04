---
title: "O componente e sua versão inteligente"
description: "Entenda como o componente baseado em classes e sua versão inteligente compartilham estilos. Veja quando escolher cada opção."
---

# O componente e sua versão inteligente

Muitos componentes têm uma versão inteligente de mesmo nome, como `.sf-button` e `<sf-button>`, ou `.sf-input` e `<sf-input>`. A escolha depende de quem gera a marcação e do comportamento de que o projeto precisa.

Um componente inteligente usa **as mesmas classes CSS** da versão baseada em classes. Por exemplo, `<sf-button appearance="outline" scheme="primary" size="1">` gera `<button class="sf-button sf-button--outline sf-button--primary sf-button--size-1">` dentro do elemento personalizado. A regra do Loader para o botão inteligente declara o botão comum como dependência e assim reutiliza seus estilos.

Na prática:

- Um botão inteligente e um botão escrito diretamente no marcador parecem iguais e respondem às mesmas alterações de tema.
- As configurações são compartilhadas. O modificador `sf-button--outline` e o atributo `appearance="outline"` selecionam a mesma aparência.
- Uma correção de estilo no componente padrão aplica-se a ambos.

| O que você precisa | O que usar |
|:---|:---|
| Estilando para marcação renderizada pelo seu modelo de servidor ou projeto | Um componente padrão |
| Estado, eventos, dados ou interação de teclado além do comportamento nativo | Um componente inteligente |
| Um formulário enviado pelo navegador | Campos padrão ou campos inteligentes quando você precisa de seu comportamento adicional |

Para detalhes da implementação, consulte [Componentes inteligentes](/pt-br/guide/smart-components/).

**Veja também:** [Configurações comuns dos componentes](/pt-br/guide/components/settings/#configurações-comuns-dos-componentes) e [Componentes inteligentes](/pt-br/guide/smart-components/).
