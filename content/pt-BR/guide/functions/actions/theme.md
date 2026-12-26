---
title: "Tema"
description: "Selecione o tema claro, escuro ou do sistema com SF.Loader. Consulte o tema ativo, a preferência da pessoa e as mudanças de tema."
---

# Tema

O Loader seleciona o tema da página e lembra a preferência do usuário. Os scripts de página usam as mesmas funções que os controles de tema integrados para definir uma preferência, alternar modos de luz e escuro, ler o tema atual e ouvir para alterações.

## Como usar

```js
SF.Loader.setTheme('dark');     // salva a escolha explícita
SF.Loader.setTheme('system');   // volta a seguir o sistema
SF.Loader.changeTheme();        // claro ↔ escuro

SF.Loader.theme;                // 'light' ou 'dark', o tema ativo
SF.Loader.themePreference;      // 'system', 'light' ou 'dark', a escolha da pessoa

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| Membro | Comportamento |
|:---|:---|
| `setTheme(preference)` | Salva o `'light'` ou o `'dark'` no cookie `sf-theme`. Passar o `'system'` limpa o cookie para que o tema siga o dispositivo. Devolve o `true` no sucesso ou o `false` se o valor não for válido ou o Loader não gerir o tema. |
| `changeTheme()` | Muda o tema visível para o seu oposto. Devolve o mesmo resultado que `setTheme`. |
| `theme` | O tema atualmente visível na página. |
| `themePreference` | A preferência do usuário. Um valor de `system` significa que não há seleção explícita de luz ou escuridão. |

O evento `sf-theme-change` dispara no `window` uma vez ao iniciar e novamente sempre que o tema ou a preferência muda.

## Disponibilidade

As funções do tema estão disponíveis no `SF.Loader` após o evento `sf-loader-init`. Os valores `theme` e `themePreference` ficam disponíveis quando o Loader seleciona o tema inicial. Use o [`await SF.ready`](/pt-br/guide/functions/loading/ready/) para esperar pelo Loader.

## Exemplo

Este site de documentação gerencia o seu próprio tema. No exemplo, o Loader administra o tema dentro do quadro. Os botões chamam `setTheme` e `changeTheme`, a linha abaixo mostra `theme` e `themePreference`, e o registro mostra `sf-theme-change`. O quadro não tem cookies, por isso a preferência dura até recarregar.

:::example {id="guide/functions/theme" label="Definir o tema a partir de um script" theme_switch=true log_console=true}
:::

Este interruptor baseado em classes funciona em qualquer página que use o Loader:

```html
<button type="button" class="sf-theme-button" data-theme="system">Padrão do sistema</button>
<button type="button" class="sf-theme-button" data-theme="light">Claro</button>
<button type="button" class="sf-theme-button" data-theme="dark">Escuro</button>
```

Tente o botão na página [Temas](/pt-br/guide/colour/themes/) ou no cabeçalho da documentação.

## Casos especiais

- Defina o `window.SF_BOOT_CONFIG = {theme: false}` para que o projeto gerirá a classe temática no `<html>`. As funções do tema Loader retornam então o `false`.
- Se os cookies não estiverem disponíveis, como em um quadro de areia, a seleção dura apenas para a sessão atual da página.
- Com o `system` selecionado, o tema atualiza imediatamente quando a preferência do dispositivo muda.

## Veja também

- O [Temas](/pt-br/guide/colour/themes/) explica a seleção de temas e aplica um tema diferente a uma parte de uma página.
- O [Controle segmentado](/pt-br/smart/actions/segmented/) fornece um seletor de temas pronto para ser feito.
