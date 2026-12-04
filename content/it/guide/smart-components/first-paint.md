---
title: "Primo disegno e caricamento differito"
description: "Istantanee riproducibili e compatte, segnaposto basati sul markup reale, livelli chiusi e idratazione dei componenti smart. La verifica 24 controlla la stabilità del layout nelle tre fasi. Codice e dati possono avviarsi subito, alla prima visualizzazione o all’apertura."
---

# Primo disegno e caricamento differito

La struttura della schermata deve essere visibile dal primo fotogramma, anche se parte del codice e dei dati servirà solo in seguito. Ogni componente offre quindi una vista iniziale. Il primo disegno della composizione riunisce le viste iniziali delle sue parti. Per ciascuna parte si stabilisce anche quando avviarla. La stessa regola di avvio vale per codice e dati.

## Ogni componente ha una vista iniziale

La vista iniziale è ciò che si vede prima che arrivi il codice. Serve a **ogni** componente smart, dal pulsante alla tabella. Altrimenti la sua posizione resterebbe vuota nel primo fotogramma della composizione. I dati determinano quale forma assume la vista.

| Componente | Vista iniziale |
|:---|:---|
| Aspetto già determinato dalle impostazioni, come per un pulsante, un campo, le schede o un interruttore | Markup statico con l’aspetto definitivo del componente, ancora privo di interattività |
| Dati disponibili in seguito, come per un albero, un menu o un selettore di profilo | Segnaposto con barre al posto del testo e con le stesse dimensioni della vista caricata |
| Livello chiuso, come una finestra, un pannello laterale, un pannello a comparsa o un menu | Il livello viene generato chiuso. La vista iniziale contiene solo il pulsante di apertura, se previsto |

Tutti i componenti smart di SIMAI Framework includono la vista iniziale. Anche i nuovi componenti la forniscono fin dalla prima distribuzione.

## Istantanee generate durante la build

La build acquisisce la vista iniziale direttamente dal componente. Apre nel browser ogni esempio di ciascun componente, con i file della versione e il Loader effettivo, quindi salva il risultato del rendering.

| File | Contenuto |
|:---|:---|
| `static/<modello>/<esempio>.html` | Elemento host con gli attributi, un blocco JSON per elenchi e oggetti e il markup generato con il contrassegno `data-sf-static` |
| `static/<modello>/<esempio>.skeleton.html` | Segnaposto dello stesso esempio per un componente che riceve i dati in seguito |
| `static/sheets.json` | Fogli di stile necessari al markup (Core, componente, icone, famiglie di utilità e foglio delle utilità richiesto dal Loader nei tempi di inattività) e indicazione dell’eventuale classe del tema richiesta su `<html>` |

- Gli esempi provengono da `examples.json`. Se un componente non ne contiene, viene acquisita la vista predefinita.
- L’istantanea è stabile quando tre letture consecutive danno lo stesso risultato.
- **I livelli chiusi vengono acquisiti chiusi.** Per finestre, pannelli laterali, pannelli a comparsa, menu ed elenchi a discesa, l’istantanea contiene solo il pulsante di apertura, se previsto. I contenuti nascosti del livello restano esclusi dalla vista iniziale.
- **Il limite per un’istantanea è 8 KB.** Un esempio più grande deve dichiarare `"first-paint": {"max-bytes": N, "why": "…"}` per superare la verifica. Applicando questa regola, l’istantanea di `sf-input-country` è passata da 107 a 1,7 KB.
- **L’istantanea è riproducibile.** Due acquisizioni generano gli stessi byte grazie alle condizioni seguenti.
  - L’acquisizione attende il caricamento del carattere del testo (Inter). Le pagine effettive mantengono `font-display: optional`.
  - L’orario della pagina è fisso, 2026-10-27T12:00:00+03:00, salvo che l’esempio ne dichiari un altro in `"first-paint": {"now": "…"}`.
  - L’istantanea esclude i risultati delle misurazioni del codice, come dimensioni e scostamenti in pixel, ritagli, spostamenti e variabili CSS impostate in pixel dal componente.
  - I contrassegni di caricamento (`loaded` e `sf-icon-loaded` per `sf-icon`) vengono esclusi.
  - Un elenco o un oggetto di impostazioni viene scritto una volta sola, in un unico blocco JSON.
