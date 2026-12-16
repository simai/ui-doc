---
title: "Stato di un ordine o di una richiesta"
description: "Mostra le fasi di ordine o richiesta in una colonna datata, spiega ritardi e cancellazioni in un avviso sopra di esso ed elenca la cronologia delle modifiche di seguito."
---

# Stato di un ordine o di una richiesta

Un cliente che apre un ordine o un dipendente che consulta una richiesta vuole conoscere la fase corrente, le date delle precedenti e la previsione per la successiva. Spiega subito ritardi o annullamenti e riporta sotto chi ha effettuato ogni modifica. Le fasi rappresentano lo stato della pratica e non sono selezionabili.

## Esempio

Scegliere la risposta del server per l’ordine. Per un ritardo o una cancellazione, un avviso in alto spiega perché. Per un ordine annullato, contrassegnare la fase in cui si è fermato come errore e utilizzare le linee tratteggiate per le fasi rimanenti.

:::example {id="recipes/order-status/overview" label="Ordine 48215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## Quando usarla

| Scenario | Uso |
|:---|:---|
| Un ordine segue da tre a sei fasi fisse e l’utente è in attesa per la prossima. | Questa ricetta |
| Le date contano: quando una fase è terminata e quando è prevista la successiva | Utilizzare questa ricetta con una data sotto ogni fase. |
| L’utente completa personalmente le fasi. | Utilizzare [Completamento dell’ordine](/it/recipes/edit/checkout/) o una procedura guidata passo-passo. |
| Un server job ne riporta i progressi. | [Progresso dell’operazione](/it/smart/feedback/progress-run/) |
| Ci sono eventi ma non fasi fisse. | Utilizzare un [timeline evento](/it/smart/content/list-timeline/) da solo. |

## Varianti

### Ordine annullato

Tenere le fasi completate segnate. Segnare la fase in cui l’ordine si è fermato come un errore e mettere il motivo nella sua didascalia. Utilizzare linee tratteggiate per fasi successive che non si verificheranno mai. In un avviso sopra le fasi, spiegare perché l’ordine è stato annullato e cosa succede dopo.

:::example {id="recipes/order-status/variants" label="Ordine annullato" preview=sandbox}
:::

### Richiesta in una scheda compatta

Quando lo stato è una delle molte parti di una carta richiesta, utilizzare marcatori di fase più piccoli con punti.

:::example {id="recipes/order-status/variants-2" label="Richiesta di tempo libero" preview=sandbox}
:::

### Stato in una lista di ordini

In un elenco di ordini lo stato è un [badge](/it/components/feedback/badges/) tonale.
Le fasi sono più dei colori: otto fasi corrispondono a quattro colori di stato
in base al significato. In attesa di un’azione della persona: avviso; in corso
normalmente: informazione; consegnato: successo; annullato: errore. Il nome
della fase parla da sé, il colore è solo un suggerimento. La sezione del
catalogo ha un proprio colore della tavolozza statica tramite la classe di
tonalità `sf-badge--<tonalità>`, come nei [badge con colore della
tavolozza](/it/components/feedback/badges/#colore-dalla-palette); non si mescola con
i colori di stato.

| Fase | Colore |
|:---|:---|
| In attesa di pagamento, ritorno | `warning` |
| Pagato, imballaggio, consegnato al vettore, in transito | `info` |
| Consegnato | `success` |
| Annullato | `error` |

:::example {id="recipes/order-status/list-badges" label="Lista degli ordini"}
:::

## Stati

:::example {id="recipes/order-status/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Stack le fasi sopra la cronologia. Mantenere le fasi in una colonna come sul desktop. Aprire lo schermo intero di esempio e selezionare una finestra del telefono.

:::example {id="recipes/order-status/phone" label="Telefono" preview=sandbox}
:::

## Densità

Imposta `data-sf-density="compact"` sulla radice dello schermo per ridurre le fasi insieme alle altre parti.

:::example {id="recipes/order-status/density" label="Densità" preview=sandbox}
:::

## Messaggi

| Slot | Uso | Evitare |
|:---|:---|:---|
| Fase | «Portato al corriere» | «SPEDIZIONE» o «Stato 3» |
| Data di tappa completata | «12 novembre, 15:40» | «11/12/2026 15:40:07» |
| Data prevista | «Previsto il 15 novembre» | «Previsto il 15/11» |
| Ritardo | La consegna è ritardata fino al 17 novembre perché il magazzino del vettore è pieno. | «Ritardi possibili» |
| Cancellazione | «Ordine annullato il 12 novembre» · Il rimborso raggiungerà la tua carta entro 3 giorni. | «Ordine annullato» |

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Tappe verticali con una data sotto ciascuna | [Passi](/it/smart/navigation/steps/) | `layout="column"`, `items[].text`. Introdurre le date future con "Previsto". |
| Completa, corrente, imminente, errore, saltato | [Passi](/it/smart/navigation/steps/) | `current`, `items[].state`: `error`, `skipped` |
| Fase di sola lettura | [Passi](/it/smart/navigation/steps/) | Omettere `navigation`. |
| Marcatori punti per lo stato in una scheda compatta | [Passi](/it/smart/navigation/steps/) | `marker="dot"`, `size="1/2"` |
| Storia con chi ha cambiato cosa e quando, prima e dopo i valori, e le lunghe tirature sono crollate | [Cronologia eventi](/it/smart/content/list-timeline/) | `items[].actor`, `change`, `collapse` |
| Ritardo o cancellazione sopra le fasi | [Avviso](/it/smart/feedback/alert/) | `status="warning"` o `"error"`, con il motivo in `supporting-text` |
| Stato in un elenco di ordini; sezione con un colore proprio | [Badge](/it/components/feedback/badges/) | `sf-badge--tonal` e una classe di stato; per la sezione, la classe di tonalità `sf-badge--<tonalità>` |

## Accessibilità

- Segna il passaggio corrente e dai a ogni fase uno stato in parole: completo, attuale, imminente, errore o saltato.
- Tenere le fasi di sola lettura al di fuori dell’ordine Tab.
- Assegnare alla lista della cronologia un nome accessibile e annunciare ogni volta come data completa.
- Mettere un avviso di ritardo o cancellazione sopra le fasi in modo che venga letto prima senza spostare la messa a fuoco.

## Linee guida

- **Esplicare la cancellazione in modo prominente.** Mostrare il motivo e cosa accadrà al pagamento in un avviso sopra le fasi. Contrassegnare la fase di cancellazione come un errore.
- **Usare i marcatori tratteggiati per le fasi future di un ordine annullato.** Un marcatore vuoto implica che il livello è ancora previsto.
- **Mantenete le fasi di sola lettura.** Fornire pulsanti di azione indipendenti sulla scheda ordine.

## Blocco per l’IA

```html
<!-- Ricetta «Stato di un ordine o di una richiesta» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa sf-steps layout="column" senza navigation. In items[].text indica la data di completamento della fase o «Previsto per <data>».
2. Imposta current sull’indice della fase in corso o, a conclusione di tutte le fasi, sul numero delle fasi.
3. Per un ritardo imposta items[current].state = 'error' e mostra sopra le fasi sf-alert status="warning" con nuova data e motivo.
4. Per un annullamento usa state: 'error' sulla fase annullata e spiegane la causa in text. Imposta state: 'skipped' sulle fasi successive per ottenere indicatori tratteggiati. Sopra le fasi mostra sf-alert status="error" con «Ordine annullato il <data>», il motivo e l’esito del pagamento. Usa gli stati esistenti.
5. Per una scheda compatta usa marker="dot" size="1/2".
6. Usa sf-list-timeline per la cronologia con actor, time, title e text, oppure change {label, before, after}. Usa collapse per sequenze di eventi.
7. Negli elenchi ordini usa sf-badge sf-badge--tonal con stato semantico: warning per un’azione richiesta, info per l’avanzamento normale, success per la consegna ed error per l’annullamento. Per le sezioni del catalogo usa la classe di tonalità della tavolozza sf-badge--<hue> (sf-badge--sky, sf-badge--pink). Evita colori fissi. -->
<sf-alert status="error" heading="Ordine annullato il 12 novembre"
  supporting-text="La teiera in argilla era esaurita. La tua carta sarà rimborsata entro 3 giorni."></sf-alert>
<sf-steps layout="column" aria-label="Stato dell’ordine" current="1" items='[
  {"label":"Ordine ricevuto","text":"12 novembre, 10:14"},
  {"label":"Imballato al magazzino","text":"Cancellato: esaurito","state":"error"},
  {"label":"Consegnato al trasportatore","state":"skipped"},
  {"label":"Consegnato","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="Cronologia ordini" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## Dove si usa

- Larena negozio carte d’ordine per clienti e manager.
- Richieste di portale per il tempo libero, passaggi di accesso o acquisti.

## Vedi anche

- [Completamento dell’ordine](/it/recipes/edit/checkout/)
- [Passi](/it/smart/navigation/steps/) e [Cronologia eventi](/it/smart/content/list-timeline/)
- [Scegliere un messaggio](/it/recipes/notify/which-message/)
