---
title: "Início rápido"
description: "Crie sua primeira página sem instalar pacotes, configurar um empacotador ou escrever código de backend."
---

# Início rápido

Para criar sua primeira página, basta ter um navegador, um editor e um servidor HTTP local. O navegador carrega os arquivos do Framework pela CDN. A página deve usar a codificação UTF-8: o SIMAI Framework oferece suporte apenas a ela; outras codificações (por exemplo, windows-1251) não são suportadas.

## Uma página com o Core

Neste exemplo mínimo, você verá estilos, tokens, utilitários e um componente baseado em classes CSS em funcionamento.

Crie uma pasta vazia e salve nela o arquivo `index.html`. A CDN fornece os arquivos do pacote npm `@simai-studio/ui`. O exemplo usa a versão `ui-87018fb0417e`, que corresponde à versão `5.20261213.2224` do pacote nos três endereços. Para usar outra versão, altere-a nos três endereços. Veja [como fixar uma versão](/pt-br/guide/connection/versions/):

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Primeira página com o SIMAI Framework</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework carregado</h1>
      <p class="sf-body-medium color-on-surface">
        Os estilos, tokens e utilitários estão funcionando.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">Botão com classes CSS</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

Inicie o servidor nessa pasta:

```bash
python3 -m http.server 8080
```

Abra `http://localhost:8080`. Você verá um cartão com espaçamento interno, fundo, cantos arredondados, tipografia do Framework e um botão.

As classes do exemplo pertencem a diferentes [camadas do Framework](/pt-br/guide/introduction/levels/#camadas-do-framework). As classes `p-4`, `radius-2` e `bg-surface-container` são utilitários. As classes `sf-h-2` e `sf-body-medium` fazem parte da tipografia do Core, e `sf-button` identifica o componente de botão. O botão precisa de quatro classes: a classe base `sf-button`, a aparência (`sf-button--default`, ou uma das opções `tonal`, `outline` e `ghost`; veja [Aparência](/pt-br/components/actions/buttons/#aparência)), o **esquema de cores** (`sf-button--primary`) e o tamanho (`sf-button--size-1`). Coloque o rótulo dentro de `<span class="sf-button-text-container">`. Sem a classe de esquema, o botão fica sem as cores previstas. A tipografia já vem na folha de estilos do Core. O Loader reconhece as classes dos utilitários e do componente na página e carrega os módulos necessários.

A linha com `window.sfPath` é opcional. Se você a omitir, o Core encontra a pasta `distr/` pelo endereço do próprio script e usa a mesma versão do pacote. O exemplo inclui a linha para mostrar de onde vêm os módulos. Veja [Configurações globais](/pt-br/guide/connection/project-setup/#configurações-globais).

A página carrega os arquivos legíveis `core.css` e `core.js`. Para os utilitários e componentes, o Loader carrega arquivos minificados. O pacote npm só inclui esses módulos na forma minificada, inclusive quando você abre a página em modo de depuração (`?sf-debug`). As versões legíveis dos módulos estão disponíveis na cópia local da distribuição. Veja [Arquivos minificados](/pt-br/guide/connection/loader/#arquivos-minificados). A linha `<link rel="icon" href="data:,">` evita que a solicitação do ícone do site gere um erro `404` no console.

A linha `window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` desativa o indicador de carregamento neste exemplo. Assim, o cartão aparece imediatamente, sem mostrar o indicador antes do evento `sf-loader-ready`. Em um projeto real, omita essa configuração. Por padrão, o indicador aparece quando o carregamento leva mais de 300 ms. Veja [O que acontece ao abrir a página](/pt-br/guide/connection/loader/#o-que-acontece-ao-abrir-a-página).

## Verifique a instalação

Abra as ferramentas de desenvolvedor do navegador e confira:

- Na aba Network, todos os arquivos do Framework vêm de `cdn.jsdelivr.net/npm/@simai-studio/ui@<versão>` e nenhuma solicitação retorna `404`.
- No Console, não há erros de carregamento nem avisos sobre o uso da branch `main` sem uma versão fixa.
- A expressão `window.SF?.Loader` retorna o carregador. Se retornar `undefined`, ele não foi carregado.

## Primeiro acesso pela CDN

Ao abrir a página pela primeira vez, o navegador baixa vários arquivos pequenos da CDN. Os componentes inteligentes podem levar alguns segundos para aparecer. Nos acessos seguintes, o navegador usa os arquivos em cache e a espera é bem menor. Em produção, hospede os arquivos do Framework no seu próprio servidor. Veja [CDN ou cópia local](/pt-br/guide/connection/project-setup/#cdn-ou-cópia-local).

## Adicione componentes inteligentes

Os componentes inteligentes fazem parte da mesma distribuição, na pasta `distr/smart/`. O Loader os encontra a partir de `window.sfPath`. Acrescente esta tag à [página com o Core](#uma-página-com-o-core):

```html
<sf-button text="Salvar" scheme="primary" size="1"></sf-button>
```

Ao encontrar `<sf-button>`, o Loader carrega o botão inteligente, o componente que define sua aparência e a [base comum dos componentes inteligentes](/pt-br/guide/connection/loader/#base-comum-dos-componentes-inteligentes). Essa base é carregada uma única vez por página. Para configurar sua própria cópia, consulte a [ordem de carregamento](/pt-br/guide/connection/project-setup/#ordem-de-carregamento). Compare o pacote npm, a CDN e os arquivos locais em [CDN ou cópia local](/pt-br/guide/connection/project-setup/#cdn-ou-cópia-local). Consulte também [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes), [Como fixar uma versão](/pt-br/guide/connection/versions/) e [Como atualizar o projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto).

## Experimente sem criar um projeto

No [SIMAI Playground](https://play.simai.io/), você pode abrir um exemplo pronto, alterar as classes e ver o resultado imediatamente no navegador. Essa etapa é opcional. Para usar o Framework em um projeto, a página acima já é suficiente.
