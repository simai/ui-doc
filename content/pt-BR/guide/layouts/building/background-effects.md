---
title: "Efeitos de fundo"
description: "Crie fundos animados para uma região da página com um manifesto `effect.json`, esquemas e modos de tema, um módulo com `mount`, um catálogo com verificação de integridade e as APIs de marcação e de script de `SF.Effects`."
---

# Efeitos de fundo

Um **efeito de fundo** desenha um fundo animado em uma região da página, como a metade ilustrada de uma tela de login, o fundo de um bloco grande ou uma cena que aparece através de vários cartões. Cada efeito tem um manifesto `effect.json` e um módulo JavaScript. O produto usa o manifesto para listar os efeitos, exibir uma descrição e montar o formulário de configuração sem executar o módulo. O padrão [`simai.effect` 1.5.0](#requisitos-do-padrão) define as regras. O Framework fornece o esquema do manifesto, `SF.Effects` no núcleo e o conjunto de testes. Os efeitos prontos ficam no [catálogo de efeitos](#catálogo-de-efeitos). Cabe ao produto instalá-los, ativá-los e salvar suas configurações.

## Manifesto

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"pt-BR": "Pontos", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"pt-BR": "Número de pontos"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"pt-BR": "Velocidade"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"pt-BR": "Forma"}, "default": "round",
      "options": [{"value": "round", "label": {"pt-BR": "Círculo"}}, {"value": "square", "label": {"pt-BR": "Quadrado"}}]}
  ],
  "needs": {"network": false}
}
```

| Campo | Obrigatório | Descrição |
|:---|:---|:---|
| `schema` | Sim | Nome do formato `simai.effect`, acompanhado de `"schema_version": 1`. O esquema também aceita `simai.effect.v1`, que dispensa `schema_version` |
| `schema_version` | Com `simai.effect` | `1` |
| `id` | Sim | Nome do efeito: uma letra latina minúscula seguida de 1 a 40 letras minúsculas, dígitos ou hífens |
| `version` | Sim | Versão do efeito no formato `<maior>.<menor>.<correção>` |
| `label` | Sim | Rótulo por idioma, por exemplo `{"pt-BR": "…", "en": "…"}`, com até 200 caracteres |
| `author` | Não | Autor, com até 200 caracteres |
| `homepage` | Não | Página em que o autor apresenta o efeito. URL `http` ou `https` sem usuário nem senha |
| `interactive` | Não | Com `true`, os nós do efeito recebem eventos de passagem do ponteiro, clique, rolagem e toque onde não há conteúdo da página sobreposto. Se omitido ou definido como `false`, a região não recebe eventos de ponteiro |
| `entry` | Sim | Arquivo `.js` ou `.mjs` do módulo, no mesmo diretório do manifesto |
| `styles` | Não | Até oito arquivos `.css` no diretório do manifesto |
| `preview` | Não | Imagem de prévia do esquema padrão: `.png`, `.jpg`, `.jpeg` ou `.webp` |
| `surfaces` | Sim | Regiões em que o efeito pode ser escolhido, por exemplo `sign-in` |
| `schemes` | Não | Esquemas para os quais o efeito foi desenhado: `dark`, `light` ou ambos. O primeiro é o **esquema padrão**. Se o campo for omitido, o efeito desenha ambos |
| `pair` | Não | Efeito que cumpre o mesmo papel no outro esquema. Consulte [Pares de efeitos](#pares-de-efeitos) |
| `capabilities` | Não | `["windows"]` permite desenhar no [modo de janelas](#modo-de-janelas) |
| `settings` | Sim | Até 40 configurações. A lista pode estar vazia |
| `needs` | Sim | Exatamente `{"network": false}`: o efeito não acessa a rede |

O esquema não admite outros campos. A versão 1.3.0 do esquema do manifesto está na distribuição `ui` (`distr/core/contracts/effect.v1.schema.json`). Manifestos sem `schemes`, `pair` e `capabilities` também são válidos.

### Pares de efeitos

`pair` identifica um efeito com o mesmo papel no outro esquema. Apenas um efeito de esquema único pode declarar esse par. O par passa pelas mesmas verificações que o efeito principal:

- Um identificador é procurado no mesmo catálogo e verificado com o hash SHA-256 do índice antes da execução.
- Um endereço `https://…/effect.json` fora do catálogo fixado indica um efeito externo. Ele só é executado em um [frame isolado](#efeitos-externos-em-um-frame-isolado). Se os efeitos externos estiverem desativados (`foreign: 'refuse'`), a região que precisa desse par será ocultada com o motivo `foreign-pair-needs-sandbox`, e será emitido `sf-effect-refused`.

Um efeito confiável nunca carrega um par não confiável diretamente na página.

## Configurações

