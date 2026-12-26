---
title: "Verifiche dei componenti smart"
description: "Controlli di conformità dei componenti smart, versionamento 27a, prove nell’amministrazione, soglie di qualità, verifiche in CI e registro di debug."
---

# Verifiche dei componenti smart

La compilazione di SIMAI Framework si interrompe se un componente non supera anche una sola verifica dello standard, compresa la verifica delle versioni 27a. Nei gruppi seguenti, il numero tra parentesi rimanda alla verifica nello standard. Seguono le soglie del profilo di qualità, il significato di «Idoneità» e «Ciclo di vita» nel catalogo, le verifiche in CI, il comportamento in caso di errore e il registro di debug.

## Contratto e codice

- Il manifest è conforme allo schema. Non usa nomi riservati, scrive i nomi in kebab-case e contiene solo i campi di primo livello ammessi. Il controllo legge il testo sorgente per rilevare anche le chiavi ripetute nello stesso oggetto (1).
- Dal manifest vengono generati il codice dell’elemento, i metodi, la regola del Loader e la voce di registro (2). Con il formato di directory 1.4, dai cinque file scritti dall’autore si ricavano sette file: `rule.js`, `aliases.json`, `meta.mjs`, `studio.fixture.json`, `studio.scenario.json`, `probe.json` e `smart.manifest.json`. La verifica rifiuta una directory se uno di questi file differisce dal risultato della generazione.
- Ogni template può essere analizzato e tutti i nomi a cui fa riferimento esistono (3).
- Ogni icona è presente nel font delle icone (9).
- Ogni porta host distribuita è conforme al proprio schema (10).
- I nomi e i dati degli eventi rispettano il vocabolario (11).
- I nomi definiti da un tratto non coincidono con quelli del componente (18).
- Il manifest dichiara tutti gli effetti collaterali e specifica la versione (19). La stessa verifica controlla anche l’accessibilità nel browser.

## Composizioni, associazioni e regole

- Ogni associazione e punto di collegamento rispetta l’interfaccia e il tipo della parte. Ogni chiave ha un solo proprietario e non ci sono cicli tra livelli. Le chiavi derivate usano solo le operazioni ammesse e non formano cicli. Le impostazioni costanti di ciascun ruolo sono valide per il suo componente. `each` indica una chiave di tipo lista, `if` e `hidden` una chiave booleana. Nel layout un ruolo con `each` ha un solo `<x-role>`. Se questo si trova nel pannello di un contenitore, il contenitore usa l’elenco del ruolo per le proprie voci (4).
- Ogni regola ha un `id` univoco e indica eventi, azioni, chiavi e campi effettivamente esistenti. Passaggi, letture e condizioni appartengono agli elenchi ammessi. Le modifiche non usano `latest`. L’elenco dei trigger menziona ogni trigger una volta sola e `from` legge soltanto i campi comuni a tutti. `{"outcome": …}` si usa esclusivamente in `otherwise`. Trigger e campi trasmessi vengono verificati anche al caricamento (5).
- L’interfaccia della composizione è completa. Ogni valore indica una chiave e per ogni evento esiste almeno una regola che lo emette (6).
- Slot: ogni interfaccia elencata in `accepts` esiste, nessun esempio contiene uno slot rifiutato e uno slot ripetibile conserva le sue istanze quando cambia l’elenco (31).
- ID delle istanze: due istanze dello stesso esempio si avviano sulla stessa pagina, conservano chiavi indipendenti e non generano ID duplicati. Nessun template ricava un ID da un contatore (32).
- Impronta e versioni: il manifest riporta l’impronta. Rispetto alla distribuzione precedente, la modifica o rimozione di un membro richiede una nuova versione principale, l’aggiunta una nuova versione secondaria. Ogni ruolo con `@<versione principale>` trova la versione richiesta. Se cambia l’interfaccia usata da una parte, l’esempio della composizione viene rifiutato con una motivazione (35).
- Ambito e concorrenza: la coppia candidata esegue `tests/browser/instance-scope.browser.mjs` su ogni esempio. Dopo cento montaggi e smontaggi, l’istanza non lascia listener, timer, richieste, flussi o osservatori attivi. Con `drop`, il secondo trigger annullabile viene rifiutato con motivo `busy`. Con `latest` viene interrotta la richiesta precedente. Un passaggio che supera `timeout` risponde `unavailable` (36).

## Esempi e test di conformità

- Ogni esempio viene visualizzato e soddisfa il proprio `expect`. Una composizione con uno scenario produce il registro previsto (7).
- Per ogni tasto dichiarato c’è almeno un esempio che ne verifica la pressione (16).
- Il componente compilato supera il test di conformità `probe.json` (20).
- La documentazione del componente segue lo standard 2 per le pagine dei componenti smart (13).

## Primo disegno

