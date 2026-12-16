---
title: "Directory e manifesto del componente"
description: "Dove sviluppare un componente smart, quali file deve scrivere l’autore e quali genera la build. Nomi riservati, formato e salvataggio del manifesto, impronta del contratto ed esempi."
---

# Directory e manifesto del componente

Questa pagina è dedicata agli autori di componenti. Descrive dove sviluppare il componente, come organizzarne la directory, quali file scrivere e quali genera la build. Illustra inoltre i nomi riservati, un manifesto `component.json` completo, il formato di salvataggio e il modo in cui la build rileva le modifiche all’interfaccia.

## Dove sviluppare i componenti

I livelli sono ordinati dall’alto verso il basso. Ogni livello può dipendere solo da quelli inferiori:

:::diagram {engine=mermaid title="Dipendenze tra livelli: i prodotti usano i pacchetti di componenti e SIMAI Framework. I pacchetti dipendono da SIMAI Framework. Le dipendenze vanno solo verso il basso"}
flowchart TB
    products["Prodotti e applicazioni di riferimento"]
    partners["Pacchetti di partner e progetti"]
    sets["Pacchetti di componenti: view, chat, mail, editor, effects, chart, pro"]
    framework["SIMAI Framework — elementi di base"]
    products -->|usano| sets
    products -->|usano| framework
    partners -->|dipendono da| sets
    sets -->|dipendono da| framework
:::

Tra i prodotti rientrano Larena, le soluzioni Bitrix, la posta e la chat. Le applicazioni di riferimento sono ui-admin e ui-chat. SIMAI Framework è distribuito con licenza Apache-2.0.

- I componenti SIMAI si sviluppano in SIMAI Framework e nei suoi [pacchetti di componenti](/it/sets/) (view, chat, mail, editor, effects, chart, pro). Solo questi possono assegnare nomi con il prefisso `sf-`.
- I prodotti e le applicazioni di riferimento non creano pacchetti di componenti propri. Un componente mancante si sviluppa nel pacchetto pertinente oppure, se è un componente di base, in SIMAI Framework.
- Le schermate di un prodotto sono **composizioni** di questi componenti, descritte dal prodotto senza introdurre nuovi tag. Una schermata adatta al riutilizzo viene trasferita in un pacchetto come componente.
- I pacchetti dipendono da SIMAI Framework. Il framework non ha dipendenze dai livelli superiori.
- Un partner o un progetto per un cliente può distribuire un pacchetto con un proprio prefisso. Il pacchetto dipende da SIMAI Framework o dai suoi pacchetti di componenti. La dipendenza non è reciproca. Consulta [Pacchetti di partner e progetti](/it/guide/smart-components/packages/).

## Directory del componente

Tutti i file del componente risiedono in una directory che prende il nome dal tag senza prefisso: `sf-button` → `button/`. Secondo lo standard 1.4 l’autore scrive **cinque file**. La build genera il resto.

:::diagram {engine=mermaid title="Directory del componente nel formato 1.4: l’autore cura cinque file e la build genera i restanti"}
flowchart LR
    subgraph authored["File curati dall’autore"]
        direction TB
        manifest["component.json — contratto"]
        examples["examples.json — esempi"]
        code["index.js e js — codice"]
        words["lang — testi per lingua"]
        text["docs.md — documentazione"]
    end
    build(["Build"])
    subgraph generated["File generati dalla build"]
        direction TB
        rule["rule.js e aliases.json"]
        registry["smart.manifest.json e meta.mjs"]
        studio["studio.fixture.json e studio.scenario.json"]
        probe["probe.json"]
        snapshots["static — istantanee della vista iniziale"]
    end
    manifest ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**File curati dall’autore**

| File | Contenuto |
|:---|:---|
| `component.json` | Manifesto e unica fonte del contratto. Include anche le relazioni del loader (`relations`), gli alias dei vecchi nomi (`aliases`), la regola del loader (`x-rule`) e le informazioni per ora specifiche del registro (`x-registry`) |
| `examples.json` | Esempi nel formato `{"examples": […]}`, esempio per Studio (`studio`) e pagina di conformità (`pages`) |
| `index.js` e directory `js/` | Codice dell’elemento: comportamento e template |
| `lang/<lingua>.json` | Testi rivolti agli utenti, un file per lingua |
| `docs.md` | Un solo testo nella lingua della documentazione |

Se servono stili aggiuntivi rispetto alle classi e ai token di SIMAI Framework, si usa una directory `scss/` accanto a questi file. Si scrive uno `skeleton.html` soltanto se lo skeleton ricavato dall’istantanea è scorretto. Attualmente è necessario solo per `sf-profile-picker`.