Cada configuração possui `key` (uma letra latina seguida de até 40 letras ou dígitos), `type`, `label` e `default`. O valor padrão deve passar pela validação da própria configuração. `hint`, `unit` e `step` são opcionais.

| `type` | Valor armazenado | Campos obrigatórios |
|:---|:---|:---|
| `choice` | Um valor de `options` | `options`: lista de `{value, label}` |
| `integer` | Inteiro dentro dos limites | `min` e `max` |
| `number` | Número dentro dos limites | `min` e `max` |
| `boolean` | Sim ou não | — |
| `string` | String de uma linha | `max`: comprimento máximo |
| `text` | Texto com várias linhas | `max`: comprimento máximo |
| `color` | Cor `#rgb`, `#rrggbb` ou `#rrggbbaa` | — |
| `file` | Arquivo do site: endereço ou identificador já validado pelo produto, ou vazio | Nenhum. `accept` pode indicar os tipos de arquivo, como `image/webp` |

Valores fora dos limites são inválidos e não são ajustados automaticamente. Um valor salvo só é convertido quando o significado é inequívoco: uma string numérica para um número ou `"1"`, `"0"`, `"true"` e `"false"` para um booleano. O produto monta o formulário a partir de `settings` com sua própria visualização de registros, sem criar um formulário para cada efeito.

### Configurações condicionais

Desde `simai.effect` 1.3, uma configuração pode ficar visível e ser lida apenas enquanto outra configuração do mesmo efeito tiver um dos valores indicados:

```json
{"key": "trail", "type": "boolean", "label": {"pt-BR": "Rastro"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"pt-BR": "Comprimento do rastro"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` deve identificar outra configuração. `when.is` indica um ou mais valores válidos para ela. Para `choice`, os valores precisam constar entre as opções. É possível encadear condições, mas não criar ciclos. `checkEffectManifest` e o conjunto de testes rejeitam condições inválidas.
- Enquanto a condição for falsa, `effectSettings` omite a chave, não lê o valor salvo nem o padrão e não a inclui em `invalid`. O efeito não a recebe em `mount` nem em `update`.
- O formulário mostra somente as chaves retornadas por `effectSettings` para os valores atuais e consulta a lista de novo quando algum valor muda. O produto mantém o valor da configuração oculta e volta a lê-lo quando a condição for satisfeita.

## Esquemas, cores e contraste