- Le istantanee sono salvate nel repository insieme ai sorgenti. La build del pacchetto e la CI della documentazione possono quindi funzionare senza browser.
- Lo strumento di acquisizione dispone di una modalità di verifica. Segnala un errore se manca un’istantanea o se quella salvata differisce dal rendering attuale del componente. La verifica viene eseguita per la coppia di distribuzioni candidata al rilascio. **Un’istantanea obsoleta blocca il rilascio.**

```sh
# Rigenera tutte le istantanee dalla build
node scripts/snapshot-first-paint.mjs <directory-build>
# Verifica senza scrivere file
node scripts/snapshot-first-paint.mjs <directory-build> --check
```

Il solo `core.css` non basta. Un interruttore richiede altri dieci fogli di stile e la classe `theme-light` o `theme-dark` su `<html>`. Per questo la pagina che genera l’istantanea include i fogli elencati in `sheets.json`.

## Segnaposto di caricamento

Un componente che riceve i dati in seguito li dichiara nel manifest e mantiene il segnaposto fino al loro arrivo.

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- **Il segnaposto viene ricavato automaticamente dall’istantanea.** Al posto di ogni testo appare una barra della stessa dimensione del carattere (una riga con puntini di sospensione o testo ritagliato). I valori vengono svuotati e le immagini diventano superfici a tinta unita. L’host riceve `data-sf-first-paint="skeleton"` e `aria-busy="true"`.
- **Si scrive `skeleton.html` a mano solo quando la generazione automatica dà un risultato errato**, di solito quando un’impostazione determina quante righe ripetere. Il modello manuale sostituisce quello generato e legge il numero di righe dall’impostazione.

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- Il segnaposto legge solo le impostazioni. Non accede ai dati.
- L’ingombro del segnaposto coincide con quello della vista caricata, per qualsiasi dato. Il testo di lunghezza variabile occupa un numero prefissato di righe, una con puntini di sospensione o più righe con ritaglio e la stessa altezza minima.
- Il segnaposto funziona senza script ed è visibile prima dell’esecuzione del codice.
- Un componente senza porta e senza dati differiti non richiede un segnaposto. La sua vista iniziale è il markup statico.
- **Una sola pulsazione per gruppo.** L’animazione si applica all’intero segnaposto tramite `.sf-skeleton--animation-pulse` sul contenitore. Con `prefers-reduced-motion` il segnaposto rimane fermo. Sui processori lenti, animare il gruppo invece di ogni singola barra accelera sensibilmente il disegno delle righe.

Il **segnaposto di un componente con porta** usa il vero markup della riga o della scheda, con barre al suo interno. Il numero di ripetizioni viene dall’impostazione che limita i dati, ossia dimensione della pagina, limite delle righe o quantità prevista dichiarata, come `expected-columns` per `sf-view` e `sf-admin-menu`. Gli stessi stili, comprese media query e container query, assegnano così a segnaposto e dati il medesimo ingombro a qualsiasi larghezza.

- Quando la dimensione dipende da dati che le impostazioni non anticipano (layout di un record o numero di voci del menu), il componente mantiene **un ingombro esterno stabile**. Occupa la propria area o il `min-block-size` dichiarato. Il contenuto può crescere nella sua area di scorrimento interna.
- **Fa eccezione la pagina elenco.** Ha una sola area di scorrimento e l’elenco non diventa mai un’area scorrevole separata (decisione del responsabile del 15 ottobre 2026). Il segnaposto ricava dalle impostazioni la forma prevista dei dati.

