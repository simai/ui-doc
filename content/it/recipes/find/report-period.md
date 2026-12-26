---
title: "Intervallo del report"
description: "Scegli un periodo di reporting con un predefinito o due date in un campo. Utilizza campi di check-in e checkout separati per le prenotazioni."
---

# Intervallo del report

Permetti di scegliere un intervallo predefinito, come «7 giorni» o «Mese scorso», oppure date personalizzate. Mantieni visibile il periodo a cui si riferiscono i numeri del report e aggiorna i dati quando la selezione è completa.

## Esempio

Aprire il campo Periodo nel report ordine di Larena. Scegliere un predefinito o due date di calendario per aggiornare le cifre. Quotidiana, Settimanale e Mensile modificare l’intervallo di segnalazione.

:::example {id="recipes/report-period/overview" label="Relazione d’ordine" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## Quando usarla

| Se | Uso |
|:---|:---|
| Report, log o elenco filtrati per data | Campo di un intervallo con preset, come in questa ricetta |
| Prenotazione con check-in e checkout separati | Due campi da data. Il check-in segue il check-in. Mostra la durata del soggiorno, come «3 notti», di seguito. |
| Data unica | [Selezione data](/it/smart/forms/datepicker/) senza `range` |
| Solo mese o anno | `context="month"` oppure `context="year"` |

I preimpostati per i report sono oggi, ieri, 7 giorni, 30 giorni, questo mese e lo scorso mese. Predefinito a 7 giorni. Omettere «Questa settimana», che non contiene quasi dati il lunedì.

## Varianti

### Check-in e checkout

Scegli una data di check-in. Il primo checkout è il giorno successivo e i campi mostrano il numero di notti qui sotto.

:::example {id="recipes/report-period/variants" label="Prenotazione camera" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## Stati

:::example {id="recipes/report-period/states" label="Stati del periodo" preview=sandbox}
:::

## Sul telefono

Aprire il primo esempio alla larghezza del telefono e attivare il campo. Un pannello laterale inferiore mostra una riga fissa nei giorni feriali e mesi impilati verticalmente, con l’intervallo selezionato e Fatto in basso.

## Densità

I rapporti di amministrazione utilizzano densità compatta. Il sito di prenotazione utilizza densità regolare.

:::example {id="recipes/report-period/density" label="Densità regolare e compatta" preview=sandbox}
:::

## Testi dell’interfaccia

- Etichetta il campo report «Periodo». Utilizza «Check-in» e «Check-out» per le prenotazioni.
- Utilizzare preset concisi come «7 giorni» e «30 giorni».
- Indicare il limite e l’azione successiva: «Scegli fino a un anno. Per una relazione di due anni, vai su Riepilogo».
- In uno stato vuoto, suggerisci un’azione: «Scegli un periodo più lungo o seleziona Mese scorso».
- Sotto i campi di prenotazione, specifica la durata del soggiorno, come «3 notti».

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Periodo | [Selezione data](/it/smart/forms/datepicker/) | `range`, `start-value` e `end-value`. Utilizzare la maschera di inserimento della lingua attiva e mostrare i fine settimana in rosso. |
| Festività e giorni spostati | [Selezione della data](/it/smart/forms/datepicker/) | `holidays` con i giorni speciali del sito `{date, kind, name?}`: `holiday` e `day-off` con il colore del giorno festivo, `working-day` con quello del giorno feriale, ognuno con un punto sotto il numero e il nome sotto la griglia; SIMAI Framework non fornisce calendari nazionali |
| Preset | [Selezione data](/it/smart/forms/datepicker/) | Imposta `presets` a `{id, label, relative}` voci con etichette brevi come «7 giorni» e «30 giorni». `preset="last-7-days"`. |
| Intervallo di segnalazione | [Controllo segmentato](/it/smart/actions/segmented/) | Giornaliero, settimanale e mensile. Abbina l’altezza del campo. |
| Limite | [Selezione data](/it/smart/forms/datepicker/) | Impostare `max-date` su oggi. Utilizzare `invalid` e `error-message` per una gamma troppo lunga. |
| Dati della relazione | [Indicatore](/it/smart/content/tile-metric/) | Imposta `label` e `value`. Annuncia le modifiche tramite `aria-live`. |
| Check-in e checkout | [Selezione data](/it/smart/forms/datepicker/) | Utilizzare due campi. La scelta del check-in imposta il campo di checkout `min-date`. |

## Accessibilità

Navigazione tastiera:

1. Raggiungi il campo con Tab e inserire le date utilizzando la maschera di inserimento della lingua attiva, come «08/11/2026 – 14/11/2026». Alt+↓ o il pulsante del calendario apre il picker.
2. I preset vengono prima, seguiti dalla griglia del giorno. Le frecce si muovono di giorno e PageUp e PageDown di mese. Invio imposta l’inizio e un secondo Invio imposta la fine. Escape chiude il picker e restituisce lo stato attivo sul campo.
3. I dati aggiornati vengono annunciati automaticamente. Viene annunciato un errore come descrizione del campo.

| Elemento | Annuncio del lettore di schermo | Fonte |
|:---|:---|:---|
| Campo | «Periodo, dall’8 al 14 novembre 2026» | `label` e il valore del campo |
| Giorno del calendario | «Sabato 15 novembre, fine settimana» | Selezione data |
| Ricalcolo | «Ordini: 217» | `aria-live="polite"` regione |
| Numero di notti | «3 notti» | Linea con `role="status"` |

## Indicazioni pratiche

:::example {id="recipes/report-period/do-dont" label="Indicazioni pratiche" preview=sandbox}
:::

- **Usa un campo per il periodo di riferimento.**Utilizza campi separati quando le date sono scelte in modo indipendente, come con il check-in e il check-out.
- **Limita i rapporti a oggi.** Imposta `max-date` a oggi in modo che gli utenti non selezionino i giorni futuri vuoti.
- **Mantenere chiusi i campi di sola lettura.** Un campo il cui valore non può essere modificato non dovrebbe aprire un calendario.

## Blocco per l’IA

```html
<!-- Ricetta «Intervallo del report» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Per il periodo del report usa un solo sf-input-date range con label="Periodo". Consenti l’inserimento da tastiera con la maschera della lingua attiva.
2. In presets configura Oggi, Ieri, 7 giorni, 30 giorni, Questo mese e Mese scorso come voci {id, label, relative}. Usa preset="last-7-days". Ometti «Questa settimana».
3. Imposta max-date sulla data odierna. Per intervalli superiori a un anno imposta invalid e error-message e indica dove trovare un report di durata maggiore.
4. Accanto al campo inserisci un sf-segmented con «Per giorno», «Per settimana» e «Per mese».
5. Metti i dati del report in un’area aria-live="polite". Durante il ricalcolo riserva lo spazio con segnaposto. Senza risultati usa sf-empty-state kind="nothing-found".
6. Per le prenotazioni usa due sf-input-date, «Arrivo» e «Partenza». La scelta dell’arrivo imposta min-date della partenza al giorno successivo. Sotto i campi indica il numero di notti con l’unità per esteso.
7. Nel pannello amministrativo usa data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-input-date range label="Periodo" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="it-IT"></sf-input-date>
  <sf-segmented aria-label="Intervallo di segnalazione" value="day" items="day::Daily|week::Settimanaly|month::Mesely"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="Ordini" value="217"></sf-tile-metric>
    <sf-tile-metric label="Entrate" value="950460" unit="€"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: 'Oggi', relative: 'today'}, {id: 'yesterday', label: 'Ieri', relative: 'yesterday'},
    {id: 'last-7-days', label: '7 giorni', relative: 'last-7-days'}, {id: 'last-30-days', label: '30 giorni', relative: 'last-30-days'},
    {id: 'this-month', label: 'Questo mese', relative: 'this-month'}, {id: 'last-month', label: 'Mese scorso', relative: 'last-month'}];
</script>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| Larena admin | Report ordine, log attività, filtri data |
| Siti d’albergo Larena e Bitrix | Prenotazioni: check-in e check-out |
| SIMAI Pro | Registri ed esportazioni per un intervallo di date |

## Note di implementazione

Il calendario segna il sabato e la domenica come fine settimana per impostazione predefinita. Override loro con `weekend`.

## Vedi anche

- [Selezione data](/it/smart/forms/datepicker/) — campo e calendario
- Intervallo di segnalazione [Controllo segmentato](/it/smart/actions/segmented/)
- [Dashboard](/it/recipes/notify/dashboard/) — mostra le cifre del rapporto
