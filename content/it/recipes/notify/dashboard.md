---
title: "Panoramica con indicatori"
description: "Crea una pagina di destinazione admin con problemi urgenti prima, tre o quattro metriche chiave con i confronti successivi e gli eventi recenti ultimi."
---

# Panoramica con indicatori

La pagina iniziale di un pannello risponde prima a «C’è un problema?» e poi a «Come stanno andando le cose?». Mostra le questioni che richiedono attenzione in cima e nascondi la sezione se non ce ne sono. Seguono tre o quattro indicatori con un confronto e, infine, gli eventi recenti.

## Esempio

Attivare Renew per rimuovere il problema dall’elenco. I backup di piastrelle e Apri portano ai loro report. L’esempio registra ogni navigazione.

:::example {id="recipes/dashboard/overview" label="Panoramica del negozio" preview=sandbox log="sf-list-attention-apply" log_console=true log_open=false}
:::

## Quando usarla

- Usa questo per una sezione che gli utenti visitano quotidianamente per verificare che tutto funzioni senza problemi.
- Scegli un piccolo numero di metriche da monitorare, fino a quattro di fila.

Se gli utenti hanno bisogno di conferma che un controllo è stato eseguito, impostare `empty="line"` sulla lista. Quando non rimangono problemi, viene visualizzata una riga "Tutto va bene".

Per i rapporti che confrontano molti valori nel tempo, utilizzare una tabella o un grafico. Per i dettagli su un singolo record, vedere [Scheda di registrazione](/it/recipes/edit/record-card/).

## Stati

Mantenere lo spazio riservato delle piastrelle mentre i dati vengono caricati. Visualizzare zero come numero in modo che la piastrella sembri completa. Quando nulla richiede attenzione, il blocco di attenzione Needs non occupa spazio. Se il riepilogo non riesce a caricare, mostrare un avviso per l’intero schermo invece di ripeterlo in ogni piastrella.

