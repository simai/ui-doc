---
title: "Barra degli avvisi di sistema"
description: "Mostra le condizioni a livello di prodotto che richiedono attenzione, come la scadenza della licenza, lo spazio su disco basso, un sito non rispondente o la manutenzione programmata, in una barra sopra l’intestazione. Mostra prima l’avviso più grave e il resto sotto Più N."
---

# Barra degli avvisi di sistema

Per una licenza in scadenza, un disco quasi pieno, un sito che non risponde o una manutenzione notturna, usa una barra sopra l’intestazione. Mostra l’avviso più grave, con un comando che porta alla soluzione. Raccogli gli altri sotto «Altri N» e mantieni la barra finché persiste la causa.

## Esempio

Scegli cosa segnala il server. La barra mostra l’avviso più grave e prende il suo colore. «3 in più» apre le notifiche rimanenti. Contrassegna come letto rimuove l’avviso.

:::example {id="recipes/system-bar/overview" label="Pannello server" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Quando usarla

| Cosa è successo | Dove mostrarlo |
|:---|:---|
| Una condizione a livello di prodotto o di server ha bisogno di azione, come una licenza in scadenza, uno spazio su disco basso o un sito non rispondente. | Barra sopra l’intestazione |
| Una condizione colpisce una pagina o sezione, ad esempio una sezione di sola lettura o record filtrati | Un [avviso](/it/smart/feedback/alert/) all'inizio della pagina |
| L’azione dell’utente ha avuto successo o non è riuscita, come salvare un record o inviare un messaggio | [Notifica temporanea](/it/smart/feedback/toast/) |
| Una storia di eventi e chi ha eseguito ogni azione | Centro notifiche nel menu admin |

Mantenere la barra per tutto il tempo in cui la condizione persiste. Ad esempio, conservarla mentre il disco è pieno. Utilizzare un controllo separato per il consenso dei cookie. Vedere [Scegliere un messaggio](/it/recipes/notify/which-message/) per altri posizionamenti.

## Varianti

### Manutenzione programmata

Annuncia la manutenzione in anticipo con un avviso informativo. Contrassegna come letto lo nasconde per un giorno. Un’ora prima che la manutenzione inizi riappari e rimane visibile. Attiva Contrassegna come letto, quindi anticipa l’orologio.

:::example {id="recipes/system-bar/variants" label="Manutenzione programmata" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## Stati

Tutti gli stati usano la stessa barra con elenchi diversi. Fino a quando il server non fornisce l’elenco, la barra è assente. Appare sopra l’intestazione senza spostare il contenuto sottostante.

- **Tutto chiaro.** Una lista vuota non lascia alcuna barra e non occupa spazio. Omettete una conferma separata che tutto va bene.
- **Primo rendering.** Il server rende l’elenco nella pagina in modo che la barra sia visibile immediatamente. Se l’elenco arriva più tardi, viene visualizzata la barra e viene annunciato da un lettore di schermo.
- ** Impossibile recuperare lo stato.** Omettete la barra e registrate il guasto nel registro della pagina. Una richiesta di stato non riuscita non stabilisce una condizione del prodotto.

:::example {id="recipes/system-bar/states" label="Stati" preview=sandbox}
:::

## Sul telefono

I pulsanti si muovono sotto il testo e si allineano con l’inizio. Lo spazio sotto l’ultimo pulsante corrisponde allo spazio sopra l’icona. Apri l’esempio a schermo intero e seleziona una finestra del telefono.

:::example {id="recipes/system-bar/phone" label="Telefono" preview=sandbox}
:::

## Densità

Nell'interfaccia di amministrazione, impostare `data-sf-density="compact"` sulla radice per ridurre il testo, la spaziatura e i pulsanti della barra di un passo insieme al resto dello schermo.

:::example {id="recipes/system-bar/density" label="Densità" preview=sandbox}
:::

## Scrivere il messaggio

| Situazione | Uso | Evitare |
|:---|:---|:---|
| Licenza | «La licenza SIMAI Pro scade il 30 novembre. Dopo tale data non riceverai più aggiornamenti». · «Rinnova» | «Attenzione! Licenza!» |
| Disco | «Il disco è pieno al 98%. I siti smetteranno di salvare file e database». · «Liberare lo spazio» | «Errore disco» |
| Sito | «negozio.example.it è rimasto insensibile per 12 minuti. · «Sito aperto» | «Sito non disponibile (codice 502)» |
| Manutenzione | Il pannello non sarà disponibile durante la manutenzione programmata il 16 novembre dalle 02:00 alle 03:00 ora di Roma. | «Ottimo rapporto qualità prezzo» |
| Riconoscimento | «Segnati come letto» | «Segnati di aver visto questo» |

Descrivi cosa è successo e le sue conseguenze. Nomina l’azione sul pulsante. Evita i segni di esclamazione e i codici di errore.

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Barra a larghezza intera con un forte riempimento sopra l’intestazione | [Barra di avviso](/it/smart/feedback/alert-bar/) | Utilizzare `size="1/2"` nell'interfaccia di amministrazione e `size="1"` in un sito. `label` nomina la regione. |
| Messaggio più grave prima | [Barra di avviso](/it/smart/feedback/alert-bar/) | `items[].level` in ordine: `error`, `warning`, `info`. Gli articoli più recenti vengono prima da `time` all'interno di ogni livello. |
| Pulsante azione e segno come letto | [Barra di avviso](/it/smart/feedback/alert-bar/) | `action: {label, href}`, `acknowledge: {label: 'Mark as read'}`. Utilizzare pulsanti a bassa altezza. |
| «Più N» | [Barra di avviso](/it/smart/feedback/alert-bar/) | Viene visualizzato automaticamente quando esiste più di un avviso. |
| Mantieni visibili gli errori | [Barra di avviso](/it/smart/feedback/alert-bar/) | Un articolo con `level: 'error'` ha solo Minimize. Non ha alcun pulsante di riconoscimento o chiusura. |
| Nascondere la manutenzione programmata per un giorno | Pagina | Su `sf-alert-bar-acknowledge`, conservare il tempo di scadenza: un giorno da ora o un'ora prima della manutenzione, a seconda di quale viene prima. |
| Switcher nell’esempio | [Controllo segmentato](/it/smart/actions/segmented/) | Per dimostrare solo gli stati |

## Accessibilità

- La barra è una regione denominata «Avvisi importanti» (`label`). Non viene annunciata sul carico iniziale.
- Un nuovo errore viene annunciato immediatamente. Altre nuove notifiche vengono annunciate educatamente. La barra lascia il focus sul posto.
- Ordine della tastiera: pulsante di azione, Contrassegna come letto, Più N, quindi Minimizza. Enter e Spazio attivano i controlli. Esc chiude l’elenco Altro N e restituisce la messa a fuoco al suo pulsante.
- Indica la gravità in parole come «Errore» o «Avvertimento» e con il colore.

## Indicazioni pratiche

- **Usa una singola barra per il prodotto.** Mostra l’avviso più serio nella barra e raggruppa gli altri sotto Più N.
- **Prenota la barra per lo stato del prodotto.** Usa un brindisi per i risultati dell’azione come «Salvato» o «Non è possibile inviare».
- **Mantenere gli errori visibili.** Mentre il disco è pieno, la barra rimane disponibile anche se minimizzata.

## Blocco per l’IA

```html
<!-- Ricetta «Barra degli avvisi di sistema» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Per una condizione che interessa l’intero prodotto e richiede un’azione usa sf-alert-bar finché la causa persiste. Usa sf-alert per problemi della pagina e sf-toast per l’esito di un’azione.
2. Metti una sola barra sopra l’intestazione. Usa size="1/2" nel pannello amministrativo o size="1" sul sito, con label="Notifiche importanti".
3. Configura items: {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: 'Segna come letto'}}. Mostra prima il messaggio più grave e raggruppa gli altri in «Altri N».
4. Per un errore ometti acknowledge: l’utente può solo comprimere il messaggio.
5. Per una manutenzione programmata, su sf-alert-bar-acknowledge nascondi l’avviso fino a min(adesso + 24 ore, inizio − 1 ora). Nell’ora precedente l’inizio mostralo senza acknowledge.
6. Descrivi cosa è successo e le conseguenze. Usa un verbo per il pulsante e ometti punti esclamativi e codici di errore. -->
<sf-alert-bar id="system-bar" size="1/2" label="Notifiche importanti"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: 'Il pannello sarà indisponibile per manutenzione il 16 novembre dalle 02:00 alle 03:00, ora di Roma.'};
  bar.items = [
    {id: 'disk', level: 'error', text: 'Il disco è pieno al 98%. Presto non ci sarà spazio per salvare file e database dei siti.', source: 'Server', action: {label: 'Libera spazio', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'La licenza SIMAI Pro scade il 30 novembre.', action: {label: 'Rinnova', href: '/licence'}, acknowledge: {label: 'Letto'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: 'Letto'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## Dove si usa

- Pannello server SIMAI Pro per problemi di disponibilità di licenze, dischi o siti.
- Interfaccia di amministrazione Larena per licenze, periodo di prova e avvisi di manutenzione.
- Siti clienti per manutenzione e interruzioni, con `size="1"`.

## Considerazioni di layout

L’elenco Altro N si espande sotto la barra nel flusso della pagina e spinge verso il basso il contenuto. Per molti eventi che gli utenti possono leggere in seguito, utilizzare il centro di notifica, che apre un pannello sulla pagina.

## Vedi anche

- [Barra di avviso](/it/smart/feedback/alert-bar/) componente
- [Scegliere un messaggio](/it/recipes/notify/which-message/)
- [Avviso](/it/smart/feedback/alert/) e [toast](/it/smart/feedback/toast/)
