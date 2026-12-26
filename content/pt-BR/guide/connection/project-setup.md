---
title: "Configuração do projeto"
description: "Adicione a distribuição do framework ao projeto, carregue-a na página e verifique a instalação."
---

# Configuração do projeto

Para usar o SIMAI Framework, adicione a folha de estilo e o script do Core ao modelo de página e defina as opções globais antes de iniciar o Core. Esta página explica a ordem de carregamento, a configuração e como incluir componentes do próprio projeto.

## Como configurar o framework

### Conteúdo da distribuição

O diretório `distr/` tem cinco subdiretórios principais:

```text
distr/
├── core/       estilos e scripts do Core (core.css, core.js e suas partes),
│               base comum dos componentes inteligentes (smart-base.js), fontes e contratos
├── utility/    módulos de utilitários, separados por módulo e ponto de quebra
├── component/  componentes, um diretório por componente
├── rule/       registro das regras de carregamento (rule.json)
└── smart/      componentes inteligentes, com um diretório por componente, script js/<nome>.js
                e manifesto smart.manifest.json
```

Na distribuição completa, cada folha de estilo e script tem uma versão legível e outra minificada. Por exemplo, o Core fornece `core/css/core.css` e `core/css/core.min.css`, além de `core/js/core.js` e `core/js/core.min.js`. Os módulos seguem a mesma convenção. Veja [Arquivos minificados](/pt-br/guide/connection/loader/#arquivos-minificados). A seguir, `core.css` e `core.js` podem se referir a qualquer uma das versões.

Para hospedar a distribuição no seu servidor, obtenha o commit completo da versão de `simai/ui` e compare a soma de verificação com o [registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão). Para usar uma CDN, a mesma versão está disponível como [pacote npm `@simai-studio/ui`](/pt-br/guide/connection/delivery/#pacote-npm). Ele contém o Core completo e os módulos minificados de utilitários, componentes e componentes inteligentes.

Um pacote de produto compilado segue a estrutura de `distr/smart/`: um diretório por componente e um arquivo `rule.js` com regras de carregamento. Veja [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes).

Copie o diretório inteiro. O Loader monta as URLs com base nessa estrutura. Copiar só alguns arquivos pode deixar dependências indisponíveis.

### Ordem de carregamento

Inclua na página, nesta ordem:

1. A folha de estilo do Core, `core.min.css`.
2. As configurações globais, antes do início do Core.
3. O script do Core, `core.min.js`.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

O Core lê as configurações ao iniciar. Se você definir `sfPath` depois da execução de `core.js`, o Core já terá escolhido a URL base.

Inclua `core.css` explicitamente. Sem ele, o Loader ainda consegue carregar módulos de utilitários e componentes, mas a página fica sem os tokens e estilos básicos.

Na camada `sf.base`, a folha de estilo define o fundo de `body` como `--sf-surface-page`, a cor do texto como `--sf-on-surface` e os valores padrão de fonte, tamanho e altura de linha. Para personalizar o fundo ou a cor do texto do corpo da página, defina esses valores na camada do projeto. Veja [Camadas da cascata](/pt-br/guide/colour/cascade-layers/).

O Loader carrega os demais arquivos CSS e JavaScript do framework.

O SIMAI Framework oferece suporte apenas a páginas com codificação UTF-8 (`<meta charset="utf-8">`); outras codificações, como windows-1251, não são suportadas.

### Configurações globais

| Configuração | Finalidade | Valor padrão |
|:---|:---|:---|
| `window.sfPath` | URL do diretório `distr/` da distribuição | Diretório `distr/` que contém o script do Core (`core/js/core.js` ou sua versão minificada). Se não conseguir determinar a URL, o Core recorre ao branch `main` de `simai/ui` em uma CDN, sem fixar a versão, e emite um aviso. |
| `window.sfSmartPath` | URL do diretório que contém `smart/` quando os componentes inteligentes são servidos separadamente | `sfPath`. Os componentes inteligentes são carregados de `<sfPath>/smart/`. |
| `window.SF_BOOT_CONFIG` | Opções de inicialização: `preloader`, `theme` (aceita apenas `false` para desativar a [seleção automática de tema](/pt-br/guide/colour/themes/#como-a-página-seleciona-o-tema)), `icons`, `smart`, [`packages`](/pt-br/guide/connection/loader/#pacotes-de-componentes), [`minified`](/pt-br/guide/connection/loader/#arquivos-minificados), `spinner` (opção legada de aparência do indicador de carregamento da página; veja [Indicador de carregamento](/pt-br/components/feedback/spinner/#marcação)), `cacheVersion` e `pluginListVersion`. O indicador tem uma única aparência. | Objeto vazio |
| `window.SF_PRELOADED` | [Plano de módulos pré-carregados](/pt-br/guide/connection/loader/#plano-pré-compilado-para-produção) | Nenhum |
| `window.SF_SMART_TEMPLATE_PATH` | Diretório dos modelos externos de componentes inteligentes do projeto. Veja [Componentes do projeto](#componentes-do-projeto). | `/local/smart/templates` |

Os detalhes a seguir determinam de onde os recursos são carregados e como o Loader usa o cache.

**Na distribuição padrão, deixe `sfSmartPath` sem definir.** O Loader procura os componentes inteligentes em `<sfPath>/smart/`, que corresponde à estrutura da distribuição `ui`. Defina essa opção apenas para servir os componentes a partir de outro local. Um valor vazio equivale a não definir a opção. Os [pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes) especificam suas próprias URLs nas declarações.

**O Core carrega suas partes do mesmo local de `core.js`.** O pequeno script de entrada carrega do próprio diretório as regras, o Loader e a base comum dos componentes inteligentes. A entrada minificada carrega as partes minificadas, e a legível carrega as partes legíveis. Para os módulos de utilitários e componentes, o Loader usa `sfPath`. Aponte as duas URLs para o mesmo diretório `distr/` para não misturar duas versões do framework na página.

**Em hospedagem própria, use o ID da versão nas duas chaves de cache.** O Loader aceita strings não vazias em `cacheVersion` e `pluginListVersion` e as compara diretamente com os valores em `localStorage`. Atribua a ambos o ID da versão, por exemplo `ui-87018fb0417e`. Ao atualizar, altere os dois. O Loader limpa as listas de módulos salvas e acrescenta um novo parâmetro `sf_v` às URLs dos módulos. Veja [Cache e versões nas URLs](/pt-br/guide/connection/loader/#cache-e-versões-nas-urls).

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` é opcional.** O Core consegue deduzir `…/distr/` a partir da URL de um script que termine em `…/distr/core/js/core.js`. Assim, uma página que carrega o Core por uma URL npm com versão carrega os módulos da mesma versão do pacote. Na hospedagem própria, usa a mesma cópia. Os exemplos da documentação definem `sfPath` explicitamente para mostrar a origem e a versão dos módulos. Defina essa opção se o Core estiver fora do local habitual em `distr/core/js/`, por exemplo, após empacotar ou renomear o script.

Se `sfPath` estiver ausente e o Core não conseguir identificar a URL do próprio script, ele tentará obter os arquivos do branch `main` de `simai/ui` por uma CDN. O aviso no console começa assim:

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

O branch `main` muda entre versões. O repositório `simai/ui` também excede os limites impostos pelo jsDelivr a repositórios GitHub, de modo que alguns arquivos ficam indisponíveis por esse endereço. Se você vir o aviso, aponte `sfPath` para a sua cópia de `distr/` ou para a URL npm com versão. Cada documento em um iframe precisa da própria configuração de `sfPath`. Veja [CDN ou cópia local](#cdn-ou-cópia-local).

Um valor relativo de `sfPath` é resolvido em relação à URL base do documento, inclusive quando há uma tag `<base>`.

### CDN ou cópia local

| Método | Quando usar |
|:---|:---|
| CDN com a versão publicada de `@simai-studio/ui` | Primeiros passos, protótipos e documentação |
| Distribuição hospedada no próprio servidor | Projetos em produção que precisam controlar o cache e funcionar independentemente de uma CDN externa |

Para hospedagem própria, coloque todo o diretório `distr/` de uma única versão em um diretório público, como `public/assets/simai-framework/ui/distr/`. Preserve a estrutura e mantenha os arquivos separados de outras versões.

Obtenha os arquivos de `simai/ui` no commit completo da versão. Antes de extrair o arquivo no diretório público, compare a soma de verificação com `runtime_sources.core.archive_sha256` no [registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão). Leia esse registro no branch `main` do repositório. O [arquivo de lock da documentação](/ai/framework-lock.json) também informa a soma de verificação em `runtime.ui.sha256`:

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# corresponde a runtime_sources.core.archive_sha256 em simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# e a runtime.ui.sha256 em /ai/framework-lock.json deste site
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

O diretório resultante é `public/assets/simai-framework/ui/distr/`.

Para usar uma CDN, informe a mesma versão de `@simai-studio/ui` nas três URLs:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

A versão `5.20261213.2224` corresponde à distribuição `ui-87018fb0417e`. Veja em [Pacote npm](/pt-br/guide/connection/delivery/#pacote-npm) como o commit determina a versão. O unpkg também oferece o pacote em URLs como `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/`. O [guia de início rápido](/pt-br/guide/introduction/quick-start/#uma-página-com-o-core) inclui uma página completa.

O pacote npm contém somente os módulos minificados de utilitários, componentes e componentes inteligentes e omite as cópias `.gz`. A CDN oferece as duas versões do Core. O modo de depuração (`?sf-debug`, `data-sf-debug` ou `minified: false`) também funciona com a URL do pacote. Quando o arquivo legível não está disponível, o Loader usa o minificado. Para ter [módulos legíveis](/pt-br/guide/connection/loader/#arquivos-minificados), hospede a distribuição completa. Os pacotes de produto acompanham o produto e são declarados como [pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes).

Em um site estático, coloque as tags no HTML. Em uma aplicação web, coloque-as no modelo de página compartilhado. Não é necessário encapsular o framework no servidor.

O servidor pode manter os arquivos locais da distribuição em cache por bastante tempo porque o Loader inclui um [identificador de versão nas URLs dos módulos](/pt-br/guide/connection/loader/#cache-e-versões-nas-urls). Use um prazo de cache menor para o documento HTML que escolhe a distribuição.

### Verificar a configuração

1. Na aba Rede do navegador, confira se todos os arquivos do framework são carregados do local fixado e se nenhum retorna `404`.
2. Verifique se há erros de carregamento ou avisos sobre o branch `main` sem versão fixa no console. Se usar uma CDN, todas as URLs do framework devem conter a mesma versão de `@simai-studio/ui`.
3. Verifique se `window.SF?.Loader` retorna o Loader.
4. Abra as páginas principais em larguras de celular e computador, nos temas claro e escuro.
5. Registre o ID da versão e o comprovante de cada pacote de produto junto às demais dependências do projeto.

## Componentes do projeto

O framework fornece a base para componentes personalizados. **O projeto mantém os arquivos de seus próprios componentes.**

O Loader reconhece as regras do framework e as dos [pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes) declarados. Só procura arquivos na distribuição e nos diretórios desses pacotes. Mantenha os arquivos do projeto fora de [`distr/`](/pt-br/guide/connection/delivery/#código-fonte-e-arquivos-compilados) e escolha uma das abordagens:

O que o projeto tem à disposição:

- **Componente inteligente personalizado.** Carregue o script do projeto, aguarde `SF.ready`, chame `SF.loadSmartBase()`, estenda `SF.smart.SfBaseElement` e registre uma tag como `ProjectGreeting.define('project-greeting')`. Use um prefixo próprio para evitar colisões com futuras tags `sf-` do framework. Para nomes ausentes das [regras de pacotes](/pt-br/guide/connection/loader/#pacotes-de-componentes), `SF.whenDefined()` e `SF.create()` acrescentam `sf-`. Para aguardar uma tag do projeto, use `customElements.whenDefined('project-greeting')`. Para carregar o componente pela tag com o Loader, distribua-o como [pacote de componentes de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos).
- **Modelo externo de componente inteligente do framework.** Para alterar a aparência preservando o comportamento, coloque o modelo em um diretório do projeto e defina `window.SF_SMART_TEMPLATE_PATH` com esse caminho. Assim, `<sf-button template="compact">` carrega `<directory>/button/compact/index.js`. O modelo é executado como código confiável do projeto.
- **Componente baseado em classes.** Monte a marcação com utilitários e classes de componentes do framework. O Loader carrega os módulos usados por essas classes.

Consulte a estrutura do diretório em [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/) e veja [onde desenvolver componentes](/pt-br/guide/smart-components/folder/#onde-desenvolver-componentes). Para criar modelos, consulte [Marcação e modelos](/pt-br/guide/smart-components/markup/).
