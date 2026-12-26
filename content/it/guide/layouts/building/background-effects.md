---
title: "Effetti di sfondo"
description: "Aggiungi uno sfondo animato a un’area della pagina. Definisci il manifest, le impostazioni e gli schemi di colori dell’effetto, caricalo da un catalogo verificato e provalo prima di inserirlo nel catalogo."
---

# Effetti di sfondo

Un **effetto di sfondo** disegna una scena animata in una singola area della pagina. Può occupare la metà illustrata di una schermata di accesso, fare da sfondo a una sezione o estendersi su più schede che fungono da finestre sulla stessa scena. Ogni effetto consiste in un manifest `effect.json` e un modulo JavaScript. Il prodotto può usare il manifest per elencare e descrivere l’effetto e generare il modulo delle impostazioni prima di eseguirne il codice. Le regole sono definite da [standard `simai.effect` 1.5.0](#requisiti-dello-standard). SIMAI Framework fornisce lo schema del manifest, l’API `SF.Effects` in Core e un kit di test. Il [catalogo di effetti](#catalogo-degli-effetti) offre effetti pronti all’uso. Il prodotto gestisce installazione, attivazione e salvataggio delle impostazioni.

## Manifest

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"it": "Punti", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"it": "Numero di punti"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"it": "Velocità"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"it": "Forma"}, "default": "round",
      "options": [{"value": "round", "label": {"it": "Cerchio"}}, {"value": "square", "label": {"it": "Quadrato"}}]}
  ],
  "needs": {"network": false}
}
```

| Campo | Obbligatorio | Significato |
|:---|:---|:---|
| `schema` | Sì | Utilizzare `simai.effect` con `"schema_version": 1`. Lo schema accetta anche `simai.effect.v1`, che non ha bisogno di `schema_version` separato. |
| `schema_version` | Con `simai.effect` | `1` |
| `id` | Sì | Una lettera latina in minuscolo seguita da 1–40 lettere in minuscolo, cifre o trattini |
| `version` | Sì | Versione effetto in formato `<major>.<minor>.<patch>` |
| `label` | Sì | Etichetta localizzata, ad esempio `{"ru": "…", "en": "…"}`, fino a 200 caratteri |
| `author` | No | Nome autore, fino a 200 caratteri |
| `homepage` | No | URL HTTP o HTTPS dove l'autore presenta l'effetto, senza credenziali incorporate |
| `interactive` | No | Imposta `true` per consentire agli elementi dell’effetto di ricevere eventi di passaggio del puntatore, pressione, rotella e tocco dove il contenuto non li copre. Se il campo è omesso o vale `false`, l’effetto ignora gli eventi del puntatore. |
| `entry` | Sì | Un file di moduli `.js` o `.mjs` accanto al manifesto |
| `styles` | No | Fino a otto file `.css` accanto al manifesto |
| `preview` | No | Immagine del catalogo in formato `.png`, `.jpg`, `.jpeg` o `.webp` che mostra lo schema principale |
| `surfaces` | Sì | Regioni di pagina per le quali l'effetto può essere selezionato, come `sign-in` |
| `schemes` | No | Schemi che l’effetto può disegnare (`dark`, `light` o entrambi). Il primo è lo **schema principale**. Se il campo viene omesso, sono supportati entrambi. |
| `pair` | No | Un effetto che ha lo stesso scopo nell'altro schema. Vedi [Effetto accoppiato](#effetto-accoppiato). |
| `capabilities` | No | `["windows"]` abilita [modalità finestra](#modalità-finestra). |
| `settings` | Sì | Fino a 40 impostazioni. Un array vuoto è valido. |
| `needs` | Sì | Esattamente `{"network": false}`. L'effetto non rende richieste di rete. |

Lo schema ammette solo i campi elencati. La versione 1.3.0 dello schema del manifest si trova in `distr/core/contracts/effect.v1.schema.json` nella distribuzione `ui`. Accetta anche manifest privi di `schemes`, `pair` e `capabilities`.

### Effetto accoppiato

Un effetto monoschema può utilizzare `pair` per nominare un effetto che serve lo stesso scopo nell'altro schema. La coppia è soggetta alla stessa verifica dell'effetto stesso:

- Se l’abbinamento indica un ID del catalogo, Core cerca l’effetto nello stesso catalogo e ne verifica l’impronta SHA-256 rispetto all’indice prima di eseguirlo.
- Un URL `https://…/effect.json` esterno al catalogo fissato identifica un effetto esterno, che può essere eseguito solo in un [frame isolato](#effetti-esterni-in-un-frame-isolato). Quando gli effetti esterni sono disabilitati (`foreign: 'refuse'`), l’area che richiede l’effetto abbinato rimane nascosta con il motivo `foreign-pair-needs-sandbox` ed emette `sf-effect-refused`.

Un effetto di fiducia non può portare una coppia non di fiducia nel contesto di esecuzione della pagina.

## Impostazioni

Ogni impostazione dichiara una `key` (una lettera latina seguita da fino a 40 lettere o cifre), una `type`, una `label`, e una `default` che supera la propria convalida dell'impostazione. I campi opzionali includono `hint`, `unit`, e `step`.