- Ogni componente ha una vista iniziale. Durante la compilazione viene acquisita nel browser un’istantanea di ciascun esempio, poi registrata nel repository. Il controllo delle istantanee non ne rileva di obsolete (8).
- L’istantanea rimane identica da un’esecuzione all’altra e non supera 8 KB, salvo una deroga dichiarata nell’esempio con `"first-paint": {"max-bytes", "why"}` (24).
- Ogni esempio può essere disegnato staticamente senza browser e senza nomi sconosciuti (21).
- Nella versione statica e in quella interattiva i riquadri coincidono entro ±0,5 px. Devono coincidere anche colori, ruolo accessibile, nome, stato e valore del campo. Un componente privo di markup statico fallisce la verifica 21 e deve comunque eseguire questo confronto (22).
- L’idratazione del markup statico produce una sola istanza, con uno spostamento di 0 px e nessun fotogramma privo del componente (23).
- Il riquadro del segnaposto coincide con quello finale in ogni esempio. Nelle composizioni ogni parte occupa, fin dal primo fotogramma, il suo riquadro finale con tolleranza di ±0,5 px sia a 1.280 sia a 390 px, anche con il contenitore chiuso. Si misurano tre fasi: HTML e fogli di stile, idratazione, arrivo dei dati. La misura inizia quando sono disponibili gli stili del primo fotogramma. Le eccezioni note riportano motivo e spostamento (24).
- Una parte non avviata non carica codice e non richiede dati. All’apertura o quando diventa visibile durante lo scorrimento, carica codice e dati una sola volta. Il segnaposto rimane fino all’arrivo dei dati. Riaprirla non attiva altri caricamenti (33).

## Dati

- Per ogni componente con porta, l’adattatore generato esegue i casi del kit della porta usando le risposte registrate (25).
- Il componente dati assume lo stato previsto dal vocabolario per ogni risposta dell’host. `populated` è accettato solo come alias (26).
- Se `total-exact` è falso, il conteggio appare come «~N» (29).

## Campi, livelli e record

- Campi del modulo: valore inviato, ripristino, disabilitazione, sola lettura e validazione che blocca l’invio. Una parte esclusa da `if` non produce valori né errori. I campi di un contenitore nascosto non inviano dati e non bloccano l’invio. I campi interni al componente non entrano nel modulo della pagina. `valid` e `value` della composizione usata come modulo corrispondono a quelli del modulo nativo che la contiene (14).
- Livelli sovrapposti: ingresso, mantenimento e ripristino del focus, compreso il comportamento di riserva. Solo il livello superiore riceve Escape e il clic esterno (15).
- Elenchi lunghi: selezione e stato dei record si conservano quando cambia `items`. Quando una riga viene ridisegnata, il focus e la selezione al suo interno si conservano. I limiti del profilo di qualità valgono anche con CPU rallentata (17). Vedi [Record, righe e nodi](/it/guide/smart-components/entries/).

## Accessibilità e lingua

- Per ogni esempio il browser controlla ruolo, nome accessibile esatto, tastiera, indicatore di focus e variazioni dei valori, ed esegue axe-core (seconda parte della verifica 19). Vedi [Accessibilità](/it/guide/smart-components/accessibility/).
- Ogni file di lingua distribuito fornisce le etichette dell’interfaccia e delle chiavi delle regole e tutti i testi `runtime` della lingua sorgente. I nomi dei ruoli corrispondono a quelli della composizione. I codici usano kebab-case e le forme plurali seguono la lingua, con `other` e `{n}`. Ogni codice scritto da una regola come valore costante ha un testo. Le voci di un elenco costante non includono testo: ciascuna ha un’etichetta in `roles.<ruolo>.items` o `roles.<ruolo>.columns` (12).

## Accuratezza del manifesto

- Ogni variabile letta dal codice come pubblica (`--sf-<tag>-<nome>` con un valore di riserva) è dichiarata in `css-variables`. Il manifest dichiara gli effetti collaterali del codice e nessuna sua sezione è la copia byte per byte di quella di un altro componente (28).
- Un manifest convertito dal formato precedente non deve contenere elementi `unmapped`. Ogni elemento `partial` deve comparire nel registro delle modifiche (27).
- La versione segue i file (`simai.linkage` 1.0.0). Ogni unità ha un descrittore con codice, versione, hash di tutti i file e dipendenze. Una distribuzione in cui cambia l’hash di un’unità senza che cambi la versione viene rifiutata. Un comando ricalcola hash e dipendenze lasciando all’autore la scelta della versione. Il controllo si applica dalla prima coppia che distribuisce l’inventario delle unità (27a). Vedi [Regole per gli autori](/it/guide/smart-components/authors/).
- Nome: prefisso `sf-` oppure, per un pacchetto di un partner, il prefisso proprio del pacchetto. Dopo il prefisso sono ammesse al massimo tre parole. Sono esclusi `--`, `__`, `.` e i termini di `naming-words.json`. Il nome deve essere univoco e figurare nel registro, o nell’elenco del pacchetto. La directory ha lo stesso nome del tag. Il manifest indica `family` e, per i componenti di un pacchetto, anche `package` (30).

