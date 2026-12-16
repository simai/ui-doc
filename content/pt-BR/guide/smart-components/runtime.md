---
title: "Carregamento e runtime compartilhado"
description: "Entenda como os componentes inteligentes compartilham módulos, verificam a compatibilidade da ABI, priorizam elementos com portas declaradas e aguardam os estilos para renderizar."
---

# Carregamento e runtime compartilhado

Veja qual código os componentes inteligentes compartilham, como o Loader determina a ordem de definição dos elementos e quais navegadores o SIMAI Framework aceita. Para a aparência do componente antes da chegada do código, consulte [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/).

## Um runtime compartilhado por página

Uma página com elementos inteligentes executa **uma cópia** do seu código comum. Cada pacote de componentes inteligentes (`distr/smart/<folder>/js/<folder>.min.js`) contém o seu próprio elemento, e cada pacote de produtos agrupa os seus próprios elementos. Lit, a base de elementos inteligentes, e a camada de elementos vem da página .s **tempo de execução compartilhado**, `distr/core/js/smart-base.min.js`, ao lado do `core.min.js`.

:::diagram {engine=mermaid title="Pacotes de componentes e pacotes de produtos solicitam módulos da página Compartilhada"}
flowchart TB
    core["core.min.js: Core e Loader"]
    runtime["smart-base.min.js: runtime compartilhado com Lit, base e camada de elementos"]
    button["pacote sf-button: elemento de botão"]
    tree["pacote sf-tree: elemento de árvore"]
    pro["pacote pro de ui-pro: elementos do pacote"]
    core -->|carrega| runtime
    button -->|solicita módulos| runtime
    tree -->|solicita módulos| runtime
    pro -->|solicita módulos| runtime
:::

A página carrega a camada de elementos uma vez. Se agrupar separadamente com cada componente adicionaria cerca de 26 KB de código minificado por pacote, mais da metade do tamanho de um pacote médio.

**Módulos de corrida.** Cada versão lista os seus módulos em `core/contracts/shared-runtime.v1.json`:

| Módulos | Finalidade |
|:---|:---|
| `lit` e suas diretrizes (`ref`, `keyed`, `repeat`, `unsafe-html` e outros) | Modelos |
| `smart-base` | Implementação de base para elementos inteligentes |
| `element-manifest`, `aliases`, `alias-table`, `deprecations`, `instance-path` | Elementos baseados em manifestos, alias para nomes anteriores e caminhos de instância |
| `host-port`, `page-actions`, `layer-stack`, `open-surface-mark` | Porta de hospedagem, botões `data-sf-action` e pilha de camadas compartilhada |
| `page-language`, `position`, `control-spacing` | Idioma da página, posicionamento e espaçamento do controle |

Um pacote solicita um módulo da página através do `SF.runtimeModule(id, abi)` e espera por ele. O Core executa alguns módulos em si, incluindo alias, deprecações, linguagem de página, a pilha de camadas e posicionamento. Ele fornece **suas próprias instâncias** para os pacotes, assim o Core e todos os elementos inteligentes compartilham o mesmo estado. Uma página de teste, sonda ou autónoma também pode carregar o `smart-base.js` sem o Core. O tempo de execução fornece suas próprias cópias desses módulos nesse caso. Em ambos os casos, seu estado vive no `SF`.

**Campos de manifesto incluídos num pacote.** Um elemento importa o seu `component.json` e o usa para construir o elemento. No formato de arquivo 1.4, o manifesto também contém dados para ferramentas de compilação, o registro e documentação. O pacote inclui apenas as chaves de nível superior que o tempo de execução lê: `id`, `tag`, `version`, `kind`, `settings`, `values`, `events`, `actions`, `form`, `presentation`, `host-states`, `port`, `layer`, `implements`, `traits`, `words`, e `css-variables`. Em profundidades de nidificação de dois ou mais, os campos descritivos de compilação como `description`, `summary` e `examples`. Se o código de execução começar a ler outra chave de manifesto, adicione-o a esta lista. A verificação do contrato detecta leituras de chaves não listadas e falhas.

