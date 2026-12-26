---
title: "O que o SIMAI Framework oferece"
description: "Recursos integrados de foco, teclado, semântica, ampliação de texto, movimento, contraste e idioma."
---

# O que o SIMAI Framework oferece

Os sites que usam o SIMAI Framework contam com os recursos abaixo sem configuração adicional. Os testes do framework verificam esses comportamentos a cada versão.

| Recurso | Como funciona |
|:---|:---|
| Ampliação de texto | O texto e os elementos usam medidas em `rem`. Alterar o tamanho do texto no navegador ou aplicar zoom amplia a interface sem cortar o conteúdo. |
| Foco visível | Cada elemento acessível por Tab tem um contorno `:focus-visible` que usa `--sf-focus` nos dois temas. |
| Teclado | Os componentes inteligentes aceitam Tab, Enter, Espaço e Escape, além das setas para navegar em listas e menus. Consulte as [teclas de cada componente](/pt-br/guide/accessibility/components/). |
| Funções e nomes | Os componentes definem a própria função, o nome e os estados (`aria-expanded`, `aria-pressed`, `aria-current`) e anunciam alterações em uma região com `role="status"`. |
| Temas de contraste do sistema | Com `forced-colors: active` (temas de contraste do Windows), os componentes preservam forma, bordas e indicadores de foco usando as cores do sistema. |
| Movimento reduzido | A preferência `prefers-reduced-motion` e a opção de interromper o movimento desativam animações, rolagem automática e efeitos. |
| Mais contraste | Com `prefers-contrast: more`, as bordas discretas e o texto secundário passam a usar a cor do texto principal. |
| Transparência reduzida | Com `prefers-reduced-transparency`, os efeitos de vidro e desfoque dão lugar a preenchimentos sólidos. |
| Tema escuro | As cores usam pares definidos por `light-dark()`. O tema acompanha o sistema ou a escolha da pessoa e preserva o contraste nos dois modos. |
| Idioma | Os componentes escolhem os textos pelo atributo `lang` mais próximo. O registro inclui onze idiomas e aceita textos personalizados. |
| Escrita da direita para a esquerda | Espaçamentos e lados usam propriedades lógicas. Com `dir="rtl"`, o layout é espelhado. |
| Atalho para o conteúdo | O Core insere “Pular para o conteúdo” no início de `<body>` se a página tiver uma região principal e ainda não tiver esse link. |
| Configurações de exibição | `SF.displaySettings` e o [painel de configurações de exibição](/pt-br/guide/accessibility/display-settings/) oferecem ampliação de texto até 200%, cinco esquemas de cores e opções de espaçamento, imagens e movimento. As escolhas ficam no navegador da pessoa. |

## O que cabe a quem cria o site

Quem cria a página conhece o significado do conteúdo. Organize os títulos em uma hierarquia lógica, descreva as imagens, escreva links e mensagens de erro claros, verifique o contraste das cores personalizadas e permita que o layout se reorganize com a ampliação. Consulte a [lista de verificação para autores](/pt-br/guide/accessibility/author-checklist/).

## Veja também

- [Superfícies e acessibilidade](/pt-br/guide/components/surfaces-and-accessibility/) explica como os componentes usam bordas, altura e cor dos ícones.
- [Contraste](/pt-br/guide/colour/contrast/) apresenta os limites de contraste para texto e bordas.