## Salvataggio dei manifesti e generazione del riepilogo per l’IA

- Aprire e salvare un documento senza modifiche produce gli stessi byte. Anche dopo una modifica prevista dallo scenario, riaprire e salvare di nuovo conserva gli stessi byte. I campi `x-`, `$comment` e l’ordine delle regole si conservano. Le chiavi duplicate vengono rifiutate (34).
- Il riepilogo per l’IA viene generato dallo standard, dal vocabolario, dal catalogo delle parti e dagli esempi validi di manifest. Ogni esempio incorporato, insieme al layout e al file di lingua, supera i controlli 1, 4–6 e 12. Il catalogo incluso coincide con `parts-catalogue.json`, usato dal validatore per risolvere le parti (37).

## Ambiente di prova dell’amministrazione

Prima del rilascio, la coppia viene verificata in un **pannello di amministrazione reale** composto con i componenti distribuiti, dati preparati e un host simulato con latenza (38). Gli scenari aprono un elenco e un record, cambiano schede, eseguono ricerche e filtri, modificano pagina e numero di righe, avviano un’azione in blocco con «~N», aprono finestre e menu e passano da desktop a telefono. Le prove combinano reti fast, fast-4G e slow-3G, CPU a velocità normale e rallentata di 4 o 6 volte, cache fredda e calda e larghezze di 1.440, 1.024 e 390 px.

| Misura | Limite |
|:---|:---|
| Spostamento del layout della pagina | Al massimo 0,02. Per i riquadri dei singoli componenti, 0 |
| Primi fotogrammi | Nessun fotogramma bianco o senza stili, nessun nome di icona mostrato al posto dell’icona. Stato del menu coerente fin dal primo fotogramma |
| Richiesta dei dati dell’elenco | Entro 100 ms da quando è pronto il codice. Se la porta è dichiarata, la richiesta parte ancora prima |
| Loader dopo il caricamento | Nessuna operazione più lunga di 50 ms |
| Elenco pronto all’uso | Entro 2,5 s su fast-4G, con CPU rallentata di quattro volte e cache fredda |

La misura **«pronto all’uso»** usa il più tardivo di questi due istanti:

- **Righe visibili:** il componente ha disegnato le righe arrivate dalla porta, ha rimosso `data-sf-awaiting` e la prima riga dati è visibile. Le righe statiche che la pagina ha mostrato prima dell’avvio del componente, per esempio una tabella generata dal server, da sole non rendono l’elenco pronto all’uso.
- **Risposta al primo input:** da questo momento il thread principale dispone di 500 ms senza fotogrammi di animazione lunghi (oltre 50 ms). Il primo clic o tasto sull’elenco viene quindi elaborato entro un fotogramma.

Durante le prove le righe statiche erano visibili dopo 0,7 s, ma le righe del componente arrivavano dopo 5,3 s. Misurare solo la prima riga visibile avrebbe dato un risultato fuorviante.

## Profilo di qualità

Il file `quality.json`, distribuito con lo standard, contiene il **profilo di qualità**: i limiti numerici della verifica 17, la soglia di 300 record per la visualizzazione a finestra degli elenchi lunghi e i limiti temporali dei controlli in CI. Le verifiche leggono i valori da questo file.

- I numeri riportati in questa sezione si riferiscono al profilo corrente.
- Il profilo indica versione dello standard, riferimento usato per le misure e data.
- Nuove misure sui componenti di riferimento possono cambiare un limite senza cambiare la versione dello standard. La modifica viene annotata nel registro delle modifiche.

## Idoneità del componente al rilascio

La presenza dei sorgenti non dimostra da sola che un componente sia pronto. Nel catalogo, ogni componente riporta due voci derivate dal manifest generato della distribuzione (`smart.manifest.json`). Non si impostano nella directory del componente. Il catalogo ricava il ciclo di vita da `catalogue.json`; il livello di idoneità dipende dalle verifiche di questa pagina.

La voce **«Idoneità»** indica quali verifiche ha superato il componente:

