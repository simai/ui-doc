---
title: "Como os utilitários são carregados"
description: "O Loader encontra classes utilitárias na marcação e carrega automaticamente os módulos que eles precisam."
---

# Como os utilitários são carregados

O Loader identifica as classes utilitárias na marcação e carrega apenas os módulos necessários. Esta página descreve o comportamento específico dos utilitários. Para ver o processo completo, consulte [Como funciona o Loader](/pt-br/guide/connection/loader/).

## Carregamento sob demanda

Cada família de utilitários tem separados **módulos** para as suas condições. Normalmente, há um para as classes base, um por ponto de parada e um por estado. Por exemplo, o espaçamento interno tem `padding/default` e módulos do `padding/sm` ao `padding/xxl`. A distribuição inclui arquivos como o `utility/padding/md/css/md.css` junto com o `md.min.css`. O Loader usa o arquivo minificado por padrão. Para carregar a versão líquida para depuração, definir o `SF_BOOT_CONFIG.minified = false`, adicionar o `?sf-debug` ao URL ou definir o `data-sf-debug` no `<html>` (ver [Como funciona o Loader](/pt-br/guide/connection/loader/)).

O Loader examina a marcação, divide cada atributo `class` em classes individuais e combina com as regras do módulo. Por exemplo, encontrar cargas `md:p-x-4` `padding/md`. Se nada corresponde, nada carrega. O Loader continua a assistir à página após a digitalização inicial, por isso também capta classes na marcação adicionado por scripts.

Os módulos carregam em uma ordem fixa: estilos base, `sm`, `md`, `lg`, `xl`, `xxl`, em seguida, `hover`, `focus`, `focus-visible` e `active`. Os estilos para um ponto de interrupção mais amplo têm prioridade sobre os que são para um ponto de interrupção mais estreito, e os estilos de estado sobrepõem o valor base.

Todos os utilitários pertencem à camada de cascata `sf.utilities`. Veja o [Utilitários e componentes](/pt-br/guide/utilities/utilities-and-components/#quando-usar-utilitários-e-componentes) para saber como isso afeta o estilo.

## Correspondências exatas

Cada regra de módulo contém uma lista **finita** de classes, geradas a partir dos nomes de classes reais na sua folha de estilos quando o Framework é construído. Um erro de texto ou valor não suportado como `gap-999` ou `flex-invalid` não tem efeito e não desencadeia um download de módulo.

Verifique a referência de utilitário para a classe exata que você precisa. Um nome que se parece com uma classe existente pode não ter regra de correspondência.

## Compatibilidade

Um nome de classe depreciado continua a funcionar durante o seu período de compatibilidade. Veja o [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) para saber como o Framework reporta e retira esses nomes.

O Loader reconhece uma lista curta de alias de módulos de utilitário. Por exemplo, ele resolve os módulos anteriores do `column-gap/*` (`column-gap/default` até `column-gap/xxl`) para os módulos canônicos do `gap/*`. Um alias seleciona um arquivo de módulo. A página de referência do utilitário correspondente lista os nomes de classes disponíveis. Quando uma produção compila os pinos do seu plano de ativos, o Loader usa os arquivos listados nesse plano e ignora a resolução do alias.

Para substituir um nome anterior:

1. Encontre o nome canônico na página de referência do utilitário.
2. Substitua o nome anterior e verifique que o módulo esperado carrega.
3. Verifique a aparência da base, em seguida, teste em diferentes larguras de viewport e em ambas as direções de escrita.

## Pacote completo de utilitários

A distribuição também inclui a folha de estilo de utilitário completa, `core/css/utility.full.css`, para ambientes onde o Loader não pode ser executado, como páginas sem JavaScript. Numa página típica, o Loader carrega os módulos que a página usa.

**Veja também:** [Como funciona o Loader](/pt-br/guide/connection/loader/) para Loader e a distribuição, [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/) para compatibilidade e atualizações, e [Utilitários e componentes](/pt-br/guide/utilities/utilities-and-components/#quando-usar-utilitários-e-componentes) para a camada de cascata de utilitário.
