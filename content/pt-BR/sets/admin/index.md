---
title: "Administração"
description: "O conjunto admin acrescenta menu administrativo, estrutura de página, notificações e indicador de tarefas em segundo plano ao SIMAI Framework."
---

# Administração

O conjunto `admin` fornece a estrutura de uma interface administrativa. O menu `<sf-admin-menu>` usa as respostas da porta de navegação da aplicação para exibir a barra de seções, a coluna da seção, a busca, os favoritos, as notificações e o perfil. A documentação do conjunto também descreve a estrutura da página (`<sf-admin-shell>`), a lista de notificações (`<sf-admin-notifications>`) e o indicador de tarefas em segundo plano (`<sf-admin-activity>`). Consulte [admin.simai.io](https://admin.simai.io/).

## Como carregar o conjunto

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

O conjunto `view` fornece as tabelas e os cartões de registro da interface administrativa. Declare os dois conjuntos nas páginas que os usam: `data-sf-sets="admin view"`.

## Páginas

- [Menu administrativo](/pt-br/sets/admin/admin-menu/) — use os dados de navegação da aplicação para exibir a barra de seções, a coluna da seção atual, a busca, os favoritos, as notificações e o perfil.

## Versão do conjunto

Os dados abaixo vêm do catálogo de versões `@simai-studio/sets` e do manifesto do conjunto.

- Versão: **1.3.0**, identificador `admin-5e9efe2d552a` de 30/11/2026, compilada com SIMAI Framework `ui-23a7f858ed53` (núcleo `>=1.67.0`).
- Componentes: `sf-admin-menu` 1.18.0, `sf-admin-shell` 1.1.0 (preliminar), `sf-admin-notifications` 1.0.0 (preliminar), `sf-admin-activity` 1.0.0 (preliminar)
- Pacote npm: `@simai-studio/admin`, declaração na página: `data-sf-sets="admin"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
- [Site do conjunto admin](https://admin.simai.io/)
