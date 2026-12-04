---
title: "Layouts e composição"
description: "Como descrever uma página inteira em JSON, validá-la, montá-la no servidor ou no navegador, editá-la visualmente e publicá-la de uma só vez."
---

# Layouts e composição

Esta parte do guia mostra como descrever **uma página inteira** para armazená-la, validá-la, montá-la no servidor ou no navegador, editá-la com o mouse e publicá-la sem expor ao visitante um resultado incompleto.

Para isso, o Framework usa um **layout**, uma descrição da página em JSON que pode ser validada. No código, os recursos de layout recebem o nome de **composição** (`SF.Composition` e esquemas `simai.composition.*`).

Recipe tem o status `experimental` no vocabulário do ciclo de vida dos manifestos. O padrão já foi publicado, mas sua adoção em projetos externos ainda não foi aprovada.

Um exemplo acompanha toda a seção: um artigo com duas variantes de cabeçalho. Um único Recipe contém o modelo compartilhado da página, um ponto de inserção para o cabeçalho e outro para o texto. Uma configuração escolhe o cabeçalho compacto ou expandido. O projeto fornece o texto do artigo, e o Framework monta um Document completo e o transforma em HTML.

Para montar páginas, leia de [O que é um layout](/pt-br/guide/layouts/introduction/what-is-layout/) até [Slots e ordem](/pt-br/guide/layouts/building/slots/). Para integrar os layouts ao produto e aos dados, consulte de [Modelos, inserções e variantes](/pt-br/guide/layouts/building/recipe-templates-and-variants/) até [Conteúdo e dados](/pt-br/guide/layouts/content-and-data/). Quem desenvolve uma ferramenta de edição pode seguir para o [Editor de páginas](/pt-br/guide/layouts/editor/). A [Referência](/pt-br/guide/layouts/reference/) reúne os detalhes técnicos, e os [Exemplos](/pt-br/guide/layouts/examples/) mostram os layouts em uso.

## Relação com outras seções

As seções abaixo explicam os recursos em que os layouts se baseiam.

- Consulte [O que é um componente](/pt-br/guide/components/what-is/) para os componentes que se tornam tipos de layout. Para componentes inteligentes e compostos, rotas e portas do host, consulte [Composição de componentes](/pt-br/guide/smart-components/assemblies/) e [Dados do servidor](/pt-br/guide/smart-components/data/).
- Para montar uma interface com fragmentos e trocar a região de conteúdo sem recarregar a página inteira, consulte [Fragmentos de interface](/pt-br/guide/layouts/building/interface-fragments/) e [Navegação por regiões da página](/pt-br/guide/layouts/building/region-navigation/).
- As utilidades que organizam o HTML gerado aparecem em [Distribuição dos elementos](/pt-br/guide/utilities/layout/).
- Para fixar uma versão ou atualizá-la, consulte [Como fixar uma versão](/pt-br/guide/connection/versions/) e [Como atualizar o projeto](/pt-br/guide/connection/updating/).
- Consulte [Recipe (`simai.composition-recipe`)](/pt-br/guide/standards/map/#recipe-simai-composition-recipe) para saber como Composition Recipe se relaciona com os demais padrões. Para verificações e trabalho com IA, leia [Como o Framework é verificado](/pt-br/guide/standards/framework-checks/) e [Trabalhar com IA](/pt-br/guide/standards/ai/).

## Capítulos

- [Introdução aos layouts](/pt-br/guide/layouts/introduction/)
- [Construir um layout](/pt-br/guide/layouts/building/)
- [Conteúdo e dados](/pt-br/guide/layouts/content-and-data/)
- [Editor de páginas](/pt-br/guide/layouts/editor/)
- [Referência](/pt-br/guide/layouts/reference/)
- [Exemplos de layouts](/pt-br/guide/layouts/examples/)