## ABI do runtime

O ABI de execução é o contrato versado para os seus módulos. Sua versão atual é 1. Cada pacote solicita módulos usando o ABI contra o qual foi construído. Um erro de console de ABI registra um erro e rejeita a definição do elemento, impedindo que um pacote construído para uma versão diferente receba `undefined`.

| Mudar | Impacto ABI |
|:---|:---|
| Adicionar um módulo ou uma exportação | Mantenha o ABI atual. |
| Remover ou renomear um módulo ou exportação, ou mudar o significado de uma exportação | Incremente o ABI, atualize o contrato e reconstrua cada pacote para a nova versão. |

Um módulo de execução exporta apenas `const`, `function` e `class`. Os pacotes recebem uma cópia congelada do espaço de nomes do módulo, de modo que uma reatribuição posterior de um vínculo `export let` deixaria o pacote com seu valor inicial. A verificação do contrato rejeita `export let`, `export var` e `export *` nestes módulos.

Os pacotes de produtos usam a página 's runtime. Veja o [Pacotes usam o runtime compartilhado](/pt-br/guide/smart-components/packages/#pacotes-usam-o-runtime-compartilhado).

## Ordem de carregamento

- **Consegue o tempo de execução mais cedo.** Core começa a obter o `smart-base.min.js` assim que encontra um elemento `sf-` indefinido. Executa o tempo de execução quando Loader fizer fila com o primeiro elemento inteligente. Uma página pode buscá-lo mais cedo com o `<link rel="modulepreload">`. Se a página incluir o script de execução diretamente, o Loader espera por essa cópia.
- **Priorize o elemento que declara uma porta.** Loader solicita que a regra do elemento, suas partes aninhadas e suas dependências primeiro. A base define esses elementos em um lote separado antes das outras definições para essa moldura. Core envia o primeiro pedido para a porta ainda mais cedo, antes de qualquer código de componente correr. Veja [Porta declarada em um elemento](/pt-br/guide/smart-components/data/#porta-declarada-em-um-elemento).
- **Render após os estilos aplicar.** O componente aguarda a sua própria folha de estilo, as folhas de estilo das suas dependências e as folhas de estilo dos utilitários que usam os seus modelos. Esta verificação é interna ao Loader. Uma folha de estilo já ligada no `<head>` conta imediatamente. As dependências preguiçosas não atrasam a renderização. Até então, a visão inicial permanece na tela, evitando um flash de texto não estilizado. O trabalho pós-render será executado uma vez que os estilos estiverem no lugar (`data-sf-style-ready`).
- **Evite tarefas longas após a carga da página.** O Loader mantém suas tarefas de linha principal dentro de 50 ms. Ele procura regras de utilitário por classe, atravessa a marcação adicionado em fatias de no máximo 16 ms com o `scheduler.yield`, e define componentes prontos em um lote por moldura, inserindo suas folhas de estilo juntos.

## Navegadores

Alvos do SIMAI Framework **navegadores modernos**. Ele não especifica versões mínimas do navegador.

- Os componentes dependem de recursos da plataforma web disponíveis em Chromium, Gecko e WebKit.
- Um recurso disponível em apenas um motor pode fornecer um realce enquanto os componentes continuam a funcionar sem ele. Registros de elementos personalizados abrangentes para duas versões principais de um pacote são um exemplo.

## Veja também

- O [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/) cobre a reserva de espaço antes de carregamentos de código, instantâneos e esqueletos.
- O [Dados do servidor](/pt-br/guide/smart-components/data/) descreve as portas declaradas por elementos e a revalidação de fundo.
- O [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/) explica como os pacotes usam o tempo de execução compartilhado.
- O [Verificações](/pt-br/guide/smart-components/quality/) descreve a verificação 38 no ambiente de teste do administrador.