:::example {id="recipes/dashboard/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni le tessere appaiono due per riga, con l’attenzione di Needs sopra e gli eventi sotto. Apri l’esempio a schermo intero e seleziona una finestra del telefono.

:::example {id="recipes/dashboard/phone" label="Telefono" preview=sandbox}
:::

## Densità

Per un dashboard di amministrazione, impostare `data-sf-density="compact"` per ridurre le caselle, i numeri e le righe degli eventi di una sola dimensione.

:::example {id="recipes/dashboard/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Denominazione | [Intestazione pagina](/it/smart/composite/page-header/) | Impostare `heading="Panoramica"` e fornire il percorso per l'area in fase di revisione. |
| Questioni | [Ha bisogno di attenzione](/it/smart/feedback/list-attention/) | Posizionare direttamente sulla pagina in modo che una lista vuota non occupi spazio. Dare a ciascun problema un `status`, un `title` e uno `action`. |
| Metriche | [Indicatore](/it/smart/content/tile-metric/) | Posizionare in `div.sf-tile-metric-grid` con larghezza della colonna `--sf-tile-metric-min-width`. L'esempio utilizza `var(--sf-f6)` in modo che quattro piastrelle avvolgano in due coppie piuttosto che tre più uno. Utilizzare `previous` e `period-text` per il confronto, `max`, `warning-at` e `error-at` per le soglie e `href` per il rapporto. |
| Eventi | [Timeline](/it/smart/content/list-timeline/) all'interno di una [scheda](/it/components/content/card/) | `size="1/2"` `density="compact"` `group="none"` |

## Accessibilità

- Includere l’etichetta, il numero e la modifica del nome accessibile, ad esempio «Ordini, 214, in calo del 9% rispetto alla scorsa settimana».
- Descrivere la direzione del cambiamento nelle parole, nonché attraverso il colore e una freccia.
- Necessita attenzione è un elenco con nome. Il pulsante di ogni riga nomina la sua azione.
- Ordine della tastiera: ha bisogno di attenzione, piastrelle in sequenza, quindi eventi.

## Indicazioni pratiche

:::example {id="recipes/dashboard/do-dont" label="Indicazioni pratiche"}
:::

- ** Utilizzare il colore per contrassegnare una soglia.** Una tessera ottiene automaticamente il suo colore di stato quando il numero attraversa `warning-at` o `error-at`. Colorare ogni verde sano rende più facili da perdere i cambiamenti di colore significativi.
- **Dare a ciascun numero un confronto.** «214 ordini, in calo del 9% rispetto alla scorsa settimana» fornisce il contesto mancante da «214 ordini». Imposta `better="down"` quando un aumento è indesiderato, come con carico, errori o lunghezza della coda.
- **Mantieni i problemi in un elenco.** Mostra due o tre problemi nell’attenzione dei bisogni, prima di tutto severo. L’impilamento di banner colorati sopra lo schermo spingerebbe il contenuto verso il basso ogni volta che viene visualizzato un problema.
- **Limita ogni riga a quattro tessere.** Inserisci ulteriori metriche nel rapporto.

## Blocco per l’IA

```html
<!-- Ricetta «Panoramica con indicatori» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Disponi gli elementi nell’ordine sf-header-page, sf-list-attention, indicatori e cronologia recente.
2. Posiziona sf-list-attention direttamente sulla pagina, fuori dalle schede. Appare solo in presenza di problemi. Ogni voce contiene status (error, warning o info), titolo e una sola azione: {label, href} o {label, event}.
3. Inserisci fino a quattro sf-tile-metric in div.sf-tile-metric-grid. Imposta --sf-tile-metric-min-width: var(--sf-f6) per evitare tre elementi su una riga e uno su quella successiva. Specifica previous e period-text. Per i limiti usa max, warning-at e error-at. Se un valore minore è migliore usa better="down". Imposta status manualmente soltanto con hint che spieghi il problema. Collega href al report.
4. Per gli eventi usa sf-list-timeline size="1/2" density="compact" group="none" in section.sf-card con h2 class="m-0 text-1 weight-medium".
5. Evita una pila di sf-alert sopra la pagina e lo stato verde su ogni indicatore. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Panoramica"></sf-header-page>
    <sf-list-attention label="Ha bisogno di attenzione">
      <script type="application/json" data-sf-settings>{"items": [
        {"id": "backup", "status": "error", "title": "Backup non riuscito", "text": "Oggi, 04:00 · disco pieno", "action": {"label": "Visualizza i backup", "href": "/backups/"}}
      ]}</script>
    </sf-list-attention>
    <div class="sf-tile-metric-grid" style="--sf-tile-metric-min-width: var(--sf-f6)">
      <sf-tile-metric label="Visitatori" value="12480" previous="11020" format="integer" period-text="della settimana scorsa" href="/reports/visitors/"></sf-tile-metric>
      <sf-tile-metric label="Ordini" value="214" previous="236" format="integer" period-text="della settimana scorsa" href="/reports/orders/"></sf-tile-metric>
      <sf-tile-metric label="Entrate" value="1284000" previous="1190000" format="currency-EUR" period-text="della settimana scorsa" href="/reports/revenue/"></sf-tile-metric>
      <sf-tile-metric label="Disco" value="91" max="100" format="integer" unit="GB" warning-at="80" error-at="95" hint="Spazio insufficiente per i backup" href="/disk/"></sf-tile-metric>
    </div>
    <section class="sf-card" aria-labelledby="overview-events">
      <h2 id="overview-events" class="m-0 text-1 weight-medium">Eventi recenti</h2>
      <sf-list-timeline size="1/2" density="compact" group="none" label="Eventi recenti">
        <script type="application/json" data-sf-settings>{"items": [
          {"id": "e1", "time": "2026-11-10T11:42:00+03:00", "title": "Nuovo ordine 1042", "text": "3.490,00 €"}
        ]}</script>
      </sf-list-timeline>
    </section>
  </div>
</div>
```

## Vedi anche

- [Scheda di registrazione](/it/recipes/edit/record-card/)
- [Elenco delle notifiche](/it/recipes/notify/notifications/) per gli eventi indirizzati all'utente
