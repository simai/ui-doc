---
title: "Trabalho com IA"
description: "Encontre as fontes do Framework legíveis por máquina, resolva divergências entre referências e use um assistente de IA no projeto ou no desenvolvimento do Framework."
---

# Trabalho com IA

Este capítulo descreve as fontes legíveis por máquina que os assistentes de IA podem usar quando trabalham em um projeto ou no próprio SIMAI Framework.

## Trabalho com IA

Você pode usar o framework sem ler o seu código fonte. Cada regra tem uma fonte lígível por máquina. Dê ao assistente os padrões, manifestos e registro de mudanças para a liberação preenchida pelo projeto para que ele possa procurar o contrato para cada operação.

### Fontes legíveis por máquina

| Origem | Localização | Conteúdo |
|:---|:---|:---|
| Índice de documentação | `/ai.json` na raiz do site de documentação | Um índice IA First 1.0 de páginas publicadas e arquivos normativos, com URLs, idiomas e hashes SHA-256. Veja a estrutura do índice abaixo. |
| Páginas de documentação | `ai.md` e `ai.json` em cada diretório de páginas | Texto da página e código de demonstração, incluindo JavaScript. |
| Release da documentação | `/ai/framework-lock.json` | A versão documentada pelo site: o ID de versão no `runtime.pair_id`, revisões de distribuição e hashes. Este arquivo de bloqueio pertence ao site de documentação. Os caminhos do `runtime.boot` (`core.css`, `core.js`, `smart-base.js`) identificam arquivos legíveis. As páginas de produção carregam os arquivos minificados adjacentes. Veja [Arquivos minados](/pt-br/guide/connection/loader/#arquivos-minificados). Cada `package_projections.<name>.receipt` é uma representação reduzida com os campos `schema` e `framework_source`. Para o formato `package-receipt.json`, consulte [Pacotes de componentes de produtos](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos) completo. |
| Padrões | `/ai/standards/<id>/<version>/` | Envelopes padrão, o esquema de Contrato Padrão, esquemas para manifestos, portas, descritores de fragmentos e manifestos de efeitos, e o kit Composição Recipe. Os arquivos são publicados sob a sua edição, por exemplo, `/ai/standards/simai.interface-fragment/1.1.1/standard.json`, `/ai/standards/simai.effect/1.5.0/standard.json`, `/ai/standards/interface-fragment-schema/1.2.0/descriptor.schema.json` e `/ai/standards/effect-schema/1.3.0/effect.schema.json`. |
| Ports | `distr/core/contracts/ports/<port>/<version>/` em `ui`, ou `/ai/ports/<port>/<version>/` no site de documentação | Cada declaração de porto e seu kit de conformidade. A distribuição contém todas as versões publicadas. |
| Manifestos de componentes | `smart.manifest.json` na pasta do componente: `distr/smart/<folder>/` em `ui` ou `src/smart/<folder>/` nos fontes de um pacote de produto. O site de documentação não publica manifestos de componentes. O endereço da versão é `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/smart/<folder>/smart.manifest.json`. Para `pro`, use `components/src/smart/<folder>/smart.manifest.json` em `simai/ui-pro` no commit do pacote indicado no comprovante | Contrato do componente e seção `ai_guidance` |
| Referência do pacote | `distr/core/contracts/packages/<name>.package.json` em `ui` | Elementos que o pacote fornece e o que cada um requer do Framework. |
| Registro de alterações | `contracts/changes/journal.json` no repositório público `simai/ui-source`. Veja [Registro de alterações](/pt-br/guide/connection/change-lifecycle/#registro-de-alterações). | Nomes anteriores e atuais, datas de remoção e instruções de migração. |
| Regras de carregamento | `distr/core/js/core-rules.js` e `distr/rule/` em `ui` | Mapas de rótulos para pastas. Uma regra `cl-<folder>` lista as suas rótulos em `tags`. Por exemplo, `cl-buttons` lista `sf-button`, que vive em `distr/smart/buttons/`. |
| Relatório de atualização | Execute o `node scripts/sf-upgrade.mjs <project> --json` a partir de uma checkout `simai/ui-source` no commit do fonte da versão. Veja o [A ferramenta sf-upgrade](/pt-br/guide/connection/updating/#a-ferramenta-sf-upgrade). | Localização dos nomes anteriores no projeto e como migrar. |

O `/ai/framework-lock.json` e o lockfile do projeto (veja [Versões: como fixar uma versão](/pt-br/guide/connection/versions/)) são arquivos diferentes. A versão do projeto vem do lockfile do projeto. A IA a compara com o campo `runtime.pair_id` de `/ai/framework-lock.json` (por exemplo, `ui-87018fb0417e`): se as versões diferirem, a documentação do site descreve outra versão, e a IA informa isso em vez de aplicá-la silenciosamente.

A seção do manifesto `ai_guidance` contém:

- `use_when` — quando usar o componente.
- `do_not` — usa para evitar.
- `required_reads` — material a ler antes de usar o componente.
- `minimal_example` — marcado mínimo de trabalho.
- `owner_commands` — comandos que o proprietário usa para verificar uma mudança.

Veja o [guia inteligente de IA do componente](/pt-br/guide/smart-components/ai/) para detalhes.

Um único comando, o `composer docs:build`, constrói o site e a sua saída de IA a partir das mesmas fontes. A verificação `composer docs:ai:check` recalca o texto e hashes e falha em qualquer arquivo alterado ou faltando. A exportação também compara cada arquivo do kit Recipe e a impressão digital global do kit com o kit normativo fixada. Estas verificações estabelecem consistência. Uma mudança de comportamento ainda requer a revisão do significado das páginas afetadas.

### Onde consultar a documentação

O [site de documentação pública](https://ui.simai.io/) tem um endereço permanente. O seu [Índice de IA](https://ui.simai.io/ai.json) está na raiz do site. O arquivo de lançamento é `https://ui.simai.io/ai/framework-lock.json`. Cada página tem um arquivo `ai.md` no seu diretório, por exemplo `https://ui.simai.io/en/guide/standards/ai/ai.md`.

O site documenta a única versão chamada em `/ai/framework-lock.json`. Forneça o endereço de documentação na tarefa ou nas instruções do projeto descritas abaixo para que o assistente possa encontrá-la. Uma compilação de documentação local só é acessível dentro do ambiente que a hospeda.

### Estrutura do índice

O índice `/ai.json` é um documento IA First 1.0 com `"format": "ai-first"`, `"formatVersion": "1.0"` e `"document": "manifest"`. Ele descreve os catálogos de recursos de documentação e referências, como `/ai/catalogs/01.json` e `/ai/catalogs/02.json`, com 100 entradas por catálogo, e um arquivo de lançamento (`frameworkLock`). Cada referência tem um hash SHA-256. Uma entrada de catálogo descreve um recurso.

| Campo | Conteúdo |
|:---|:---|
| `id` | Identificador estável, como o `urn:simai:framework:composition-recipe:specification` |
| `kind` | `knowledge` para uma página ou arquivo normativo, `contract` para uma porta |
| `title`, `description`, `language` | Título, descrição e idioma |
| `revision` | Hash SHA-256 do conteúdo |
| `source`, `representations` | Endereço de arquivo. Cada representação tem `href`, `mediaType` e `sha256`. |
| `htmlPage` | Página do site associada ao recurso |

Cada diretório de página contém o texto do Markdown no `ai.md` e a sua descrição do JSON no `ai.json`. O Markdown inclui código fonte de demonstração, incluindo o JavaScript, para que o assistente possa ler diretamente o conteúdo das páginas de exemplo. Para construir páginas com Composição Recipe, encontre o `urn:simai:framework:composition-recipe:specification` no índice. Ele leva ao algoritmo completo, com os esquemas, restrições e exemplo de referência ao lado dele. Veja o [Onde encontrar a especificação](/pt-br/guide/layouts/reference/specification/).

### Prioridade das fontes

Quando as fontes discordam, use esta ordem:

1. **A distribuição publicada foi fixada pelo projeto.** Use os arquivos `distr/` e `contracts/` no `simai/ui` no commit de lançamento. Para um pacote de produto, use a compilação identificada pelo seu recibo. Estes bytes exatos têm prioridade. O proprietário do Framework mantém as fontes no `ui-source`, a partir das quais a distribuição é construída de forma reprodutivel. Veja o [Reprodutibilidade da distribuição](/pt-br/guide/standards/framework-checks/#reprodutibilidade-da-distribuição).
2. **Contratos legíveis por máquina para essa versão.** Estes incluem manifestos de componentes, envelopes padrão, portas e o registro de mudanças.
3. **Páginas de referência** para componentes, utilitários e tokens.
4. **O guia**, incluindo este capítulo e as páginas de padrões.
5. **Exemplos e o Campo de Reprodução**, que ilustram o uso.

Um ramo recente, um projeto diferente ou uma lembrança de outra versão não podem estabelecer o comportamento da versão fixada. Informe discrepâncias para o [rastreador de problemas do simai/ui-source](https://github.com/simai/ui-source/issues). Inclua a versão do projeto, o que a fonte diz e o que a distribuição realmente faz.

### Uso de IA em um projeto com o Framework

Quando um assistente escreve código de projeto com o SIMAI Framework:

- Identificar a versão de framework fixada e quaisquer recibos de pacotes de produtos. Use documentação e manifestos para essas versões.
- Use um componente de pacote apenas se o projeto declarar o pacote. Veja [Pacotes de componentes](/pt-br/guide/connection/loader/).
- Leia as páginas de referência relevantes antes de escrever a marcação. Para um componente inteligente, siga o `ai_guidance.required_reads` e comece com o `minimal_example`.
- Use classes, tokens, atributos, valores e eventos documentados. Cite uma fonte para cada escolha. Nomes semelhantes de outras bibliotecas não estabelecem que um API existe.
- Escreva nomes canônicos como `appearance`, `status`, `kind`, `size` e `scheme`. Use `inline-start` e `inline-end` em valores e utilitários (por exemplo, `placement="inline-start"` e `m-inline-start-2`), e `start` ou `end` em nomes de atributos como `icon-start`. Use nomes atuais em nova marcação.
- Especifique cores através de tokens e papéis, lados através de direções lógicas e tamanhos através da escala de tamanho compartilhado.
- Mantenha os dados, permissões e decisões do projeto no projeto. Não copie o código `ui` gerado ou pacotes integrados em fontes do projeto.
- Atualizar usando o registro de mudanças. Aplique substituições mecânicas com `node scripts/sf-upgrade.mjs <project> --apply`, em seguida, use as instruções e o exemplo em cada entrada para alterações que precisem de trabalho manual.
- Teste em um navegador contra a versão fixada. Verifique carregamento, erros de console, interação com teclado, foco, ambos os temas, largura do celular, o estado vazio e o estado de erro.

A tarefa de exemplo seguinte liga o trabalho a uma versão do projeto e pede fontes:

```text
Crie uma barra de ações com a versão do SIMAI Framework fixada no arquivo de travamento do projeto.
Use apenas classes e componentes documentados nas referências e nos manifestos dessa versão.
Cite a fonte de cada decisão. Não invente parâmetros nem eventos.
Teste em larguras de celular, confira a navegação por teclado nos dois temas e verifique os erros no console do navegador.
```

Nomear a versão, restringir fontes e listar verificações ajuda a impedir que o assistente use uma versão diferente ou invente parâmetros.

**Instruções do projeto para o assistente.** Coloque as regras num arquivo que seu assistente lê na raiz do projeto, como `AGENTS.md` ou `CLAUDE.md`, para reutilizá-las em tarefas:

```markdown
# SIMAI Framework neste projeto

- Consulte a versão do Framework no arquivo de travamento do projeto (`simai-framework.lock.json`).
- Leia a documentação em https://ui.simai.io/ e use /ai.json como índice para IA.
  Se `runtime.pair_id` em /ai/framework-lock.json divergir da versão do projeto, informe a diferença antes de aplicar a documentação.
- Siga as regras em https://ui.simai.io/pt-br/guide/standards/ai/ai.md e
  https://ui.simai.io/pt-br/guide/smart-components/ai/ai.md.
- Use apenas classes, tokens, atributos e eventos existentes. Cite a página ou o manifesto em que cada decisão se baseia.
- Ao atualizar a versão, use `node scripts/sf-upgrade.mjs` e consulte o registro de alterações.
- Antes de considerar a alteração pronta, teste no navegador. Confira o console, o uso pelo teclado, os dois temas e o layout em larguras de celular.
```

Substitua o nome e caminhos do arquivo de bloqueio com os usados no seu projeto.

### Uso de IA no desenvolvimento do Framework

Uma mudança de framework pode afetar todos os projetos consumidores, por isso as seguintes regras também se aplicam:

- **Atualize primeiro o contrato.** Altere o manifesto, esquema, token, padrão ou entrada de registro de mudança, e depois implemente a alteração.
- **Teste cada nova regra.** Use um teste de contrato para o mecanismo e uma sonda do navegador para o resultado.
- **Editar as fontes.** A compilação gera `ui` e os pacotes de produtos.
- **Manter nomes anteriores durante o período de compatibilidade.** Grave cada alias no registro de mudanças com uma data de remoção que segue a política.
- **Medição da geometria renderizada** em larguras de computador e móvel.
- **Atualize a documentação na mesma distribuição.** Veja [Verificação da documentação](/pt-br/guide/standards/framework-checks/#verificação-da-documentação).
- **Verifique o candidato construído.** Execute o portão e sonde contra esse candidato antes de publicar a versão.
- **Conta para verificações ignoradas.** Nomeie cada uma e explique por que foi ignorada. Uma verificação que não foi executada não passou.
- **Publique uma nova edição para alterar um padrão.** Preserve o envelope publicado, registre a razão da nova versão e arquive a edição anterior.
- Use o nome público SIMAI Framework e o prefixo técnico `sf`.

Para regras de componentes inteligentes, consulte [Regras de trabalho](/pt-br/guide/smart-components/ai/#regras-de-trabalho).

### Ações a evitar

- Edição de distribuições geradas.
- Tratando um teste de passagem em um projeto como prova de compatibilidade entre os projetos.
- Afirmando disponibilidade sem testes de navegador.
- Referindo-se ao `main` ou ao branch mais recente como uma versão.
- Declarando requisitos futuros ou gravando detalhes de implementação em um padrão.
- Reportando uma verificação ignorada ou incorretamente invocada como passada.

### O que entregar

Forneça evidências que outra pessoa pode avaliar. Inclua:

- O que mudou, os arquivos afetados e a revisão.
- Quais verificações foram executadas, o candidato ou a liberação que eles testaram e os resultados.
- Medições do navegador para geometria, foco e contraste, com as larguras do visor.
- As entradas de registro de alterações e atualizações de documentação.
- Qualquer cheque não utilizada e por que foi ignorada.
- Abrir os problemas e quem precisa resolvê-los.

Revise as evidências independentemente do relatório. Veja o [O que uma versão publicada garante](/pt-br/guide/standards/framework-checks/#o-que-uma-versão-publicada-garante).

### Veja também

- [Guia inteligente de IA do componente](/pt-br/guide/smart-components/ai/) descreve a seção do manifesto `ai_guidance`.
- O [Regras de trabalho](/pt-br/guide/smart-components/ai/#regras-de-trabalho) cobre o trabalho com AI em componentes inteligentes.
- O [Atualizar um projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto) descreve a migração usando o registro de mudanças.
- [Verificações Framework](/pt-br/guide/standards/framework-checks/) e [Verificações de projeto](/pt-br/guide/standards/project-checks/) descrevem as verificações para cada escopo.

## Capítulos relacionados

- Para liberar o pinning, atualizações e o registro de mudanças, consulte [Pin uma versão](/pt-br/guide/connection/versions/) até [Atualizar um projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto).
- Para tokens, papéis de cores e contraste, veja [Tokens de design](/pt-br/guide/colour/design-tokens/), [Papéis de cor](/pt-br/guide/colour/colour-roles/) e [Contraste](/pt-br/guide/colour/contrast/).
- Escolha um [fundo](/pt-br/guide/colour/surfaces/) para o seu contexto: página, região, cartão, sobreposição ou superfície inversa. Use apenas camadas translúcidas sobre essa superfície. Use o `--sf-primary-container` para seleção. Veja o [Superfícies e sombras](/pt-br/guide/colour/elevation/) para elevação.
- Para a escala de tamanho, foco, direção de escrita e linguagem, veja [Escala de tamanho](/pt-br/guide/size-and-type/size-ladder/) e [Foco](/pt-br/guide/size-and-type/focus/) até [Idioma da interface](/pt-br/guide/size-and-type/language/). Para geometria, consulte [Padrões de geometria e verificações](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria).
- Para Composição Recipe e composição, consulte [Disposições e composição](/pt-br/guide/layouts/).
- Para os manifestos de componentes inteligentes, verificações e orientação de IA, consulte [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/), [Verificações](/pt-br/guide/smart-components/quality/) e [Regras de trabalho](/pt-br/guide/smart-components/ai/#regras-de-trabalho).
