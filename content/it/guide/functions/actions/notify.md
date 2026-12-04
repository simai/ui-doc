---
title: "Notifiche"
description: "SF.notify e SF.notifications mostrano messaggi nell’area notifiche della pagina con stato, titolo, testo, azione e durata."
---

# Notifiche

Uno script chiama `SF.notify` per comunicare che un’operazione è stata salvata, inviata o non è riuscita. Tutti i messaggi finiscono in coda in un’area condivisa al margine della finestra, così possono comparire senza sovrapporsi. Con `SF.notifications` puoi configurare quest’area e consultare i messaggi visualizzati.

## Sintassi

```js
const handle = SF.notify({status: 'success', title: 'Salvato', text: 'Le modifiche sono visibili a tutti.'});
SF.notify('Link copiato');            // la stringa è il testo della notifica
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // gli ultimi 50 messaggi, dal più recente
```

| Parametro | Funzione |
|:---|:---|
| `status` | `neutral` (predefinito), `info`, `success`, `warning` o `error`. Un valore sconosciuto viene trattato come `neutral`. |
| `title`, `text` | Titolo e testo. Specifica almeno uno dei due. |
| `action` | Pulsante nel messaggio: `{label, onSelect(record)}`. Il clic chiude la notifica. |
| `actions` | Due pulsanti al posto di uno, come elenco `[{label, onSelect}, …]`. |
| `duration` | Durata in millisecondi. Con `0` la notifica resta fino alla chiusura. La durata predefinita è cinque secondi, tranne per avvisi ed errori, che restano fino alla chiusura. |
| `icon` | Icona personalizzata al posto di quella dello stato. |
| `key` | Messaggi con la stessa chiave incrementano il contatore della notifica visibile. Senza chiave sono raggruppati quelli con stato, titolo e testo uguali. |
| `source` | Origine del messaggio, riportata nel record. |
| `silent` | Con `true` registra la notifica ed emette l’evento senza mostrare il messaggio. |

`SF.notify` restituisce `{id, close()}`. In `SF.notifications`, `configure({placement, max})` imposta l’angolo (`top-start`, `top-end`, `bottom-start`, `bottom-end`, con `bottom-end` predefinito) e il numero massimo di messaggi visibili (4 per impostazione predefinita). `close(id)` chiude una notifica. `history()` restituisce i record `{id, status, title, text, source, time}`.

## Disponibilità

Nel core, appena eseguito `core.js`. Il componente delle notifiche viene caricato alla prima chiamata.

## Esempio

I pulsanti mostrano tre stati diversi. La terza notifica contiene un’azione. Il registro mostra sia l’evento `sf-notification` prima della visualizzazione sia il clic sull’azione.

:::example {id="guide/functions/notify" label="Notifiche" preview=sandbox log_console=true}
:::

## Casi particolari

- In assenza di titolo e testo `SF.notify` restituisce `null`, scrive un avviso nella console e non mostra la notifica.
- Prima della visualizzazione il documento riceve l’evento `sf-notification` con il record in `detail`. Il centro notifiche può registrarlo e annullare l’evento con `preventDefault()`: il messaggio viene salvato senza apparire.
- Gli screen reader annunciano subito gli errori. Gli altri stati vengono annunciati senza interrompere la lettura.
- Il timer si ferma quando il puntatore o il focus si trova sul messaggio.

## Vedi anche

- [Notifiche a comparsa](/it/components/feedback/toast/#notifiche-della-pagina) — aspetto del messaggio e parametri.
- [Finestre e pannelli](/it/guide/smart-components/layers/) — posizione delle notifiche sopra le finestre.
