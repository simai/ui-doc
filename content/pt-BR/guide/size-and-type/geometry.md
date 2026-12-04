---
title: "Padrões e verificações de geometria"
description: "Meça os componentes no navegador para verificar os níveis de tamanho, o espaçamento interno e o alinhamento entre elementos relacionados."
---

# Padrões e verificações de geometria

O padrão de geometria define tamanhos e alinhamentos que podem ser medidos. Veja as regras, como verificá-las e como elas se relacionam com as escalas do framework.

## Padrões e verificações de geometria

O padrão reúne os requisitos desta seção e os verifica com medições no navegador. Pequenas diferenças de dimensões e alinhamento podem prejudicar a consistência visual do produto.

### Por que medir a geometria?

Uma imagem 2 px menor que a vizinha ou um rótulo deslocado 3 px do eixo pode destoar mesmo quando a causa é difícil de identificar. Sempre que um componente mudar, aplique as regras de geometria e confira o resultado.

Existem quatro requisitos:

1. **Use uma escala.** Cada nível de tamanho corrige as dimensões do [peças do componente](/pt-br/guide/size-and-type/size-ladder/#as-partes-do-componente-usam-o-mesmo-nível).
2. **Permita a borda no espaçamento interno.** Espaçamento interno vertical = (H − L) / 2 − largura da borda. Veja [Espaçamento interno dos controles e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados).
3. **Alinhe as partes relacionadas pelos mesmos eixos.** Compare o campo e sua lista, o rótulo e seu controle ou a linha e seu título. Veja [Espaçamento interno dos controles e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados).
4. **Medida do resultado renderizado.**

### Meça o que o navegador renderiza

Mesmo quando uma regra CSS estiver correta, um estilo, fonte ou borda vizinhos podem mudar o resultado. Use ambas as verificações:

- Um **contrato de teste** verifica a regra que produz a geometria.
- Uma **medição no navegador** abre uma página de teste e mede os elementos renderizados de cada tipo, tamanho e aparência **nas larguras de desktop e de celular**, com tolerância zero. Aguarde o carregamento das fontes e o fim das transições antes de medir.

Compare um campo suspenso com sua lista, tipos diferentes de campo na mesma coluna, botões e tags ao lado de um campo, bem como caixas de seleção, botões de opção e interruptores ao lado dele. Confira também abas, paginação, linhas de lista e itens de menu.

- Uma mudança de componente é completa quando as suas dimensões correspondem à escala e as suas partes relacionadas se alinham entre si.

### Calcule independentemente da notação dos valores

Se uma regra usa uma variável do projeto em um cálculo, ela deve aceitar todas as representações permitidas do valor. Subtrair um `0` sem unidade de um comprimento invalida toda a expressão `calc()`, e o navegador descarta a declaração.

- Escreva um comprimento zero como `calc(var(--sf-px) * 0)`.
- Se uma variável aceitar um `0` nu, registre-o como um comprimento com `@property` e `syntax: '<length>'`.

### Ao alterar um componente

1. Listar as peças em cada tamanho e comparar suas dimensões com a escala.
2. Verifique que o espaçamento interno vertical permite a borda e a altura total é igual a `H`.
3. Identifique pares relacionados, como um campo e sua lista, um rótulo e seu controle ou um botão e seu painel. Meça seus eixos comuns em larguras de desktop e de celular.
4. Cubra a regra de dimensionamento com um teste de contrato e adicione ou estenda uma medição do navegador.

### Veja também

- [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/) — passos de tamanho de componente.
- [Espaçamento interno dos controles e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados) — alinhamento dentro e entre os controles.
- [O que as verificações abrangem](#o-que-as-verificações-abrangem) — testes para essas regras.

## Como as medidas se relacionam

As medidas desta seção dependem umas das outras. Acompanhar essas dependências permite saber o que muda ao alterar um valor.

A cadeia começa com uma primitiva em rem. Um nível responsivo determina tamanho da fonte e altura de linha, espaçamento ou raio dos cantos. A altura de linha define a altura do controle e o tamanho das partes. Juntos, o espaçamento interno do bloco e o raio dos cantos determinam a regra de aninhamento:

```text
primitive (rem)
  └─ responsive scale step (mobile. / desktop.)
       ├─ font size and line height → text roles
       │     └─ line height S → control height S → control part sizes
       ├─ spacing → flow spacing roles
       │     └─ block padding N ─┐
       └─ radius N ─────────────┴→ nesting rule
```

Na prática:

- Mudar o tamanho da fonte no nível `1` ajusta as alturas dos controles, os ícones e os espaçamentos internos correspondentes em conjunto, mantendo o alinhamento.
- Mudar a escala de espaçamento atualiza tanto o fluxo de texto como os blocos aninhados.
- A mudança de um papel de foco, borda ou raio atinge todos os componentes que o usam.

### O que as verificações abrangem

| Regra | Verifique a fonte do framework |
|:---|:---|
| Contrato de dimensionamento vertical e variáveis geradas | `adaptive-sizing:check`, `test:adaptive-sizing`, `adaptive-sizing-contract` |
| Papéis de texto e cabeçalhos no Core e utilitários | `typography-54-contract` |
| Os rótulos mantêm o tamanho quando a área de visualização se alarga | `label-role` |
| O espaçamento de fluxo corresponde à documentação | `ui-doc-content-spacing-sync`, `test:public-docs` |
| Três tamanhos de campo | `field-sizes` |
| Duas escalas de ícones | `icon-size-rule` |
| Os papéis de raios distintos são usados | `radius-roles` |
| Papéis de borda e contraste de borda de controle | `border-roles`, `control-boundary` (contrato e navegador) |
| Elevação emparelha uma superfície com uma sombra | `elevation-shadow` |
| Anel de foco e seu contraste | `focus-ring-mechanism`, `focus-ring-contrast` (navegador) |
| Lados lógicos | `ltr-rtl-source-contract`, `logical-icon-aliases` |
| Idioma da página | `page-language` (contrato e navegador) |
| A geometria corresponde à escala | Medições do navegador `*-composition` |

### Veja também

- [Contrato de dimensionamento vertical](/pt-br/guide/size-and-type/adaptive-sizing/#contrato-de-dimensionamento-vertical) — a fonte das medições verticais.
- [Padrões e verificações de geometria](#padrões-e-verificações-de-geometria) — os requisitos de geometria.
- [Mudar o ciclo de vida e a compatibilidade](/pt-br/guide/connection/change-lifecycle/) — compatibilidade com nomes em todas as atualizações.
