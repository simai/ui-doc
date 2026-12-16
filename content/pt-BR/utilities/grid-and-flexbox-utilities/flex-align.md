---
title: "Alinhamento nos dois eixos do flexbox"
description: "Estas classes estão obsoletas e continuarão disponíveis até 2027-01-01. Use classes de alinhamento separadas na nova marcação."
---

# Alinhamento nos dois eixos do flexbox

O SIMAI Framework está descontinuando as classes `start-start` (C212 (2)). Elas continuam funcionando até 2027-01-01. O Loader registra o primeiro uso em cada página em `SF.deprecations`. Evite essas classes em novas marcações.

Especifique duas classes, `content-main-*` para o eixo principal e `items-cross-*` para o eixo cruzado. Por exemplo, substitua `center-center` por `content-main-center items-cross-center`. Veja [Alinhamento do conteúdo no eixo principal](/pt-br/utilities/grid-and-flexbox-utilities/justify-content/).
## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |

Para nomes de classes anteriores neste módulo e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:start-start`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.
