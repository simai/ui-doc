---
title: "Utilitários e componentes"
description: "Escolha utilitários, configurações de componentes ou projeto CSS para estilo e arranjo de elementos."
---

# Utilitários e componentes

Esta página explica como os utilitários interagem com estilos de componentes e resume as regras para a revisão do marcado.

## Quando usar utilitários e componentes

Utilitários e componentes trabalham juntos. Qual deles a usar depende da propriedade que você precisa mudar, com que frequência o padrão ocorre e se ele precisa de comportamento.

### Geometria e cor do componente na cascata

O Framework declara as suas camadas de cascata nesta ordem: `sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states`. A geometria do componente pertence ao `sf.components`, que vem depois do `sf.utilities` e tem prioridade independentemente da especificidade do seletor. O componente preenche, bordas e cores pertencem ao `sf.paint`, antes dos utilitários. Veja o [Camadas da cascata](/pt-br/guide/colour/cascade-layers/).

**As utilitários de cores podem recolorar um componente. As regras do componente têm prioridade para a geometria.** Por exemplo, o `sf-card bg-success-container` dá um fundo verde a uma carta. Se o `sf-button` definir seu próprio espaçamento interno, a adição do `p-4` ao botão não tem efeito. Para alterar a aparência do componente, use as suas configurações (`size`, `appearance`, `scheme`) ou tokens compartilhados. Aumentar a especificidade do seletor não irá alterar a ordem da camada. Veja o [Personalizar o design](/pt-br/guide/colour/themes/#personalização-do-design).

Um rótulo com `sr-only` permanece visualmente escondido dentro do `sf-button`. Sua declaração `position: absolute !important` tem precedência sobre a declaração comum `position: relative` em `.sf-button > *`. O rótulo ainda nomeia o botão para leitores de tela. Se o botão não tiver rótulo de texto, dê-lhe um nome acessível com o `aria-label`.

Utilitários para propriedades que o componente deixa para o layout, tais como margens, largura, colocação de grades ou visibilidade em diferentes larguras de viewport.

```html
<button type="submit" class="sf-button sf-button--default sf-button--primary sf-button--size-1 m-top-2 w-full md:w-fit">
  <span class="sf-button-text-container">Enviar</span>
</button>
```

### Escolher entre utilitários e componentes

Utilitários de uso quando:

- Você precisa organizar elementos, definir lacunas ou alinhar itens.
- Um estilo ocorre uma ou duas vezes e não tem marcação recorrente.
- Um bloco existente precisa se encaixar em um local específico.

Usar um componente quando:

- O mesmo marcado e as mesmas classes recorrem ao longo do projeto. Cada cópia precisaria de uma edição separada quando o projeto mudar.
- O elemento tem variantes como `size`, `appearance` ou `status` que precisam mudar juntos.
- Você precisa de um estado ou utilitários de transição não podem expressar, como passar por telas largas apenas, estilizar uma parte com base no estado pai, ou animar um painel de abertura.
- Você precisa de comportamento interativo. Neste caso, use um [componente inteligente](/pt-br/guide/smart-components/).

Se a mesma cadeia de dez utilitários ocorrer em três lugares, considere extrair um componente.

### CSS do projeto

Quando um utilitário não pode expressar o valor que precisa, escreva uma regra de projeto usando os mesmos tokens. Primeiro procure um símbolo semântico com o propósito certo, em seguida, um símbolo primitivo de escala como `--sf-c2`, em seguida, um símbolo de projeto que refere um símbolo de sistema. Evite valores arbitrários de pixels. Veja o [Ordem de preferência](/pt-br/guide/size-and-type/scales/#ordem-de-preferência).

Coloque a regra na própria camada de cascata do seu projeto (ver [Sobrecarregar os valores do framework](/pt-br/guide/colour/cascade-layers/#como-substituir-valores-do-framework)). Para personalizar os componentes Framework, use fichas compartilhadas em vez de adicionar regras no topo das suas classes. Veja [Personalizar o design](/pt-br/guide/colour/themes/#personalização-do-design).

**Veja também:** [Camadas da cascata](/pt-br/guide/colour/cascade-layers/), [Configurações dos componentes](/pt-br/guide/components/settings/), [Componentes e utilitários do projeto](/pt-br/guide/components/examples-and-project/) e [Componentes inteligentes](/pt-br/guide/smart-components/).

## Como conferir a marcação

Use estas regras ao rever a marcação:

1. Cada utilitário define uma propriedade. Combinar os utilitários para estilor um elemento.
2. Os nomes de utilitários não têm prefixo. As classes de componentes usam o `sf-`.
3. Leia o nome da esquerda para a direita: condição, limite, propriedade, parâmetro, valor. Um sinal menos precede a classe inteira.
4. Para espaçamento e lacunas, use os passos `0`, `1/4`, `1/3`, `1/2` e `1` até `8`. Reserve os valores absolutos `a0` até `i9` para dimensões fixas.
5. Escolha papéis de cor para elementos da interface de usuário. Use a paleta para decoração.
6. Use lados lógicos e alinhamento: `inline-start`, `inline-end`, `start` e `end`.
7. Comece com estilos incondicionais, em seguida, adicione alterações para telas mais amplas. Use pontos de paragem para alterar a estrutura. A escala de tamanho manipula o dimensionamento adaptativo.
8. Use o `focus-visible:` para indicadores de foco. A condição `focus:` também corresponde ao foco do ponteiro.
9. Quando um bloco aparecer em regiões de larguras diferentes, use o `cq-*` para adaptá-lo ao seu contêiner.
10. Arranje peças de componentes na marcação. Especifique a disposição flexível, direção da coluna e alinhamento quando necessário.
11. Um utilitário de cores pode recolorar um componente. Use as configurações do componente e os símbolos de tema para alterar a geometria do componente.
12. Procurar nomes de classe na referência antes de usá-los.

## Veja também

- Os usuários expõem as fichas e escalas do [Tokens, cores e temas](/pt-br/guide/colour/) e [Tamanho, espaçamento, texto e forma](/pt-br/guide/size-and-type/) diretamente em marcação. Para os valores subjacentes, veja [Tokens de design](/pt-br/guide/colour/design-tokens/), [Passos proporcionais](/pt-br/guide/size-and-type/scales/#níveis-proporcionais) e [Escala espaçada](/pt-br/guide/size-and-type/spacing/#escala-de-espaçamento).
- Para Loader, a distribuição e os planos de ativos preenchidos, veja [Como funciona o Loader](/pt-br/guide/connection/loader/).
- Para classes de componentes, modificadores e configurações, consulte [Anatomia dos componentes](/pt-br/guide/components/what-is/#anatomia-raiz-partes-modificadores-e-estados) e [Configurações dos componentes](/pt-br/guide/components/settings/).
- Os utilitários de layout são os blocos de construção para o [Disposições e composição](/pt-br/guide/layouts/).
- Para verificações de layout e regras de qualidade, consulte [Princípios de qualidade Framework](/pt-br/guide/standards/quality-principles/) e [Como o Framework verifica-se a si mesmo](/pt-br/guide/standards/framework-checks/).