Cada esquema é desenhado para seu próprio fundo: o escuro para fundos escuros e o claro para fundos claros. Inverter as cores do outro esquema não é suficiente. A região recebe a classe do esquema desenhado (`theme-dark` ou `theme-light`) independentemente do tema da página. O texto e os controles sobrepostos passam a usar os papéis de cor desse tema. A região também recebe `sf-effect-area`. O núcleo define nela `color: var(--sf-on-surface)`, de modo que o texto sobre um efeito escuro continua claro mesmo em uma página clara. Uma utilidade de cor na própria região tem prioridade. Defina o fundo exibido durante o carregamento ou quando o efeito estiver oculto, por exemplo com `bg-surface` (consulte [Usar outro tema em uma região](/pt-br/guide/colour/themes/#região-com-outro-tema)).

Desenhe com **tons das paletas**, no formato `--sf-<paleta>-<tom>`, como `--sf-primary-40` ou `--sf-neutral-98`. Os tons incorporam as cores do projeto e são iguais em todos os temas. O efeito escolhe os tons de cada esquema. Evite os papéis do tema, como `--sf-surface` e `--sf-on-surface`: eles mudam com o tema da região e não existem em uma página sem as folhas de estilo do Framework. Leia os tons com um elemento temporário para resolver as cadeias de `var()` e `light-dark()`. Forneça uma cor de reserva e releia os tons quando o tema ou as cores do projeto mudarem (consulte [Primitivas de cor e paletas](/pt-br/guide/colour/palettes/)).

Contraste do texto no quadro mais luminoso com as configurações padrão:

| Texto | Papel | Contraste mínimo |
|:---|:---|:---|
| Principal | `--sf-on-surface` | 4.5:1 |
| Secundário | `--sf-on-surface-variant` | 3:1 |

Sobre o efeito, use texto secundário apenas em tamanho grande: 24 px ou 18,66 px em negrito, conforme a regra WCAG para contraste de 3:1. Textos pequenos usam o papel principal. Quem aumentar uma configuração além do valor padrão deverá verificar o contraste resultante.

Com as configurações padrão, o efeito deve sempre desenhar a mesma cena. Se precisar de aleatoriedade, use uma semente fixa ou uma semente das configurações. `Math.random` sem semente produziria resultados diferentes a cada teste de contraste e esquema.

## Módulo do efeito

O módulo exporta a função `mount(host, settings, context)` e retorna um objeto com os métodos `update(settings, context)`, `pause()`, `resume()` e `destroy()`. O objeto `context` contém:

| Campo | Significado |
|:---|:---|
| `reducedMotion` | O usuário solicitou redução de movimento |
| `locale` | Idioma da página |
| `scheme` | Esquema atual de desenho: `dark` ou `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* desenha um quadro com base em values, nos tons de scheme e na densidade ratio */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

O efeito desenha apenas dentro de `host`, onde adiciona seu `canvas` ou `video`. A densidade de pixels é limitada a dois. Com `reducedMotion`, desenha um único quadro estático e não solicita outros. `update(settings, context)` recebe novas configurações e mudanças de esquema sem remontar o módulo. Após `destroy`, não devem restar nós, solicitações de quadros, observadores ou ouvintes de eventos.

## Catálogo de efeitos

O catálogo oficial está em [effects.simai.io](https://effects.simai.io/), uma galeria dos efeitos, seus esquemas e configurações. O código e os arquivos do catálogo ficam no repositório `simai/ui-effects`. A página usa uma URL fixada em um commit. Os exemplos desta documentação usam `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e`, cujos efeitos não têm pares:

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| Esquemas | Efeitos |
|:---|:---|
| Ambos | `constellation-net`, `hex-conduits` e `glyph-tide` (padrão escuro); `contour-map` e `halftone-tide` (padrão claro) |
| Apenas escuro | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass` e `liquid-chrome` |
| Apenas claro | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets` e `paper-hills` |

Todos os 17 declaram `capabilities: ["windows"]`. Configure o catálogo antes de `core.js`:

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| Chave de `SF_BOOT_CONFIG.effects` | Obrigatória | Descrição |
|:---|:---|:---|
| `catalogue` | Sim | Endereço do catálogo com o commit fixado na URL |
| `index` | Não | Caminho do índice em relação ao catálogo. O padrão é `catalogue/index.json` |
| `indexSha256` | Não | Hash SHA-256 do arquivo de índice para verificar também o próprio índice |
| `foreign` | Não | Política para efeitos externos: `sandbox` (padrão) os executa em um [frame isolado](#efeitos-externos-em-um-frame-isolado); `refuse` os rejeita |

Cada arquivo do efeito (o `effect.json`, o módulo e as folhas de `styles`) é baixado uma vez. Antes da execução, o núcleo verifica seu SHA-256 com `effects[].files[].sha256` no índice. O módulo é executado a partir dos bytes verificados, sem nova requisição. A verificação requer `crypto.subtle` e, portanto, um contexto seguro (`https` ou `localhost`). Um efeito de fora do catálogo fixado só é executado em um [frame isolado](#efeitos-externos-em-um-frame-isolado).

## Efeitos externos em um frame isolado

Um efeito externo ao catálogo fixado, seja a URL de outro `effect.json` ou um par indicado por URL, nunca é executado diretamente na página. O núcleo o inicia em um frame separado:

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // padrão; 'refuse' recusa efeitos externos
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- **Sem índice, o frame estabelece o limite de confiança.** A página baixa o manifesto e os arquivos apenas uma vez, sem enviar cookies ou o endereço da página. Não há um índice para comparar os hashes. Ainda assim, o manifesto passa por `checkEffectManifest` e o módulo não é executado no documento principal. O servidor do efeito deve oferecer CORS e a diretiva `connect-src` da página deve permitir seu endereço. A URL deve usar `https` ou ter a mesma origem da página e terminar em `/effect.json`. Caso contrário, a carga é rejeitada com `invalid-reference`.
- **Frame.** O `<iframe sandbox="allow-scripts">` ocupa a região do efeito. Sem `allow-same-origin`, tem origem opaca e não pode acessar cookies, armazenamento ou o documento da página. Sem `allow-top-navigation`, `allow-popups`, `allow-forms` e `allow-modals`, navegar na janela superior lança um erro, `window.open` retorna `null`, e formulários e diálogos não funcionam. O frame fica fora da árvore de acessibilidade e não recebe o ponteiro.
- **Política do frame.** São permitidos apenas o executor do núcleo autorizado por hash, o módulo de efeito de `blob:`, estilos embutidos e imagens, áudio e fontes de `data:` e `blob:`. Não há requisições, workers, frames aninhados, imagens, scripts ou estilos externos (`connect-src 'none'` e `default-src 'none'`).
- **Mensagens.** A página entrega um único `MessagePort`. Por ele envia `mount` (texto do módulo, estilos, configurações verificadas por `effectSettings`, contexto, dimensões e tons), `update`, `size`, `pause`, `resume` e `destroy`. O frame só responde com `mounted` e `error`, que a página trata como dados.
- **Ciclo de vida.** Quando o movimento é reduzido, exibe um quadro estático. A animação pausa em uma aba oculta ou fora da tela. Após `destroy`, a região fica vazia.
- **Tema.** O `<html>` do frame recebe `theme-dark` ou `theme-light` e o `color-scheme` correspondente. A região externa adota o tema do efeito. As folhas do Framework não são carregadas no frame. A página lê da região os tons da paleta (`--sf-<paleta>-<tom>`) e os envia ao frame para manter a mesma aparência.
- **Janelas.** Um efeito externo só pode ser desenhado atrás de um grupo de cartões se declarar `capabilities: ["windows"]`. O frame cobre o grupo e a camada é recortada pelas janelas, como em um efeito do catálogo.
- **Pares.** Se um efeito do catálogo indicar um par por URL, ele será carregado para o frame e não será executado na própria página. Um efeito externo não pode identificar seu par por um ID do catálogo fixado. O par não será carregado e será emitido `sf-effect-refused` com `pair-of-foreign-effect`.

Um frame de `srcdoc` herda a política de segurança de conteúdo da página além de aplicar a sua. Se a página definir `script-src`, inclua o hash do executor e `blob:` para que o executor e o efeito possam rodar:

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

Use a string `SF.Effects.SANDBOX_RUNNER_SHA256` da distribuição instalada. Confira o hash novamente ao atualizar o Framework.

Limites do isolamento:

- O frame pode navegar por conta própria para outro endereço. Se o documento mudar, o núcleo remove o frame e emite `sf-effect-error` com `phase: 'sandbox'`. Uma requisição desse tipo só pode levar dados recebidos pelo frame: configurações, dimensões, esquema e tons.
- O frame pode enviar mensagens à página com `parent.postMessage`. Ao escutar `message`, verifique `event.source` e `event.origin`.
- Se o navegador não executar frames isolados em processos separados, o frame poderá consumir tempo de CPU do processo da página.

Com `foreign: 'refuse'`, o efeito externo é rejeitado com `foreign-effect-needs-sandbox` e uma região que precise de um par externo é ocultada com `foreign-pair-needs-sandbox`. Nenhum endereço externo é solicitado. Qualquer valor diferente de `'sandbox'` implica rejeição, inclusive um erro de digitação. Consulte a política atual com `SF.Effects.foreignMode()`.

## Uso na marcação

Depois que a página carrega, o núcleo instala o efeito na região com `data-sf-effect` e o remove quando ela sai da página. O núcleo decide se observará regiões adicionadas depois apenas na primeira leitura: a observação é ativada se `SF_BOOT_CONFIG.effects.catalogue` já estiver configurado ou se a página já contiver uma região com efeito. Definir o catálogo depois da carga não ativa essa observação. Para adicionar regiões dinamicamente, configure o catálogo antes de `core.js` ou use `placeEffect`. Um identificador sem catálogo gera `no-catalogue`.

| Atributo | Onde | Função |
|:---|:---|:---|
| `data-sf-effect` | Região | Identificador no catálogo ou URL de `effect.json`. Uma URL de fora do catálogo aponta para um [efeito externo](#efeitos-externos-em-um-frame-isolado) |
| `data-sf-effect-settings` | Região | Configurações em um objeto JSON. Com JSON inválido, aplica os valores padrão e registra um aviso no console |
| `data-sf-effect-theme` | Região | [Modo de tema](#modo-de-tema): `auto` (padrão), `dark` ou `light` |
| `data-sf-effect-windows` | Grupo | Efeito para o [modo de janelas](#modo-de-janelas), em vez de `data-sf-effect` |
| `data-sf-effect-window` | Cartão do grupo | Marca o cartão como janela pela qual a cena aparece |

O núcleo insere a camada `[data-sf-effect-layer]` como o primeiro filho da região. Uma região com posicionamento estático recebe `position: relative`, e todas recebem `isolation: isolate` para manter a camada sob o conteúdo. Os atributos a seguir indicam o estado:

| Atributo | Valores |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | Motivo da ocultação ou rejeição, presente apenas nos estados `hidden` e `refused` |

:::example {id="guide/background-effects/declarative" label="Efeito do catálogo na marcação"}
:::

### Modo de tema

O modo de tema é configurado por região: `auto` acompanha a página, `dark` mantém o tema escuro, e `light`, o claro. A escolha segue esta ordem:

1. O próprio efeito, se aceitar o esquema solicitado.
2. Seu par, se aceitar o esquema solicitado.
3. Em `auto`, um efeito de esquema único mantém seu esquema: um efeito escuro continua escuro em uma página clara, e um claro continua claro em uma página escura. A região recebe a classe correspondente.
4. Se o modo fixo não tiver suporte nem no efeito nem no par, o efeito fica oculto. A região recebe a classe do tema solicitado e mostra sua superfície normal.

Em `auto`, a região acompanha a classe de tema de `<html>`, o evento `sf-theme-change` e `prefers-color-scheme`. O mesmo efeito alterna o esquema por `update` sem remontagem. O editor só oferece modos fixos que o efeito ou o par pode desenhar (`allowedModes`).

| Motivo da ocultação | Quando ocorre |
|:---|:---|
| `mode-not-drawable` | Nem o efeito nem o par conseguem desenhar no modo fixo solicitado |
| `foreign-pair-needs-sandbox` | É necessário um par externo, mas efeitos externos estão desativados (`foreign: 'refuse'`) ou o módulo do par não foi fornecido por `loadEffect` |
| `pair-refused` | A carga do par foi recusada |
| `pair-not-loaded` | O par necessário não foi fornecido, seu manifesto é inválido ou pertence a outro efeito |
| `pair-without-windows` | O modo de janelas precisa de um par que não declara `windows` |
| `unknown-theme-mode` | O modo não é `auto`, `dark` nem `light` |

:::example {id="guide/background-effects/theme-modes" label="Modos dark e light e ocultação do efeito"}
:::

### Modo de janelas

No modo de janelas, o efeito é desenhado uma única vez em uma camada do tamanho do grupo. Somente os cartões marcados como janelas deixam a cena aparecer, dando continuidade ao desenho entre os cartões. O núcleo recalcula a máscara ao redimensionar ou rolar, e quando cartões são adicionados, removidos ou marcados. As janelas usam o tema do efeito e não desenham fundo próprio. Os demais cartões mantêm o tema da página. O modo exige `capabilities: ["windows"]`. Outros efeitos recebem o estado `refused` com o motivo `windows-not-declared`.

:::example {id="guide/background-effects/windows" label="Uma cena através de dois cartões"}
:::

## Uso em um script

`SF.Effects` fica disponível logo após a execução de `core.js`:

| Membro | Função |
|:---|:---|
| `checkEffectManifest(manifest)` | Valida o manifesto e retorna a lista de problemas. Se estiver vazia, o manifesto é válido |
| `checkSetting(setting, value)` | Valida um valor e retorna `{ok, value}` |
| `effectSettings(manifest, stored)` | Converte os valores salvos em configurações. Para cada chave legível do manifesto, usa o valor salvo válido ou o padrão. Configurações com condição falsa são ignoradas. Retorna `{settings, invalid}`, com as chaves dos valores descartados em `invalid` |
| `effectSchemes(manifest)` | Lista os esquemas do efeito. Sem `schemes`, retorna `['dark', 'light']` |
| `pairIsForeign(manifest)` | Retorna `true` se o par for indicado por URL em vez de identificador do catálogo |
| `pageScheme(document?)` | Retorna `'dark'` ou `'light'` conforme a classe de tema de `<html>` ou, na ausência da classe, a preferência do sistema |
| `allowedModes(manifest, {pair?, foreign?})` | Modos disponíveis no editor: sempre `'auto'` e apenas os modos fixos que o efeito ou o par aceitam. `pair` é o manifesto do par, se conhecido. Um par externo só conta se puder ser executado no frame; com `foreign: 'refuse'` é ignorado |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | Decide o que desenhar: `{effect: 'self' \| 'pair', scheme}` (com `pair` quando houver par e `sandboxed: true` se ele for identificado por URL) ou `{hidden: true, reason}` |
| `mountEffect(host, options)` | Monta um módulo já carregado. Com `themeMode` também gerencia o modo de tema da região |
| `mountWindows(group, options)` | Monta um módulo já carregado no modo de janelas |
| `loadEffect(reference, {catalogue?, foreign?})` | Carrega e verifica a integridade de um efeito do catálogo ou carrega um efeito externo para o frame isolado |
| `placeEffect(element, options)` | Carrega o efeito e o coloca na região ou atrás das janelas do grupo |
| `foreignMode(value?)` | Retorna `'sandbox'` ou `'refuse'`, a política para efeitos externos. Sem argumento, lê `SF_BOOT_CONFIG.effects.foreign` |
| `SANDBOX_RUNNER_SHA256` | Hash SHA-256 em base64 do executor do frame, para a diretiva `script-src` da página |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}`: campos de formato usados ao criar o `effect.json` |
| `EFFECT_SCHEMA` | Etiqueta anterior `simai.effect.v1`, aceita até 2026-12-01. Use `EFFECT_FORMAT` |

### `loadEffect` e `placeEffect`

`loadEffect(reference, {catalogue, foreign})` aceita um identificador de efeito ou a URL de seu `effect.json`. Por padrão, `catalogue` e `foreign` vêm de `SF_BOOT_CONFIG.effects.catalogue` e `SF_BOOT_CONFIG.effects.foreign`. A Promise retorna `{id, url, manifest, module, styles, sandboxed}`. Para efeitos do catálogo, `sandboxed` é `false`. Para externos, é `true` e o módulo só executa no frame. Se a carga for recusada, o erro informa `reason`:

| `reason` | Motivo |
|:---|:---|
| `integrity` | O hash do arquivo não corresponde ao índice. `detail.file` identifica o arquivo |
| `foreign-effect-needs-sandbox` | A URL está fora do catálogo fixado e os efeitos externos foram desativados (`foreign: 'refuse'`) |
| `invalid-reference` | O endereço externo não usa `https` nem tem a origem da página, ou não termina em `/effect.json` |
| `no-catalogue` | O catálogo não foi configurado |
| `not-in-catalogue` | O efeito não consta no índice |
| `file-not-in-index` | O arquivo não consta na entrada do efeito no índice |
| `invalid-index` | O índice é ilegível ou tem formato incorreto |
| `invalid-manifest` | O manifesto não passou na validação |
| `manifest-mismatch` | O `id` do manifesto não corresponde à entrada do índice |
| `fetch-failed` | Não foi possível carregar o arquivo |
| `module-failed` | O módulo não executou ou não exporta `mount` |
| `no-integrity-check` | `crypto.subtle` está indisponível porque a página não usa um contexto seguro |
| `no-effect` | A referência ao efeito está vazia |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})` carrega o efeito e seu par e os coloca em uma camada sob o conteúdo da região. Os identificadores do catálogo passam pela verificação de integridade; as URLs externas são carregadas para o frame. Com `windows` (um seletor ou `true`), o efeito aparece atrás das janelas do grupo. O retorno é um objeto com `sandboxed`, ou `null` em caso de recusa. Nesse caso, a região recebe `data-sf-effect-state="refused"` e `data-sf-effect-reason` com o motivo de `loadEffect`. Um efeito sem `capabilities: ["windows"]` é recusado no modo de janelas com `windows-not-declared`.

Se não for possível carregar o par, o núcleo emite `sf-effect-refused` com o motivo da carga, `pair-of-foreign-effect` se o efeito externo usar um identificador de catálogo para seu par, ou `pair-failed` se a falha não indicar motivo. O efeito principal ainda é colocado na região. Se o modo de tema precisar do par, a região será ocultada pelo motivo correspondente na tabela [Modo de tema](#modo-de-tema).

:::example {id="guide/background-effects/catalogue" label="loadEffect e placeEffect com verificação do índice"}
:::

### `mountEffect` e `mountWindows`

`mountEffect` e `mountWindows` montam um módulo que o próprio produto já carregou e verificou, como um efeito integrado.

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| Variante de `mountEffect` | Comportamento |
|:---|:---|
| Sem `themeMode` | Desenha com `scheme` ou, se o esquema não for aceito, com o padrão do efeito. `update(settings, {scheme})` altera configurações e esquema |
| Com `themeMode` | O modo de tema escolhe o esquema e o efeito. `pair` é o par já carregado do catálogo como `{manifest, module}`. `area` é o elemento que recebe a classe de tema (por padrão, `host`). `update(settings, {themeMode})` muda configurações e modo |

Além de `update`, `pause`, `resume` e `destroy`, o objeto expõe `effect` (`'self'`, `'pair'` ou `null` quando oculto), `resolution` (resultado de `resolveTheme`), `scheme` (esquema desenhado ou `null`) e `themeMode`. `sandboxed` é `true` enquanto o efeito estiver no frame. Após `destroy`, a região recupera suas classes originais. `mountEffect` executa o módulo fornecido na página. Para executar código externo em um frame, use `loadEffect` ou `placeEffect`. Um par por URL só funciona em um frame e deve ser fornecido como retornado por `loadEffect(url)`. Se for fornecido de outra forma, o módulo não será executado e a região ficará oculta com `foreign-pair-needs-sandbox`.

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})` desenha atrás das janelas do grupo. `windows` é o seletor, por padrão `[data-sf-effect-window]`, e `themeMode` é `auto` por padrão. Chame `refresh()` para recalcular a máscara quando as janelas mudarem por outro mecanismo, por exemplo uma classe de um seletor próprio. `mountWindows` lança `TypeError` se o efeito não declarar `capabilities: ["windows"]`.

