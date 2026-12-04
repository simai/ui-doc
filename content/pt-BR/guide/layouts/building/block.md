---
title: "Blocos"
description: "Um bloco reúne um layout reutilizável em torno de um tema e é salvo pelo projeto como modelo de Recipe."
---

# Blocos

Um **bloco** organiza um layout em torno de um tema, como a primeira dobra da página, uma lista de benefícios, uma lista de produtos ou um catálogo com filtros. O projeto salva e reutiliza o bloco como **modelo de Recipe** (consulte o [glossário de Recipe](/pt-br/guide/layouts/building/recipe-templates-and-variants/#glossário-de-recipe)), com parâmetros para o que muda entre páginas e pontos de inserção para o conteúdo específico.

Regras:

- Um bloco não constitui um tipo do Framework nem outro nível do layout. Não possui esquema ou manifesto próprio.
- O bloco combina nós comuns: `layout.section`, `layout.columns`, nós de texto, componentes e componentes inteligentes.
- O bloco armazena um [vínculo com a fonte de dados](/pt-br/guide/layouts/content-and-data/data-sources/#vínculos-com-uma-fonte-de-dados), sem incorporar os dados.
- No Document final, aparecem apenas os nós que compõem o bloco.

Por exemplo, o projeto monta um catálogo com uma seção, colunas para filtros e cartões e uma referência ao conjunto de produtos. Depois, salva esse layout como modelo de Recipe para usar em outras páginas. Se a parte reutilizável precisar de seu próprio contrato de dados e renderização, defina um [tipo de nó personalizado](/pt-br/guide/layouts/reference/custom-type/).

Crie um bloco quando a seção já representar um fluxo independente, tiver dados próprios ou for usada em várias páginas. Para aplicar apenas uma moldura e espaçamento, basta uma seção.

A mesma estrutura pode ser mantida como HTML comum do projeto, usando componentes e utilitários. Consulte o [Catálogo de produtos](/pt-br/guide/layouts/examples/catalog/) para ver uma estrutura funcional com seção e colunas.