**Il componente espone le proprie dimensioni.** Se la pagina deve riservargli spazio in anticipo, il componente pubblica variabili CSS calcolate dai token dimensionali e ne documenta la formula. Per esempio, `sf-view-table` espone `--sf-table-row-block-size-<dimensione>`, `--sf-table-head-block-size-<dimensione>` e `--sf-table-toolbar-block-size-<dimensione>`.

I componenti che ricevono dati in seguito includono un segnaposto ricavato dall’istantanea. Tra questi figurano `sf-tree`, `sf-menu`, `sf-list`, `sf-list-feed` e `sf-profile-picker`. Solo `sf-profile-picker` usa un segnaposto scritto a mano, un pulsante chiuso con una barra al posto del nome del profilo (`{"file": "skeleton.html", "late": ["profiles"]}`).

## Idratazione nel browser

L’elemento interattivo che subentra al markup già presente si comporta nel modo seguente.

1. **Riutilizza o sostituisce** i figli contrassegnati con `data-sf-static` già al primo rendering, in un solo fotogramma, evitando di disegnarsi accanto a essi.
2. **Produce lo stesso DOM** con le stesse impostazioni.
3. **Legge i valori iniziali dagli attributi dell’host** e dal blocco JSON `<script type="application/json" data-sf-settings>`, indipendentemente dai figli già presenti. Un’eventuale discrepanza non può quindi invertire lo stato.
4. **Invia al modulo lo stesso valore** del markup iniziale.

L’idratazione è implementata una sola volta nella base comune degli elementi smart. Se il markup di una parte è già presente all’interno di quello del padre, la parte riutilizza la propria porzione prima del rendering e non si disegna due volte. Un componente con dati differiti conserva il segnaposto iniziale fino all’arrivo dei dati, quindi lo sostituisce in un solo fotogramma.

Core lascia visibile la pagina. Prima della definizione del tag nasconde soltanto gli elementi che non hanno né markup iniziale né segnaposto.

## Spazio riservato prima del caricamento del codice

Prima che il codice sia disponibile, l’elemento smart occupa esattamente lo spazio assegnato dalla pagina.

- **Se la vista iniziale è già nel markup** (`data-sf-static`), l’elemento la mostra e ne assume l’ingombro.
- **Se la vista iniziale è assente**, mantiene solo l’altezza dichiarata dalla pagina (`block-size`, `min-block-size` o `--sf-skeleton-block-size`).
- **Core non deduce la forma del componente.** Il solo numero di righe (`--sf-skeleton-rows`) non riserva spazio. Per i segnaposto `rows`, `record` e `menu`, Core non disegna barre interne. I segnaposto `block` e `line` riempiono lo spazio dichiarato con una sola barra.

L’ingombro deriva dalla pagina o dalla vista iniziale. Se la pagina non include una vista iniziale o un segnaposto e non dichiara dimensioni, l’elemento crescerà al momento del rendering.