| `type` | Valore | Requisiti aggiuntivi |
|:---|:---|:---|
| `choice` | Un valore da `options` | `options` elenca le voci `{value, label}`. |
| `integer` | Numero intero compreso nell’intervallo | `min` e `max` |
| `number` | Numero entro un intervallo | `min` e `max` |
| `boolean` | Vero o falso | — |
| `string` | Stringa su una sola riga | `max` specifica la lunghezza massima. |
| `text` | Testo multilinea | `max` specifica la lunghezza massima. |
| `color` | Un colore `#rgb`, `#rrggbb` o `#rrggbbaa` | — |
| `file` | Valore vuoto o URL o ID di un file di sito già convalidato dal prodotto | Opzionale `accept` specifica i tipi di file come `image/webp`. |

I valori fuori intervallo non superano la validazione. I valori salvati vengono convertiti solo nei casi inequivocabili, per esempio una stringa numerica per un numero oppure `"1"`, `"0"`, `"true"` e `"false"` per un booleano. Il prodotto genera il modulo da `settings` con la propria vista dei record, così una sola implementazione del modulo serve tutti gli effetti.

### Impostazioni condizionali

A partire da `simai.effect` 1.3, è possibile visualizzare e leggere un'impostazione solo quando un'altra impostazione nello stesso effetto ha uno dei valori specificati:

```json
{"key": "trail", "type": "boolean", "label": {"it": "Scia"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"it": "Lunghezza della scia"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` indica un’altra impostazione. `when.is` elenca uno o più valori validi per quell’impostazione. Per `choice` ciascun valore deve corrispondere a una delle opzioni. Le condizioni possono formare catene, ma non cicli. `checkEffectManifest` e il kit di test rifiutano le condizioni non valide.
- Mentre la condizione è falsa, `effectSettings` omette la chiave. Salta sia il valore memorizzato che il valore predefinito, e lascia la chiave fuori da `invalid`. Né `mount` né `update` riceve l'impostazione.
- Il modulo mostra i tasti restituiti da `effectSettings` per i suoi valori correnti. Ricalcolali ogni volta che un valore cambia. Conservare il valore memorizzato di un'impostazione nascosta in modo che diventi nuovamente disponibile quando la condizione è soddisfatta.

## Schemi, colore e contrasto

