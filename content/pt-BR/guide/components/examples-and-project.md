---
title: "Exemplos e componentes do projeto"
description: "Cada componente mostra o resultado renderizado e o código público para um caso de uso."
---

# Exemplos e componentes do projeto

Esta página mostra como levar um exemplo da referência para o seu projeto e quando vale a pena transformar um grupo de utilitários em um componente próprio.

## Como usar os exemplos

Cada exemplo da referência mostra um caso de uso e o código público que produz aquele resultado. As abas HTML e JavaScript contêm o código-fonte da demonstração.

Para usar um exemplo no seu projeto:

1. Abrir a página de referência do componente (`/en/components/…`).
2. Inspeccione o resultado na aba **Exemplo**.
3. Copiar o código da aba **HTML** ou **JavaScript**.
4. Substitua o texto e os dados da amostra com os seus próprios.
5. Teste a interação do teclado, foco, uma janela estreita e ambos os temas com a versão Framework fixada no seu projeto.

Ao copiar a marcação:

- **Use as classes e atributos públicos documentados.** Os wrappers ao redor do exemplo pertencem ao site de documentação e podem mudar.
- **Manter os utilitários nas partes componentes.** Eles são parte do [estrutura do componente](/pt-br/guide/components/what-is/#anatomia-raiz-partes-modificadores-e-estados).
- **Incluir todas as partes.** Omitir uma pode afetar a aparência ou acessibilidade. Sem o `sf-input-field`, um campo perde a sua borda e o seu anel de foco. Sem o `sf-input-text`, o seu nome acessível inclui todo o texto no envoltório, incluindo a dica e o asterisco.
- **Verifique a compatibilidade com o seu projeto.** O exemplo é executado contra a versão mostrada no site de documentação. Teste-o com a versão que o seu projeto usa.

**Veja também:** [Anatomia dos componentes](/pt-br/guide/components/what-is/#anatomia-raiz-partes-modificadores-e-estados) e [Acessibilidade dos componentes](/pt-br/guide/components/surfaces-and-accessibility/#acessibilidade-dos-componentes).

## Componentes e utilitários do projeto

Um fragmento repetido pode muitas vezes permanecer em marcação. Use estas diretrizes para decidir quando criar um componente e como estilá-lo.

**Use utilitários** para organizar o layout ou fazer um ajuste pontual, como dispor partes em um cartão, espaçar campos ou alinhar elementos em uma linha. Um utilitário também pode definir a margem, a largura ou a posição de um componente na grade.

**Criar um componente de projeto** quando:

- A mesma estrutura aparece em vários lugares.
- Suas variantes ou estados precisam parecer consistentes.
- Uma longa lista de utilitários em um elemento é copiada na íntegra.

**Verifique o Framework primeiro.** Se um componente semelhante existir, use seus modificadores. Se outros projetos também necessitarem de uma variante faltante, proponha adicioná-lo ao Framework em vez de sobrepor as suas classes localmente.

Ao escrever um componente do projeto:

- **Use um prefixo de projeto.** Os componentes e pacotes de componentes Framework usam o `sf-`. Dê aos componentes do projeto seu próprio prefixo, assim como você faria para as etiquetas inteligentes específicas do projeto.
- **Segue o mesmo padrão de nomeação.** Comece com o nome da raiz, adicione partes com um único hífen e modificadores com dois hífens, e use palavras curtas para estados.
- **Use tokens.** Escolha papéis de cores como `--sf-primary`, `--sf-outline` e `--sf-surface-page`, passos de escala de tamanho para dimensões e propriedades lógicas para lados.
- **Manter os componentes aninhados intactos.** Um botão dentro de um cartão de projeto ainda usa o `.sf-button` e seus modificadores. Deixe que as próprias regras do botão o estilizem.
- **Segue o [convenções de estado](/pt-br/guide/components/states/).**Use atributos nativos, mostre um anel de foco, suprima as interações quando desativado e forneça uma mensagem de erro.
- **Use um par de superfície e sombra para elevação.**Use `--sf-outline` para as bordas de controle.
- **Medir o resultado.** Compare a altura com um campo e um botão no mesmo passo de tamanho. Teste ambos os temas nas larguras de móvel e desktop.

Use modificadores, classes compartilhadas (`spacing-*`, `radius-*`) e tokens compartilhados para alterar a aparência de um componente Framework. Para alterações mais profundas a um componente inteligente, use seu modelo externo. Veja o [Personalizar o design](/pt-br/guide/colour/themes/#personalização-do-design).

**Veja também:** [Quando usar utilitários e componentes](/pt-br/guide/utilities/utilities-and-components/#quando-usar-utilitários-e-componentes), [Estados](/pt-br/guide/components/states/) e [Superfícies, elevação e bordas](/pt-br/guide/components/surfaces-and-accessibility/#superfícies-elevação-e-bordas).

## Veja também

- Para personalizar o projeto, consulte [Personalizar o design](/pt-br/guide/colour/themes/#personalização-do-design).
- Para fichas, papéis de cores e temas, veja [Tokens de design](/pt-br/guide/colour/design-tokens/), [Papéis de cor](/pt-br/guide/colour/colour-roles/) e [Temas](/pt-br/guide/colour/themes/#temas). Para tamanhos, espaçamento e foco, consulte [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/), [Espaço](/pt-br/guide/size-and-type/spacing/) e [Foco](/pt-br/guide/size-and-type/focus/).
- Para utilitários que organizam peças de componentes ou aplicam-se ao próprio componente, consulte [Layout](/pt-br/guide/utilities/layout/) e [Quando usar utilitários e componentes](/pt-br/guide/utilities/utilities-and-components/#quando-usar-utilitários-e-componentes).
- Para carregar e distribuir, consulte [Como funciona o Loader](/pt-br/guide/connection/loader/). Para a compatibilidade e atualizações, consulte [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/).
- Para comportamento, eventos e estado construídos nas mesmas classes do CSS, veja o [Componentes inteligentes](/pt-br/guide/smart-components/).
- Para a montagem de páginas e blocos de componentes, consulte [Disposições e composição](/pt-br/guide/layouts/) e [Construir um layout](/pt-br/guide/layouts/building/).
- Para verificar se as bordas de controle cobrem, pares de elevação, geometria e foco, consulte [Princípios de qualidade Framework](/pt-br/guide/standards/quality-principles/) e [Como o Framework verifica-se a si mesmo](/pt-br/guide/standards/framework-checks/).