`mountEffect` lança `TypeError` se o manifesto for inválido ou o módulo não exportar `mount`. Em cada montagem, o núcleo:

- Define `aria-hidden="true"`, `pointer-events: none` e `data-sf-effect` com o nome do efeito no elemento de desenho (`host` ou a camada de `placeEffect` e do modo declarativo). Assim, o leitor de tela ignora o fundo, que não interfere no ponteiro.
- Fornece as configurações por `effectSettings`, usando o valor padrão quando o valor está ausente ou é inválido.
- Chama `pause()` enquanto a aba estiver oculta ou a região estiver fora da tela e `resume()` quando ela voltar a ficar visível.
- Remonta o efeito quando o usuário ativa ou desativa a redução de movimento, para exibir o quadro estático imediatamente.
- Após `destroy()`, limpa o elemento e remove seus ouvintes. Os métodos podem ser chamados várias vezes e em qualquer ordem.

### Eventos

| Evento | Quando ocorre | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | A carga foi recusada ou a região foi ocultada por causa de um par externo ou recusado. Propaga-se a partir da região e gera um aviso no console | `{effect, reason, …}` |
| `sf-effect-error` | Ocorreu um erro em `update`, `pause`, `resume` ou `destroy`, ou a montagem declarativa falhou (`phase: 'mount'`). O evento se propaga | `{effect, phase, message}` e, para um efeito no frame, `sandboxed: true` |

