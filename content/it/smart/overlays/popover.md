---
title: "Pannello a comparsa"
description: "Apre accanto a un pulsante un pannello con filtri, impostazioni o un elenco e ripristina il focus alla chiusura."
---

# Pannello a comparsa

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

Un pannello a comparsa si apre accanto a un pulsante per mostrare un filtro, le impostazioni di un campo o un elenco di elementi da aggiungere. Si chiude con `Esc` o con un clic all’esterno, riportando il focus sul pulsante. Per le azioni su un oggetto usa un [menu contestuale](/it/smart/navigation/context-menu/), per scegliere un valore in un modulo un [elenco a discesa](/it/smart/navigation/dropdown/) e per un’attività che richiede tutta l’attenzione dell’utente una [finestra modale](/it/smart/overlays/modal/).

## Esempio

:::example {id="smart-components/popover/overview" label="Filtro per stato"}
:::

## Markup

Inserisci il pulsante e il contenuto all’interno di `<sf-popover>`:

```html
<sf-popover label="Filtra per stato">
  <sf-button slot="trigger" text="Stato"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

Assegna `slot="trigger"` al pulsante e `slot="content"` al contenuto. Entrambi rimangono nel punto in cui li hai inseriti, anche se vengono generati da un modello. Un clic in qualsiasi punto del pulsante apre o chiude il pannello. I clic all’interno del pannello sono gestiti dai suoi contenuti.

Il pannello applica sfondo, angoli arrotondati e ombra. Se il contenuto supera l’altezza disponibile, può scorrere. Il contenuto definisce la spaziatura interna; il pannello riserva solo `--sf-focus-room` (4 px), anche durante lo scorrimento, affinché il contorno di focus degli elementi ai bordi resti visibile.

## Varianti

### Scegliere il componente

Il suggerimento, il pulsante di aiuto «?» e il pannello a comparsa condividono il meccanismo di posizionamento: si aprono accanto al controllo, rimangono entro la finestra e si chiudono con `Esc`. La scelta dipende dal contenuto e da come l’utente deve aprirlo.

| Esigenza | Componente | Apertura |
|:---|:---|:---|
| Breve descrizione di un pulsante con icona o di un numero, per esempio nome o scorciatoia | [Suggerimento](/it/smart/feedback/tooltip/) | Al passaggio del puntatore o al focus dopo mezzo secondo; sul telefono con una pressione prolungata |
| Spiegazione di un campo o di un’impostazione | [Pulsante di aiuto «?»](/it/smart/feedback/help-mark/) | Premendo il pulsante «?» collocato accanto all’etichetta, all’esterno |
| Filtro, impostazioni, elenco o modulo con più campi | Pannello a comparsa `sf-popover` | Premendo il pulsante. La pagina può spostare il focus nel pannello; alla chiusura il focus ritorna al pulsante |

Inserisci link e pulsanti in una spiegazione aperta con «?» o in un pannello a comparsa. Il suggerimento contiene solo testo.

:::example {id="smart-components/popover/which" label="Suggerimento, aiuto e pannello"}
:::

### Posizione

Con `placement` scegli da quale lato del pulsante aprire il pannello: `bottom-end` (predefinito), `bottom-start`, `top-start`, `top-end`, `inline-start` o `inline-end`. Le posizioni logiche seguono la direzione di scrittura e si invertono da destra a sinistra.

:::example {id="smart-components/popover/placement" label="Sei posizioni di apertura"}
:::

Il pannello resta nel DOM vicino al pulsante e non viene trasferito al livello superiore della pagina. Un antenato con `overflow: hidden` può tagliarlo. Lascia spazio sotto il pulsante o scegli un altro lato.

### Larghezza

Senza `width` la larghezza dipende dalla riga più lunga. Imposta un valore come `width="20rem"` per dare al pannello una larghezza costante quando ospita un elenco di righe di lunghezza diversa.

:::example {id="smart-components/popover/width" label="Larghezza del pannello"}
:::

## Comportamento

### Apertura e chiusura

L’attributo `open` riflette lo stato del pannello: puoi leggerlo o impostarlo. Da codice usa `show()`, `close()` e `toggle(force)`; con `returnFocus()` riporti il focus sul pulsante. Prima dell’apertura viene emesso l’evento annullabile `sf-popover-open` e prima della chiusura `sf-popover-close` con `{reason, unsaved}`. A transizione avvenuta ricevi `sf-popover-opened` oppure `sf-popover-closed` con `{reason}`. Tra le cause figurano `escape`, `outside`, `close` (nuova pressione sul pulsante) e `api`.

Per impostazione predefinita `Esc` e un clic all’esterno chiudono il pannello. Con `dismissible="false"` entrambi i comportamenti sono disattivati. In questo caso la pagina chiude il pannello con `close()`, per esempio al termine di un passaggio di una procedura guidata.

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

Nell’esempio il campo di ricerca riceve il focus all’apertura del pannello e il filtro viene applicato alla chiusura.

:::example {id="smart-components/popover/focus-field" label="Focus sul campo all’apertura" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## Accessibilità

- Dai un nome accessibile al pannello con `label` su `<sf-popover>`: il componente lo applica al contenuto come `aria-label`. Imposta `surface-role` su `dialog` (predefinito), `menu`, `listbox` o `group`. Se imposti direttamente `role` su `<sf-popover>`, il componente lo trasferisce al contenuto e scrive un avviso nella console.
- Il pulsante di apertura deve avere un nome accessibile. Il componente imposta `aria-expanded` e `aria-haspopup` in base allo stato e al ruolo del pannello.
- All’apertura il focus rimane sul pulsante. Per un pannello utilizzato da tastiera puoi spostarlo sul primo campo. Alla chiusura torna al pulsante.
- Con `Esc` si chiude il livello aperto più interno. Se il pannello contiene un calendario o un elenco aperto, la prima pressione chiude solo quello. Con `dismissible="false"` inserisci un pulsante di chiusura nel pannello.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `placement` | stringa | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | Posizione rispetto al pulsante. Con `top`, `bottom`, `start` o `end` il pannello è centrato sul lato corrispondente. Aggiungi `-start` o `-end` per allineare i bordi. Gli alias `inline-start` e `inline-end` corrispondono a `start-start` ed `end-start`. In prossimità del bordo della finestra il pannello scorre lungo il pulsante o passa al lato opposto. |
| `label` | stringa | vuoto | — | Nome accessibile del pannello. Senza un nome il lettore di schermo annuncia solo il ruolo. |
| `width` | stringa | vuoto | — | Larghezza del pannello. Per impostazione predefinita dipende dalla riga più lunga. |
| `offset` | stringa | vuoto | — | Distanza tra pannello e pulsante. Accetta un token come `var(--sf-space-1\/3)` o una lunghezza CSS. Se vuoto, il pannello tocca il pulsante oppure, con una freccia, lascia lo spazio occupato dalla freccia. |
| `arrow` | booleano | falso | — | Mostra una freccia rivolta al pulsante. Un filtro applica la stessa ombra a freccia e pannello. Con la freccia il pannello stesso non scorre e la distanza predefinita equivale alla sporgenza della freccia (spazio 1/2). Puoi modificarla con `offset`. |
| `dismissible` | booleano | vero | — | Consente la chiusura con Esc e con un clic all’esterno. Disattivalo se la pagina gestisce queste azioni e chiude il pannello con `close()`. |
| `surface-role` | stringa | `dialog` | `dialog`, `menu`, `listbox`, `group` | Ruolo semantico assegnato al pannello. Il pulsante riceve il valore corrispondente di `aria-haspopup`. |
| `unsaved` | booleano | falso | — | — |
| `open` | booleano | falso | — | Indica se il pannello è visibile. Lo stato si può leggere e impostare tramite l’attributo. |
| `anchor` | oggetto | `null` | — | Elemento a cui ancorare il pannello al posto del pulsante, per esempio un chip, un’intestazione di colonna o una cella. Alla chiusura il focus torna all’ancora. Un clic sull’ancora con il pannello aperto lo chiude con `reason: "close"`. Se assente, il pannello si posiziona accanto al componente e al suo pulsante. Disponibile solo come proprietà. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Restituisce | Funzione |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | booleano | Apre o chiude il pannello. Un valore booleano forza lo stato desiderato. |
| `show()` | booleano | Apre il pannello. |
| `close(args?: object)` | booleano | Chiude il pannello. |
| `returnFocus()` | vuoto | Riporta il focus sul pulsante di apertura. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `sf-popover-open` | oggetto vuoto | Richiesta emessa prima dell’apertura tramite `show()`, `toggle()` o il pulsante. Con `preventDefault()` il pannello rimane chiuso e la chiamata restituisce `refused`. Dopo l’apertura viene emesso `sf-popover-opened`. |
| `sf-popover-opened` | oggetto vuoto | Il pannello si è aperto e `open` è diventato `true`, tramite `show()` o un aggiornamento della proprietà dalla pagina. |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Richiesta emessa prima della chiusura con `close()`, `toggle()`, il pulsante, Esc o un clic all’esterno. Con `preventDefault()` il pannello resta aperto. Il campo `detail.reason` indica la causa. Dopo la chiusura viene emesso `sf-popover-closed`. |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Il pannello si è chiuso e `open` è diventato `false`. Il campo `detail.reason` indica la causa, per esempio `api` quando la pagina imposta la proprietà. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-popover>`, contratto `smart.popover`, versione `1.12.0` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/popover` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-popover` |

## Vedi anche

- [Menu contestuale](/it/smart/navigation/context-menu/) — azioni su un oggetto.
- [Pannello laterale](/it/smart/overlays/drawer/) — pannello sul bordo dell’area di lavoro.
- Ricetta: [Elenco delle notifiche](/it/recipes/notify/notifications/).
