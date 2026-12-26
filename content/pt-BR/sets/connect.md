---
title: "Como carregar um conjunto"
description: "Declare um ou mais conjuntos com data-sf-sets no script do núcleo do SIMAI Framework. Você pode fixar uma versão ou fornecer a URL do conjunto."
---

# Como carregar um conjunto

Acrescente o nome do conjunto ao atributo `data-sf-sets` no script do núcleo do SIMAI Framework. O Loader encontra uma versão compatível e carrega apenas os componentes do conjunto usados na página.

O atributo `data-sf-sets` está disponível a partir do SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0).

## Carregar um conjunto com um atributo

Este exemplo carrega o conjunto de efeitos com o SIMAI Framework `5.20261213.2224` e acrescenta um efeito à página:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

Substitua `5.20261213.2224` pela versão de `@simai-studio/ui` fixada no projeto. Use `5.20261103.2154` ou posterior (consulte [Versões](/pt-br/guide/connection/versions/)). O Loader consulta o catálogo compartilhado e seleciona a versão mais recente compatível. Neste exemplo, ele encontra `effects` 1.0.0 e o carrega pelo jsDelivr.

## Fixar a versão de um conjunto

Acrescente `@` e a versão ao nome do conjunto para carregar sempre a mesma versão:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

Quando a página especifica a versão exata, o Loader carrega o pacote npm `@simai-studio/effects@1.0.0` diretamente, sem consultar o catálogo. Fixe a versão nos projetos em produção para controlar quando ela muda.

## Carregar vários conjuntos

Separe os nomes dos conjuntos por espaços. Cada conjunto pode especificar sua própria versão:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

Se um conjunto depender de outro, declare os dois. Por exemplo, o chat usa o conjunto `view` para exibir as conversas. O Loader exige que a página declare essa dependência explicitamente.

## Usar uma URL própria

Para carregar o conjunto do seu servidor ou de uma cópia local, declare sua URL em `SF_BOOT_CONFIG` antes de carregar o script do núcleo:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

Você pode usar as seguintes formas em `SF_BOOT_CONFIG.packages`:

| Entrada | Resultado |
|:---|:---|
| `effects: true` | Seleciona uma versão no catálogo, como `data-sf-sets="effects"`. |
| `effects: '1.0.0'` | Carrega a versão especificada do pacote npm diretamente, sem consultar o catálogo. |
| `effects: '/assets/sets/effects/dist/smart'` | Carrega o conjunto a partir dessa URL. |

Se o mesmo conjunto estiver declarado em `SF_BOOT_CONFIG` e em `data-sf-sets`, a configuração em `SF_BOOT_CONFIG` prevalece.

## Solução de problemas

Quando o carregamento de um conjunto falha, os outros componentes da página continuam funcionando. O Loader registra um aviso no console do navegador.

| Problema | Resultado |
|:---|:---|
| A página não declara o conjunto | Os elementos personalizados do conjunto continuam sem definição. `SF.package('effects')` retorna um erro com a linha que falta acrescentar. |
| O catálogo não contém o conjunto ou nenhuma das versões é compatível com o Framework da página | O Loader informa o motivo e ignora os componentes do conjunto. Fixe uma versão ou use uma URL própria. |
| Uma palavra em `data-sf-sets` não é um nome de conjunto válido | O Loader ignora essa palavra e registra um aviso. |
| Os arquivos do conjunto não carregam | O aviso informa a URL. Os componentes do conjunto continuam sem carregar. |
| A página omite um conjunto exigido por outro | No modo de depuração (`?sf-debug`), o Loader identifica a dependência ausente. |
