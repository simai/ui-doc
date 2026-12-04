---
title: "Princípios de qualidade"
description: "Requisitos de qualidade para utilitários, componentes baseados em classes, componentes inteligentes e layouts do Framework."
---

# Princípios de qualidade

Estes princípios aplicam-se a todas as partes do SIMAI Framework, desde utilitários e componentes baseados em classes até componentes inteligentes e layouts. Complementam o [padrões](/pt-br/guide/standards/map/), que cobre componentes compostos e o ciclo de vida de mudança. As verificações do Framework fazem com que os princípios sejam aplicados.

## Cada regra tem uma verificação

Uma regra sem cheque pode quebrar silenciosamente a próxima vez que alguém editar o código.

- Introduza cada nova regra com um teste.
- Se um defeito passar pela suite existente, definir a regra que viola e adicionar uma verificação para ela.

## Medir a geometria renderizada

O padrão de geometria evita pequenas discrepâncias no tamanho e alinhamento por desenho. Todas as partes de um componente compartilham uma escala de tamanho único. O espaçamento interno vertical faz espaço para a borda, e as partes relacionadas compartilham eixos de alinhamento. Veja [Escala de tamanho](/pt-br/guide/size-and-type/size-ladder/), [Controle de espaçamento interno e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados) e [Padrões de geometria e verificações](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) para as regras e fórmulas.

Ao verificar a geometria:

- **Use um teste de contrato para o mecanismo e uma medição do navegador para o resultado.** O teste confirma que existe uma regra CSS. A medição confirma o que um usuário realmente vê.
- Medir cada variante, tamanho e aparência em larguras de área de trabalho e móveis, com tolerância zero.
- Antes de terminar uma alteração de componente, compare suas dimensões com a escala de tamanho e verifique o alinhamento das partes relacionadas entre si.

## Acessibilidade

- Use um anel de foco sólido de 2 px com uma compensação de 1 px. Estas dimensões ficam fixas em pixels quando o tamanho da fonte da raiz mudar. O gap mantém o anel visível mesmo em um controle cheio da mesma cor. Veja [Foco](/pt-br/guide/size-and-type/focus/).
- Uma borda de repouso do controle tem uma relação de contraste de pelo menos 3:1 contra a sua superfície (WCAG 1.4.11). Hover e foco fortalecem o contraste.
- Cada componente tem um nome acessível. Os widgets declaram as suas chaves suportadas. Um diálogo prende o foco e o devolve ao abre- abertura.

O contraste é calculado a partir de fichas primitivas e medido em ambos os temas por testes no navegador. As sondas leram os valores esperados dos fichas. Codificação dura de um número pode fazer com que uma expectativa estável rejeite um resultado correto.

## Usar tokens em toda a interface

Os símbolos definem cores, tamanhos, espaçamento e sombras.

- Um valor específico do componente fora do sistema de símbolos não irá seguir as alterações de tema ou tamanho.
- A verificação `declared-tokens` rejeita referências a fichas não declaradas.
- Marque as folhas de estilo compiladas antes de declarar um token não utilizado. Os utilitários gerados podem fazer referência aos nomes que nunca aparecem nos arquivos fonte.

Veja [Tokens de design](/pt-br/guide/colour/design-tokens/) e [Contraste](/pt-br/guide/colour/contrast/).

## Lados lógicos e direção da escrita

- Use lados e eixos lógicos: `start`/`end` e `inline`/`block` no lugar do `left`/`right`.
- Compartilhe o mesmo marcador em ambas as direções de escrita. RTL não precisa de conteúdo duplicado.
- Use o CSS e o DOM para determinar a direção, preservando a ordem dos dados subjacentes.
- Nome das opções de componente `icon-start` e `icon-end`.

Veja [Direção do texto](/pt-br/guide/size-and-type/directions/).

## Idioma da interface

Texto fornecido por componentes, incluindo nomes acessíveis, rótulos padrão, dicas e mensagens, padrão para inglês e usa russo em uma página em idioma russo. Um ajudante compartilhado determina o idioma. O texto fornecido pelo aplicativo é mostrado como fornecido. Veja [Idioma da interface](/pt-br/guide/size-and-type/language/).

## Registrar a decisão e as medições

Uma vez que um problema visual tenha sido completamente investigado, registre a decisão, as medidas antes e depois e a verificação que o obriga. Isto preserva a lógica e mantém uma medida desactualizada de se tornar a linha de base do teste.

## Veja também

- [Escala de tamanho](/pt-br/guide/size-and-type/size-ladder/) e [Padrões de geometria e verificações](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) cobrem tamanho e geometria.
- [Foco](/pt-br/guide/size-and-type/focus/) até [Idioma da interface](/pt-br/guide/size-and-type/language/) cobre foco, direção de escrita e localização.
- Os valores dos tokens e contraste da cobertura [Tokens de design](/pt-br/guide/colour/design-tokens/) e [Contraste](/pt-br/guide/colour/contrast/).
- O [Como o Framework verifica a si mesmo](/pt-br/guide/standards/framework-checks/) descreve as verificações por trás destes princípios.
