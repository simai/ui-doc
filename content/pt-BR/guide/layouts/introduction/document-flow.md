---
title: "Como a página é montada"
description: "A montagem transforma um Recipe e um snapshot de dados em um Document e depois converte o Document em HTML."
---

# Como a página é montada

A montagem transforma um Recipe e um snapshot de dados em um Document e depois converte o Document em HTML. Esta página apresenta as etapas e as garantias do processo.

## Etapas da montagem

A montagem sempre segue o mesmo caminho:

```text
Recipe + snapshot das configurações e do conteúdo
              ↓ SF.Composition.resolveRecipe()
     Document + lista de dependências
              ↓ SF.Composition.render()
        HTML + recursos + informações para hidratação
```

1. **Expansão do Recipe.** O Framework lê o Recipe, recebe as configurações e o conteúdo autorizados pelo produto e expande apenas os modelos e as variantes selecionados.
2. **Validação e normalização.** A árvore resultante é validada como Document, convertida para a forma canônica e identificada por um hash.
3. **Renderização.** Os renderizadores, funções que geram a marcação de cada tipo, transformam o Document em HTML e enumeram os recursos necessários.

## Tudo ou nada

Um erro em qualquer etapa interrompe toda a montagem. Tanto `document` quanto a lista de dependências ficam com o valor `null`, e o diagnóstico explica o motivo. Não há um Document parcial que possa ser publicado. Acesso negado ao texto, revisão do modelo incompatível, referências circulares e limites excedidos são erros, não simples ausências de conteúdo.

O processo é o mesmo na prévia, na publicação e na reconstrução após uma mudança de modelo ou conteúdo. É possível identificar os dados usados no resultado, e uma página incompleta não é ativada.

## O renderizador recebe os dados prontos

Depois de receber o Document, o renderizador **não seleciona as variantes novamente nem busca dados**. Tudo o que ele precisa já está no documento. Por isso, um mesmo Document gera o mesmo HTML no servidor e no navegador.

## Quando o produto gera o Recipe

O próprio produto pode gerar um Recipe. Por exemplo, um gerador de sites estáticos lê o Markdown e as configurações herdadas do site, da seção e da página, cria um Recipe e o entrega ao montador do Framework. Os renderizadores do produto convertem o Document resultante em HTML estático.

```text
Markdown + configurações do site
             ↓ adaptador do produto
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ renderizadores do produto
       estático HTML
```

A leitura das fontes e a herança das configurações cabem ao produto. O padrão compartilhado define a montagem verificável da árvore. O relatório da página contém os hashes do Recipe e do Document, permitindo identificar as entradas que produziram o resultado.

No servidor, não é necessário usar o repositório de fontes do Framework. O pacote `ui` já inclui os módulos ESM de composição ao lado do Core (`distr/core/js/composition/`). No navegador, `SF.Composition` fica disponível imediatamente após executar o Core (`core.min.js` ou a versão legível `core.js`), sem esperar pelos [eventos do Loader](/pt-br/guide/connection/loader/#eventos-do-loader).

Em um servidor ou em uma montagem com Node.js, importe o módulo da distribuição. `index.mjs` exporta os mesmos nomes presentes em `SF.Composition`, entre eles `resolveRecipe`, `validate`, `normalize`, `render`, `extendRegistry`, `createRegistry`, `BUILTIN_TYPE_MANIFESTS` e `compositionTypeFromSmartManifest`. A exportação padrão é o próprio objeto `Composition`:

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// O tipo do componente inteligente vem do manifesto na mesma distribuição.
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // documento simai.composition.document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

Se o documento contiver um nó inteligente, inclua o Core e o Loader na página de destino. O nó será renderizado com a tag do componente e o Loader carregará sua implementação (consulte [Componentes inteligentes no layout](/pt-br/guide/layouts/building/smart-component/)).

O módulo não depende de `window` ou `document`. Os únicos objetos globais que usa são `crypto.subtle`, `TextEncoder` e `URL`, disponíveis no Node.js 20 ou mais recente. As verificações do Framework usam o Node.js 20. No navegador, `crypto.subtle` exige um contexto seguro (`https` ou `localhost`). Sem ele, `render()` lança `composition_crypto_unavailable`.

## Veja também

- [Modelos, inserções e variantes](/pt-br/guide/layouts/building/recipe-templates-and-variants/) do Recipe.
- [Conteúdo e dados](/pt-br/guide/layouts/content-and-data/): entradas, snapshot e lista de dependências.
- [API de montagem e renderização](/pt-br/guide/layouts/reference/api/): operações, argumentos e resultados.
