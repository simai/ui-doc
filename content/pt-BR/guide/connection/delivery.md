---
title: "Distribuições e versões"
description: "Veja como uma revisão do código-fonte se torna uma versão do framework e como identificar os arquivos da distribuição e o pacote npm."
---

# Distribuições e versões

O projeto carrega os arquivos compilados de uma única versão. Veja de onde vêm esses arquivos, como o registro de versão os identifica e como obter a mesma distribuição pelo npm ou para hospedagem própria.

## Código-fonte e arquivos compilados

O desenvolvimento do framework ocorre no repositório `ui-source`. A ferramenta `ui-builder` gera uma distribuição a partir de uma revisão exata do código-fonte. Ela também compila um [pacote de componentes de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos) a partir do diretório de componentes do produto, usando uma revisão fixa do framework.

| Repositório | Conteúdo | Diretório da distribuição |
|:---|:---|:---|
| `ui` (framework) | Core, tokens, utilitários, componentes baseados em classes, componentes inteligentes, Loader e regras de carregamento | `distr/` |

O repositório `ui` é **gerado**. Corrija o código-fonte e compile novamente a distribuição. Se você editar `distr/` diretamente no projeto, a atualização seguinte sobrescreverá as alterações sem aviso.

O projeto pode servir CSS, JavaScript, fontes e JSON compilados por um servidor estático ou CDN, sem instalar a ferramenta de compilação. Na distribuição completa, cada folha de estilo ou script de módulo tem uma versão minificada (`<name>.min.css`, `<name>.min.js`), que o Loader usa por padrão, e outra legível para depuração. Veja [Arquivos minificados](/pt-br/guide/connection/loader/#arquivos-minificados). O repositório `ui` inclui também uma cópia `.gz` de cada arquivo para servidores que oferecem recursos pré-comprimidos. O [pacote npm](#pacote-npm) é menor: omite as cópias gzip e as versões legíveis dos módulos de utilitários e componentes.

## Versão e registro de versão

Os componentes inteligentes usam os estilos dos componentes baseados em classes e dependem da classe-base do Core. Veja [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/). Por isso, a distribuição completa é testada e publicada como uma única **versão**. Fixe a mesma versão para o Core e os componentes inteligentes.

Cada versão corresponde a um commit de compilação em `ui`. Seu identificador contém os primeiros 12 caracteres desse commit:

| Item | Valor para a versão `ui-87018fb0417e` |
|:---|:---|
| ID da versão | `ui-87018fb0417e` |
| Commit completo de `ui` para hospedagem própria ou fixação no projeto | `87018fb0417e44798c45131c1a679827e6b441eb` |
| Versão do pacote npm `@simai-studio/ui` nas URLs da CDN | `5.20261213.2224` |
| Commit de `ui-source` para o campo `framework.lock.json` de um pacote | `39688984276b8cce34ef32fbf382f658c6909503` |
| Commit de `ui-builder` | `3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc` |
| Registro de versão | `contracts/releases/ui-87018fb0417e.lock.json` em `ui`, adicionado no commit `27bb15097d45e54650b6782e134a3e1c380eafb2` |
| Pacote de produto `pro` compilado para esta versão | `simai/ui-pro` na revisão `cfaab360bb397013e3eadec139b60b9d9b9f14e4`. Veja [Pacotes de componentes de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos). |

**Use o commit completo para uma cópia local e a versão npm para as URLs da CDN.** As versões não têm tag no Git: o registro define `tag` como `null`. Portanto, uma referência como `simai/ui@ui-87018fb0417e` não existe. Veja [Pacote npm](#pacote-npm).

Para cada versão, `ui/contracts/releases/` contém um **registro de versão** chamado `ui-<revision>.lock.json`, conforme `contracts/schema/framework-release-lock.v2.schema.json`. Ele identifica a revisão da versão, o último commit que alterou cada parte da distribuição (`distr` e `distr/smart`), as revisões do código-fonte e do compilador e as somas de verificação dos arquivos compactados. Use-o para conferir se os arquivos do servidor correspondem à versão testada.

**Leia o registro na versão atual do branch `main` de `ui`.** O registro é adicionado em um commit separado, após a compilação. Por isso, o commit da compilação ainda não contém `contracts/releases/ui-<revision>.lock.json`. O branch mantém também os registros anteriores.

**Ordem das versões.** O registro não contém uma data e o ID baseado em hash não indica qual versão é mais recente. Liste os commits que adicionaram os registros para obter a ordem das versões, da mais recente à mais antiga:

```bash
git log --diff-filter=A --format='%cs %s' -- 'contracts/releases/ui-*.lock.json'
```

Consulte estes campos no registro:

| Campo | Significado |
|:---|:---|
| `compatibility_id` | ID da versão, `ui-<revision>` |
| `runtime_sources.core.commit` | Commit completo de `ui` para obter uma cópia local. Sua data e hora determinam a versão npm. |
| `runtime_sources.core.tag` | `null` para uma versão sem tag |
| `runtime_sources.core.runtime_tree` | ID da árvore Git de `distr/` nesse commit |
| `runtime_sources.core.archive_sha256` | Hash SHA-256 de `git archive --format=tar <commit> distr` |
| `runtime_sources.smart` | Informações equivalentes para `distr/smart/` |
| `build_inputs.source.commit` | Commit completo de `ui-source` usado na compilação e fixado em `framework.lock.json` no pacote de produto. Veja [Pacotes de componentes de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos). |
| `build_inputs.builder.commit` | Commit de `ui-builder` usado na compilação |

**Obtenha os arquivos da versão.** Extraia `distr/` de `simai/ui` no commit completo da versão e confira os dados com o registro:

```bash
git archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# corresponde a runtime_sources.core.archive_sha256
git rev-parse 87018fb0417e44798c45131c1a679827e6b441eb:distr
# corresponde a runtime_sources.core.runtime_tree
```

O arquivo `VERSION` ajuda a consultar o histórico de mudanças. Use o ID da versão para determinar a compatibilidade.

**As compilações dos pacotes de produto** trazem um comprovante com as somas de verificação dos arquivos do pacote e a versão do framework usada na compilação e nos testes. Compile o pacote com a revisão do código-fonte do framework que gerou essa versão. Veja [Pacotes de componentes de produto](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos).

## Pacote npm

Cada versão é publicada como [pacote npm `@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui). Tanto o jsDelivr quanto o unpkg servem os arquivos do pacote em URLs com versão.

| CDN | URL de `distr/` para a versão `ui-87018fb0417e` |
|:---|:---|
| jsDelivr | `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/` |
| unpkg | `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/` |

Defina `window.sfPath` com a URL do diretório. A partir dele, a folha de estilo e o script do Core ficam em `core/css/core.css` e `core/js/core.js`. Veja [Ordem de carregamento](/pt-br/guide/connection/project-setup/#ordem-de-carregamento).

**Versão do pacote.** A versão deriva da data e hora UTC do commit, no formato `5.<year><month><day>.<hour><minute>`. O último segmento não tem zeros à esquerda: 09:05 UTC gera `905` e 15:59 gera `1559`. O commit identifica a versão da distribuição, enquanto a versão npm permite localizá-la no registro npm. O arquivo `package.json` do pacote associa os dois no campo `simai`:

```bash
npm view @simai-studio/ui@5.20261213.2224 simai
# { release: 'ui-87018fb0417e', commit: '87018fb0417e44798c45131c1a679827e6b441eb' }
```

**Conteúdo do pacote.** O pacote inclui o diretório `distr/` da versão com duas diferenças em relação ao repositório `ui`. O Core (`distr/core/`) inclui arquivos legíveis e minificados, mas os módulos de utilitários, componentes e componentes inteligentes incluem apenas `<name>.min.css` e `<name>.min.js`. O pacote também omite as cópias `.gz`. O Loader usa os módulos minificados por padrão e recorre a eles em modo de depuração se não encontrar os legíveis. Para obter os arquivos legíveis, use a distribuição completa de `ui`. Veja [Arquivos minificados](/pt-br/guide/connection/loader/#arquivos-minificados). Ao lado de `distr/`, o arquivo `package-manifest.json` lista a versão do framework, o commit, a versão do pacote e o hash SHA-256 de cada arquivo no formato `sha256-…` aceito pelo atributo `integrity`.

**Verifique se a versão foi publicada antes de fazer a primeira requisição à CDN.** O jsDelivr armazena respostas `404` em cache. Uma URL consultada cedo demais pode continuar retornando essa resposta após a publicação. Veja as versões disponíveis com `npm view @simai-studio/ui versions`.

Para hospedagem própria, obtenha o diretório `distr/` completo de `simai/ui` no commit da versão. Ele inclui os módulos legíveis e as cópias `.gz`. Veja [CDN ou cópia local](/pt-br/guide/connection/project-setup/#cdn-ou-cópia-local).

## Compatibilidade entre o pacote de produto e a versão

Cada pacote SIMAI Pro é compilado para uma versão específica do framework. O [índice de pacotes](https://github.com/simai/ui-pro/releases/download/package-index/releases.json) lista em `by_framework` os pacotes compatíveis por versão do framework, começando pela mais recente. Em `packages`, cada entrada tem uma versão legível, como `1.20261030.1242`, para comparar compilações. Fixe o pacote pelo ID `pro-<12>`.

## Por que fixar uma versão em vez de `main` ou `latest`

O branch `main` e a referência `latest` podem mudar com o tempo. Um projeto que carrega arquivos de `main` pode passar a usar, sem aviso, uma compilação nunca testada com suas páginas.

Fixe todo projeto em uso a uma versão do framework. Para uma cópia local, use o commit completo; para uma CDN, a versão exata do pacote npm. A tag npm `latest` também pode mudar. Se houver um pacote de produto, o comprovante deve indicar a mesma versão do framework.