**File generati dalla build**

| File | Origine | Utilizzo |
|:---|:---|:---|
| `rule.js` | `relations` e `x-rule` | Loader |
| `aliases.json` | `aliases` | Alias dei vecchi nomi con le relative scadenze |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | Registro per il riferimento su questo sito, il catalogo di Studio e i suggerimenti di ui-vscode |
| `meta.mjs` | Impostazioni e relativi testi | Descrizioni degli attributi in Studio |
| `studio.fixture.json`, `studio.scenario.json` | Esempio `studio` | Studio |
| `probe.json` | Pagina di conformità `pages` | Verifica di conformità nel browser |
| `static/<template>/<esempio>.html`, `static/sheets.json` | Esempi acquisiti nel browser | Vista iniziale. Consulta [Primo disegno](/it/guide/smart-components/first-paint/#istantanee-generate-durante-la-build) |

- Per il momento i file generati vengono conservati nella directory e inclusi in Git insieme ai sorgenti. Non modificarli a mano: la verifica della build confronta ogni file con quello che il generatore produrrebbe e rifiuta qualsiasi differenza.
- Il generatore è `scripts/generate-component-files.mjs` nel repository simai/ui-source. Con `--check` esegue solo il confronto, con `--write` scrive i file. L’opzione `--package` lo esegue sulle directory del pacchetto.
- Quando cambia l’aspetto del componente, un solo comando acquisisce nuovamente le istantanee della vista iniziale. Consulta le [Regole per gli autori](/it/guide/smart-components/authors/).

Una composizione aggiunge i file di layout `layout.<nome>.html` e la sezione `rules` del manifesto.

La pagina di documentazione mostra prima il testo di `docs.md`, poi il riferimento generato e gli esempi generati. L’autore scrive un unico testo in `docs.md`.

Non sono previsti file che si limitano a importare altri file per creare un punto di ingresso.

**Perché cinque file?** Quando il riferimento, Studio e la verifica mantengono copie proprie del contratto, possono divergere da `component.json`. Nel registro in formato 1.3 mancavano l’evento `press` di `sf-button`, sei eventi della versione 2.0 di `sf-tree` e tredici impostazioni dell’elenco di `sf-view-table`. Le omissioni si riflettevano nel riferimento del sito, nel catalogo di Studio e nei suggerimenti dell’editor. Con lo standard 1.4 questi dati derivano da un unico file. Per `sf-button` l’autore mantiene cinque file di contratto invece di dodici (1.189 righe invece di 1.728). Per `sf-tree` i file scendono da undici a cinque.

**Situazione attuale.** Tutti i componenti smart di SIMAI Framework adottano il formato 1.4. La build riproduce esattamente, byte per byte, ciascuno dei loro file generati. Il markup in un template `template.html` resta un obiettivo: la maggior parte dei componenti crea ancora il markup in JavaScript (`js/templates/`). La vista iniziale è indipendente da questa scelta. L’istantanea registra ciò che l’elemento visualizza nel browser. Un componente che sposta il proprio markup in un template mantiene la stessa istantanea. Questo passaggio non costituisce una migrazione separata.

## Nomi riservati

Per un’impostazione, un valore, un evento, un’azione, una chiave dati o un ruolo non si può usare:

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`,
  `disconnected`, `updated`, `outside`, `data`;
- Un nome dell’interfaccia di base, tra cui `template`, `focus` e `blur`.
- Un nome che comincia con `_` o `sf`.
- Un nome che, convertito in camelCase, coincide con una proprietà di `HTMLElement.prototype` o di un suo antenato, come `id`, `role`, `title`, `hidden`, `slot`, `children`, `part`, `lang`, `dir`, `style` o `dataset`.

Quest’ultima regola nasce da problemi osservati: un’impostazione `id` sovrascriveva l’identificatore DOM, `children` entrava in conflitto con un getter generando un errore e `role` diventava un attributo ARIA. La verifica del manifesto ricava l’elenco direttamente dal prototipo nel browser.

**Attributi ARIA.** `aria-*` e `role` sono attributi dell’host. La base li legge per determinare il nome accessibile e li passa all’elemento che espone il ruolo. Il manifesto non li dichiara come impostazioni. Gli altri nomi del prototipo usati nei manifesti distribuiti (`title`, `prefix`, `blur`, `spellcheck`) vengono rinominati, mantenendo alias con una scadenza.

`state` è disponibile: nel vocabolario indica lo stato dei dati. Il runtime conserva i propri campi di servizio come membri privati (`#fields`) ed espone soltanto l’interfaccia di base.

## Convenzioni per i nomi

| Contesto | Convenzione | Esempio |
|:---|:---|:---|
| Manifesto, attributi, chiavi dati e regole | kebab-case | `has-more`, `only-active` |
| Proprietà JavaScript | camelCase | `hasMore` |
| Campi di `detail` negli eventi | camelCase nell’elemento, kebab-case nel manifesto | `inheritedValue` / `inherited-value` |

L’autore scrive una sola forma. La build ne ricava l’altra.

## Manifesto completo

L’esempio dello standard presenta il manifesto di un interruttore. Il componente `sf-switch` distribuito ha invece versione 1.3.4 e otto variabili CSS. L’esempio dichiara la famiglia, le fonti del nome accessibile, l’azione di ogni tasto e una variabile CSS pubblica. Un componente reale ne espone in genere da cinque a dieci:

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
    "effective-checked": {"type": "boolean", "summary": "Stato visibile all’utente, incluso quello ereditato"}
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

| Campo | Funzione | Approfondimento |
|:---|:---|:---|
| `id`, `tag`, `version`, `kind`, `family`, `package` | Identità, famiglia, pacchetto e versione dell’interfaccia | [Nomi e vocabolario comune](/it/guide/smart-components/names/), [Pacchetti di partner e progetti](/it/guide/smart-components/packages/) |
| `traits`, `implements` | Tratti condivisi utilizzati e interfacce implementate dal componente | [Campi dei moduli](/it/guide/smart-components/forms/), [Slot](/it/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | Interfaccia | [Il modello dei componenti](/it/guide/smart-components/model/) |
| `form`, `validity` | Partecipazione del componente al modulo | [Campi dei moduli](/it/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | Markup, skeleton e stili | [Markup e template](/it/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | Relazioni del loader, alias dei nomi precedenti, regola del loader e dati per ora specifici del registro. La build ne ricava `rule.js`, `aliases.json` e `smart.manifest.json` | Vedi sopra e [Nomi e vocabolario comune](/it/guide/smart-components/names/) |
| `examples`, `docs`, `lang` | Esempi, documentazione e testi | Vedi sotto e [Lingua](/it/guide/smart-components/language/) |
| `accessibility`, `keyboard` | Ruolo, nome, azioni dei tasti, gestione della tastiera per elemento e annunci | [Accessibilità](/it/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | Stati visibili dell’host e parti di cui la pagina può cambiare il colore | [Aspetto](/it/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | Effetti esterni del componente, porta dell’host e punti di collegamento | [Il modello dei componenti](/it/guide/smart-components/model/#effetti-collaterali), [Dati del server](/it/guide/smart-components/data/) |

**I campi al livello principale formano un elenco chiuso.** L’ordine canonico è `id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- Solo le composizioni possono dichiarare `keys`, `roles`, `rules` e `layouts`. `keys` contiene sempre i dati della composizione. Le impostazioni della tastiera si dichiarano in `keyboard`.
- Il formato di directory 1.4 aggiunge al manifesto `relations` e `aliases`, prima contenuti in `rule.js` e `aliases.json`.
- Un campo fuori elenco causa un errore, salvo che il suo nome inizi con `x-`. I campi `x-` appartengono agli strumenti: `x-studio` registra la posizione sull’area di lavoro, mentre la build legge `x-rule` e `x-registry`. Vengono conservati senza validazione e il runtime li ignora.
- Qualsiasi oggetto può contenere `$comment`.

L’interruttore non ha un’azione `set-checked`: scrivere il valore dell’impostazione `checked` produce lo stesso effetto.

## Formato del manifesto

I manifesti possono essere scritti da persone, da Studio o dall’IA. Lo standard definisce quindi il formato condiviso del file:

- JSON in UTF-8, con terminatori di riga LF, senza BOM e con un ritorno a capo finale.
- **Un file nuovo** usa il formato canonico: rientri di due spazi, campi principali nell’ordine stabilito dall’elenco chiuso, membri di `settings`, `values`, `events`, `actions`, `keys` e `roles` nell’ordine scelto dall’autore e `rules` nell’ordine dell’elenco. Due strumenti che scrivono lo stesso manifesto producono gli stessi byte.
- **Un file esistente** conserva esattamente i byte di tutte le parti invariate, inclusi spazi, rappresentazioni numeriche come `0.50` e sequenze di escape. Vengono riscritte solo le parti modificate, con lo stesso rientro dei membri adiacenti. Aprire e salvare il file senza modificarlo lascia identici tutti i byte.
- **L’ordine delle regole si conserva.** Una nuova regola rimane nel punto scelto dall’autore, accanto a quelle dello stesso evento. Per identificare le regole si usa `id`, indipendentemente dalla posizione nell’elenco.
- **Una chiave duplicata in un oggetto** viene rifiutata. Il controllo esamina il testo originale perché `JSON.parse` conserva soltanto l’ultima occorrenza senza segnalare errori.

Deserializzare e serializzare di nuovo tutto il manifesto può riscrivere centinaia di righe anche se l’utente salva senza modifiche. Il salvataggio che preserva i byte mantiene ogni riga intatta.

## Impronta del contratto

La build calcola l’**impronta** dell’interfaccia applicando SHA-256 alla forma canonica di `settings`, `values`, `events` con i campi trasmessi, `actions` con i parametri, `slots`, `traits` e `implements`. L’impronta comprende nomi e tipi. Sono esclusi valori predefiniti, testi ed esempi. La build scrive l’impronta nella voce del registro accanto a `version`, senza intervento dell’autore.

- **Il file di lock della build** registra, per ogni parte impiegata da una composizione, la versione e l’impronta usate per costruirla.
- **Al caricamento e all’aggiornamento**, il runtime e Studio confrontano l’impronta della parte installata con quella del file di lock:
  - Se coincidono, non occorre alcuna azione.
  - Se differiscono, le interfacce vengono confrontate membro per membro. Il registro indica se un membro è stato aggiunto o rimosso oppure se sono cambiati il tipo, un campo trasmesso o un parametro.
  - Se cambia un membro usato dalla composizione (un collegamento, il trigger `on` di una regola, un campo trasmesso letto dalla regola o un’azione che la regola richiede), la parte viene rifiutata indicando entrambe le versioni e il motivo: `missing-setting`, `missing-event`, `carries-mismatch` o `major-mismatch`.
  - Ogni altra modifica viene annotata nel registro.
- Il trigger e i campi trasmessi di ogni regola vengono verificati rispetto agli eventi dichiarati dalla parte installata già al caricamento, senza aspettare il primo evento.

Un ruolo può specificare la versione principale della propria parte: `"part": "sf-view-table@2"`. Una parte con versione principale diversa viene rifiutata al caricamento indicando `major-mismatch` ed entrambe le versioni. Se il ruolo non specifica una versione, usa quella del file di lock. Per sapere come si assegna una parte a un ruolo, consulta [Composizioni](/it/guide/smart-components/assemblies/#ruoli-e-collegamenti).

## Esempi e file correlati

`examples.json` contiene esempi identificati per nome, con impostazioni e risultato atteso (`expect`). Lo stesso file alimenta Studio, la documentazione e i test.

L’esempio di una composizione include uno scenario, ossia una sequenza di passaggi di tre tipi:

| Passaggio dello scenario | Comportamento |
|:---|:---|
| `{"fire": "<ruolo>.<evento>", "with": {…}}` | La parte emette un evento |
| `{"set": "<impostazione>", "to": …}` | Il genitore scrive un’impostazione |
| `{"act": "<azione>", "with": {…}}` | Il genitore richiede un’azione |

Per un esempio di questo tipo, `expect` contiene `values`, i valori della composizione dopo lo scenario, ed `events`, i verbi emessi all’esterno nell’ordine di emissione.

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

Nella directory del componente, accanto a `examples.json`, si trovano anche:

| File | Scopo |
|:---|:---|
| `probe.json` | Verifica di conformità del componente nel browser con la stessa procedura usata negli ambienti di prova dello standard. La build genera il file da `pages` in `examples.json` |
| Risposte registrate dell’host | Per un componente dotato di porta, il test le riproduce tramite l’adattatore generato |
| `baseline.json` | Errori già noti, se presenti |

Ogni errore noto in `baseline.json` indica la verifica, l’esempio o il caso interessato e include un riferimento all’attività o alla sezione dello standard che lo ammette. Senza questo riferimento l’errore non è classificato come noto.

## Vedi anche

- [Verifiche](/it/guide/smart-components/quality/) — controlli effettuati sui file della directory.
- [Markup e template](/it/guide/smart-components/markup/) — contenuto di `template.html`.
- [Composizioni](/it/guide/smart-components/assemblies/) — sezioni del manifesto di una composizione.
- [Studio](/it/guide/smart-components/studio/) — apertura e salvataggio del manifesto in Studio.
