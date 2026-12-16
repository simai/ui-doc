---
title: "Calendario"
description: "Permette di scegliere data, data e ora, ora del giorno o intervallo, direttamente nella pagina o in un pannello accanto al campo."
---

# Calendario

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.2]{variant=outline scheme=on-surface size=1/2}

Il calendario permette di scegliere una data, un intervallo, una data con ora o un’ora del giorno. Puoi spostarti tra mesi e anni. Usalo quando la data è più facile da trovare nel calendario che da digitare. Se si lavora soprattutto da tastiera basta un [campo di input](/it/smart/forms/inputs/).

Lo stesso vale per la classe . [Calendario ](/it/components/forms/datepicker/): Il calendario `<sf-input-date>` è conforme a questo componente.

## Esempio

:::example {id="smart-components/datepicker/overview" label="Esito" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Per impostazione predefinita, il componente è un campo con firma e icona del calendario; il calendario si apre con un clic o attraverso la tastiera:

```html
<sf-input-date label="Data della riunione" name="meeting" value="2026-09-03"></sf-input-date>
```

`label` mostra l’etichetta sopra il campo. Se la pagina presenta già l’etichetta, ad esempio accanto al campo in una scheda, ometti `label` e passa `aria-label`. Il controllo nativo riceve il nome accessibile e l’etichetta compare una sola volta.

`value` definisce la data selezionata sotto forma di `GHG-MM-GG`. Il giorno selezionato nel calendario è riempito del colore principale. Dopo aver selezionato un giorno, la finestra viene chiusa; `close-on-select="false"` la mantiene aperta.

### Aiuto accanto all’etichetta

`help` • [riferimento](#attributi)

`help` aggiunge dopo l’etichetta un «?» che apre una spiegazione facoltativa senza aumentare l’altezza della riga. Il nome del pulsante riprende l’etichetta, ad esempio «Altre informazioni: data di consegna». `hint` è il suggerimento sempre visibile sotto il campo.

:::example {id="smart-components/datepicker/help" label="Pulsante di aiuto accanto all’etichetta"}
:::

## Varianti

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

`size` sceglie il livello della scala dimensionale del campo: `1/2`, `1` o `2`.

:::example {id="smart-components/datepicker/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Periodo

`range`, `start-value`, `end-value` • [riferimento](#attributi)

`range` abilita la scelta di un intervallo. Il primo clic fissa l’inizio e il secondo la fine. Se la seconda data precede la prima, il componente scambia gli estremi. Un solo campo mostra l’intervallo, ad esempio «01/09/2026 – 07/09/2026». `start-value` e `end-value` impostano gli estremi iniziali. Per mostrare due campi, come arrivo e partenza, inserisci due calendari.

:::example {id="smart-components/datepicker/range" label="Periodo del rapporto"}
:::

### Giorni festivi

`weekend` • valore predefinito lingua della pagina • [riferimento](#attributi)

Il calendario mostra in rosso i giorni di riposo e aggiunge «giorno di riposo» al nome accessibile. Per impostazione predefinita usa i giorni previsti dalla lingua della pagina: sabato e domenica per `ru`, venerdì e sabato per `ar-EG`. `weekend="none"` elimina l’evidenziazione se il prodotto considera lavorativi quei giorni. Per scegliere altri giorni indica i numeri da `0` (domenica) a `6` (sabato), ad esempio `6,0`.

:::example {id="smart-components/datepicker/weekend" label="Esterni per lingua e senza esterni"}
:::

### Giorni speciali

`holidays` • valore predefinito vuoto • [riferimento](#attributi)

Il sito passa festività e variazioni del calendario tramite `{date, kind, name}`, come proprietà o JSON nell’attributo. `holiday` e `day-off` (riposo compensativo) hanno l’aspetto di un giorno di riposo. `working-day` (giorno di riposo reso lavorativo) ha quello di un feriale. Un punto compare sotto il numero. Il nome della ricorrenza entra nel nome accessibile e nella riga sotto la griglia per il giorno indicato, con il focus o selezionato. I calendari nazionali sono a carico del sito.

:::example {id="smart-components/datepicker/holidays" label="Festa, spostamento e giorno lavorativo"}
:::

### Data e ora

`mode`, `date`, `min-time` • [riferimento](#attributi)

`mode` sceglie cosa definisce il campo:

- `date` (predefinito) ________________________ Data nel calendario; valore `GHG-MM-GG`;
- `datetime` } Data e ora: calendario e sotto di esso una linea temporale; valore `GHG-MM-GGT- Cosa?`;
- `time` } Solo l'ora del giorno: finestra della timeline, valore `- Cosa?`, icona del campo `schedule`.

`min-time` e `max-time` (`- Cosa?`) limitano il tempo in ogni giorno, `minute-step` (da 1 a 60, predefinito 1) definisce l'intervallo di minuti dal inizio dell'ora: dalle `15` minuti — 00, 15, 30 e 45. `range` sceglie il periodo di date e funziona soltanto in modalità `date`.

:::example {id="smart-components/datepicker/datetime" label="Data e ora"}
:::

### Intervalli veloci

`presets`, `min-date`, `max-date` • [riferimento](#attributi)

Nella modalità intervallo `presets` affianca alla griglia una lista di periodi predefiniti. L’attributo accetta gli identificatori separati da virgole `today`, `yesterday`, `last-7-days`, `last-30-days`, `this-week`, `this-month`, `last-month`. Per intervalli personalizzati imposta la proprietà `presets` a un array di `{id, label, relative}` o `{id, label, range: [from, to]}`. I periodi relativi partono da oggi nel fuso orario dell’utente e usano lo stesso inizio settimana della griglia. Gli estremi vengono limitati a `min-date` e `max-date`; un periodo interamente escluso non è disponibile. L’ultima voce, «Intervallo personalizzato», annulla il periodo rapido e porta il focus sulla griglia.

Se accanto alla griglia del elenco non ci è spazio, essa viene spostata sopra la riga. L'elenco è composto da un'unità di tabulazione; i punti vengono scelti con le frecce.

:::example {id="smart-components/datepicker/presets" label="Intervalli veloci"}
:::

### Calendario sulla pagina

`input` • [riferimento](#attributi)

`input="false"` mostra il calendario direttamente sulla pagina, senza campo e finestra, ad esempio in una barra laterale con orario.

:::example {id="smart-components/datepicker/inline" label="Calendario senza campo"}
:::

### Celle del mese e dell’anno

`context` • [riferimento](#attributi)

`context="month"` o `context="year"` apre il calendario immediatamente selezionando il mese o l'anno; nel codice `setContext()` lo fa anch'esso.

:::example {id="smart-components/datepicker/context" label="Scelta del mese e scelta dell'anno"}
:::

## Stati

### Errore

`invalid`, `error-message` • [riferimento](#attributi)

`invalid` applica il bordo di errore e `aria-invalid="true"` al controllo nativo. `error-message` compare sotto il campo solo finché non è valido. Rimuovendo `invalid` scompaiono il bordo, `aria-invalid` e il messaggio. Le regole applicative, come «non prima dell’inizio del contratto», spettano all’applicazione: al ricevimento di `change` imposta o rimuove l’attributo, ad esempio `picker.toggleAttribute('invalid', wrong)`.

:::example {id="smart-components/datepicker/invalid" label="Campo data con errore"}
:::

### Stato disabilitato

`disabled` • [riferimento](#attributi)

`disabled` disattiva il campo e il calendario.

:::example {id="smart-components/datepicker/state-disabled" label="Campo disabilitato"}
:::

### Sola lettura

`readonly`, `range` • [riferimento](#attributi)

`readonly` mostra la data e la invia con il modulo, ma non permette di modificarla: non è possibile stamparla e il calendario non si apre. Il periodo (`range`) non può essere stampato e non è disponibile senza `readonly`: viene scelto nel calendario.

:::example {id="smart-components/datepicker/state-readonly" label="Campo solo per lettura"}
:::

## Comportamento

### Inserimento della data con il tastierino

Nella modalità data singola si può digitare la data. Il campo segue `format` e accetta anche ISO: `14.10.2026` e `2026-10-14` danno lo stesso valore. L’intero testo deve rappresentare una data, con quattro cifre per `YYYY`, due per `YY`, una o due per giorno e mese, separate da `.`, `/`, `-`, `,` o spazi. L’anno va da 1000 a 9999. Due date incollate insieme (`20.11.202630.10.2026`), un anno di cinque cifre, caratteri finali, una data inesistente o fuori da `min-date`/`max-date` ripristinano il valore precedente. Una data incompleta non cancella quella salvata. Svuotare il campo cancella il valore ed emette `change`. `Enter` applica il testo, `Space` inserisce uno spazio e `ArrowDown` apre il calendario. Il campo vuoto mostra il formato nella lingua della pagina, ad esempio «GG/MM/AAAA».

Stampa nell'esempio `20.11.2026` e fai clic su `Enter`, quindi inserisci una data fuori dai limiti, ad esempio `01.01.2027`: il campo tornerà al valore precedente. Il log mostra l'evento `change`.

:::example {id="smart-components/datepicker/keyboard" label="Inserimento dal tastierino e limiti" preview=sandbox log="change" log_console=true log_open=false}
:::

`start-value` e `end-value` i campi del periodo saranno letti nella stessa regola: il valore di due date non è la data.

### Maschera di inserimento

`mask` e gli attributi `mask-pattern`, `mask-lazy`, `mask-placeholder-char`, `mask-options` vengono trasmessi al campo interno e si applicano dove viene stampata la data: nel campo della data senza `readonly`. Nel campo di sola lettura e nel campo del periodo, il formato di selezione non ha effetto.

Senza `mask-pattern` il campo viene visualizzato come `format`: ogni lettera è un numero, per `DD.MM.YYYY` questo è `__.__.____`. Inserisci solo numeri — il campo inserisce automaticamente i punti. `mask-lazy` mostra i caratteri di riempimento man mano che si digita.

:::example {id="smart-components/datepicker/mask" label="Mask della data" preview=sandbox log="change" log_console=true log_open=false}
:::

### Valore, formato e limiti

`format` imposta come mostrare la data con i marcatori `DD`, `MM`, `YYYY` e `YY`. Se manca, ordine e separatore dipendono dalla lingua della pagina: `DD.MM.YYYY` per `ru` e `de`, `MM/DD/YYYY` per `en-US`, `YYYY-MM-DD` per `sv-SE`. `min-date` e `max-date` disabilitano giorni, mesi e anni fuori intervallo. Accettano date ISO assolute. Per un limite relativo come «da domani», la pagina calcola la data e la assegna all’attributo.

`value` definisce il valore iniziale, come su un controllo nativo. Se l’utente cancella il testo o il codice assegna `value = ''`, il valore rimane vuoto: il componente conserva lo stato cancellato come `date=""`. L’attributo `value` resta invariato. `date` è il valore del componente: se esiste l’attributo `date`, anche vuoto, ha la precedenza. `value` viene letto solo in sua assenza.

### Tempo

Ore e minuti hanno ciascuno un contatore tra «−» e «+». Prova l’esempio in [Data e ora](#data-e-ora). `↑` e `↓` aumentano o diminuiscono di un’ora o di un passo dei minuti, con ritorno ciclico (da 23 a 00). `Home` e `End` impostano il primo e l’ultimo valore consentito. Puoi digitare le cifre; dopo due cifre per le ore il focus passa ai minuti. `←` e `→` spostano il focus tra le parti. `Enter` chiude e riporta il focus al campo. I pulsanti «−» e «+» sono esclusi dall’ordine `Tab` perché la tastiera offre gli stessi comandi.

In modalità `datetime` il giorno selezionato nel calendario mantiene l'ora visualizzata o prende l'ora iniziale consentita dal giorno; la finestra rimane aperta e il focus passa alle ore. `Enter` o `Escape` chiude la finestra.

In modalità `datetime` digita la data nel formato locale seguito da ` HH:mm` (per `ru`, `DD.MM.YYYY HH:mm`). In modalità `time` usa `HH:mm`, dove `HH` indica le ore da 00 a 23 e `mm` i minuti. Sono accettate anche le forme ISO `2026-11-05T10:30`, `2026-11-05 10:30` e `10:30`. Il valore deve essere completo: digitare solo la data non imposta mezzanotte. Un’ora fuori dai limiti o incompatibile con il passo ripristina il valore precedente.

Il valore rappresenta l’ora locale fornita dall’applicazione, che gestisce il fuso orario. Un valore salvato con secondi, frazioni o fuso (`2026-11-15T10:30:15+03:00`) viene letto fino al minuto e le modifiche vengono salvate con quella precisione (`2026-11-15T18:05`). In modalità `datetime`, una data già salvata senza ora viene letta come mezzanotte. In modalità `datetime`, `min-date` e `max-date` possono comprendere un’ora (`2026-11-05T09:00`), valida solo per quel giorno. Il modulo riceve il valore così com’è, come per i controlli nativi `datetime-local` e `time`.

### Mese in cui il calendario viene aperto

Il calendario si apre sul mese della data selezionata, digitata (confermata con `Enter` oppure ancora presente quando si fa clic o si preme `ArrowDown`) o assegnata tramite la proprietà o l’attributo `value`. Per gli intervalli si apre sul mese iniziale. Senza valore mostra il mese corrente. In entrambi i casi rispetta `min-date`/`max-date`. Chiudendolo si perde il mese raggiunto navigando manualmente. `month` (da `0` per gennaio a `11`) e `year` impostano mese e anno da mostrare quando manca un valore.

### Intervallo rapido nell'evento

La scelta di un intervallo rapido imposta le date e mostra il mese finale. In `detail` dell’evento `change`, `preset` vale `{id, relative}` per i periodi relativi, `{id}` per quelli fissi e `null` per una selezione nella griglia. L’applicazione può così memorizzare «ultimi 7 giorni» anche quando le date corrispondenti cambiano. Per ripristinare la scelta assegna l’identificatore a `preset`. Ha precedenza su `start-value` e `end-value`, viene valutato durante il rendering e non emette eventi.

### Lingua e inizio della settimana

Nomi dei mesi, giorni della settimana ed etichette di navigazione seguono l’elemento più vicino con `lang`. `locale` imposta esplicitamente la lingua, ad esempio `ru-RU`. Il browser fornisce il primo giorno della settimana tramite `Intl`: lunedì per `ru`, domenica per `en-US`, sabato per `ar-EG`. `week-start` lo imposta indipendentemente dalla lingua, da `0` (domenica) a `6` (sabato); `1` indica il lunedì. Anche il formato della data segue la lingua in assenza di `format`.

:::example {id="smart-components/datepicker/locale" label="Russo, inglese e settimana dal domenica"}
:::

### Valore nel modulo

`input-name` (o `name`, se `input-name` non è specificato) — nome del campo nel modulo. Il modulo riceve la data ISO `GHG-MM-GG`, e non il testo dal campo; l'intervallo è un intervallo ISO 8601 `Partenza/Fine`, la data con orario è `GHG-MM-GGT- Cosa?`. Un campo non disponibile non viene inviato.

```html
<form action="/orders">
  <sf-input-date label="Data di consegna" name="delivery_date"></sf-input-date>
</form>
```

### Periodo sul telefono

Sotto la soglia `lg`, il selettore di intervallo si apre in un pannello inferiore. I mesi scorrono in verticale, i nomi dei giorni rimangono fissi e in fondo compaiono intervallo e «Fine». Per scegliere un intervallo di più mesi bastano due tocchi e uno scorrimento. La scelta rimane provvisoria fino a «Fine»: la croce, il tocco sullo sfondo, `Escape` o un gesto verso il basso mantengono l’intervallo precedente. Prova la larghezza telefono nell’anteprima di [Intervallo](#periodo).

### Evento di cambiamento

La scelta del giorno invia un evento popup `change`. Il suo `event.detail`:

| Campo | Contenuto |
| :--- | :--- |
| `value` | Data `GHG-MM-GG`; per il periodo __ matrice `[inizio, fine]` |
| `formattedValue` | Data o periodo in formato `format` come nel campo |
| `range` | `true` al momento della selezione del periodo |
| `preset` | per il periodo: banda rapida selezionata __ `{id, relative}`, `{id}` o `null` |
| `format` | Valore attributi `format` |
| `startValue`, `endValue` | per il periodo: limiti in forma `GHG-MM-GG` |
| `formattedStartValue`, `formattedEndValue` | per il periodo: limiti in formato `format` |
| `mode` | Modalità campo: `date`, `datetime` o `time` |
| `time` | nei regimi `datetime` e `time`: ora `- Cosa?`, `''`, a meno che non sia selezionata |
| `date`, `isoValue` | Valore nel formato ISO: per una data, lo stesso di `value`, per un periodo, intervallo ISO 8601 `Partenza/Fine` (fino a che fine non è selezionata, solo l'inizio) |

Se si sceglie un periodo, l'evento arriva due volte: dopo l'inizio — con `endValue` vuoto, e dopo la fine. `formattedValue` è presente in ogni `change`.

Solo il componente emette `change`, una volta per modifica. Gli eventi nativi `change` e `input` del campo interno, il cui testo segue `format`, non si propagano all’esterno. Così `event.target.value` non sovrascrive il valore ISO con il testo visualizzato. Un listener su un antenato come il modulo riceve anche `change` da altri campi e deve controllare `event.target`.

### Valore e finestra dal codice

`value` restituisce e accetta una data oppure un array con gli estremi. Per cancellare una data singola si svuota il campo (viene emesso `change`); da codice si assegna `value = ''`, senza emettere `change`. Il calendario non presenta un pulsante di cancellazione. `formattedValue` restituisce la data in formato `format`. Per gli intervalli usa `formattedStartValue` e `formattedEndValue`, leggibili anche senza eventi. Con `openPanel()`, `closePanel()` e `togglePanel()` puoi gestire l’apertura e la chiusura da codice. `openPanel({options: {focusCalendar: true}})` porta il focus sul giorno attivo, `closePanel({options: {restoreFocus: true}})` al campo.

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## Accessibilità

- Imposta la firma visibile in `label`: fornisce al campo un nome accessibile. Al calendario sulla pagina (`input="false"`) il nome viene fornito dal nome del mese e dell'anno.
- `ArrowDown` nel campo apre il calendario e sposta il focus sul giorno attivo. Nel campo di sola lettura e nel campo di periodo, il calendario apre anche `Enter` e `Space`; nel campo in cui viene stampata la data, `Enter` applica il testo e `Space` inserisce uno spazio.
- Un campo senza firma visibile riceve un nome da `aria-label`. In ordine `Tab`, c'è solo un giorno.
- Le frecce spostano il calendario giorno per giorno; le frecce orizzontali, quando si scrive da destra a sinistra, vengono riflesse. `Home` e `End` vanno all'inizio e alla fine della settimana, `PageUp` e `PageDown` vanno indietro e avanti di un mese.
- `Escape` chiude prima il selettore del mese o dell’anno, poi il calendario, riportando il focus al campo. L’evento si ferma: il pannello o la finestra che contiene il calendario resta aperto e il testo digitato rimane nel campo.
- Ogni giorno: un pulsante con la data completa nel nome disponibile; oggi è marcato `aria-current="date"`, selezionato `aria-pressed`.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `date` | stringa | vuoto | — | Valore selezionato nel formato ISO del modo: yyyy-mm-dd (data), yyyy-mm-ddThh:mm (data e ora) o hh:mm (ora); il valore viene letto solo quando non c'è una data, quindi `date=""` è il valore pulito. |
| `start-value` | stringa | vuoto | — | Solo per l'area: data di inizio ISO. |
| `end-value` | stringa | vuoto | — | Solo per l'area: data finale ISO. |
| `max-date` | stringa | vuoto | — | Data più recente in ISO che può essere scelta; i giorni successivi sono disabilitati. In modalità datetime può contenere l'ora (yyyy-mm-ddThh:mm) — l'ora più tardiva del giorno. |
| `min-date` | stringa | vuoto | — | La data più antica in ISO che può essere scelta; i giorni precedenti sono disabilitati. Nel modo datetime può contenere l'ora (yyyy-mm-ddThh:mm) — l'ora più antica di quel giorno. |
| `mode` | stringa | `date` | `date`, `datetime`, `time` | Cosa viene scelto: data (calendario), data e ora (calendario e stringa di tempo sotto di esso) o solo l'ora (stringa di tempo). Il valore è yyyy-mm-dd, yyyy-mm-ddThh:mm o hh:mm, l'ora come la scrive l'applicazione. |
| `min-time` | stringa | vuoto | — | Datetime e time: l'ora più iniziale del giorno che si può scegliere, hh:mm. |
| `max-time` | stringa | vuoto | — | datetime e time: al più tardi 24 ore si può scegliere, hh:mm. |
| `minute-step` | intero | `1` | da 1; a 60 | datetime e time: quanti minuti sposta il passo, da 1 a 60, partendo dall'inizio dell'ora; l'orario inserito non è considerato in base al passo. |
| `range` | sì/no | no | — | Selezionare l'inizio e la fine invece di una data; solo in modalità data. |
| `month` | intero | — | da 0; a 11 | Mese visualizzato all'apertura della panello, da 0 a 11; per impostazione predefinita il mese della data selezionata, altrimenti quello attuale. |
| `year` | intero | — | — | L'anno che viene visualizzato all'apertura del pannello; l'anno predefinito è l'anno di data selezionato, altrimenti è l'anno corrente. |
| `context` | stringa | vuoto | vuoto, `month`, `year` | Nel pannello si aprono giorni (in bianco), mesi o anni. |
| `week-start` | intero | — | da 0; a 6 | Primo giorno della settimana: da 0 a domenica a 6 a sabato (1 a lunedì). Senza attributo segue il linguaggio della pagina (`ru` — lunedì, `en-US` — domenica, `ar-EG` — sabato). |
| `weekend` | stringa | vuoto | — | Giorni di riposo, in rosso e con l’indicazione nel nome accessibile. Se vuoto usa la lingua (dati settimanali di Intl; in loro assenza sabato e domenica, o venerdì e sabato per ar-EG). none sopprime i giorni di riposo. Puoi anche indicare i giorni separati da virgole: 0 o 7 per domenica e 6 per sabato, ad esempio 6,7 o 5,6. |
| `locale` | stringa | vuoto | — | Lingua dei nomi dei mesi e dei giorni; lingua della pagina predefinita. |
| `format` | stringa | vuoto | — | Formato visualizzato e accettato, ad esempio DD.MM.YYYY. L’intero testo deve rappresentare un valore, l’anno deve avere quattro cifre tra 1000 e 9999. HH indica le ore (00–23), mm i minuti. Se vuoto usa ordine e separatori locali (DD.MM.YYYY per ru e de, MM/DD/YYYY per en-US, YYYY-MM-DD per sv-SE). datetime aggiunge « HH:mm» al formato della data, time usa HH:mm. Il valore memorizzato rimane ISO. |
| `close-on-select` | sì/no | sì | — | Chiudi il pannello dopo aver selezionato la data (o la fine dell'area). |
| `input` | sì/no | sì | — | Disegna un campo di testo; senza di esso, viene disegnato solo un pannello. |
| `portal` | sì/no | sì | — | Disegna il pannello alla fine del documento in modo che nessun antenato circonciso lo circoncida. |
| `appearance` | stringa | `bordered` | `bordered`, `filled` | Tipo del campo — con lo stesso nome dei campi di tutti i campi (`sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-quantity`…): `bordered`, per impostazione predefinita, campo all'interno di un bordo; `filled` — riempimento del contenitore senza bordi e con una linea in basso. Un valore non presente nell'elenco viene letto come `bordered`. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Passo di campo come quello di sf-input (1/3, 1/2, 1, 2, 3): campo __ sf-input di questa dimensione. |
| `width` | stringa | vuoto | vuoto, `short`, `medium`, `long` | Limita la larghezza in base al contenuto previsto. `short` corrisponde a 20 unità della scala (`--sf-field--width-short`, per date, numeri e codici), `medium` a 28 per nomi e telefoni, `long` a 44 per percorsi, e-mail e indirizzi. Il campo non supera il limite scelto né il contenitore. Con un corpo di 16 px i tre limiti sono 160, 224 e 352 px. Con densità compatta e su telefono sono 140, 196 e 308 px. Senza valore il campo occupa tutto il contenitore. |
| `input-name` | stringa | vuoto | — | Nome del campo modulo per il valore;più forte name. |
| `placeholder` | stringa | vuoto | — | Suggerimento in un campo vuoto. Vuoto, nel campo in cui viene inserita la data con il tastierino — formato in lettere delle parti nella lingua della pagina (DD.MM.GGGG in ru, MM/DD/YYYY in en-US, TT.MM.JJJJ in de); per l'intervallo e per il campo di sola lettura non c'è suggerimento. |
| `label` | stringa | vuoto | — | Firma visibile del campo |
| `disabled` | sì/no | no | — | Disattiva il campo e il pannello. |
| `required` | sì/no | no | — | Segna il campo come obbligatorio in forma. |
| `invalid` | sì/no | no | — | Campo con errore: cornice del colore dell'errore, sintetizzatore schermato annuncia l'errore. Senza attributo, campo normale. |
| `error-message` | stringa | vuoto | — | Messaggio sotto un campo inaccettabile; finché il campo è consentito, non verrà visualizzato. |
| `hint` | stringa | vuoto | — | Suggerimento per il campo, come `sf-input`; il lettore di schermo legge il suggerimento insieme al campo. Mentre il campo presenta un errore, al suo posto viene visualizzato `error-message`. |
| `help` | stringa | vuoto | — | Spiegazione disponibile tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta (C153 (8)). Come l’etichetta, il pulsante usa un livello inferiore al valore e mantiene l’altezza della riga. Il suo nome indica l’argomento, ad esempio «Altre informazioni: quantità». Se il valore è vuoto il pulsante non compare. |
| `icon-start` | stringa | vuoto | — | Icona all’inizio del campo che ne indica lo scopo, come la lente per una ricerca. Usa un nome canonico di `left-icon`. Per impostazione predefinita non compare. L’icona del calendario (orologio in modalità ora) si trova alla fine del campo dopo la cancellazione (C197). |
| `hint-icon` | stringa | vuoto | — | Il marchio alla fine del campo è come quello di sf-input; rimane finché il campo non è inaccettabile. |
| `input-root-class` | stringa | vuoto | — | I tuole classi CSS per il campo. |
| `mask` | sì/no | no | — | Limita l'ingresso nel campo ad una maschera di formato. |
| `mask-pattern` | stringa | vuoto | — | Mask di input; se non specificata, viene visualizzata dal format, ogni lettera è un numero: DD.MM.YYYY restituisce 00.00.0000, MM/DD/YYYY (en-US) — 00/00/0000. |
| `mask-lazy` | sì/no | no | — | Mostra i caratteri riempiti della maschera solo quando viene inserito. |
| `mask-placeholder-char` | stringa | `_` | — | Un simbolo che indica una posizione che non è ancora entrata. |
| `mask-options` | stringa | vuoto | — | Le opzioni aggiuntive della maschera in JSON sono trasmesse alla maschera di campo. |
| `name` | stringa | vuoto | — | Il nome del campo del modulo per il valore. input-name fa lo stesso e più forte se specificato entrambi. |
| `preset` | stringa | vuoto | — | Id del range veloce selezionato. Se viene impostato dall'applicazione, ha priorità rispetto a start-value e end-value; il range relativo durante il disegno viene considerato partendo da oggi nel fuso orario utente. L'evento in questo caso non viene inviato. |
| `readonly` | sì/no | no | — | Il valore viene mostrato e inviato, ma non è modificabile. Il campo non accetta testo, la finestra non si apre e la griglia incorporata (input=false) non accetta selezioni. Normalmente una data singola si può digitare, mentre un intervallo si sceglie sempre dalla griglia: questo da solo non indica la sola lettura. |
| `value` | riga o elenco | vuoto | — | Valore ISO della modalità: yyyy-mm-dd, yyyy-mm-ddThh:mm (datetime) oppure hh:mm (time). Come proprietà usa `[start, end]` per l’intervallo: due date ISO, con "" per la fine ancora da scegliere. L’attributo imposta il valore iniziale. Una volta cancellato, il valore rimane vuoto. |
| `open` | sì/no | no | — | È aperta la panel. |
| `aria-label` | stringa | vuoto | — | Nome del campo data o ora disponibile senza firma visibile. |
| `presets` | elenco | `[]` | — | Periodi rapidi, disponibili solo nella modalità intervallo. L’attributo accetta gli identificatori integrati separati da virgole. |
| `holidays` | elenco | `[]` | — | Giorni speciali forniti dal sito (C198): elenco `{date: 'YYYY-MM-DD', kind, name?}` come proprietà o JSON nell’attributo. `holiday` e `day-off` (riposo compensativo) hanno il colore di un giorno di riposo, `working-day` (sabato reso lavorativo) quello di un feriale. Ogni giorno elencato ha un punto sotto il numero e il nome della ricorrenza nel nome accessibile. La riga sotto la griglia descrive il giorno indicato, con il focus o selezionato. Senza elenco valgono i normali giorni di riposo. Framework non distribuisce calendari nazionali. |
| `day-marks` | oggetto | `{}` | — | Indicatori sui giorni. La proprietà accetta la funzione `(isoDate) -> {count?, tone?, label?} \| null`, invocata per ogni giorno disegnato, oppure il dizionario `{'YYYY-MM-DD': {count?, tone?, label?}}`. L’attributo accetta il dizionario in JSON. `count` uguale a 1 o senza numero mostra un punto; da 2 in su mostra un numero (oltre 99, «99+»), nel colore `tone` (predefinito `primary`). `count` inferiore a 1 nasconde l’indicatore. L’altezza della cella rimane costante. Il nome accessibile termina con `label`, altrimenti con il conteggio localizzato («3 eventi») o «sono presenti eventi». Quando cambiano i dati letti dalla funzione, chiama `refresh()`. Un nuovo dizionario o attributo aggiorna la griglia automaticamente. Senza indicatori i giorni restano privi di segni. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Lo schema che disegna l'elemento. |
| `root-class` | stringa | vuoto | — | Le classi CSS per il componente. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `openPanel(args: object)` | oggetto | Apre una finestra pop-up; se necessario, sposta il fuoco nel calendario. |
| `closePanel(args: object)` | oggetto | Chiudi la finestra popup; restituisce il fuoco al campo quando necessario. |
| `togglePanel()` | oggetto | Apri o chiudi l'elenco pop-up senza modificare il valore selezionato. |
| `choosePreset(args: object)` | oggetto | Seleziona un intervallo rapido, ne imposta le date, mostra il mese finale ed emette change una sola volta. |
| `chooseCustomRange()` | oggetto | Lascia la lista delle bande veloci e traduce il fuoco in una rete di giorni. |
| `refresh()` | oggetto | Ridisegna gli indicatori dei giorni quando cambiano i dati letti da `day-marks`. Restituisce `applied`. |
| `setContext(context: string)` | oggetto | Apre il contesto del calendario: giorno, mese o anno. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | È stata selezionata una data, un’ora o una delle due estremità. L’evento viene emesso sull’elemento. Nome da usare per il binding. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-date>`, contratto `smart.input-date` versione `1.18.2` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Di prova: può variare nelle future versioni; utilizzato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo annuncia una finestra di dialogo. Fornisci un’etichetta o `aria-label`. Comandi da tastiera: `Tab`, `Shift+Tab`, `Enter`, `Spazio`, `Esc`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `PageUp`, `PageDown`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-date` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-date` |

## Vedi anche

- [Testo campo ](/it/smart/forms/inputs/)  quando si digita una data è più facile.
- [Class-based datario ](/it/components/forms/datepicker/)  per lo styling del calendario in markup statico.
- Ricette: [Checkout ](/it/recipes/edit/checkout/) , [Report period ](/it/recipes/find/report-period/) 