Il componente viene visualizzato solo dopo il caricamento dei propri stili. Si evita così un fotogramma di testo privo di formattazione. Vedi [Ordine di caricamento](/it/guide/smart-components/runtime/#ordine-di-caricamento).

Nel markup generato dal server, l’attributo `data-sf-skeleton` indica il segnaposto. Per ciascun componente, il manifest della versione (`smart.manifest.json`) specifica la forma in `presentation.skeleton.shape`.

| Valore | Comportamento prima del caricamento del codice |
|:---|:---|
| `rows`, `record`, `menu` | Mantengono l’altezza dichiarata e restano vuoti finché il componente non disegna il proprio segnaposto |
| `block` | Riempie lo spazio dichiarato con una sola barra. Se l’altezza è assente, usa quella di un controllo di dimensione 1 |
| `line` | Occupa una riga di testo con una barra in linea |
| `none` | Nessun segnaposto. Si usa per elementi in linea nel testo e per livelli che si aprono sopra la pagina, dove un segnaposto sposterebbe la riga che contiene l’elemento |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

Il segnaposto è visibile e pulsa soltanto finché l’elemento non è definito (`:not(:defined)`) e non contiene la vista iniziale. Con la preferenza di sistema per il movimento ridotto rimane fermo. La schermata di attesa del Loader (`SF_BOOT_CONFIG.preloader`) compare solo nelle pagine prive sia di vista iniziale sia di segnaposto. La tabella seguente e il riferimento di ciascun componente indicano il segnaposto disponibile prima che arrivi il codice.

### Forma dei componenti

Questa sezione deriva dai manifest della versione `ui-da57c86bfa12` e dei pacchetti e viene aggiornata insieme a essi. La forma è dichiarata in `presentation.skeleton.shape`. Un componente che usa un proprio segnaposto durante il caricamento dei dati dichiara `while_loading: template`.

| Forma | Componenti |
|:---|:---|
| `rows` | `<sf-chat-threads>` (segnaposto proprio), `<sf-view>` (segnaposto proprio), `<sf-view-table>` (segnaposto proprio) |
| `record` | `<sf-view-properties>` (segnaposto proprio) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (segnaposto proprio), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (segnaposto proprio), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (segnaposto proprio), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

Non dichiarano alcuna forma i seguenti componenti: `<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## Primo disegno di una composizione

La build di SIMAI Framework compone automaticamente il primo fotogramma per ogni layout e ogni esempio.

- Al posto di ciascun ruolo inserisce l’host della parte con il markup statico se i dati sono già noti durante la build. In caso contrario inserisce il segnaposto, ricavando il numero di righe dalle impostazioni del ruolo.
- Il risultato è distribuito in `static/<layout>/<esempio>.html`. Il file `static/sheets.json` elenca gli stili di **tutte** le parti, anche di quelle non ancora avviate. Per disegnare il segnaposto bastano gli stili della parte, mentre il suo codice può attendere.
- Nell’intestazione della pagina vengono inseriti elementi `<link rel="modulepreload">` per Core e per le parti da avviare subito. Su una rete lenta questo accorgimento ha ridotto da 2,5 a 1,5 secondi il tempo necessario per vedere una schermata utilizzabile.

Nello stesso passaggio in cui dispone le parti, `SF.Assembly` trasferisce nel layout attivo gli host già presenti nel markup. Ogni parte riutilizza quindi il proprio contenuto.

## Tre fasi senza spostamenti del layout

| Fase | Cosa vede l’utente |
|:---|:---|
| Sono arrivati HTML e stili | La vista iniziale dell’intera composizione forma il primo fotogramma. La richiesta alla porta dichiarata è già partita |
| È arrivato il codice | Ogni parte riutilizza il markup esistente entro lo stesso ingombro |
| Sono arrivati i dati | In un solo fotogramma il contenuto sostituisce il segnaposto |

:::diagram {engine=mermaid title="Tre fasi di caricamento: vista iniziale, idratazione e arrivo dei dati"}
flowchart LR
  html["HTML e stili: vista iniziale dell’intera composizione"] --> code["Arriva il codice: le parti riutilizzano il markup"]
  code --> data["Arrivano i dati: il contenuto sostituisce il segnaposto"]
:::

Il passaggio tra le fasi non deve spostare gli elementi. La verifica 24 controlla questa condizione.

- Ogni istantanea viene inserita nella pagina con i propri fogli di stile e Core in `<head>`. Il codice dei componenti viene ritardato.
- L’ingombro del componente, o di ciascuna parte di una composizione, viene misurato con larghezze di 1280 e 390 px nelle tre fasi: caricamento dei fogli di stile, idratazione del markup e arrivo dei dati differiti. Un contenitore chiuso si misura in posizione aperta.
- Le misurazioni iniziano solo dopo il caricamento dei fogli di stile del primo fotogramma. La prima fase corrisponde all’ultimo fotogramma prima dell’esecuzione del codice, con tutti i caratteri della pagina già caricati.
- La tolleranza è di ±0,5 px. Per ogni eccezione nota vengono registrati il motivo e lo spostamento misurato.

Le eccezioni note riguardano un sottoinsieme del carattere delle icone che aumenta di 1 px l’altezza della riga e un’etichetta che la pagina passa come testo accanto al markup iniziale.

## Quando avviare una parte

Ogni ruolo di una composizione può indicare quando avviare la relativa parte.

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | Momento di avvio |
|:---|:---|
| `now` (predefinito) | Insieme alla composizione |
| `visible` | Quando l’area della parte entra per la prima volta nella porzione visibile dello schermo |
| `opened` | Quando si apre la scheda, la sezione, la voce di una fisarmonica, la finestra o il pannello che contiene la parte |

## Una strategia di avvio comune per codice e dati

:::diagram {engine=mermaid title="Avvio differito: fino all’avvio è visibile il segnaposto, poi codice e dati vengono caricati una sola volta"}
stateDiagram-v2
  state "In attesa: segnaposto, senza codice né dati" as waiting
  state "Avvio: caricamento di codice e dati" as starting
  state "Avviata" as started
  [*] --> waiting
  waiting --> starting: la parte viene aperta o diventa visibile
  starting --> started: arrivano i dati
  started --> started: chiusura e riapertura
:::

Prima dell’avvio di una parte valgono queste regole.

- Il codice non viene caricato per conto della parte.
- La parte non invia richieste all’host. Non vengono richiesti neppure i dati letti esclusivamente da parti che devono ancora avviarsi.
- Le regole del ruolo restano inattive e gli eventi della parte non vengono accodati.
- La parte mostra la propria vista iniziale con `aria-busy="true"`.

Lo stesso vale per una parte il cui ruolo è nascosto da `if`. Finché la condizione è falsa, la parte rimane inattiva e il suo codice non viene caricato. L’avvio avviene la prima volta che `if` risulta vero. Inoltre, se un elemento smart si trova in un contenitore chiuso (`[hidden]`, `[inert]`, `<details>` o `<dialog>` chiusi), Loader ne rimanda il caricamento del codice fino all’apertura del contenitore.

Dopo l’avvio valgono queste regole.

- Una parte avviata rimane attiva. Se si chiude e riapre la scheda, ciò che è rimasto invariato non viene caricato di nuovo.
- **Una parte già avviata in un contenitore richiuso rinvia fino alla riapertura le letture attivate dai suoi collegamenti.** Mentre il contenitore è chiuso mantiene il contenuto precedente con `aria-busy="true"`. Alla riapertura esegue una sola lettura con i valori correnti, indipendentemente dal numero di modifiche ricevute. Le letture richieste come azione da una regola avvengono invece senza rinvio. Di conseguenza, quando il pannello passa a un altro record, non rilegge le sezioni delle schede chiuse.
- Il codice condiviso da più ruoli viene caricato con il primo ruolo. Gli altri attendono il proprio momento di avvio.
- È la composizione a decidere quando avviare una parte.
- I comandi che aprono una parte differita devono essere disponibili subito. Le schede, le intestazioni delle sezioni e i pulsanti delle finestre sono utilizzabili da tastiera e con un lettore di schermo. Per aprire la scheda di un pannello differito, premi Invio o Spazio. Le frecce spostano soltanto il focus.

Ogni elemento dispone dei valori di base `shown` (la parte è visibile in un contenitore aperto) e `started` (la composizione l’ha avviata). Sull’elemento sono esposti gli attributi `data-sf-started` e `data-sf-start`.

Un contenitore che conserva l’ingombro della parte anche quando appare chiuso, come un pannello compresso con `block-size: 0`, comunica il proprio stato tramite `aria-expanded` o `hidden`. Il runtime legge questi attributi anziché dedurre lo stato dalle dimensioni.

## Aprire una parte da una scheda

Per avviare una parte con `opened` all’apertura di una scheda, sezione o finestra, il layout colloca il ruolo nel pannello del contenitore, per esempio in una scheda di `sf-tabs`, in una sezione di `sf-accordion`, nel contenuto di `sf-modal` o in un elemento `<details>`.

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- Il contenitore mostra il pannello rimuovendo `hidden` e lo chiude ripristinando `hidden`. Una parte che funge da contenitore deve rispettare questo comportamento.
- Il runtime avvia il ruolo `opened` quando tra il ruolo e l’host della composizione non ci sono elementi con `hidden`, né elementi `<details>` o `<dialog>` chiusi.
- Non occorrono regole, chiavi o collegamenti dedicati. Il contenitore si avvia subito e le sue schede aprono le parti.
- Se le schede provengono da un elenco di record, il layout colloca un ruolo per ogni record all’interno del pannello. Vedi [All’interno del pannello del contenitore](/it/guide/smart-components/assemblies/#dentro-un-pannello-contenitore).

## Una sezione di un record

La scheda del record mostra una sezione alla volta. Se la porta host supporta `group.load {record_id, group, reason}` (funzionalità `group-load`), la prima risposta contiene il titolo e la versione del record, la struttura delle sezioni e i campi di una sola sezione. Ogni sezione successiva richiede i propri campi all’apertura. Anche un host senza questa funzionalità è supportato. In tal caso l’adattatore richiede l’intero record una sola volta per versione e ricava le sezioni dalla risposta.

La porta `simai.property-view-port` include `group.load`. Il componente `sf-view-properties` del pacchetto `view` usa questa operazione per leggere le sezioni. Su un host privo di `group-load` usa `record.load`. All’apertura del record richiede il titolo e la prima sezione. Le altre vengono richieste alla prima apertura. Una scheda chiusa non avvia richieste e tornare a una scheda già aperta non ne avvia una nuova.

La versione del record è unica e condivisa da tutte le sezioni. `group.load` restituisce la versione dell’intero record e `group.save` la rimanda all’host per il confronto. Vedi [Modifiche e conflitti](/it/guide/smart-components/data/#modifiche-e-conflitti).

## Altri contenuti caricati su richiesta

- Il codice di una parte non viene richiesto finché la condizione `if` è falsa, il contenitore è chiuso o il criterio di avvio `start` impostato su `opened` o `visible` non è soddisfatto.
- Gli editor dei campi di `sf-view-properties` vengono caricati su richiesta. Finché il record è chiuso, il loro codice non viene scaricato.
- Anche i componenti del pacchetto `view` forniscono una propria vista iniziale. Per `sf-view-properties` il segnaposto rappresenta le schede delle sezioni e le schede dei gruppi di campi.

## Quando usare il caricamento differito

- Schede di record con sezioni e pannelli a schede.
- Fisarmoniche e pannelli a schede con contenuti pesanti.
- Finestre e pannelli laterali il cui contenuto serve solo all’apertura.
- Pagine lunghe e pannelli di amministrazione con più widget.
- Tabelle poste sotto la porzione inizialmente visibile della pagina.
- Pagine di documentazione con decine di esempi.

## Vedi anche

- [Markup e modelli](/it/guide/smart-components/markup/) spiega come viene riutilizzato il markup statico.
- [Caricamento e ambiente condiviso](/it/guide/smart-components/runtime/) descrive l’ordine di caricamento, il rendering dopo l’arrivo degli stili e il supporto dei browser.
- [Composizioni](/it/guide/smart-components/assemblies/) descrive i ruoli e i layout.
- [Dati dal server](/it/guide/smart-components/data/) presenta la porta e la fonte dei dati.
- [Verifiche](/it/guide/smart-components/quality/) descrive le verifiche 24 e 33.
- [Regole per gli autori](/it/guide/smart-components/authors/) spiega quando rigenerare un’istantanea e quando incrementare la versione.
