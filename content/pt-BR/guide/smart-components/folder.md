---
title: "Diretório e manifesto do componente"
description: "Saiba onde criar componentes inteligentes, quais arquivos manter, como escrever e salvar o manifesto e como a compilação identifica mudanças no contrato."
---

# Diretório e manifesto do componente

Veja onde desenvolver um componente, como organizar seu diretório, quais arquivos são gerados e quais nomes são reservados. A página inclui um manifesto `component.json` completo, seu formato em disco e a forma como a compilação detecta mudanças na interface.

## Onde desenvolver componentes

Cada camada depende apenas de camadas abaixo dela.

:::diagram {engine=mermaid title="Os produtos usam conjuntos de componentes e SIMAI Framework. Os conjuntos dependem do Framework. As dependências apontam para baixo."}
flowchart TB
    products["Produtos e aplicativos de referência"]
    partners["Pacotes de parceiros e projetos"]
    sets["Conjuntos: view, chat, mail, editor, effects, chart, pro"]
    framework["Componentes básicos do SIMAI Framework"]
    products -->|usam| sets
    products -->|usam| framework
    partners -->|dependem de| sets
    sets -->|dependem de| framework
:::

Os produtos incluem Larena, soluções de Bitrix, e- mail e chat. Os aplicativos de referência são ui- admin e ui-chat. SIMAI Framework usa a licença Apache-2.0.

- O SIMAI desenvolve componentes no SIMAI Framework e seu [conjuntos de componentes](/pt-br/sets/) (visualização, chat, e- mail, editor, efeitos, gráfico e pro). Apenas estes componentes usam o prefixo do `sf-`.
- Produtos e aplicações de referência usam os conjuntos existentes. Se um componente está faltando, adicione-o a um conjunto. Adicione componentes fundamentais ao SIMAI Framework.
- Os produtos descrevem as telas como **montagens** de componentes. Uma tela que merece reutilização se move para um conjunto como um componente com sua própria rótulo.
- Os conjuntos dependem do SIMAI Framework. O framework não tem dependências em camadas mais elevadas.
- Os parceiros e projetos de clientes podem publicar pacotes de componentes sob seus próprios prefixos. Esses pacotes podem depender do Framework ou dos seus conjuntos. Veja o [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/).

## Diretório do componente

Cada componente ocupa um diretório chamado após a sua rótulo sem o prefixo. Por exemplo, o `sf-button` vive em `button/`. Em conformidade com o padrão 1.4, os autores mantêm **5 arquivos** e a compilação gera o resto.

:::diagram {engine=mermaid title="Diretório de componentes da versão 1.4 com cinco entradas mantidas pelo autor e os arquivos gerados pela compilação"}
flowchart LR
    subgraph authored["O autor mantém"]
        direction TB
        manifest["component.json: contrato"]
        examples["examples.json: exemplos"]
        code["index.js e js: implementação"]
        words["lang: textos por idioma"]
        text["docs.md: documentação"]
    end
    build(["Compilação"])
    subgraph generated["A compilação gera"]
        direction TB
        rule["rule.js e aliases.json"]
        registry["smart.manifest.json e meta.mjs"]
        studio["studio.fixture.json e studio.scenario.json"]
        probe["probe.json"]
        snapshots["static: instantâneos da primeira renderização"]
    end
    manifest ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**Arquivos mantidos pelo autor**

| Arquivo | Conteúdo |
|:---|:---|
| `component.json` | O manifesto é a fonte da verdade para o contrato. Também declara dependências Loader (`relations`), alias para nomes antigos (`aliases`), regra Loader (`x-rule`) e informações atualmente específicas do registro (`x-registry`). |
| `examples.json` | Exemplos no formulário `{"examples": […]}`, um exemplo de Estúdio (`studio`) e a página de conformidade (`pages`). |
| `index.js` e `js/` | Comportamento dos elementos e modelos. |
| `lang/<language>.json` | Chaves orientadas para o usuário, um arquivo por idioma. |
| `docs.md` | Documentação em um único idioma. |

Adicione uma pasta `scss/` se o componente precisar de estilos além das classes de framework e fichas. Escreva o `skeleton.html` apenas quando o instantâneo produzir um esqueleto incorreto. Atualmente, só o `sf-profile-picker` precisa de um.

**Arquivos gerados**

