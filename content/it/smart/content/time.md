---
title: "Data e ora"
description: "Mostra un orario relativo, l’ora o la data in base alla distanza dal momento attuale. Il suggerimento riporta sempre il momento esatto."
---

# Data e ora

:badge[sf-time]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

Il componente adatta data e ora al contesto: nella prima ora mostra «28 minuti fa», per oggi l’ora, per ieri «ieri, 19:40», nell’anno corrente giorno e mese e per gli anni precedenti la data con l’anno. Il suggerimento mostra il momento esatto al passaggio del puntatore o quando il componente riceve il focus con `Tab`. Usalo per messaggi, modifiche di un record, registri, versioni di file e notifiche. Tutte le date usano i formati condivisi del Framework nella lingua della pagina.

## Esempio

:::example {id="smart-components/time/overview" label="Cinque momenti rispetto alla stessa ora" preview=sandbox}
:::

## Markup

Passa il momento in `datetime` come data e ora ISO 8601 con scostamento dal fuso UTC o in millisecondi. Il componente genera un elemento `<time>` con il momento esatto nell’attributo e un testo adatto al contesto:

```html
<p>Richiesta aperta <sf-time datetime="2026-11-09T14:32:00+01:00">14:32</sf-time></p>
```

Il server dovrebbe generare all’interno dell’elemento lo stesso testo che verrà mostrato dal componente. Così lo spazio è già riservato e il primo rendering sostituisce il testo nello stesso fotogramma. Un elemento vuoto riserva solo la larghezza di «00:00»; non può anticipare la larghezza di una data o di «5 minuti fa».

Se `datetime` non contiene una data valida, l’elemento rimane vuoto e riceve `data-empty`.

## Varianti

### Formato