| Indicazione | Livello | Significato |
|:---|:---|:---|
| Descritto | `described` | Il componente si carica e funziona secondo il manifest. Esiste uno scenario di prova. Un progetto può usarlo anche in produzione se ha verificato il proprio scenario nel browser. Manca ancora l’accettazione nel prodotto |
| Eseguibile in Studio | `runnable` | Come sopra, con uno scenario verificato anche in Studio. Manca ancora l’accettazione nel prodotto |
| Verificato | `verified` | Lo scenario principale ha superato la prova di accettazione |
| Accettato nel prodotto | `accepted` | Il prodotto ha accettato il componente e lo usa |
| `host-required` | `host-required` | Il componente richiede un’applicazione collegata attraverso la porta. Vedi [Dati dal server](/it/guide/smart-components/data/#porta) |

La voce **«Ciclo di vita»** indica la stabilità dell’interfaccia. «Sperimentale» significa che può cambiare tra distribuzioni: fissa la versione di SIMAI Framework nel progetto. Sostituisci un componente «obsoleto» prima che venga rimosso. Un componente «interno» non è destinato all’uso diretto. Vedi [Come aggiornare il progetto](/it/guide/connection/updating/#aggiornare-il-progetto).

## Verifiche in CI

| Ambito | Modalità |
|:---|:---|
| Ambiente | Le verifiche 7, 20–25, 33 e 36 si eseguono in modalità headless nella CI di SIMAI Framework e ui-pro sulla **compilazione candidata**. La prova del pannello (38) precede il rilascio della coppia |
| Richiesta di merge | Verifica i componenti modificati. Se cambia il core, una funzione ausiliaria o un tratto, li verifica tutti |
| Distribuzione | Per distribuire la coppia, tutti i componenti devono aver superato le verifiche |
| Problema noto | Un caso presente in `baseline.json` è segnalato come saltato insieme al collegamento. Se un problema noto smette di riprodursi, l’esecuzione fallisce così da aggiornare l’elenco |
| Attesa | I test attendono una condizione, senza pause di durata fissa |
| Limiti | Verifica 20: 15 s per componente. Verifica 22: 10 s per esempio. Verifica 23: 20 s per componente. Superare il limite fa fallire la verifica |
| Rapporto | JUnit XML, un caso per verifica |
| Tempo previsto | Circa 15 minuti per tutti i componenti, fino a 3 minuti per una richiesta di merge |

Nell’ambiente di riferimento le verifiche rispettano questi tempi e danno risultati stabili per due esecuzioni consecutive.

## Gestione degli errori

Un componente che incontra un errore mantiene utilizzabile la pagina e non presenta l’operazione incompleta come riuscita.

| Situazione | Comportamento |
|:---|:---|
| Impostazione non valida | Usa il valore predefinito |
| Caricamento degli stili non riuscito | Prosegue il rendering senza bloccare la pagina |
| Porta assente | Segnala che la funzionalità non è connessa impostando lo stato `unavailable`. Vedi [I sette stati dei dati](/it/guide/smart-components/data/#i-sette-stati-dei-dati) |
| Errore di rendering | Scrive l’errore nella console, imposta su di sé `data-sf-error` con la fase (`render`) ed emette l’evento base `sf-component-error`, che risale il DOM con `detail: {phase, message, element}`. Il [confine del frammento](/it/guide/layouts/building/interface-fragments/#confini-del-frammento) mostra lo stato di errore al posto del componente |

Il componente registra in `SF.deprecations` i nomi precedenti che ancora accetta. `SF.deprecations.list()` indica chi li usa nella pagina e `SF.deprecations.clear()` svuota l’elenco. Vedi [Alias dei nomi precedenti](/it/guide/smart-components/names/#alias-dei-nomi-precedenti) e [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/).

## Registro di debug

In sviluppo (con `?sf-debug` nell’indirizzo o `SF_BOOT_CONFIG.debug.scope`), ogni bus registra:

- Ogni ciclo, con la catena delle cause, le regole eseguite, saltate o interrotte, le letture per ogni passaggio, le risposte dell’host e le scritture applicate.
- I cicli iniziati mentre un altro era in attesa e l’effetto di `concurrency`, le risposte `cancelled` dovute a un’azione dell’utente, i dati inviati spontaneamente da una porta con la relativa operazione e le differenze di impronta rilevate al caricamento.
- I valori che attraversano il confine della composizione in ingresso e in uscita.
- La mappa delle chiavi con proprietario e lettori e la cronologia che consente di tornare agli stati precedenti.

Il registro usa frasi tratte dai file di lingua e si può esportare in JSON. In produzione non registra dati. Ecco un esempio di ciclo:

```text
Ciclo 14 · causa: list.open {id: "42"}
regola r-open eseguita
    set chosen ← id = "42"
    emit open {id: "42"}
applicato: chosen = "42"; in uscita: selected = "42"
```

## Vedi anche

- [Directory del componente e manifest](/it/guide/smart-components/folder/) descrive `examples.json`, `probe.json` e `baseline.json`.
- [Regole](/it/guide/smart-components/rules/) descrive i cicli registrati nel log.
- [Per gli strumenti di IA](/it/guide/smart-components/ai/) descrive il riepilogo dei vincoli per l’IA.
