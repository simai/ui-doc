---
title: "Preferenze di visualizzazione"
description: "Salvare e ripristinare disposizione e larghezza delle colonne, ordinamento, dimensione della pagina e altre preferenze dell’utente nel browser o in un archivio dell’host."
---

# Preferenze di visualizzazione

SIMAI Framework usa un unico archivio, `SF.Preferences`, per le modifiche che l’utente apporta a una **vista**. Può riordinare, ridimensionare, nascondere o fissare colonne, cambiare ordinamento o dimensione della pagina, ridimensionare un pannello. Senza server le preferenze restano nel browser. Un sito con impostazioni per utente, come Larena, può conservarle anche sul server e applicarle prima del primo rendering: le colonne compaiono già nella disposizione scelta dall’utente.

## Quali modifiche sono preferenze di visualizzazione?

- Le **preferenze di visualizzazione** comprendono layout, ordine, dimensioni, visibilità, ordinamento, densità e stato compresso. Salvale in `SF.Preferences`.
- **Valori dei dati e dei filtri** sono memorizzati separatamente. Un set di filtri salvato è una vista con nome che gli utenti possono condividere.

## Chiave e valore

Usa una chiave nella forma `<componente>/<istanza>`, per esempio `sf-table/cms.solutions` o `sf-resizer/menu`. L’istanza identifica in modo stabile la raccolta, il menu o l’elemento visualizzato. Forniscila tramite un attributo del componente, per esempio `preferences-key` in una tabella o `storage-key` nel [controllo di ridimensionamento](/it/smart/overlays/resizer/). Senza chiave il componente non salva preferenze: le tabelle di esempio della documentazione si aprono così nello stato iniziale.