`format` • predefinito: `auto` • [attributi](#attributi)

- `auto` usa un valore relativo entro la soglia: «28 minuti fa», «proprio ora» per meno di un minuto nel passato o «tra 20 minuti». Per oggi usa l’ora trascorsa o «oggi, 18:00» se l’orario deve ancora arrivare. Per ieri e domani usa rispettivamente «ieri, 19:40» o «domani, 10:00». Nell’anno in corso basta giorno e mese («5 novembre»), altrimenti aggiunge l’anno.
- `time` mostra solo l’ora. È adatto a un gruppo in cui la data è già indicata.
- `date` mostra giorno e mese, aggiungendo l’anno se diverso da quello corrente.
- `datetime` mostra la data e l’ora complete, senza suggerimento ridondante.
- `relative` indica sempre la distanza dal momento attuale. Usalo per segnalare quanto è recente un evento.

Nelle tabelle e nei registri i valori relativi come «3 giorni fa» rendono difficile confrontare le righe a colpo d’occhio. Per questo `auto` usa il formato relativo solo nella prima ora per impostazione predefinita.

:::example {id="smart-components/time/formats" label="Cinque formati dello stesso momento" preview=sandbox}
:::

### Soglia

`threshold` • predefinito: `PT1H` • [attributi](#attributi)

Per `auto` indica la durata del formato relativo con una durata ISO 8601, per esempio `PT1H` per un’ora, `PT15M` per quindici minuti o `P1D` per un giorno. Superata la soglia, `auto` mostra l’ora o la data.

:::example {id="smart-components/time/threshold" label="Soglia di un’ora o di quindici minuti" preview=sandbox}
:::

### Suggerimento

`tooltip` • predefinito: `auto` • [attributi](#attributi)

Con `auto`, quando il testo visibile è abbreviato, il suggerimento indica la data e l’ora complete al passaggio del puntatore e al focus da tastiera. `Esc` lo chiude. Usa `none` quando il contesto indica già il momento, per esempio nel titolo del giorno. Prova a passare il puntatore sull’ora nell’esempio.

Il suggerimento indica anche il fuso orario, per esempio la data e l’ora locale seguite dal nome del fuso e dallo scostamento UTC. Usa un identificatore IANA in `time-zone`, come `Europe/Rome`, se il profilo dell’utente specifica il fuso. Anche «oggi», «ieri» e «domani» sono calcolati in quel fuso. In sua assenza viene usato quello del lettore.

:::example {id="smart-components/time/tooltip" label="Con e senza suggerimento" preview=sandbox}
:::

## Comportamento

### Momento attuale e aggiornamenti

`now` • predefinito: vuoto • [attributi](#attributi)

Senza `now` il componente usa l’orologio del lettore. Aggiorna i valori relativi ogni minuto e ricalcola il testo a mezzanotte quando «oggi» diventa «ieri». Il timer si ferma quando la pagina non è visibile. Un valore esplicito di `now` è utile nei test o nella documentazione: gli altri esempi di questa pagina lo usano per mantenere stabili le date. L’esempio seguente, invece, parte dall’apertura della pagina e cambia da solo dopo un minuto.

:::example {id="smart-components/time/live" label="Ora senza now" preview=sandbox}
:::

## Utilizzo

### Nel testo

La data è un elemento in linea che eredita carattere, dimensione e colore. Nelle informazioni secondarie ha il loro colore discreto; in un titolo segue lo stile del titolo. Le cifre tabulari e il testo senza ritorni a capo allineano la colonna e impediscono che «14:32» venga spezzato. Dentro un link o un pulsante il focus va al controllo, mentre il suggerimento rimane disponibile al passaggio del puntatore.

:::example {id="smart-components/time/inline" label="Nel titolo, nel testo secondario e nel link" preview=sandbox}
:::

### Data di aggiornamento di una pagina

Per la data di una pagina di documentazione usa `format="date"` con suggerimento, per esempio «Aggiornato 11 novembre». Il puntatore e la tastiera consentono di consultare il momento esatto e il fuso. Il testo generato dal server riserva lo spazio necessario.

:::example {id="smart-components/time/page-date" label="Data di aggiornamento della pagina" preview=sandbox}
:::

## Accessibilità

- L’elemento `<time>` contiene il momento esatto in `datetime` e il testo adatto al contesto.
- Il suggerimento è una descrizione collegata con `aria-describedby`. Il lettore di schermo legge prima il testo e, soffermandosi, il momento completo. Il componente evita `title`, poco accessibile da tastiera e a vari lettori di schermo.
- Un orario isolato con suggerimento è raggiungibile con `Tab`; `Esc` nasconde il suggerimento. Dentro un link o un pulsante resta raggiungibile il controllo che lo contiene.
- In una voce di elenco, in un feed o in una cella di tabella non viene aggiunta una posizione nella sequenza di Tab. Il momento completo è visivamente nascosto nel testo della riga, così viene annunciato insieme ad essa.
- Il componente usa parole intere ed evita abbreviazioni ambigue come «5m», che potrebbe essere letto come «cinque metri».

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `datetime` | stringa | vuoto | — | Data e ora ISO 8601 con scostamento, per esempio `2026-11-09T14:32:00+01:00`, o un valore in millisecondi. Se assente o non valida, l’elemento resta vuoto. |
| `format` | stringa | `auto` | `auto`, `time`, `date`, `datetime`, `relative` | Con `auto` il momento è relativo entro la soglia, per esempio «28 minuti fa» o «tra 20 minuti». Sotto il minuto usa «proprio ora» nel passato o l’equivalente locale di «adesso» nel futuro, senza secondi. Per oggi mostra l’ora, per un momento successivo di oggi «oggi, 14:00», per ieri e domani il giorno relativo e l’ora, per un giorno futuro più lontano data e ora. Per una data trascorsa nell’anno corrente mostra giorno e mese, aggiungendo l’anno per gli altri anni. Con `time` mostra «14:32», con `date` la data, con `datetime` data e ora complete e con `relative` sempre una durata relativa. I formati provengono da `Intl` nella lingua della pagina; il componente può personalizzare il testo per un momento appena trascorso. |
| `now` | stringa | vuoto | — | Momento ISO 8601 di riferimento per `auto` e `relative`. Senza valore usa l’orologio locale e aggiorna il testo al cambio di minuto, al raggiungimento della soglia e a mezzanotte. I componenti della pagina condividono un solo timer che attende mentre la pagina è nascosta. Un momento fisso serve per test e documentazione. |
| `threshold` | stringa | `PT1H` | — | Durata ISO 8601 entro la quale `auto` usa la forma relativa, per esempio `PT1H`, `PT15M` o `P1D`. Oltre la soglia usa l’ora o la data. |
| `time-zone` | stringa | vuoto | — | Fuso IANA, per esempio `Europe/Rome`. Se assente o sconosciuto al browser, viene usato quello del lettore. Il suggerimento indica il fuso; i giorni relativi seguono lo stesso fuso (C183 (3)). |
| `tooltip` | stringa | `auto` | `auto`, `none` | Con `auto`, quando serve, la descrizione mostra il momento completo e il fuso al passaggio del puntatore o al focus. Esc la nasconde. Un riferimento isolato entra nella sequenza di Tab. Dentro link, pulsanti, liste, feed e celle non aggiunge una posizione di focus e il momento completo è disponibile nel testo visivamente nascosto (C183 (2)). Con `none` non compaiono né suggerimento né posizione aggiuntiva di Tab. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-time>`, contratto `smart.time`, versione `1.8.4` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | L’elemento ha la semantica di un orario. Tab mostra il momento completo quando l’orario con suggerimento è isolato. Esc lo nasconde. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/time` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-time` |

## Vedi anche

- [Cronologia](/it/smart/content/list-timeline/) — eventi con i relativi orari.
- [Modifica di un valore](/it/smart/content/change/) — confronto del valore precedente con quello nuovo.
- [Suggerimento](/it/smart/feedback/tooltip/) — il suggerimento mostrato al passaggio del puntatore e al focus.