| Arquivo | Origem | Consumidor ou propósito |
|:---|:---|:---|
| `rule.js` | `relations` e `x-rule` | Loader |
| `aliases.json` | `aliases` | Alias datados para nomes antigos |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | O registro usado por este site. referências, o catálogo Studio, e sugestões ui- vscode |
| `meta.mjs` | Configurações e suas cadeias localizadas | Descrições dos atributos no Estúdio |
| `studio.fixture.json`, `studio.scenario.json` | O exemplo `studio` | Studio |
| `probe.json` | A página de conformidade `pages` | Sonda de conformidade do navegador |
| `static/<template>/<example>.html`, `static/sheets.json` | Exemplos capturados num navegador | Aparecimento inicial. Veja [Primeira renderização](/pt-br/guide/smart-components/first-paint/#instantâneos-gerados-na-compilação). |

- Os arquivos gerados atualmente vivem no diretório dos componentes e são cometidos junto com as suas fontes. Faça alterações nas fontes. A verificação de compilação compara cada arquivo gerado com a saída esperada e rejeita diferenças.
- Execute o `scripts/generate-component-files.mjs` no simai/ui-source. Use o `--check` para comparar, o `--write` para escrever e o `--package` para processar os diretórios em um pacote.
- Quando a aparência muda, um comando regenera instantâneos de primeira pintura. Veja o [Diretrizes de autoria](/pt-br/guide/smart-components/authors/).

Uma montagem também tem arquivos de layout `layout.<name>.html` e uma seção `rules` no seu manifesto.

Uma página de documentação do componente começa com o `docs.md`, seguido da referência gerada e dos exemplos. Toda a prosa manuscrita vai no `docs.md`.

A pasta não contém arquivos cujo único propósito é importar outros arquivos como ponto de entrada.

**Por que cinco arquivos?** Manter contratos separados para a referência, Studio, e a sonda permitiu que eles derivassem do `component.json`. O registro 1.3 omitiu o evento `press` para `sf-button`, seis eventos da versão 2.0 para `sf-tree`, e treze configurações de lista para `sf-view-table`. Essas omissões apareceram na referência do site, catálogo do Studio e sugestões do editor. O padrão 1.4 deriva todos os três de uma fonte. Para `sf-button`, os autores agora mantêm cinco arquivos de contrato totalizando 1.189 linhas, a partir de doze arquivos e 1.728 linhas. Para `sf-tree`, a contagem caiu de onze arquivos para cinco.

**Formato atual de componentes.** Todos os componentes inteligentes SIMAI Framework usam o formato 1.4 e reproduzem seus arquivos gerados byte para byte. Mover a marcação para `template.html` continua sendo um objetivo. A maioria dos componentes ainda faz a marcação no JavaScript (`js/templates/`). Um instantâneo captura a saída do elemento ao vivo, por isso mover o mesmo marcado para um modelo preserva o instantâneo e não requer migração separada da primeira pintura.

## Nomes reservados

Os seguintes nomes estão reservados para configurações, valores, eventos, ações, chaves de dados e papéis:

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`, `disconnected`, `updated`, `outside` e `data`.
- Membros da interface de base como `template`, `focus` e `blur`.
- Nomes começando com `_` ou `sf`.
- Nomes cujo formulário cameloCase corresponde a uma propriedade de `HTMLElement.prototype` ou seus antepassados, incluindo `id`, `role`, `title`, `hidden`, `slot`, `children`, `part`, `lang`, `dir`, `style` e `dataset`.

A restrição protótipo vem de colisões reais. Uma configuração `id` assumiu o identificador DOM, atribuindo ao getter `children` um erro, e `role` tornou-se um atributo ARIA. A validação do manifesto lê as propriedades diretamente do protótipo do navegador.

**Os atributos ARIA pertencem ao hospedeiro.** A base lê `aria-*` e `role` para determinar o nome acessível e encaminha-os para o elemento que carrega o papel. O manifesto deixa-os fora de suas configurações. Outros nomes protótipos encontrados nos manifestos enviados (`title`, `prefix`, `blur`, `spellcheck`) estão sendo renomeados com alias datados.

O `state` está disponível como termo de vocabulário para o estado dos dados. O tempo de execução usa campos privados (`#fields`) internamente e expõe apenas a interface base.

## Convenções de nomenclatura

| Contexto | Caso | Exemplo |
|:---|:---|:---|
| Manifesto, atributos, chaves de dados, regras | Caixa de kebab | `has-more`, `only-active` |
| Propriedades JavaScript | Caixa camelo | `hasMore` |
| Campos do Evento `detail` | Camelo no elemento, kebab-caixa no manifesto | `inheritedValue` / `inherited-value` |

O autor escreve um formulário e a compilação deriva o outro.

## Manifesto completo

Este manifesto de troca vem do padrão. O `sf-switch` enviado é a versão 1.3.4 e expõe oito variáveis CSS. O exemplo especifica a família, fontes de nome acessíveis, a ação para cada chave e uma variável CSS pública. Um componente real normalmente expõe cinco a dez.

```json
{
  "id": "smart.switch",
  "tag": "sf-switch",
  "version": "1.2.0",
  "kind": "leaf",
  "family": "switch",
  "traits": ["field-inherit@1"],
  "settings": {
    "size": {"type": "enum", "values": ["1/2", "1", "2"], "default": "1"},
    "label": {"type": "string", "slot": "label"},
    "help": {"type": "icon"},
    "name": {"type": "string"},
    "value": {"type": "string", "default": "on"}
  },
  "values": {
    "checked": {"type": "boolean", "optional": true, "default-from": "checked", "reflect": true},
    "effective-checked": {"type": "boolean", "summary": "o que a pessoa vê, incluindo o estado herdado"}
  },
  "events": {
    "change": {"carries": "native"}
  },
  "actions": {},
  "form": {"value": "checked", "submits": "value", "reset": "default"},
  "templates": {"default": {"file": "template.html"}},
  "styles": "styles.scss",
  "examples": "examples.json",
  "docs": "docs.md",
  "lang": "lang/",
  "accessibility": {"role": "switch", "name": {"from": ["label", "slot:label", "aria-label"]},
                    "keys": {"Tab": "reach", "Space": "toggle:checked"}},
  "host-states": {"data-inherited": "boolean"},
  "css-variables": {"--sf-switch-checked-background-color": {"type": "color", "state": "checked"}}
}
```

| Campos | Finalidade | Detalhes |
|:---|:---|:---|
| `id`, `tag`, `version`, `kind`, `family`, `package` | Identidade, família, pacote e versão de interface | [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/), [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/) |
| `traits`, `implements` | Traços compartilhados e interfaces que o componente implementa | [Campos de formulário](/pt-br/guide/smart-components/forms/), [Slots](/pt-br/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | Interface com componentes | [Modelo de componentes](/pt-br/guide/smart-components/model/) |
| `form`, `validity` | Como o componente participa num formulário | [Campos de formulário](/pt-br/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | Marcação, esqueleto e estilos | [Marcação e templates](/pt-br/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | Dependências Loader, nomes antigos, regra Loader e informações específicas do registro. A compilação usa-as para gerar `rule.js`, `aliases.json` e `smart.manifest.json`. | Veja os arquivos acima e [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/). |
| `examples`, `docs`, `lang` | Exemplos, documentação e strings localizados | Veja abaixo e [Idioma](/pt-br/guide/smart-components/language/). |
| `accessibility`, `keyboard` | Papel, nome, ações de chaves, navegação de teclado dentro do componente e anúncios | [Acessibilidade](/pt-br/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | Estados hospedeiros visíveis e ganchos de estilo disponíveis na página | [Aparência](/pt-br/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | Efeitos fora do componente, sua porta hospedeira e pontos de conexão | [Modelo de componentes](/pt-br/guide/smart-components/model/#efeitos-colaterais), [Dados do servidor](/pt-br/guide/smart-components/data/) |

**Os campos de nível superior seguem uma lista fechada.** A ordem canônica é `id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- Apenas as montagens têm `keys`, `roles`, `rules` e `layouts`. O campo `keys` descreve sempre os dados de montagem. O comportamento do teclado vai em `keyboard`.
- O formato de diretório 1.4 adiciona `relations` e `aliases` ao manifesto. As versões anteriores mantiveram esta informação em `rule.js` e `aliases.json`.
- Um campo não listado causa um erro a menos que comece com o `x-`. As ferramentas possuem estes campos. Por exemplo, o `x-studio` armazena coordenadas de tela, e a compilação lê o `x-rule` e o `x-registry`. Estes campos são preservados sem validação e ignorados no tempo de execução.
- Qualquer objeto pode conter `$comment`.

O interruptor não tem ação `set-checked`. A gravação da configuração `checked` tem o mesmo efeito.

## Formato do arquivo de manifesto

As ferramentas Pessoas, Estúdio e IA são todas de escrita. O padrão define como eles salvam um arquivo.

- Use UTF-8 JSON com terminações de linha LF, sem marca de ordem byte e uma nova linha final.
- **Novos arquivos** usem o formato canônico. Indent por dois espaços e ordene campos de nível superior como listado acima. Preserve a ordem do autor dentro de `settings`, `values`, `events`, `actions`, `keys` e `roles`. Escreva `rules` na ordem da lista. Duas ferramentas devem produzir bytes idênticos para o mesmo manifesto.
- **Os arquivos existentes** preservam todos os bytes inalterados, incluindo espaços brancos, formatos de números como `0.50` e sequências de escape. Escreva apenas as porções alteradas, correspondendo à indentação circundante. Abrir e salvar sem editar deixa os bytes intactos.
- **Preserve a ordem de regra.** Insira uma nova regra onde o autor a colocou, juntamente com regras para o mesmo evento. Concorde com as regras do `id` independentemente da posição da lista.
- **Rejeitar as chaves de objeto duplicado.** Verifique o texto fonte para duplicados porque o `JSON.parse` mantém silenciosamente apenas o último valor.

A análise e a reserialização podem reescrever centenas de linhas mesmo quando um usuário salva sem editar. Um salvamento de preservação de byte deixa cada linha intacta.

## Impressão digital do contrato

A compilação calcula uma interface **impressão digital** tomando o hash SHA-256 da representação canônica de `settings`, `values`, `events` e seus campos de carga útil, `actions` e seus parâmetros, `slots`, `traits`, e `implements`. Nomes e tipos afetam a impressão digital. Os valores padrão, strings localizados e exemplos não. A compilação escreve a impressão digital ao lado do `version` na entrada do registro.

- O **build lockfile** grava a versão e a impressão digital de cada parte usada para construir uma montagem.
- **Na carga e na atualização**, o tempo de execução e o Studio comparam a impressão digital da parte instalada com a do arquivo de bloqueio.
  - Se eles corresponderem, não é necessária mais ação.
  - Se eles diferirem, compare os membros das interfaces por membros e registre as alterações, incluindo membros adicionados ou removidos e alterações para tipos, campos de carga útil ou parâmetros.
  - Se uma alteração afetar um membro que a montagem usa, rejeite a parte e informe as duas versões e o motivo (`missing-setting`, `missing-event`, `carries-mismatch` ou `major-mismatch`). Isto cobre os ativos, os gatilhos de regra (`on`), os campos de carga útil que uma regra lê e aciona solicitações de regra.
  - Registar qualquer outra alteração como uma nota.
- No tempo de carga, o tempo de execução também verifica cada regra de gatilho e campos de carga útil contra os eventos declarados pela parte instalada, antes do primeiro evento disparar.

Um papel pode especificar a versão principal da sua parte, como no `"part": "sf-view-table@2"`. Se a versão principal diferir, o carregamento falha com o `major-mismatch` e reporta ambas as versões. Um papel sem versão usa o que está no arquivo de bloqueio. Veja o [Papéis e conexões](/pt-br/guide/smart-components/assemblies/#papéis-e-conexões).

## Exemplos e arquivos relacionados

O `examples.json` contém exemplos nomeados com configurações e resultados esperados (`expect`). O Studio, a documentação e os testes usam este arquivo.

Um exemplo de montagem no `examples.json` inclui um script. Cada passo toma um destes formulários:

| Passo | Operação |
|:---|:---|
| `{"fire": "<role>.<event>", "with": {…}}` | Uma parte dispara um evento. |
| `{"set": "<setting>", "to": …}` | O pai escreve uma configuração. |
| `{"act": "<action>", "with": {…}}` | O pai solicita uma ação. |

O objeto `expect` exemplar contém `values`, os valores do conjunto após o script e `events`, os verbos emitidos pelo conjunto, em ordem.

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

O diretório do componente contém os seguintes arquivos ao lado do `examples.json`:

| Arquivo | Finalidade |
|:---|:---|
| `probe.json` | Sonda de conformidade do navegador que testa o componente da mesma forma que os ambientes de teste padrão. A compilação gera-o a partir do `pages` no `examples.json`. |
| Respostas do hospedeiro gravadas | Para um componente com uma porta, o teste reproduz estas respostas através do adaptador gerado. |
| `baseline.json` | Falhas conhecidas, se houver alguma. |

Cada entrada no `baseline.json` identifica a verificação, exemplo ou caso de teste e liga a um problema ou à seção do padrão que permite o erro. Um erro precisa de uma referência para se qualificar como conhecido.

## Veja também

- O [Verificações](/pt-br/guide/smart-components/quality/) descreve o que as verificações cobrem nesta pasta.
- O [Marcação e templates](/pt-br/guide/smart-components/markup/) cobre o que escrever no `template.html`.
- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) descreve as seções de manifesto específicas para as assembléias.
- O [Studio](/pt-br/guide/smart-components/studio/) explica como o Studio abre e salva os manifestos.