No frame, `phase` é `module` se o módulo não carregar ou não exportar `mount`. Se um método lançar um erro, a fase será `mount` ou o nome do método. Será `sandbox` se o frame navegar para outro endereço e for removido pelo núcleo.

O produto trata os erros de montagem e mostra seu efeito padrão. Se o produto não distribui nem verifica um efeito por conta própria, o núcleo só o executa em um [frame isolado](#efeitos-externos-em-um-frame-isolado).

## Conjunto de testes

Antes de listar um efeito, o produto executa `scripts/effect-kit.mjs` da revisão correspondente do Framework (`simai/ui-source`). O script requer Node.js, Playwright e Chromium instalado. Informe a pasta do efeito (`effect.json` e arquivos nele indicados) e a raiz do Framework gerada por `sf-build framework --out` (consulte [Montar o pacote com `sf-build`](/pt-br/guide/introduction/structure/#compilar-um-pacote-com-sf-build)). O script lê `core/core/js/core.js` nessa raiz. Também é possível usar uma pasta em que `core/core` corresponda a `distr/core` do pacote `ui` da mesma versão.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

O script mostra o resultado de cada teste (`ok` ou `FAIL` e detalhes) e termina com código 1 se pelo menos um falhar. Todos os efeitos passam por estes onze testes:

| Teste | O que verifica |
|:---|:---|
| `manifest` | O manifesto passa em `checkEffectManifest`. Caso contrário, os testes seguintes não são executados |
| `defaults` | Cada valor padrão é válido |
| `mounts` | `mount()` retorna `update`, `pause`, `resume` e `destroy` e desenha na região |
| `no-network` | O efeito não solicita recursos além de seus próprios arquivos |
| `still-motion` | Com redução de movimento, desenha um quadro e para de solicitar outros |
| `hidden-tab` | Não solicita quadros na aba oculta |
| `pixel-ratio` | As dimensões do `canvas` não superam o dobro das dimensões da região |
| `update` | Chamar `update()` com novas configurações mantém os nós da região, sem remontagem |
| `cleanup` | A região fica vazia após `destroy()` e não há solicitações de quadros |
| `remount` | O efeito pode ser montado novamente após `destroy()` |
| `accessibility` | A região não entra na árvore de acessibilidade nem recebe o ponteiro |

Os demais testes dependem do que o manifesto declara:

| Teste | O que verifica |
|:---|:---|
| `scheme-<esquema>` | Em cada esquema declarado, todos os quadros capturados em `.theme-<esquema>` têm a luminosidade esperada: a luminância relativa média é inferior a 0,18 no escuro e pelo menos 0,18 no claro |
| `contrast-<esquema>` | No pior de cinco quadros com as configurações padrão, `--sf-on-surface` alcança pelo menos 4.5:1, e `--sf-on-surface-variant`, pelo menos 3:1 em relação a 95% dos pixels |
| `scheme-switch` | Um efeito com dois esquemas muda a luminosidade do quadro por `update(settings, {scheme})` sem remontagem |
| `windows` | O efeito com `windows` é desenhado uma vez atrás de três janelas com máscara. Nada aparece fora delas, a cena cobre o grupo e isso se mantém ao reduzi-lo |
| `pair` | O par por URL está marcado para execução exclusiva em frame isolado e não roda na página. O par por identificador é encontrado no catálogo e verificado com o índice |

A opção `--sandbox` também testa o efeito como externo:

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| Teste | O que verifica |
|:---|:---|
| `sandbox` | O efeito carregado pela URL de `effect.json` roda em um frame isolado (`sandboxed`), monta sem erro, desenha na região e a deixa vazia após `destroy()` |

Os exemplos de referência acompanham o código. `tests/fixtures/effect-sample` passa em todos os testes e `tests/fixtures/effect-schemes` demonstra dois esquemas e o modo de janelas. `tests/fixtures/effect-bad` acessa a rede, anima com redução de movimento e com a aba oculta e continua solicitando quadros após `destroy`. Por isso, falha em `no-network`, `still-motion`, `hidden-tab` e `cleanup`.

## Requisitos do padrão

O padrão `simai.effect` 1.5.0 estabelece vinte requisitos obrigatórios.

| Requisito | Descrição |
|:---|:---|
| `manifest-describes-everything` | O manifesto descreve nome, versão, rótulo, módulo, estilos, prévia, regiões, esquemas, par, capacidades, configurações e necessidades. O produto lista e configura o efeito sem executar seu código e monta o formulário com sua própria visualização de registros |
| `settings-are-typed-and-bounded` | Cada configuração tem chave, tipo, rótulo e valor padrão válido. Números declaram limites, strings declaram comprimento, seleções declaram opções e arquivos declaram tipos aceitos. `when` indica outra configuração e valores válidos para ela, sem ciclos |
| `values-checked-before-use` | Os valores são verificados antes de salvar e de entregar ao efeito. Valores ausentes ou inválidos são substituídos pelo padrão. Uma configuração com condição falsa não é lida |
| `one-module-one-mount` | O módulo exporta `mount(host, settings, context)` e retorna `update`, `pause`, `resume` e `destroy`. Novas configurações e esquemas passam por `update(settings, context)` sem remontagem |
| `draws-in-its-host-only` | O efeito só desenha em sua região, com densidade de pixels de até dois, sem afetar o restante da página |
| `no-network` | Não faz requisições de rede. Usa somente seus próprios arquivos e os arquivos do site indicados nas configurações |
| `reduced-motion-still` | A redução de movimento exibe imediatamente um único quadro estático |
| `hidden-tab-idle` | Na aba oculta, o efeito não desenha nem solicita quadros |
| `not-in-the-way` | A região fica sob os controles, fora da árvore de acessibilidade e sem receber o ponteiro. Um efeito na própria página com `interactive: true` recebe o ponteiro onde não há conteúdo sobreposto, sem receber foco nem entrar na ordem de Tab. Um efeito externo no frame nunca recebe o ponteiro. Um clique secundário no fundo pode abrir um menu com nome, versão, autor, link e pausa |
| `clean-destroy` | Após `destroy`, não restam nós, quadros, observadores nem ouvintes, e o efeito pode ser montado novamente |
| `schemes-and-pair-declared` | O efeito declara seus esquemas com o padrão em primeiro lugar, cada um desenhado para seu fundo. Sem declaração, aceita ambos. Um efeito de esquema único pode indicar um par para o outro esquema |
| `theme-follows-the-placement` | Os modos da região são `auto`, `dark` e `light`. A seleção segue a ordem: efeito, par, efeito escuro em página clara e, por fim, superfície normal. O editor só oferece os modos que podem ser desenhados |
| `area-takes-the-drawn-theme` | A região recebe a classe do tema desenhado. Nas configurações padrão, o texto principal atinge contraste de 4.5:1 e o secundário de 3:1, somente em tamanho grande |
| `drawn-with-palette-tones` | Usa tons da paleta escolhidos para cada esquema, sem depender dos papéis do tema para desenhar |
| `windows-are-mask-safe` | Com `windows`, desenha uma cena contínua atrás do grupo de cartões, sem depender do que a máscara esconde. Só as janelas recebem o tema do efeito |
| `failure-falls-back` | Em caso de falha na montagem ou na execução, o produto substitui o efeito pelo padrão e informa o erro por `sf-effect-error` |
| `foreign-effects-sandboxed` | Um efeito externo só roda em um frame sem `allow-same-origin`, com política de conteúdo restritiva, e recebe as configurações por mensagem |
| `pair-under-the-same-trust` | O par segue as mesmas regras de confiança: o identificador é verificado com o índice e uma URL externa só pode rodar em um frame isolado. Sem isolamento, ela é recusada |
| `installed-effects-checked` | A instalação exige verificar os arquivos permitidos, o tamanho, o manifesto e o hash de cada arquivo. O efeito fica desativado até que alguém o ative |
| `kit-before-listing` | Antes de listar o efeito, o produto executa os testes, incluindo esquemas, contraste, mudança de esquema, modo de janelas e confiança no par |

Para movimento e isolamento de falhas, o padrão segue as [regras de interação dos componentes](/pt-br/guide/standards/interaction-rules/). Os requisitos são revisados manualmente, e o conjunto de testes verifica o que é possível medir no navegador.

## Veja também

- [Mapa de padrões](/pt-br/guide/standards/map/): relação com os outros padrões e cópias legíveis por máquina.
- [Regras de interação dos componentes](/pt-br/guide/standards/interaction-rules/): redução de movimento e isolamento de falhas.
- [Temas](/pt-br/guide/colour/themes/): classes `theme-dark` e `theme-light` e uma região com tema diferente.
- [Primitivas de cor e paletas](/pt-br/guide/colour/palettes/): tons usados para desenhar o efeito.
- [Movimento](/pt-br/guide/size-and-type/motion/): preferência de redução de movimento do sistema.
- [Montar o pacote com `sf-build`](/pt-br/guide/introduction/structure/#compilar-um-pacote-com-sf-build): como preparar o Framework para o conjunto de testes.
