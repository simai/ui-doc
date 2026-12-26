---
title: "Estrutura do Framework"
description: "Conheça os repositórios, as distribuições e as versões que levam o Framework do código-fonte ao seu projeto."
---

# Estrutura do Framework

O SIMAI Framework reúne código-fonte, distribuições prontas para uso, versões, pacotes de componentes de produtos, um carregador e documentação. Veja como essas peças se relacionam.

## Código-fonte e distribuições

O Framework é desenvolvido em um só lugar. Os projetos recebem uma distribuição já compilada.

| Repositório | Função | Edição manual |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | Fontes do Core, Loader, utilitários, componentes, componentes inteligentes e portas do host, com contratos e testes | Sim. É aqui que se altera o Framework |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | Compila distribuições e pacotes de forma reproduzível com a ferramenta [`sf-build`](#compilar-um-pacote-com-sf-build) | Sim |
| [`simai/ui`](https://github.com/simai/ui) | Distribuição com Core, Loader, utilitários, componentes, componentes inteligentes e regras de carregamento na pasta `distr/` | Gerado automaticamente |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui) (npm) | A mesma versão para uso via CDN: Core completo e módulos minificados. Veja [Pacote npm](/pt-br/guide/connection/delivery/#pacote-npm) | Publicado a partir de `ui` |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | Documentação pública | Sim |

A distribuição `ui` contém tudo de que a página precisa. O **Core** (`distr/core`) inclui estilos básicos, tokens, temas, Loader e a base dos componentes inteligentes (`core/js/smart-base.js`, uma cópia compartilhada por página). As pastas vizinhas contêm os utilitários (`distr/utility`), componentes (`distr/component`), regras de carregamento (`distr/rule`) e componentes inteligentes (`distr/smart`). Os componentes inteligentes dependem do Core.

A distribuição `ui` é gerada exclusivamente a partir dos fontes. Uma nova compilação sobrescreve alterações manuais.

Cada versão de `ui` também é publicada no npm como `@simai-studio/ui`. O commit identifica a versão da distribuição, e sua data e hora determinam a versão do pacote npm. Veja [Pacote npm](/pt-br/guide/connection/delivery/#pacote-npm).

Os componentes inteligentes específicos de um produto são mantidos e distribuídos pelo próprio produto. Veja [Pacotes de componentes de produtos](#pacotes-de-componentes-de-produtos).

## Versão

Cada **versão** de `ui` corresponde a uma compilação em que Core, utilitários, componentes e componentes inteligentes foram verificados em conjunto. O identificador `ui-<revisão>` usa os primeiros 12 caracteres do commit da compilação em `ui`. O registro fica em `contracts/releases/ui-<revisão>.lock.json`. O identificador não é uma tag do Git. Use o commit completo do registro nas URLs e ao fixar a versão do projeto. Veja [Versão e registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão).

O projeto fixa a versão da distribuição inteira. A branch `main` e a referência `latest` podem mudar sem aviso. Consulte [O que é uma distribuição](/pt-br/guide/connection/delivery/), [Como fixar uma versão](/pt-br/guide/connection/versions/) e [Como atualizar o projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto).

## Pacotes de componentes de produtos

**Cada componente fica com quem o mantém.** O Framework contém componentes de uso geral. Componentes inteligentes avançados de administração e conversas, compartilhados entre produtos SIMAI, ficam no repositório público `simai/ui-pro` (SIMAI Pro). Os produtos recebem a compilação desse **pacote de produto**. O pacote `pro` inclui os componentes administrativos `sf-table`, `sf-data-view`, `sf-property-view` e `sf-admin-menu`, os de conversas `sf-chat-window`, `sf-thread-list`, `sf-message-log`, `sf-chat-message`, `sf-chat-composer` e `sf-chat-interlocutor`, além das peças do editor de e-mail `sf-mail-*` e `sf-content-editor`. Consulte a referência de componentes inteligentes. A confirmação de alterações `sf-confirm-change` faz parte do Framework. Os fontes do pacote estão na pasta `components` de `simai/ui-pro`. Você pode escolher a licença PolyForm Small Business 1.0.0 ou PolyForm Noncommercial 1.0.0, ou solicitar uma licença comercial SIMAI. Quando integrado ao Larena, vale a licença do Larena. O pacote segue o padrão [`simai.component-package`](/pt-br/guide/standards/map/#pacote-de-componentes-simai-component-package) e usa os pontos de extensão descritos no oitavo dos [princípios](/pt-br/guide/introduction/principles/). A edição vigente do padrão, 1.1.1, fixa a versão 2.5.0 do esquema do manifesto. A edição anterior, 1.0.0, fixava a versão 2.2.0. Os requisitos são os mesmos.

O pacote se chamava `larena`. Até 1º de janeiro de 2027, o Loader aceita `SF_BOOT_CONFIG.packages.larena` como declaração de `pro`, com a mesma base e as mesmas regras, e registra cada declaração em `SF.deprecations`. As mesmas compilações com o nome antigo estão nas versões `larena-<12>` de `simai/larena-ui`.

Como se organiza um pacote de produto:

- **Localização dos fontes.** O pacote pode ficar na raiz do repositório de UI do produto ou em uma subpasta. Ele segue a estrutura do Framework: cada componente tem uma pasta `src/smart/<pasta>/` com ponto de entrada `index.js`, regra de carregamento `rule.js`, manifesto `smart.manifest.json`, templates e estilos. Veja [Uma pasta por componente](/pt-br/guide/smart-components/folder/#diretório-do-componente). Os testes ficam em `tests/`. A compilação usa apenas `src/`, `tests/` e `docs/` do pacote. Exemplo de um pacote completo com um componente:

  ```text
  acme-ui/
    framework.lock.json              revisão do Framework fixada pelo pacote
    sf-build.config.json             configuração de compilação
    src/smart/acme-counter/
      index.js                       classe do componente
      rule.js                        regra de carregamento
      smart.manifest.json            manifesto
      js/templates/default.js        template integrado
      js/templates/default.css       estilos do template
    tests/acme-counter.test.mjs      testes do pacote
  ```

  Veja a descrição dos arquivos a seguir e em [Pasta do componente e manifesto](/pt-br/guide/smart-components/folder/#diretório-do-componente). A [referência da pasta](/pt-br/guide/smart-components/folder/) detalha sua estrutura.
- **Importações e estilos.** Como no próprio Framework, os componentes usam caminhos relativos para importar seus módulos. A classe base é a exportação padrão de `smart-base`; as demais exportações são nomeadas:

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  Com `import {SfBaseElement} from '../../core/js/smart-base'`, a compilação termina, mas o módulo não define a classe importada e o elemento não é registrado. A ferramenta sobrepõe o pacote aos fontes do Framework para resolver os caminhos relativos. O componente usa os módulos compartilhados da página: `lit` e suas diretivas, `smart-base`, `page-language`, `position` e `control-spacing`. Esses módulos ficam fora do arquivo compilado do componente. Veja [Base comum dos componentes inteligentes](/pt-br/guide/connection/loader/#base-comum-dos-componentes-inteligentes). As demais importações entram no arquivo.

  Os estilos ficam junto ao template em `js/templates/default.css`. O template usa `import './default.css'`, e a regra declara `css: true`. A compilação gera `<pasta>/css/<pasta>.css`. Use `@layer sf.components` para a aparência e `@layer sf.states` para os estados. Veja [Camadas da cascata](/pt-br/guide/colour/cascade-layers/).
- **Dependência fixa.** Na raiz do pacote, `framework.lock.json` fixa a revisão dos fontes do Framework. Os componentes usam a classe base, os módulos auxiliares e os renderizadores de campos dessa revisão. O pacote pode acrescentar arquivos, mas não substituir os arquivos do Framework.

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "39688984276b8cce34ef32fbf382f658c6909503"
    }
  }
  ```

  Use em `schema` exatamente a string do exemplo. O valor de `source.repository` é sempre `simai/ui-source`. Em `source.revision`, informe o commit completo dos fontes da distribuição escolhida, disponível em `build_inputs.source.commit` no [registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão). O exemplo usa a revisão de `ui-87018fb0417e`. O campo opcional `package`, quando presente, deve corresponder ao nome usado na compilação. A ferramenta não lê outros campos.
- **Regra do componente.** O arquivo `src/smart/<pasta>/rule.js` registra uma única regra `cl-<pasta>` com dados simples, sem expressões regulares, funções ou campo `package`:

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  Em `relation`, liste tudo o que o componente renderiza usando o Framework. Inclua componentes inteligentes, como `cl-icons` para `<sf-icon>`, e componentes comuns usados no template, como `buttons` para `sf-button` e `icons` para classes `sf-icon`. Consulte os nomes em `name` no arquivo `distr/rule/rule.json` da distribuição. Se faltar uma relação, os estilos só serão carregados se a página já usar o componente. Em uma página vazia, os botões do pacote ficarão sem estilo.

  Os comandos `sf-build package` e `sf-build verify package` avisam quando um componente renderiza um elemento sem declarar a relação correspondente e indicam a regra que falta. A verificação reconhece tags em templates, chamadas a `createElement` ou `SF.create` e descrições `component: {type: …}`. O aviso não é emitido se o elemento for carregado explicitamente com `SF.Loader.ensureSmartElementLoaded`. Esses avisos não interrompem a compilação.

  A compilação reúne as regras em um arquivo comum. Veja [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes).
- **Nomes dos elementos.** Novos elementos usam o prefixo do responsável pelo pacote: por exemplo, `shop-catalog` em vez de `sf-catalog`. O Loader reconhece qualquer tag declarada na regra de um pacote. Apenas regras de pacotes podem registrar tags sem `sf-`, preservando o espaço de nomes do Framework. Componentes transferidos do Framework conservam seu nome com `sf-`, conforme o [padrão de pacotes](/pt-br/guide/standards/map/#pacote-de-componentes-simai-component-package). Por isso existem `sf-table`, `sf-data-view`, `sf-property-view` e `sf-admin-menu` no pacote `pro`. Use para a pasta o mesmo nome da tag, com prefixo próprio, como `acme-counter`. A regra `cl-acme-counter` não entrará em conflito com uma regra do Framework.
- **Testes.** O pacote executa seus próprios testes e verificações de navegador na revisão fixada e na compilação que será usada. O `sf-build` não os executa. Na área de compilação, `wave-1/overlay` contém os fontes do Framework sobrepostos a `src/`, `tests/` e `docs/` do pacote. Para preservar a área, use `--workspace` e `--keep-workspace`. Veja [Compilar um pacote com sf-build](#compilar-um-pacote-com-sf-build). Escreva os testes em `tests/*.test.mjs` com o executor nativo do Node.js, usando os mesmos caminhos dos testes do Framework. Como `tests/` também contém os testes do Framework, selecione os do pacote pelo prefixo: `node --test tests/acme-*.test.mjs`. No mesmo diretório, execute `node scripts/sf-contract.mjs build`. O código 0 confirma que todos os manifestos atendem ao esquema. As dependências já foram instaladas pela compilação. Exemplo de teste mínimo do manifesto:

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter declares its tag', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```
- **Compilação.** A ferramenta [`sf-build`](#compilar-um-pacote-com-sf-build), do repositório `ui-builder`, sobrepõe o pacote aos fontes da revisão fixada e compila duas vezes. Os resultados devem coincidir byte a byte. Em `smart/`, cada componente recebe um script `<pasta>/js/<pasta>.js` e, se tiver estilos, uma folha `<pasta>/css/<pasta>.css`. O Loader usa por padrão as variantes `.min.js` e `.min.css`. A pasta também contém o arquivo de regras `rule.js`. Os arquivos gerados só devem ser alterados por uma nova compilação.
- **Distribuição.** O produto inclui a pasta compilada `smart/` em sua distribuição, junto à versão do Framework usada na compilação. Os arquivos gerados ficam fora do Git. A distribuição do Larena ou uma versão publicada em `simai/ui-pro`, onde ficam os fontes, fornece o pacote `pro`. O recibo indica a versão necessária do Framework. Veja [Distribuição pronta do pacote pro](#distribuição-pronta-do-pacote-pro). A página declara o pacote com o nome do produto em `SF_BOOT_CONFIG.packages.<nome> = {base: '<caminho>/smart'}`. O Loader busca `<base>/rule.js` automaticamente. Veja [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes). No deploy, o script coloca `smart/` em um caminho que contém a revisão `package_source.revision` do recibo. Depois grava esse caminho na configuração ou no template que emite `SF_BOOT_CONFIG`. Assim, caminho e recibo mudam juntos.
- **Recibo do pacote.** Cada compilação inclui um recibo que o projeto usa para fixar o pacote. O formato é descrito a seguir.
- **Licença.** Os componentes do pacote seguem a licença do produto. O Framework (`ui`) usa a licença Apache 2.0. Veja [Princípios](/pt-br/guide/introduction/principles/).

O **recibo do pacote** é o arquivo `package-receipt.json`. O campo `schema_id`, e não `schema`, contém o nome do formato `simai.framework.product-package-receipt`. A versão principal fica em `schema_version`. O recibo identifica o conteúdo compilado, suas dependências, as ferramentas e o resultado.

| Campo | Conteúdo |
|:---|:---|
| `package` | Nome do pacote |
| `loader` | Como declarar o pacote na página: `SF_BOOT_CONFIG.packages.<nome>.base`, a pasta `smart` e o arquivo `smart/rule.js` |
| `package_source` | Repositório, revisão, caminho da pasta do pacote e árvore Git dessa pasta |
| `licence` | Licença `{ref}` obtida de `license` no `package.json` da pasta do pacote, na revisão compilada. Aceita identificador SPDX, `LicenseRef-…` ou expressão SPDX. Para `pro`, o valor é `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`. Para obter um recibo, o pacote precisa de um `package.json` com `license` diferente de `UNLICENSED` |
| `framework` | Revisão dos fontes do Framework e versão `ui-<revisão>` compilada a partir dela, ou `null` se não existir |
| `builder` | Revisão da ferramenta e indicação de que a árvore de trabalho está limpa ou contém alterações |
| `node` | Versão do Node.js usada |
| `output` | Número de arquivos, hash da lista de arquivos (`manifest_sha256`), nome e hash do arquivo `package-<nome>.tar` (`archive_sha256`) |
| `required_files` | Arquivos obrigatórios: regras, script de cada componente e estilos declarados. Inclui tamanho e SHA-256 de cada arquivo |
| `inventory` | Número de componentes e regras. Para cada tag, informa a regra, pasta, presença de JS e CSS e dependências |
| `package_reference` | Comparação com a referência da versão do Framework: `{path, release, status}`. Os valores de `status` são `agrees`, `absent`, `no-release` ou `not-checked`. Se a versão ainda não incluir a referência a um pacote novo, `absent` é esperado e gera um aviso |
| `files` | SHA-256 e tamanho de cada arquivo do pacote |
| `claims` | `production_ready: false` indica que o recibo não atesta que o pacote está pronto para produção |

O comando `sf-build package` compila o pacote duas vezes, emite o recibo e grava na saída a pasta `smart/`, o arquivo `package-receipt.json` e o arquivo reproduzível `package-<nome>.tar`. Veja [Compilar um pacote com sf-build](#compilar-um-pacote-com-sf-build).

Ao usar o recibo, observe:

- O recibo só é emitido se a compilação passar na verificação e as duas execuções gerarem resultados idênticos byte a byte.
- Com `--ui`, a ferramenta também compara o pacote com a versão do Framework: toda dependência deve apontar para uma regra do pacote ou da versão, as tags devem ser distintas das do Framework e a referência `distr/core/contracts/packages/<nome>.package.json`, quando existir, deve corresponder às regras. A ausência da referência gera um aviso.
- O projeto fixa as versões do Framework e do pacote juntas. Veja [Como fixar uma versão](/pt-br/guide/connection/versions/). Registre `package`, `package_source.revision`, `framework.release`, `output.manifest_sha256` (ou `output.archive_sha256`) e os hashes em `required_files`. Compare esses valores com os arquivos servidos pelo projeto.
- Para atualizar, aguarde a publicação da nova versão do Framework. Aponte `framework.lock.json` para a revisão dos fontes dessa versão, execute os testes do pacote e compile novamente para obter um novo recibo.

O Framework mantém as portas do host e seus testes, os renderizadores de campos e as peças do editor de composição. O componente de produto acessa os dados por uma porta pública, com um contrato aberto para a aplicação implementar e testar seu host. Veja [Porta](/pt-br/guide/smart-components/data/#porta) e [Portas e conjuntos de testes](/pt-br/guide/standards/ports/).

### Compilar um pacote com `sf-build`

O **`sf-build`** compila o Framework e os pacotes de componentes. Está no repositório `ui-builder`, com interface de linha de comando (`bin/sf-build.js`) e API para Node.js (`libs/api.js`). A interface interpreta os argumentos e chama as mesmas funções da API.

**Acesso.** Assim como a distribuição `ui`, os repositórios `ui-builder` e `ui-source` são públicos e usam a licença Apache 2.0. A compilação de pacotes exige as duas cópias de trabalho (veja os requisitos abaixo). A partir de `ui-82fc0ba882ba`, as revisões dos fontes estão disponíveis em `simai/ui-source`. Para versões anteriores, solicite à equipe do Framework acesso ao arquivo histórico privado.

O `sf-build` verifica a estrutura do pacote, as regras, a reprodutibilidade e o recibo. Os testes do próprio pacote devem validar os manifestos dos componentes com o esquema 2.5.0 fixado pelo padrão. Veja o requisito `manifest-conforms` em [Pacote de componentes (`simai.component-package`)](/pt-br/guide/standards/map/#pacote-de-componentes-simai-component-package).

**Comandos**

| Comando | O que faz | Conteúdo de `--out` |
|:---|:---|:---|
| `sf-build package` | Compila duas vezes sobre a revisão de `framework.lock.json`, compara os resultados e emite o recibo | `smart/…`, `package-receipt.json`, `package-<nome>.tar` |
| `sf-build framework` | Compila duas vezes o Core, componentes, utilitários e componentes inteligentes da cópia de trabalho de `ui-source` e compara os resultados | `core/`, `component/`, `utility/`, `smart/` e o relatório `build-report.json` |
| `sf-build verify package`, `sf-build verify framework` | Executa as duas compilações e compara os resultados | Nenhuma saída. Use `--workspace` para preservar as compilações |
| `sf-build receipt --report <report.json>` | Emite um recibo a partir do relatório de uma compilação do pacote já verificada | Com `--out`, igual a `sf-build package` |

Use `sf-build --help` para ver todos os parâmetros. Os principais são `--config`, `--name`, `--package-root`, `--package-revision`, `--package-repository`, `--ui-source`, `--ui`, `--out`, `--replace-out`, `--workspace`, `--keep-workspace` e `--json`.

**Arquivo de configuração `sf-build.config.json`**

O produto mantém `sf-build.config.json` na raiz do repositório ou junto à pasta do pacote. O formato é `simai.sf-build.config`, e o esquema está em `schemas/sf-build.config.v1.schema.json` de `ui-builder`. Este exemplo compila o pacote `acme` de `resources/ui`:

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| Campo | Obrigatório | Finalidade |
|:---|:---|:---|
| `schema` | Sim | Nome do formato `simai.sf-build.config` com a versão, como no exemplo. Veja [Nomes e versões](/pt-br/guide/standards/map/#nomes-e-versões) |
| `package.name` | Sim | Nome registrado pelo arquivo de regras e chave em `SF_BOOT_CONFIG.packages`. Começa com uma letra e aceita letras latinas minúsculas, dígitos e hífens |
| `package.kind` | Sim | Tipo do pacote. Use `components` para componentes |
| `package.path` | Não | Pasta que contém `framework.lock.json` e `src/smart/<pasta>/`. Por padrão, a pasta do arquivo de configuração |
| `package.revision` | Não | Commit do pacote a compilar. O padrão é `HEAD`. Somente arquivos registrados nesse commit entram na compilação |
| `package.repository` | Não | Identificador do repositório no recibo, como `simai/acme`. Por padrão, vem do remoto `origin` no GitHub |
| `framework.source` | Não | Cópia de trabalho de `ui-source` com a revisão fixada em `framework.lock.json` |
| `framework.ui` | Não | Cópia de trabalho de `ui`. O recibo identifica a versão compilada da revisão fixada e compara o pacote com ela. A busca lê os registros de versão na árvore de trabalho. Use um commit da branch `main` atual que já contenha o registro. Veja [Versão e registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão) |
| `out` | Não | Diretório de saída |
| `workspace` | Não | Diretório para as duas compilações. Deve ser novo a cada execução e ficar fora de `ui-builder`, do repositório do pacote e de `ui-source`. Por padrão, usa-se um diretório temporário |

Regras do arquivo de configuração:

- O esquema rejeita campos adicionais.
- Os caminhos relativos são resolvidos a partir do diretório do arquivo de configuração.
- Os parâmetros da linha de comando ou da API têm precedência sobre as variáveis de ambiente (`SF_BUILD_UI_SOURCE`, `SF_BUILD_UI`), que por sua vez têm precedência sobre o arquivo. O servidor de compilação pode assim indicar suas cópias de trabalho sem editar o arquivo.
- Sem `--config`, os comandos `package` e `verify package` usam `sf-build.config.json` quando ele existe no diretório atual.

**Diretório de saída `--out`**

A opção `--out` ou o campo `out` indica onde gravar o resultado. Para um pacote, a saída contém:

- `smart/`: componentes compilados (`smart/<pasta>/js/<pasta>.js` e `smart/<pasta>/css/<pasta>.css`) e regras em `smart/rule.js`. Na página, use essa pasta em `SF_BOOT_CONFIG.packages.<nome>.base`. Veja [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes).
- `package-receipt.json`: recibo do pacote. Veja [Pacotes de componentes de produtos](#pacotes-de-componentes-de-produtos).
- `package-<nome>.tar`: arquivo reproduzível da mesma compilação.

Regras para o diretório de saída:

- A ferramenta prepara o resultado em um diretório temporário ao lado do destino, verifica os hashes do recibo e só então move o resultado para `--out`.
- Para substituir um diretório de saída com arquivos, informe `--replace-out`. Ele deve conter um arquivo gerado por `sf-build`: `package-receipt.json` ou `build-report.json`. A ferramenta preserva diretórios alheios.
- O diretório `--out` não pode conter o compilador, o diretório do pacote ou a cópia de `ui-source`, nem ficar dentro da área de compilação.
- Use uma pasta nova para `--workspace`, fora de `ui-builder`, de todo o repositório do pacote e de `ui-source`. Se ela ficar dentro do repositório do pacote, por exemplo em `build/` ao lado dos fontes, a ferramenta retorna o código `2` (`USAGE`) e a mensagem `workspace root must be outside the builder, the package repository and ui-source`.
- O comando `sf-build package` exige `--out` ou `--workspace`. Sem `--out`, a compilação e o recibo ficam na área de trabalho.
- Após gravar a saída com sucesso em `--out`, a ferramenta remove a área temporária. Em caso de falha, ela é preservada para diagnóstico.

**Resultado com `--json`**

Com `--json`, o comando escreve um único documento no formato `simai.sf-build.result` na saída padrão. A API do Node.js devolve o mesmo objeto. Sem essa opção, o comando informa o progresso na saída de erro e exibe um resumo ao final.

| Campo | Significado para o processo que iniciou a compilação |
|:---|:---|
| `status` | `PASS` ou `FAIL`. É o único indicador de sucesso |
| `exit_code` | Código de saída (veja a tabela abaixo) |
| `error` | `null` em caso de sucesso. Em caso de falha, `{code, message}` explica o motivo |
| `out.runtime` | Caminho de `<out>/smart`, que o produto disponibiliza em `SF_BOOT_CONFIG.packages.<nome>.base` |
| `out.receipt` | Caminho de `<out>/package-receipt.json`, o recibo fixado pelo produto |
| `out.archive` | Caminho de `package-<nome>.tar` |
| `output.manifest_sha256`, `output.archive_sha256` | Hashes da lista de arquivos e do arquivo tar, iguais aos do recibo |
| `framework.release` | Versão do Framework compilada a partir da revisão fixada, ou `null` quando indeterminada |
| `package_reference` | Resultado da comparação com a referência do pacote na versão. Veja [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes) |
| `warnings` | Avisos que não interromperam a compilação |

**Códigos de saída**

| Código | Resultado | `error.code` |
|:---|:---|:---|
| `0` | As duas compilações coincidem, o recibo foi emitido e o resultado foi gravado | — |
| `1` | Falha de compilação ou divergência entre os resultados | `BUILD_FAILED`, `NOT_REPRODUCIBLE`, `OUTPUT_MISMATCH` |
| `2` | Erro nos parâmetros, na configuração ou no diretório de saída | `USAGE`, `CONFIG_INVALID`, `KIND_NOT_SUPPORTED`, `OUT_CONFLICT`, `WORKSPACE_CONFLICT` |
| `3` | Recibo recusado por divergência entre o pacote e a versão do Framework | `RECEIPT_REFUSED` |
| `4` | Ambiente incompatível | `UNSUPPORTED_NODE`, `TOOL_MISSING`, `BUILDER_NOT_A_CHECKOUT` |

**API do Node.js**

O módulo `<ui-builder>/libs/api.js` exporta `buildPackage`, `verifyPackage`, `buildFramework`, `verifyFramework`, `writeReceipt`, `loadConfig`, `validateConfig`, além de `EXIT_CODES`, `RESULT_SCHEMA` e `SfBuildError`. Os parâmetros da linha de comando passam para camelCase: `packageRoot`, `packageRevision`, `packageRepository`, `uiSource`, `ui`, `out`, `replaceOut`, `workspace` e `keepWorkspace`. A API também aceita `config`, `cwd` (base dos caminhos relativos), `env` e `onProgress(message)`. Exemplo de um script de compilação do produto em Node.js, no módulo ES `build-ui.mjs`:

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

Em falhas previstas, como erro de compilação, recibo recusado ou parâmetro inválido, a função retorna um objeto com `status: "FAIL"` sem lançar exceção. O processo que a chamou deve verificar `status`.

**Como chamar o sf-build na compilação do produto**

Há duas formas de chamar `sf-build`:

- No script de compilação, execute `node <ui-builder>/bin/sf-build.js package --replace-out --json` no diretório de `sf-build.config.json` e leia o JSON da saída padrão.
- No código Node.js, use `buildPackage`, como no exemplo acima.

Após uma compilação bem-sucedida, disponibilize o diretório `out.runtime` em `SF_BOOT_CONFIG.packages.<nome>.base`, junto à versão do Framework indicada pelo recibo. Fixe o recibo `out.receipt` com essa versão. Veja [Como fixar uma versão](/pt-br/guide/connection/versions/).

**Requisitos de execução**

- Execute `sf-build` em uma cópia de trabalho de `ui-builder`, obtida com `git clone` ou já disponível localmente, com as dependências instaladas (`yarn install --frozen-lockfile`). Cada relatório registra o commit da ferramenta. Uma cópia sem `.git` é rejeitada com `BUILDER_NOT_A_CHECKOUT`.
- Fixe também a ferramenta: o registro da distribuição indica em `build_inputs.builder.commit` qual commit de `ui-builder` compilou o Framework. Veja [Versão e registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão). Para compilar o pacote, use esse commit ou um posterior. O recibo o registra em `builder`.
- São necessários Node.js 20.19.0 ou posterior e `git`.
- Os comandos `package` e `receipt` exigem `python3` para emitir o recibo.
- A cópia de trabalho de `ui-source` deve conter a revisão fixada pelo pacote em `framework.lock.json`. Indique-a com `--ui-source`, `SF_BUILD_UI_SOURCE` ou `framework.source`.
- Cada execução reinstala as dependências fixadas da ferramenta. Disponibilize o cache do Yarn ou acesso à rede.

#### Pacote de tema

O `sf-build` também gera pacotes de tema com cores próprias do site ou produto, calculadas da mesma forma que as cores do Framework. Um pacote de tema contém dois arquivos:

- `framework.lock.json` fixa a revisão de `ui-source` que fornece as regras de tema, como no pacote de componentes.
- `theme.json` contém `{"schema": "simai.framework.theme-source", "schema_version": 1}` e uma cor `color` (`#rgb` ou `#rrggbb`), ou os campos `hue` e `chroma`. Os campos opcionais são `selector` (padrão `:root`) e `palettes`. Este último define valores `{hue, chroma}` para paletas individuais: `primary`, `secondary`, `tertiary`, `neutral`, `error`, `warning`, `success` e `info`.

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

A compilação usa o módulo `src/core/js/theme-palette.js` da revisão fixada, o mesmo cálculo do [campo de cor da marca](/pt-br/smart/forms/color/#tema-por-código). A ferramenta executa o cálculo duas vezes e compara os resultados byte a byte. Em `--out`, ela grava:

| Arquivo | Conteúdo |
|:---|:---|
| `theme/theme.css` | Uma regra com as variáveis de tema para `selector` |
| `theme/theme.json` | Tema completo com todas as paletas e seus tons |
| `theme-receipt.json` | Recibo `simai.framework.theme-receipt` com a origem da compilação e os hashes dos arquivos |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

Defina o tipo com `--kind theme` ou `package.kind: "theme"` em `sf-build.config.json`. O projeto carrega `theme/theme.css` depois de `core.css`.

#### Distribuição pronta do pacote `pro`

Cada compilação de `pro` é publicada nas [versões de simai/ui-pro](https://github.com/simai/ui-pro/releases). Seu nome começa com `pro-` e termina com os primeiros 12 caracteres do commit do pacote. A publicação inclui `package-pro.tar`, seu SHA-256 em `package-pro.tar.sha256` e o recibo `package-receipt.json` com a versão compatível do Framework. Escolha aquela cujo campo `framework.release` corresponde à versão do projeto. Para baixar o pacote:

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

Sem `gh`, baixe os mesmos arquivos em `https://github.com/simai/ui-pro/releases/download/<versão>/<arquivo>`. Antes de extrair, compare o SHA-256. Se houver divergência, descarte o arquivo. A extração gera a pasta `smart/`. Declare seu endereço na página: `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<commit do pacote>/smart'}`.

Para reproduzir o arquivo tar byte a byte, com o mesmo SHA-256 publicado, execute `sf-build package` a partir dos fontes nas mesmas condições. São necessários três repositórios públicos em revisões fixas: `simai/ui-builder` (ferramenta de compilação; instalação das dependências e comando no seu [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product)), `simai/ui-source` (fontes do Framework na revisão fixada em `components/framework.lock.json` do pacote, que nesta versão é `39688984276b8cce34ef32fbf382f658c6909503`) e `simai/ui-pro` (fontes do pacote). O exemplo reproduz a distribuição `ui-87018fb0417e`. Substitua `<ui-builder>`, `<ui-source>` e `<ui>` pelos caminhos das cópias locais. Use a branch `main` atual na cópia de `ui`.

1. **Compilação.** A pasta do pacote é `components` em `simai/ui-pro`. Use o commit que gerou o pacote dessa versão: é o último que alterou `components` e está em `package_source.revision` no recibo. Veja [Versão e registro de versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão).

   Use o commit do compilador indicado no recibo do pacote. Ele pode ser posterior ao compilador da distribuição do Framework. Para este exemplo, execute `git -C <ui-builder> checkout 3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc`.

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **Verificação do recibo.** O comando deve retornar código `0` e `status: "PASS"`. Em `build/pro/package-receipt.json`, confira se `framework.release` é `ui-87018fb0417e`, `package_source.revision` é o commit do passo 1 e `package_reference.status` é `agrees`.
3. **Integração.** Copie `build/pro/smart` para um caminho público do projeto que inclua o commit do pacote, como `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`. Declare-o antes de `core.js`:

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   Copie o valor de `output.manifest_sha256` do recibo para o arquivo de bloqueio do projeto. Veja [Versões](/pt-br/guide/connection/versions/).

## Loader

O **Loader** é um módulo do Core, carregado com `core.js`. A página dispensa um script adicional para ele. Após a inicialização, fica disponível em `SF.Loader` e realiza três tarefas:

- Identifica classes de utilitários e componentes e tags de componentes inteligentes usando as regras de carregamento da distribuição.
- Carrega somente os módulos necessários, minificados por padrão. A classe `sf-button` carrega o componente de botão. A tag `<sf-button>` carrega o botão inteligente, suas dependências e a base compartilhada.
- Observa mudanças na página e carrega módulos adicionais quando necessário, por exemplo, após uma resposta do servidor.

A variável global `window.sfPath`, definida antes de `core.js`, indica a pasta `distr/` da distribuição. Se ela não estiver definida, o Loader deduz a pasta pela URL do script do Core. Os componentes inteligentes vêm de `<sfPath>/smart/`. Configure o carregamento e declare os pacotes em `window.SF_BOOT_CONFIG`. Veja [Pacotes de componentes de produtos](#pacotes-de-componentes-de-produtos), [Configurações globais](/pt-br/guide/connection/project-setup/#configurações-globais) para os valores padrão, [Como funciona o Loader](/pt-br/guide/connection/loader/) para a descoberta e o carregamento de módulos e [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes) para configurar seus pacotes.

## Documentação

A **documentação** (`ui-doc`) reúne um guia e três referências: utilitários, componentes e componentes inteligentes. O guia ensina a usar o Framework. As referências detalham classes, parâmetros e eventos. A documentação corresponde a uma versão específica da distribuição, e as páginas são verificadas em relação ao código. Para ferramentas de IA, o site publica o índice legível por máquina `ai.json` e versões em Markdown das páginas.