Il componente gestisce il valore, un semplice oggetto JSON. Legge solo i campi che conosce e conserva intatti i valori in un formato più recente non supportato. Dichiara chiave, versione del formato e campi in `persistence.view_preference` nel [manifesto](/it/guide/smart-components/folder/). Vedi [Campi del valore](#campi-del-valore). Tabella e vista dati scrivono ciascuna i propri campi sotto `sf-table/<instance>`. In una composizione una chiave con `"persist": "local"` conserva la vista dell’utente. Vedi [Cronologia e persistenza](/it/guide/smart-components/assemblies/#cronologia-e-persistenza).

## Campi del valore

Questi campi provengono da `persistence.view_preference` nei manifesti per la versione `ui-da57c86bfa12` e i relativi pacchetti. Questo riferimento viene aggiornato con i manifesti.

### `<sf-resizer>`

La chiave è `sf-resizer/<storage-key>` e la versione del formato è `v: 1`. «Sì» nella colonna «Primo rendering» indica che il server può includere il campo nel blocco `data-sf-preferences` della pagina.

| Campo | Tipo | Chi scrive | Primo rendering | Significato |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | Sì | Larghezza del pannello in pixel CSS dopo il trascinamento della maniglia. Quando viene applicata, è limitata da `min` e `max`. |
| `folded` | `boolean` | `sf-resizer` | No | Indica se il pannello `collapsible` è compresso. Alla riapertura torna alla larghezza `width`. |

### `<sf-view-table>`

La chiave dell’istanza è `sf-table/<preferences-key>`. Quella condivisa è `sf-table/*`. La versione del formato è `v: 1`. «Sì» indica che il server può includere il campo nel blocco `data-sf-preferences` per il primo rendering.

| Campo | Tipo | Chi scrive | Primo rendering | Significato |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Sì | Layout per chiave di colonna: `visible` (booleano), `width` (lunghezza CSS), `order` (numero) e `pinned` (`start` o `end`). Questi valori prevalgono sulle impostazioni dell’applicazione. Le colonne assenti conservano le sue impostazioni. |
| `widths` | `object` | `sf-view-table` | Sì | Larghezze impostate per trascinamento, indicizzate per chiave di colonna e memorizzate come `"<N>px"`. Con `remember-widths`, la tabella può salvarle sotto una propria chiave anche senza `preferences-key`. |
| `view` | `object` | `sf-view-table` | Sì | Aspetto della tabella: densità (`normal` o `compact` per l’intero elenco), righe alternate, linee, `singleLine` e `stickyHead`. Il valore `spacious` salvato prima della 1.30.0 viene letto come `normal`. `sf-table/*` vale per tutte le tabelle dell’utente. I valori dell’istanza hanno la precedenza. |
| `sort` | `array` | `sf-view` | Sì | L'ordine di ordinamento dell'utente come `[{key, direction}]`. La visualizzazione dei dati che include scrive e legge questo campo in modo che la sua prima richiesta utilizzi l'ordine salvato. |
| `pageSize` | `integer` | `sf-view` | Sì | La dimensione della pagina selezionata dall'utente. La visualizzazione dei dati scrive e legge in modo che la sua prima richiesta richieda che molti record. |

## Dove salvare le preferenze

| Posizione | Quando utilizzato | Come funziona |
|:---|:---|:---|
| Browser | Sempre | Memorizzato in `localStorage` sotto `sf-pref:<key>`. Serve anche come cache di primo rendimento. |
| Account dell’utente sul server | Quando la pagina collega un archivio dell’host | Usa `SF.Preferences.useHost(adapter)`. I valori forniti dall’host prevalgono su quelli del browser. |

La copia del browser è condivisa da chiunque acceda al sito da quel browser. Per preferenze distinte per utente, includi nella pagina generata dal server tutte le chiavi che la pagina legge, usando `null` se l’utente non ha un valore salvato. Vedi [Collegare un archivio dell’host](#collegare-un-archivio-dell-host). In caso contrario potrebbe comparire la disposizione di un altro utente, oppure riapparire una vecchia copia locale dopo un ripristino su un altro dispositivo.

Le scritture del browser sono immediate. Le scritture del server hanno un ritardo di 400 ms per chiave. Quando l'utente lascia la pagina, le scritture in sospeso vengono inviate immediatamente. I componenti ricevono anche valori aggiornati quando una preferenza cambia in un'altra scheda.

Il contratto di SIMAI Framework verifica che i componenti accedano all’archivio tramite l’API delle preferenze, senza usare direttamente `localStorage`.

## Collegare un archivio dell’host

`SF.Preferences` è disponibile al termine dell’esecuzione di `core.js`. Collega l’archivio dell’host in uno script inline subito dopo, prima che il loader carichi gli elementi smart:

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

L’adattatore richiede `save`. I metodi `remove` e `load` sono facoltativi. `load(keys)` riceve un array di chiavi e restituisce una promise per un oggetto `{key: value}`. L’esempio codifica ogni chiave con `encodeURIComponent` e le unisce con virgole nell’URL. Restituisci `null` quando l’utente corrente non ha un valore salvato. Se ometti una chiave dalla risposta, la copia locale viene conservata. Usa `keepalive: true` perché le scritture in sospeso vengono inviate a `pagehide`.

`save` riceve solo chiave e valore. Prevale l’ultima scrittura. Se la promise di `save` o `remove` viene rifiutata, `SF.Preferences` registra un avviso senza riprovare. Se le preferenze possono cambiare da dispositivi diversi e devi evitare aggiornamenti persi, gestisci i conflitti nell’adattatore. Conserva la revisione ricevuta dal server e inviala con la scrittura successiva, per esempio nell’intestazione `If-Match`. Se la scrittura è rifiutata, leggi il valore attuale, unisci le modifiche e riprova.

Per applicare il layout di un utente anche alla prima visita da un nuovo dispositivo, incorpora le sue preferenze nella pagina. Il componente le legge prima del suo primo rendering:

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

Includi tutte le chiavi lette dalla pagina. Se l’utente non ha salvato un valore, usa `null`, come per `sf-tabs/vm-record` nell’esempio. In questo modo rimuovi la copia del browser, compresi i layout di un utente precedente e quelli ripristinati su un altro dispositivo.

Posizionare il blocco in qualsiasi punto della pagina prima che i componenti siano collegati. Viene letto una volta, nella prima ricerca delle preferenze.

In JavaScript, `SF.Preferences.preload(values)` fa la stessa cosa. I valori che differiscono dalla copia del browser lo sostituiscono e gli abbonati ricevono l'aggiornamento. La tabella applica il nuovo layout sulle colonne fornite dall'host. Qualsiasi colonna mancante dalla preferenza ritorna alle impostazioni dell'host.

## Leggere e scrivere le preferenze

| Metodo | Comportamento |
|:---|:---|
| `read(key)` | Restituisce immediatamente il valore host se fornito, altrimenti il valore del browser. |
| `readMerged(...keys)` | Combina i valori campo per campo, dal generale allo specifico. Per esempio, applica i valori condivisi di `sf-table/*` e poi quelli di `sf-table/<instance>`. |
| `write(key, value)` | Salva la visualizzazione. Se il valore corrisponde già al valore memorizzato, salta sia la richiesta di scrittura che quella di host. |
| `remove(key)` | Reimposta la visualizzazione rimuovendola dal browser e dal server. |
| `subscribe(key, fn)` | Riceve aggiornamenti da altre schede o dall’host e riceve `null` dopo `remove(key)` nella stessa pagina. Restituisce una funzione per annullare l’iscrizione. |
| `load(keys)` | Richiede le chiavi che l’host non ha ancora fornito, per esempio quando un componente compare in seguito. |
| `flush()` | Invia subito le scritture in sospeso. Non restituisce valori. |

## Preferenze di layout della tabella e livello delle porte

Per `<sf-view>`, due posizioni memorizzano il layout della colonna:

- **La preferenza** in `sf-table/<preferences-key>` conserva i campi elencati sopra. La vista la legge prima della prima richiesta: l’ordinamento e la dimensione della pagina sono già quelli scelti dall’utente, e le prime colonne visualizzate rispettano il layout salvato. Ordinamento e dimensione della pagina sono memorizzati soltanto qui.
- **Il livello personale della porta** è `data.column_settings.layers.personal` nella risposta dell’applicazione. Se cambiano le colonne, la vista invia all’applicazione l’intento `settings.save_personal` insieme alla revisione del livello. L’applicazione verifica la revisione prima di salvare il layout.

Una modifica alle colonne viene scritta in entrambi i punti. Per visualizzarle, la tabella parte da `data.columns` nella risposta dell’applicazione, compresi ordine, larghezza e visibilità, quindi applica la preferenza. La vista usa la revisione del livello della porta per le scritture. I livelli della porta non sono applicati direttamente alla tabella.

Per ritrovare un layout su più dispositivi, collega un archivio dell’host e includi i valori in `data-sf-preferences`, oppure usa il livello personale per costruire `data.columns`. La risposta deve contenere il livello personale e la sua revisione, o almeno un `target` con la revisione. Senza questo dato la vista non invia modifiche alle impostazioni delle colonne. Vedi [Preset e impostazioni delle colonne](/it/sets/view/table/#modelli-e-impostazioni-delle-colonne).

## Ordine di precedenza

Per ogni campo, i valori successivi sovrascrivono quelli precedenti:

1. Valori predefiniti del componente.
2. L'host predefinito per l'istanza, fornito nei dati dell'applicazione. Per una visualizzazione dei dati, questo è `data.columns` con il suo ordine, larghezze e visibilità.
3. Le preferenze condivise della tabella dell'utente (`sf-table/*`), tra cui densità, strisce e avvolgimento.
4. Le preferenze dell’utente per questa istanza (`sf-table/<instance>`).

## Ripristinare una vista

I componenti che salvano la vista offrono un comando di ripristino accanto alle impostazioni. Nella tabella, **Ripristina** rimuove `columnSettings` e `widths`, conservando ordinamento, dimensione della pagina e `view`. In `<sf-view>` scrive inoltre un layout vuoto `{}` nel livello personale della porta con la relativa revisione. Per ripristinare la larghezza di un pannello, fai doppio clic sulla maniglia.

Chiamando `SF.Preferences.remove(key)` dalla pagina si rimuove l'intero valore sia dal browser che dall'host. Una tabella aperta ripristina immediatamente le colonne dell'applicazione. La visualizzazione dei dati aperti mantiene attivo l'ordine di ordinamento e le dimensioni della pagina fino al caricamento. Per reimpostare immediatamente anche questi, un pulsante **Reimposta vista tabella** a livello di pagina esegue tutti e tre i passaggi:

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## Componenti che memorizzano le preferenze di visualizzazione

- Il [controllo di ridimensionamento](/it/smart/overlays/resizer/) salva la larghezza del pannello in `sf-resizer/<storage-key>`.
- [visualizzazione dati](/it/sets/view/table/) memorizza il layout della tabella, l'ordinamento e le dimensioni della pagina sotto `sf-table/<preferences-key>`.
- La Larena [menu admin](/it/sets/admin/admin-menu/) memorizza lo stato di collasso e la sezione aperta sotto `sf-admin-menu/main`. I ridimensionatori della colonna di navigazione della porta memorizzano le loro larghezze sotto `sf-resizer/admin-nav-first` e `sf-resizer/admin-nav-second`.

Le [schede](/it/smart/navigation/tabs/) con `configurable` comunicano ordine e schede nascoste tramite `sf-tabs-settings-change`. L’applicazione li salva nel proprio archivio oppure con `SF.Preferences.write('sf-tabs/<key>', {v: 1, order, hidden})`, quindi li ripristina con `setSettings()`. Come nelle tabelle e nei pannelli, `v` indica la versione del formato.

## Vedi anche

- [Cronologia e persistenza](/it/guide/smart-components/assemblies/#cronologia-e-persistenza): il flag `persist` nelle chiavi della composizione.
- [Dati del server](/it/guide/smart-components/data/) descrive i dati forniti dall'applicazione.
- [Regole di interazione dei componenti](/it/guide/standards/interaction-rules/) spiega come i componenti condividono le preferenze degli utenti tramite `SF.Preferences`.
