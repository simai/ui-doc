---
title: "E-mail"
description: "O conjunto mail oferece lista de mensagens, biblioteca de blocos, estrutura, área de edição e painel de propriedades. A aplicação fornece e salva as mensagens."
---

# E-mail

Use o conjunto `mail` para montar um editor de e-mails. Coloque à esquerda a [lista de mensagens](/pt-br/sets/mail/mail-letters/), a biblioteca de blocos e a estrutura da mensagem. No centro, coloque a área de edição que mostra o e-mail renderizado; à direita, o painel de propriedades do bloco selecionado. A aplicação armazena e atualiza as mensagens. Os componentes apresentam os dados recebidos e emitem eventos quando o usuário faz uma escolha.

## Como carregar o conjunto

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="mail"></script>
```

## Páginas

- [Lista de mensagens](/pt-br/sets/mail/mail-letters/) — apresente as mensagens, permita procurá-las pelo assunto e abrir uma delas.
- [Biblioteca de blocos](/pt-br/sets/mail/mail-library/) — apresente os blocos disponíveis por grupo, filtre por categoria, pesquise e escolha variantes de cabeçalho e rodapé.
- [Estrutura da mensagem](/pt-br/sets/mail/mail-structure/) — mostre as configurações e os blocos na ordem em que aparecem no e-mail. O componente solicita a inclusão de blocos e a aplicação atualiza a mensagem.
- [Área de edição](/pt-br/sets/mail/mail-canvas/) — exiba o e-mail em um quadro com scripts desativados, alterne a largura da prévia, mostre observações e selecione blocos pela camada sobreposta.
- [Painel de propriedades](/pt-br/sets/mail/mail-inspector/) — mostre título, ações, caminho de navegação, abas, seções e campos com os dados fornecidos pela aplicação.

## Versão do conjunto

Os dados abaixo vêm do catálogo de versões `@simai-studio/sets` e do manifesto do conjunto.

- Versão: **1.0.2**, identificador `mail-2cc3c5454ba2` de 27/11/2026, compilada com SIMAI Framework `ui-4f5678e8c0ed` (núcleo `>=1.69.0`)
- Componentes: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- Pacote npm: `@simai-studio/mail`, declaração na página: `data-sf-sets="mail"`
- Licença: Pro. O uso é gratuito para pequenas empresas e para fins não comerciais. Os demais usos exigem uma licença comercial da SIMAI.
