---
title: "Tema"
description: "Alterne entre tema claro, escuro e a preferência de tema do sistema."
profile: reference
---

# Tema

:badge[sf-theme-button]{value=1.3.3 variant=outline scheme=on-surface size=1/2}

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

## Exemplo

:::example {id="components/theme/overview" label="Botão de tema escuro" preview=sandbox}
:::

Este site controla o tema pelo próprio painel de configurações. Por isso, a demonstração mostra a marcação dos botões sem mudar o tema da página. Em uma página comum, os botões funcionam assim que o Core é carregado.

## Marcação

O exemplo mostra a marcação mínima: um botão de ícone sem fundo, com a classe `sf-theme-button` e um ícone vazio. O Framework fornece seu nome acessível, ícone e dica de contexto.

- Adicione `sf-theme-button` a qualquer botão ou botão de ícone padrão do Framework. A classe não define estilos próprios.
- Um botão sem `data-theme` alterna entre claro e escuro, como `<sf-button-icon theme-cycle>`. O ícone indica o tema atual: lua para o escuro e sol para o claro. O nome acessível informa o tema (“Tema: escuro”), e a dica explica a ação (“Tema: escuro. Clique para mudar para o tema claro”). Esse botão não tem estado pressionado. O Framework atualiza o ícone, o nome e a dica na inicialização e a cada mudança de tema. Ele substitui apenas um ícone vazio ou um dos dois ícones de tema, preservando ícones personalizados.
- Um botão com `data-theme="system"`, `"light"` ou `"dark"` seleciona diretamente o modo correspondente.
- O Framework aplica `theme-light` ou `theme-dark` ao elemento `html`. As cores dos componentes e utilitários acompanham o tema selecionado.

## Variantes

### Seleção do modo

Use `<sf-segmented theme-switch>` com [Controle segmentado](/pt-br/smart/actions/segmented/) para oferecer uma escolha explícita entre o tema do sistema, o claro e o escuro. A faixa tem a altura de um botão e destaca o modo selecionado. Na marcação por classes, coloque botões `sf-theme-button` com `data-theme` separados por 8 px (`gap-1/3`). O botão selecionado corresponde ao modo atual, cujo padrão é `system` até que o usuário escolha outro. Um único botão sem `data-theme` é adequado para o cabeçalho do site. Se for preciso oferecer a opção do sistema no cabeçalho ou nas configurações, use um seletor de modo.

:::example {id="components/theme/preferences" label="Escolha do modo de tema" preview=sandbox}
:::

## Como usar

### Seleção de temas nas configurações do perfil

Quando houver espaço, três botões `sf-theme-button` com ícones e rótulos deixam as opções mais claras que um botão de alternância. A seleção explícita também permite voltar à preferência do sistema. O cartão do exemplo mostra o tema selecionado. Como este site gerencia o próprio tema (`SF_BOOT_CONFIG.theme = false`), a escolha se aplica apenas ao cartão. Em uma página comum, o SIMAI Framework muda o tema de toda a página sem o código adicional do exemplo.

:::example {id="components/theme/settings-card" label="Tema nas configurações"}
:::

Use um único botão no cabeçalho quando a escolha de tema for secundária. Se o cabeçalho também precisar da opção do sistema, use [Controle segmentado](/pt-br/smart/actions/segmented/) com `theme-switch`. Na página de configurações, prefira um grupo de botões com rótulos.

## Acessibilidade

- Na inicialização e após cada mudança de tema, o Framework define `role="radio"` e `aria-checked` nos botões com `data-theme`, inclusive nos inseridos posteriormente. Eles representam uma escolha entre modos mutuamente exclusivos. Agrupe-os em um elemento com `role="radiogroup"` e `aria-label`, como “Escolher tema”.
- Além de `aria-checked`, o Framework acrescenta `active` ao botão selecionado (ao botão interno, no caso de um componente inteligente), identificando visualmente o modo atual.
- Um botão sem `data-theme` recebe um nome como “Tema: escuro” ou “Tema: claro” no idioma da página. A dica de contexto `title` informa o que acontecerá ao ativá-lo. Esse botão não recebe `aria-pressed`.
- O foco permanece no mesmo elemento quando o tema muda.

## JavaScript

`SF.Loader.setTheme(preference)` aceita `system`, `light` ou `dark` e retorna `false` para outros valores. Uma escolha explícita é salva por 30 dias no cookie `sf-theme`, com caminho `/` e sem atributo de domínio. Assim, a preferência é compartilhada entre as páginas do mesmo host e permanece independente nos subdomínios. `setTheme('system')` remove o cookie.

Após a troca de tema, o `window` dispara o evento `sf-theme-change` com os campos `theme` (`light` ou `dark`, o tema em vigor) e `preference` (`system`, `light` ou `dark`, o modo escolhido) em `detail`.

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

Se a página gerenciar o próprio tema, defina `SF_BOOT_CONFIG.theme = false` antes de iniciar o Core. O Framework preserva as classes de tema da página e ignora a preferência salva.

## Veja também

- [Temas claros e escuros](/pt-br/guide/colour/themes/#temas)
- [Todas as variáveis](/pt-br/guide/colour/all-tokens/)