Progetta ciascuno schema per il relativo sfondo, scuro per una superficie scura e chiaro per una superficie chiara. Non basta invertire l’immagine dell’altro schema. L’area riceve la classe dello schema effettivamente disegnato (`theme-dark` o `theme-light`), indipendentemente dal tema della pagina. Il testo e i controlli sovrapposti usano così i ruoli dello schema. Core applica anche `sf-effect-area`, che imposta `color: var(--sf-on-surface)`. Il testo su un effetto scuro rimane chiaro anche su una pagina chiara. Le utilità di colore applicate direttamente all’area hanno la precedenza. Imposta uno sfondo sull’area stessa, per esempio `bg-surface`, da mostrare durante il caricamento o quando l’effetto è nascosto. Vedi [Una regione con un tema diverso](/it/guide/colour/themes/#una-sezione-con-un-tema-diverso).

Disegna con i **toni della tavolozza**, per esempio `--sf-primary-40` e `--sf-neutral-98`, secondo il modello `--sf-<palette>-<tone>`. I toni riflettono i colori del progetto e mantengono il proprio valore tra i temi. Scegli esplicitamente i toni di ciascuno schema. Ruoli come `--sf-surface` e `--sf-on-surface` cambiano con il tema dell’area e possono essere assenti nelle pagine prive dei fogli di stile del framework. Leggi i toni tramite un elemento temporaneo di prova, in modo che il browser risolva le espressioni annidate `var()` e `light-dark()`. Prevedi colori di riserva per le pagine senza fogli di stile e rileggi i toni quando cambia il tema o cambiano i colori del progetto. Vedi [Primitive di colore e tavolozze](/it/guide/colour/palettes/).

Con le impostazioni predefinite il testo sovrapposto al fotogramma più luminoso deve rispettare questi rapporti di contrasto.

| Testo | Ruolo | Contrasto minimo |
|:---|:---|:---|
| Primario | `--sf-on-surface` | 4.5:1 |
| Secondario | `--sf-on-surface-variant` | 3:1 |

Usa il testo secondario sopra l’effetto soltanto a dimensioni grandi, almeno 24 px o 18,66 px in grassetto, per rispettare la soglia WCAG di 3:1. Per testi più piccoli usa il ruolo principale. Il contrasto è garantito con i valori predefiniti. Se aumenti un valore, verifica il contrasto risultante.

Le impostazioni predefinite devono produrre risultati ripetibili. Usa un seme pseudocasuale fisso oppure ricavalo dalle impostazioni. Con `Math.random` senza un seme fisso i risultati dei test di contrasto e di schema variano da un’esecuzione all’altra.

## Modulo dell’effetto

Esporta una funzione, `mount(host, settings, context)`. Restituisce un oggetto con i metodi `update(settings, context)`, `pause()`, `resume()`, e `destroy()`. Il contesto contiene:

| Campo | Significato |
|:---|:---|
| `reducedMotion` | Indica se l'utente ha richiesto un movimento ridotto |
| `locale` | Lingua della pagina |
| `scheme` | Schema attualmente in fase di elaborazione: `dark` o `light` |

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
  const paint = () => { /* disegna un fotogramma usando values, i toni di scheme e la densità ratio */ };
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

Disegna solo all’interno di `host`. Inserisci lì il tuo `canvas` o `video` e lascia intatto il resto della pagina. Limita il rapporto dei pixel a 2. Con `reducedMotion` disegna un solo fotogramma statico e interrompi le richieste. Ricevi le nuove impostazioni e i cambi di schema tramite `update(settings, context)` senza rimontare l’effetto. Su `destroy` rimuovi i nodi, annulla le richieste di fotogrammi e rilascia osservatori e listener.

## Catalogo degli effetti

Il [catalogo ufficiale di effetti](https://effects.simai.io/) mostra gli effetti, i relativi schemi e le impostazioni. I file sorgente e il catalogo si trovano in `simai/ui-effects`. Fissa l’URL del catalogo a un commit. Gli esempi usano il commit `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e`, i cui effetti sono privi di abbinamenti.

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| Schemi supportati | Effetti |
|:---|:---|
| Entrambi | Lo schema predefinito di `constellation-net`, `hex-conduits` e `glyph-tide` è scuro. Quello di `contour-map` e `halftone-tide` è chiaro. |
| Solo scuro | `aurora-curtain`, `comet-flow`, `nebula-mesh`, `neon-horizon`, `abyss-caustics`, `rain-glass`, `liquid-chrome` |
| Solo chiaro | `mist-gradient`, `daylight-caustics`, `leaf-shadows`, `paper-facets`, `paper-hills` |

Tutti i 17 dichiarano `capabilities: ["windows"]`. Configura il catalogo prima di caricare `core.js`:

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

| Chiave di `SF_BOOT_CONFIG.effects` | Obbligatorio | Scopo |
|:---|:---|:---|
| `catalogue` | Sì | URL del catalogo fissato a un commit |
| `index` | No | Percorso indice relativo all'URL del catalogo. Predefinito a `catalogue/index.json`. |
| `indexSha256` | No | SHA-256 digestivo utilizzato per verificare l'indice stesso |
| `foreign` | No | Politica per gli effetti esterni. Utilizzare `sandbox` (default) per eseguire in un [frame isolato](#effetti-esterni-in-un-frame-isolato) o `refuse` per rifiutarli. |

Core recupera ogni file dell’effetto una sola volta, ossia `effect.json`, il modulo e i file elencati in `styles`. Prima di eseguire codice, confronta l’impronta SHA-256 di ciascun file con `effects[].files[].sha256` nell’indice del catalogo. Il modulo viene eseguito dai byte verificati senza un secondo download. La verifica richiede `crypto.subtle` in un contesto sicuro (HTTPS o `localhost`). Core esegue gli effetti esterni al catalogo fissato solo in un [frame isolato](#effetti-esterni-in-un-frame-isolato).

## Effetti esterni in un frame isolato

Un effetto esterno al catalogo fissato, compreso un abbinamento indicato tramite l’URL di un manifest esterno, viene eseguito in un frame separato. Core crea il frame nel modo seguente.

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // valore predefinito; 'refuse' rifiuta gli effetti esterni
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- **Confine di attendibilità.** In assenza di un indice di riferimento per la verifica, il frame isola l’effetto. La pagina recupera il manifest e i relativi file una sola volta, omettendo i cookie e l’URL di provenienza. Valida il manifest con `checkEffectManifest`. Il codice del modulo viene eseguito solo nel frame. Il server dell’effetto deve supportare CORS e la direttiva `connect-src` della pagina deve consentire la richiesta. Usa HTTPS oppure un URL della stessa origine che termini con `/effect.json`. Un URL non valido produce `invalid-reference`.
- **Permessi del frame.** `<iframe sandbox="allow-scripts">` occupa l’area dell’effetto. Senza `allow-same-origin` ha un’origine opaca e non può accedere al documento, ai cookie o all’archivio della pagina. Non dispone dei permessi `allow-top-navigation`, `allow-popups`, `allow-forms` o `allow-modals`. La navigazione al livello principale genera un’eccezione, `window.open` restituisce `null` e le finestre di dialogo e i moduli sono disabilitati. Il frame resta fuori dall’albero di accessibilità e ignora gli eventi del puntatore.
- **Criteri per i contenuti.** Il frame consente lo script di esecuzione di Core verificato tramite hash, il modulo dell’effetto da `blob:`, gli stili in linea e immagini, audio e caratteri da `data:` e `blob:`. I criteri bloccano richieste di rete, worker, frame annidati e immagini, script e stili esterni (`connect-src 'none'`, `default-src 'none'`).
- **Messaggi.** La pagina passa al frame una sola porta `MessagePort`. Il messaggio `mount` contiene il testo del modulo, gli stili, le impostazioni validate da `effectSettings`, il contesto, le dimensioni e i toni della tavolozza. Sulla stessa porta viaggiano `update`, `size`, `pause`, `resume` e `destroy`. Il frame risponde esclusivamente con `mounted` e `error`, che la pagina tratta come dati.
- **Ciclo di vita.** Valgono le stesse regole della pagina. Disegna un fotogramma statico quando è preferito il movimento ridotto, metti in pausa l’effetto quando la scheda è nascosta o l’area non è visibile e lascia vuota l’area dopo `destroy`.
- **Tema.** L’elemento `<html>` del frame riceve `theme-dark` o `theme-light` e il relativo `color-scheme`. All’area esterna viene assegnato il tema effettivamente disegnato. La pagina legge i toni della tavolozza (`--sf-<palette>-<tone>`) dall’area e li passa al frame, così l’effetto può riprendere i colori della pagina senza accedere al suo documento.
- **Finestre.** Un effetto esterno può comparire dietro un gruppo di schede solo se dichiara `capabilities: ["windows"]`. Il frame copre il gruppo e il livello viene ritagliato in corrispondenza delle finestre, come per gli effetti del catalogo.
- **Abbinamenti.** Se l’abbinamento di un effetto del catalogo è indicato da un URL, viene caricato in un frame. Un effetto esterno non può risolvere l’ID di un effetto abbinato nel catalogo. Core salta l’abbinamento ed emette `sf-effect-refused` con `pair-of-foreign-effect`.

A un frame `srcdoc` si applicano sia la Content Security Policy della pagina sia quella del frame. Se la pagina imposta `script-src`, includi l’hash dello script di esecuzione e `blob:` per consentire l’esecuzione sia dello script sia dell’effetto.

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

Usa la stringa `SF.Effects.SANDBOX_RUNNER_SHA256` della versione in uso. Verifica nuovamente l’hash quando aggiorni il framework.

Il frame presenta i seguenti limiti.

- Un frame può navigare autonomamente verso un altro URL. Se cambia il documento del frame, Core rimuove il frame ed emette `sf-effect-error` con `phase: 'sandbox'`. Una richiesta di questo tipo può contenere informazioni fornite al frame, tra cui impostazioni, dimensioni, schema e toni della tavolozza.
- Un frame può inviare un messaggio alla pagina tramite `parent.postMessage`. I gestori di `message` presenti nella pagina devono controllare `event.source` e `event.origin`.
- Un frame può condividere il processo della pagina e consumarne il tempo di CPU, a meno che il browser non isoli i frame con sandbox in un processo separato.

Con `foreign: 'refuse'`, Core rifiuta gli effetti esterni con `foreign-effect-needs-sandbox` e nasconde le aree che richiedono un effetto abbinato esterno con `foreign-pair-needs-sandbox`. Non effettua richieste verso questi URL. Qualsiasi valore esplicito diverso da `'sandbox'` vieta gli effetti esterni, quindi un errore di digitazione mantiene la restrizione. Per leggere la modalità corrente usa `SF.Effects.foreignMode()`.

## Aggiungere un effetto nel markup

Dopo il caricamento della pagina, Core inserisce un effetto del catalogo in ogni area contrassegnata con `data-sf-effect`. Quando l’area viene rimossa dalla pagina, rimuove anche l’effetto. Durante la scansione iniziale Core decide se osservare le aree aggiunte successivamente. Attiva l’osservazione se `SF_BOOT_CONFIG.effects.catalogue` è già impostato o se la pagina contiene già un’area dedicata a un effetto. Per inserire aree in un secondo momento, configura il catalogo prima di `core.js` oppure usa `placeEffect`. Configurare il catalogo dopo il caricamento della pagina non avvia l’osservazione. La richiesta di un effetto per ID in assenza di un catalogo produce `no-catalogue`.

| Attributo | Elemento | Scopo |
|:---|:---|:---|
| `data-sf-effect` | Regione | ID di catalogo o URL `effect.json`. Un URL esterno al catalogo identifica un [effetto esterno](#effetti-esterni-in-un-frame-isolato). |
| `data-sf-effect-settings` | Regione | Impostazioni come oggetto JSON. Per JSON non valido, Core utilizza i valori predefiniti e registra un avviso. |
| `data-sf-effect-theme` | Regione | [Modalità tema](#modalità-tema): `auto` (predefinito), `dark` o `light` |
| `data-sf-effect-windows` | Gruppo | Effetto per [modalità finestra](#modalità-finestra). Uso al posto di `data-sf-effect`. |
| `data-sf-effect-window` | Scheda del gruppo | Segna la carta come una finestra sulla scena. |

Core inserisce `[data-sf-effect-layer]` come primo figlio dell’area. Assegna `position: relative` alle aree con posizionamento statico e `isolation: isolate` a tutte le aree degli effetti per mantenere il livello dietro i contenuti. Lo stato dell’effetto è esposto tramite i seguenti attributi.

| Attributo | Valori |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | Motivo per un effetto nascosto o rifiutato. Presente solo negli stati `hidden` e `refused`. |

:::example {id="guide/background-effects/declarative" label="Applicare un effetto del catalogo nel markup"}
:::

### Modalità tema

Impostare la modalità tematica di un posizionamento a `auto` per seguire la pagina, `dark` per richiedere scuro, o `light` per richiedere luce. Il Core risolve l'effetto in questo ordine:

1. Utilizzare l'effetto stesso se supporta lo schema richiesto.
2. Usa la sua coppia se la coppia supporta questo schema.
3. In modalità `auto`, un effetto monoschema mantiene il suo schema. Un effetto solo scuro rimane scuro su una pagina luminosa, e un effetto solo luce rimane scuro su una pagina scura. La regione prende la classe dello schema disegnato.
4. Se nessuno degli effetti supporta una modalità fissa, nascondere l'effetto. La regione prende la classe tematica richiesta e mostra la sua superficie ordinaria.

In modalità `auto`, l’effetto segue la classe del tema su `<html>`, l’evento `sf-theme-change` e `prefers-color-scheme`. Se lo stesso effetto può disegnare il nuovo schema, riceve `update` senza essere rimontato. Usa `allowedModes` per proporre solo le modalità fisse supportate dall’effetto o dal suo abbinamento.

| Motivo per cui l’effetto è nascosto | Condizione |
|:---|:---|
| `mode-not-drawable` | Né l’effetto né il suo abbinamento supportano la modalità fissa. |
| `foreign-pair-needs-sandbox` | La coppia richiesta utilizza un URL esterno, e gli effetti esterni sono disabilitati (`foreign: 'refuse'`) o il suo modulo è stato fornito fuori `loadEffect`. |
| `pair-refused` | Il caricamento della coppia è stato rifiutato. |
| `pair-not-loaded` | Il posizionamento ha bisogno di una coppia ma non ha ricevuto alcuno, un manifest non valido, o un altro manifesto di effetto. |
| `pair-without-windows` | La modalità finestra ha bisogno di una coppia che non dichiara `windows`. |
| `unknown-theme-mode` | La modalità non è `auto`, `dark` o `light`. |

:::example {id="guide/background-effects/theme-modes" label="Effetti chiari, scuri e nascosti"}
:::

### Modalità finestra

In modalità finestra una singola scena viene disegnata su un livello grande quanto il gruppo. La scena è visibile solo attraverso le schede contrassegnate e prosegue anche negli spazi che le separano. Core ricalcola la maschera delle finestre quando il gruppo cambia dimensioni o scorre e quando le schede vengono aggiunte, rimosse o contrassegnate come finestre. Solo le finestre ricevono il tema dell’effetto e non disegnano un proprio sfondo. Le altre schede conservano il tema della pagina. L’effetto deve dichiarare `capabilities: ["windows"]`. In caso contrario assume lo stato `refused` con il motivo `windows-not-declared`.

:::example {id="guide/background-effects/windows" label="Un’unica scena attraverso due schede"}
:::

## Aggiungi un effetto da JavaScript

`SF.Effects` è disponibile non appena `core.js` esegue:

| Membro | Comportamento |
|:---|:---|
| `checkEffectManifest(manifest)` | Convalida il manifest e restituisce un elenco di problemi. Un elenco vuoto indica il successo. |
| `checkSetting(setting, value)` | Convalida un valore e restituisce `{ok, value}`. |
| `effectSettings(manifest, stored)` | Risoluzione di ogni chiave manifesto attiva a un valore archiviato valido o al suo predefinito. Omette le impostazioni le cui condizioni sono false. Restituisce `{settings, invalid}`, dove `invalid` elenca le chiavi i cui valori sono stati scartati. |
| `effectSchemes(manifest)` | Restituisce gli schemi supportati. Il valore predefinito è `['dark', 'light']` quando `schemes` è assente. |
| `pairIsForeign(manifest)` | Restituisce `true` per una coppia basata su URL. |
| `pageScheme(document?)` | Restituisce `'dark'` o `'light'` dalla classe di tema su `<html>`, tornando alla preferenza del sistema. |
| `allowedModes(manifest, {pair?, foreign?})` | Restituisce `'auto'` e tutte le modalità fisse che l'effetto o la coppia può disegnare. Se noto, passare il manifest della coppia come `pair`. Le coppie esterne contano in modalità sandbox e sono esclusi da `foreign: 'refuse'`. |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | Restituisce `{effect: 'self' \| 'pair', scheme}` o `{hidden: true, reason}`. Quando si utilizza la coppia, il risultato include `pair` e, per una coppia basata su URL, `sandboxed: true`. |
| `mountEffect(host, options)` | Monta un modulo caricato. Passare `themeMode` crea un posizionamento che risolve il suo tema. |
| `mountWindows(group, options)` | Monta un modulo caricato in modalità finestra. |
| `loadEffect(reference, {catalogue?, foreign?})` | Carica un effetto catalogo con verifica dell'integrità o prepara un effetto esterno per un frame sandboxed. |
| `placeEffect(element, options)` | Carica e colloca un effetto all'interno di una regione o dietro le finestre di un gruppo. |
| `foreignMode(value?)` | Restituisce `'sandbox'` o `'refuse'`. Senza un argomento, legge `SF_BOOT_CONFIG.effects.foreign`. |
| `SANDBOX_RUNNER_SHA256` | Base64 SHA-256 digest dello script del core runner per la politica `script-src` della pagina |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}`, i campi da includere quando si scrive un manifest `effect.json` |
| `EFFECT_SCHEMA` | Etichetta in formato `simai.effect.v1` Legacy, supportata fino al 1° dicembre 2026. Utilizza `EFFECT_FORMAT` per nuovi manifesti. |

### `loadEffect` e `placeEffect`

`loadEffect(reference, {catalogue, foreign})` accetta un ID del catalogo o un URL `effect.json`. I valori predefiniti provengono da `SF_BOOT_CONFIG.effects.catalogue` e `SF_BOOT_CONFIG.effects.foreign`. La promise si risolve con `{id, url, manifest, module, styles, sandboxed}`. Per un effetto del catalogo `sandboxed` vale `false`. Per un effetto esterno vale `true` e il modulo viene eseguito esclusivamente nel frame. In caso di rifiuto viene restituito un errore con il campo `reason`.

| `reason` | Causa |
|:---|:---|
| `integrity` | Il digest di un file differisce dall'indice. Vedi `detail.file` per il nome del file. |
| `foreign-effect-needs-sandbox` | L'URL è al di fuori del catalogo a pinned e `foreign: 'refuse'` è impostato. |
| `invalid-reference` | L'URL esterno non è né HTTPS né lo stesso-origin, o il suo percorso non termina in `/effect.json`. |
| `no-catalogue` | Nessun catalogo è configurato. |
| `not-in-catalogue` | L'effetto è assente dall'indice. |
| `file-not-in-index` | L'indice dell'effetto omette il file. |
| `invalid-index` | L'indice non è leggibile o ha un formato non valido. |
| `invalid-manifest` | Il manifest non ha superato la validazione. |
| `manifest-mismatch` | Il manifest `id` differisce dalla voce indice. |
| `fetch-failed` | Caricamento di un file non riuscito. |
| `module-failed` | Il modulo non è riuscito ad eseguire o non esporta `mount`. |
| `no-integrity-check` | La pagina è al di fuori di un contesto sicuro e `crypto.subtle` non è disponibile. |
| `no-effect` | Il riferimento all'effetto è vuoto. |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})` carica l’effetto e il relativo abbinamento, verifica gli ID del catalogo rispetto all’indice e prepara per il frame gli effetti esterni identificati da URL. Disegna su un livello posto sotto il contenuto dell’area. Per disegnare dietro le finestre di un gruppo, imposta `windows` su `true` o su un selettore delle finestre. Restituisce un oggetto con un campo `sandboxed` oppure `null` in caso di rifiuto. L’area rifiutata riceve `data-sf-effect-state="refused"` e un `data-sf-effect-reason` che indica il motivo restituito da `loadEffect`. La modalità finestra rifiuta gli effetti privi di `capabilities: ["windows"]` con il motivo `windows-not-declared`.

Se il caricamento dell’abbinamento fallisce, Core emette `sf-effect-refused` per l’effetto abbinato. Il motivo è l’errore di caricamento, `pair-of-foreign-effect` se un effetto esterno indica come abbinamento un ID del catalogo, oppure `pair-failed` quando l’errore è privo di motivo. Core posiziona comunque l’effetto originale. Se una modalità successiva richiede l’effetto mancante, l’area resta nascosta per il motivo indicato in [Modalità tema](#modalità-tema).

:::example {id="guide/background-effects/catalogue" label="Verificare l'indice con loadEffect e placeEffect"}
:::

### `mountEffect` e `mountWindows`

Utilizzare `mountEffect` o `mountWindows` per un effetto di prodotto incorporato il cui modulo il prodotto ha già caricato e verificato.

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

| Variante `mountEffect` | Comportamento |
|:---|:---|
| Senza `themeMode` | Disegna in `scheme` se supportato, altrimenti nello schema principale. Chiama `update(settings, {scheme})` per cambiare le impostazioni e lo schema. |
| Con `themeMode` | Il posizionamento risolve l'effetto e lo schema dalla modalità tema. Fornire una coppia di cataloghi caricati come `pair: {manifest, module}`. L'elemento `area` riceve la classe tema e predefinita a `host`. Chiamare `update(settings, {themeMode})` per cambiare le impostazioni e la modalità. |

Oltre a `update`, `pause`, `resume` e `destroy`, l’oggetto restituito per l’effetto posizionato espone `effect` (`'self'`, `'pair'` oppure `null` quando l’effetto è nascosto), `resolution` (il risultato di `resolveTheme`), `scheme` (lo schema disegnato oppure `null`) e `themeMode`. Il campo `sandboxed` vale `true` mentre l’effetto viene eseguito in un frame. Chiamando `destroy` si ripristinano le classi del tema originario dell’area. Poiché `mountEffect` esegue il modulo fornito direttamente nella pagina, usa `loadEffect` o `placeEffect` per il codice esterno. Un effetto abbinato tramite URL deve essere eseguito nel frame predisposto da `loadEffect(url)`. Se viene fornito in altro modo, il modulo non viene eseguito e l’effetto resta nascosto con il motivo `foreign-pair-needs-sandbox`.

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})` disegna dietro le finestre del gruppo. Il valore predefinito del selettore `windows` è `[data-sf-effect-window]`, quello di `themeMode` è `auto`. Se un selettore personalizzato cambia le proprie corrispondenze, per esempio dopo la modifica di una classe, chiama `refresh()` per rigenerare la maschera. Se il manifest omette `capabilities: ["windows"]`, `mountWindows` genera `TypeError`.

`mountEffect` lancia un `TypeError` se il manifest non è valido o il modulo non esporta `mount`. Ogni montaggio:

- Applica all’elemento che disegna `aria-hidden="true"`, `pointer-events: none` e `data-sf-effect` con il nome dell’effetto. L’elemento è `host` nel montaggio diretto, oppure il livello dell’effetto per `placeEffect` e nel posizionamento tramite markup. Per impostazione predefinita, lo sfondo decorativo resta fuori dall’albero di accessibilità e non intercetta l’input.
- Passa le impostazioni attraverso `effectSettings` e utilizza la predefinita per i valori non validi o mancanti.
- Chiama `pause()` quando la scheda è nascosta o la regione è fuori schermo, e `resume()` quando diventa visibile di nuovo.
- Rimonta l’effetto quando cambia la preferenza di movimento ridotto, così quando l’utente la attiva viene mostrato subito un fotogramma statico.
- Cancella l'elemento e rimuove gli ascoltatori su `destroy()`. I metodi del ciclo di vita supportano le chiamate ripetute in qualsiasi ordine.

### Eventi

| Evento | Quando viene emesso | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | Il caricamento è stato rifiutato o l’area è nascosta a causa di un effetto abbinato esterno o rifiutato. L’evento risale dall’area nel DOM e Core registra un avviso. | `{effect, reason, …}` |
| `sf-effect-error` | Un metodo del ciclo di vita (`update`, `pause`, `resume` o `destroy`) ha generato un errore oppure il montaggio di un effetto dichiarato nel markup è fallito (`phase: 'mount'`). L’evento risale nel DOM. | `{effect, phase, message}`, più `sandboxed: true` per un effetto in un frame |

Per un effetto eseguito in un frame, `phase` vale `module` se il modulo non è stato caricato o se manca l’esportazione `mount`. Vale `mount` o il nome del metodo se la relativa chiamata ha generato un errore, oppure `sandbox` se Core ha rimosso il frame dopo il passaggio a un altro URL.

Il prodotto gestisce gli errori di montaggio e mostra il proprio effetto di riserva. Core esegue gli effetti non forniti e verificati dal prodotto soltanto in un [frame isolato](#effetti-esterni-in-un-frame-isolato).

## Kit di test

Prima di inserire un effetto nel catalogo, esegui `scripts/effect-kit.mjs` dai sorgenti del framework (`simai/ui-source` alla revisione della versione pubblicata). Lo script richiede Node.js e Playwright con Chromium installato. Passa la directory dell’effetto (che contiene `effect.json` e i file a cui fa riferimento) e la directory radice della build del framework generata da [`sf-build framework --out`](/it/guide/introduction/structure/). Il kit carica `core/core/js/core.js` da quella directory. Puoi anche fornire una directory in cui `core/core` punta a `distr/core` della versione corrispondente di `ui`.

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

Lo script stampa `ok` o `FAIL` e i dettagli per ogni controllo. Esce con il codice 1 in caso di mancato controllo. Ogni effetto deve superare questi undici controlli:

| Controllo | Cosa verifica |
|:---|:---|
| `manifest` | Il manifest passa `checkEffectManifest`. Se fallisce, i controlli rimanenti non vengono eseguiti. |
| `defaults` | Ogni impostazione ha un valore predefinito valido. |
| `mounts` | `mount()` disegna all'interno della regione e restituisce `update`, `pause`, `resume` e `destroy`. |
| `no-network` | L'effetto richiede solo i propri file. |
| `still-motion` | Con il movimento ridotto abilitato, l'effetto disegna e quindi smette di richiedere fotogrammi. |
| `hidden-tab` | L'effetto non richiede fotogrammi mentre la scheda è nascosta. |
| `pixel-ratio` | Le dimensioni dell’elemento canvas non superano il doppio delle dimensioni dell’area. |
| `update` | Cambiare le impostazioni con `update()` preserva i nodi della regione senza rimontare. |
| `cleanup` | Dopo `destroy()`, la regione è vuota e non ci sono richieste di frame. |
| `remount` | L'effetto può essere montato di nuovo dopo `destroy()`. |
| `accessibility` | La regione decorativa è fuori dall'albero di accessibilità e ignora l'input del puntatore. |

I controlli aggiuntivi dipendono dal manifesto:

| Controllo | Cosa verifica |
|:---|:---|
| `scheme-<scheme>` | Per ogni schema dichiarato, ogni fotogramma campionato in `.theme-<scheme>` ha la luminanza relativa media attesa, inferiore a 0,18 per lo schema scuro e almeno pari a 0,18 per quello chiaro. |
| `contrast-<scheme>` | Con le impostazioni predefinite, anche nel peggiore dei cinque fotogrammi, il contrasto raggiunge 4,5:1 per `--sf-on-surface` e 3:1 per `--sf-on-surface-variant` rispetto ad almeno il 95% dei pixel. |
| `scheme-switch` | Un effetto con due schemi passa da uno all’altro tramite `update(settings, {scheme})` senza essere rimontato. Il fotogramma passa da scuro a chiaro o viceversa. |
| `windows` | Un’unica scena si estende dietro le tre finestre delimitate dalla maschera. All’esterno delle finestre la scena rimane invisibile, anche quando la larghezza del gruppo si riduce. |
| `pair` | Un abbinamento fornito tramite URL viene contrassegnato per l’esecuzione solo nella sandbox e non viene mai eseguito nella pagina. Un ID del catalogo viene risolto nel catalogo e verificato rispetto all’indice. |

Passare `--sandbox` per testare anche l'effetto come effetto esterno:

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| Controllo | Cosa verifica |
|:---|:---|
| `sandbox` | Caricato dall’URL `effect.json`, l’effetto viene eseguito in un frame isolato (`sandboxed`), viene montato senza errori, disegna nell’area e la lascia vuota dopo `destroy()`. |

I sorgenti includono esempi di prova. `tests/fixtures/effect-sample` supera tutti i controlli. `tests/fixtures/effect-schemes` supporta entrambi gli schemi e la modalità finestra. `tests/fixtures/effect-bad` invia richieste di rete, continua le animazioni con movimento ridotto e nelle schede nascoste e continua a richiedere fotogrammi dopo `destroy`. Non supera i controlli `no-network`, `still-motion`, `hidden-tab` e `cleanup`.

## Requisiti dello standard

Lo standard `simai.effect` 1.5.0 ha venti requisiti obbligatori.

| Obbligo | Comportamento |
|:---|:---|
| `manifest-describes-everything` | Il manifest descrive nome, versione, etichetta, modulo, stili, anteprima, superfici, schemi, abbinamento, funzionalità, impostazioni e requisiti dell’effetto. Il prodotto elenca e configura l’effetto senza eseguirne il codice. Genera il modulo dal manifest con la propria vista dei record. |
| `settings-are-typed-and-bounded` | Ogni impostazione dichiara chiave, tipo, etichetta e un valore predefinito valido. Per i numeri indica gli estremi dell’intervallo, per le stringhe i limiti di lunghezza, per le scelte le opzioni e per i file i tipi di file del sito ammessi. Una condizione `when` specifica un’altra impostazione e i relativi valori validi. Le condizioni non possono formare cicli. |
| `values-checked-before-use` | Valida i valori memorizzati prima di salvare e prima di passare all'effetto. Usa i valori predefiniti per i valori non validi o mancanti. Salta le impostazioni le cui condizioni sono false. |
| `one-module-one-mount` | Il modulo esporta `mount(host, settings, context)` e restituisce `update`, `pause`, `resume`, e `destroy`. Nuove impostazioni e modifiche di schema passano attraverso `update(settings, context)` senza rimontare. |
| `draws-in-its-host-only` | Disegna solo all’interno dell’host, con un rapporto dei pixel non superiore a 2. Lascia intatto il resto della pagina. |
| `no-network` | L’effetto non effettua richieste di rete. Può usare i propri file e i file del sito indicati nelle impostazioni. |
| `reduced-motion-still` | Se l’utente preferisce il movimento ridotto, mostra un solo fotogramma statico. Applica la preferenza appena viene attivata. |
| `hidden-tab-idle` | In una scheda nascosta, smettete di disegnare e richiedere fotogrammi. |
| `not-in-the-way` | Il livello decorativo si trova sotto i controlli, resta fuori dall’albero di accessibilità e per impostazione predefinita ignora gli eventi del puntatore. Un effetto eseguito nella pagina con `interactive: true` può ricevere questi eventi nelle aree scoperte, ma non riceve il focus e resta fuori dall’ordine di tabulazione. Un effetto esterno isolato non riceve mai eventi del puntatore. Facendo clic con il pulsante destro sullo sfondo si può aprire un piccolo menu con nome, versione, autore, sito web dell’effetto e comando di pausa. |
| `clean-destroy` | Su `destroy` rimuovi i nodi, annulla le richieste di fotogrammi e rilascia gli osservatori e i listener. L’effetto deve poter essere montato nuovamente. |
| `schemes-and-pair-declared` | Dichiara gli schemi supportati, indicando per primo quello principale. Progetta ogni schema per il relativo sfondo. Omettere il campo equivale a supportare entrambi gli schemi. Un effetto con un solo schema può indicare un effetto abbinato per l’altro. |
| `theme-follows-the-placement` | Risolvi `auto`, `dark` o `light` usando prima l’effetto e poi il suo abbinamento. In modalità automatica, un effetto che supporta un solo schema può conservarlo su una pagina con il tema opposto. Se una modalità fissa non è supportata, mostra la superficie ordinaria. Nell’editor proponi soltanto le modalità fisse che è possibile disegnare. |
| `area-takes-the-drawn-theme` | Applicare la classe dello schema disegnato alla regione. Nelle impostazioni predefinite, il testo primario deve raggiungere 4.5:1 e il testo secondario grande almeno 3:1. |
| `drawn-with-palette-tones` | Selezionare i toni della tavolozza per ogni schema e utilizzarli per disegnare l'effetto. |
| `windows-are-mask-safe` | Un effetto con `windows` disegna una scena continua per l’intero gruppo di schede, senza dipendere dai contenuti nascosti dalla maschera. Soltanto le finestre assumono il tema dell’effetto. |
| `failure-falls-back` | Se il montaggio fallisce o l’effetto si interrompe per un errore, segnala il problema (`sf-effect-error`) e mostra l’effetto di riserva del prodotto. |
| `foreign-effects-sandboxed` | Esegui un effetto esterno esclusivamente in un frame privo di `allow-same-origin`, con una Content Security Policy restrittiva. Passa le impostazioni tramite messaggi. |
| `pair-under-the-same-trust` | Applica le stesse regole di attendibilità agli effetti abbinati. Verifica gli ID del catalogo rispetto all’indice. Esegui gli URL esterni solo in un frame isolato e rifiutali quando la sandbox non è disponibile. |
| `installed-effects-checked` | Prima dell'installazione, verificare i file autorizzati, le dimensioni, il manifest e il digest di ogni file. Installare l'effetto disattivato fino a quando l'utente lo abilita. |
| `kit-before-listing` | Prima di aggiungere un effetto al catalogo, esegui il kit di test e i controlli applicabili per gli schemi, il contrasto, i cambi di schema, la modalità finestra e l’attendibilità degli abbinamenti. |

Per il movimento e l’isolamento degli errori, lo standard si basa su [Norme di interazione dei componenti](/it/guide/standards/interaction-rules/). Verifica manualmente i requisiti. Il kit misura i comportamenti verificabili nel browser.

## Vedi anche

- [Mappa degli standard](/it/guide/standards/map/) elenca gli standard correlati e le loro copie leggibili per macchina.
- [Regole di interazione dei componenti](/it/guide/standards/interaction-rules/) copre il movimento ridotto e l'isolamento di guasto.
- [Temi](/it/guide/colour/themes/) descrive `theme-dark`, `theme-light`, e le regioni con il loro tema.
- [Primitive di colore e tavolozze](/it/guide/colour/palettes/) descrive i toni utilizzati per disegnare un effetto.
- [Movimento](/it/guide/size-and-type/motion/) spiega la preferenza di movimento ridotto del sistema.
- [Crea il pacchetto framework con `sf-build`](/it/guide/introduction/structure/) spiega come preparare un framework build per il kit di prova.
