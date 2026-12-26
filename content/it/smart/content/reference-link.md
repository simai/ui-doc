---
title: "Link di riferimento"
description: "Apre un indirizzo e mostra accanto al nome un breve contesto, come il percorso, la fonte o il numero del documento."
---

# Link di riferimento

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

Un link di riferimento mostra la destinazione e un dato che aiuta a riconoscerla, per esempio un percorso, la fonte o il numero di un documento. Usalo quando è importante sapere in anticipo dove porta. Per un normale rimando nel testo è sufficiente un link; per un’azione priva di indirizzo usa un pulsante.

Puoi ottenere la stessa presentazione in markup statico con le [classi CSS del link di riferimento](/it/components/content/reference-link/).

## Esempio

:::example {id="smart-components/reference-link/overview" label="Scheda e link senza cornice"}
:::

## Markup

Fornisci un’etichetta e un indirizzo:

```html
<sf-reference-link label="Guida" text="/it/guide/" href="/it/guide/"></sf-reference-link>
```

In `label` scrivi il nome della destinazione. In `text` aggiungi un percorso, un dominio o un numero di sezione. Con `href` il link è navigabile; in sua assenza l’etichetta è semplice testo. Gli slot `label` e `text` consentono di fornire markup personalizzato.

Con `target` scegli la finestra di destinazione. Il valore predefinito è `_self`. Quando apri un’altra finestra, il componente aggiunge `rel="noopener noreferrer"`. Con `target="_blank"` dopo l’etichetta compare il simbolo di nuova scheda e al nome accessibile vengono aggiunte le parole «(si apre in una nuova scheda)» nella lingua della pagina.

## Varianti

### Senza cornice

`appearance` • predefinito: `card` • [attributi](#attributi)

Scegli la presentazione con `appearance`:

- `card` (predefinito) mostra un blocco con bordo, sfondo e spaziatura interna.
- `plain` occupa solo la larghezza del testo. Usalo dentro un contenitore già delimitato, come un campo di una scheda o una cella di tabella.

:::example {id="smart-components/reference-link/plain" label="Aspetti card e plain"}
:::

### Icona

`icon` • predefinito: `arrow_forward` • [attributi](#attributi)

Con `icon` scegli l’icona davanti all’etichetta. La freccia predefinita è `arrow_forward`; con `icon=""` puoi ometterla, per esempio accanto a un’etichetta già presente.

:::example {id="smart-components/reference-link/icon" label="Icone"}
:::

### Dimensioni

`size` • [attributi](#attributi)

Con `size` (`1/2`, `1` o `2`) il link assume la dimensione di un campo del modulo, per allinearsi agli altri controlli.

:::example {id="smart-components/reference-link/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Allineamento al testo

`line` • [attributi](#attributi)

Con `line` (`1/2`, `1` o `2`) il link senza cornice assume l’altezza del testo di quel livello. In questo modo lascia invariata l’altezza della riga della tabella.

:::example {id="smart-components/reference-link/line" label="Allineamento al testo"}
:::

## Stati

### Link disabilitato

`disabled`, `href` • [attributi](#attributi)

Con `disabled` l’etichetta viene visualizzata senza un link attivo: non riceve il focus e i clic vengono ignorati. Ometti `href` quando la destinazione non esiste.

:::example {id="smart-components/reference-link/state-disabled" label="Link disabilitato senza indirizzo"}
:::

## Comportamento

### Clic

`onClick(handler)` collega un gestore al normale evento `click`; il componente
non ha eventi propri. Fai clic sul link: il gestore dell’esempio annulla la
navigazione e scrive l’indirizzo nel registro.

:::example {id="smart-components/reference-link/click" label="Gestore del clic" preview=sandbox log_console=true log_open=false}
:::

## Accessibilità

- Il nome accessibile viene da `label`. L’informazione di `text` resta separata: se serve per capire il link, riunisci i due significati in `aria-label`.
- Un link che si apre in una nuova scheda (`target="_blank"`) lo segnala da
  solo: al suo nome vengono aggiunte le parole «(si apre in una nuova scheda)».
- L’icona è decorativa e nascosta ai lettori di schermo.
- Con `Tab` raggiungi il link e con `Invio` lo segui. Un link disabilitato espone `aria-disabled="true"` ed è escluso dalla sequenza di Tab.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `appearance` | stringa | `card` | `card`, `inline`, `plain` | Con `card` il link è un blocco con bordo, sfondo e spaziatura. Il nome occupa al massimo due righe e viene sottolineato al passaggio del puntatore o al focus. Con `inline` il link segue la frase, ne eredita le dimensioni ed è sempre sottolineato (C147). L’eventuale icona di tipo e il numero del record in `text` accompagnano il nome con un colore tenue. Con `plain` il link occupa la larghezza del suo testo all’interno di una scheda o di una cella; viene sottolineato al passaggio del puntatore e, con `line` o `size`, rimane su una sola riga con i puntini di sospensione. |
| `copy` | booleano | falso | — | Nella variante a scheda aggiunge alla fine il pulsante «Copia il link», che copia l’indirizzo completo tramite `data-sf-copy` (C48). Disattivato per impostazione predefinita. |
| `disabled` | booleano | falso | — | Mostra un link disabilitato senza focus né navigazione. |
| `href` | stringa | vuoto | — | Indirizzo di destinazione. È necessario per un link attivo. |
| `icon` | stringa | `arrow_forward` | — | Icona di tipo prima del nome. Se omessa, compare una freccia nella scheda e nei link con dimensione o altezza di riga; nella variante `inline` non compare un’icona. Una stringa vuota rimuove sempre l’icona. |
| `label` | stringa | vuoto | — | Etichetta visibile che identifica la destinazione. |
| `line` | stringa | vuoto | vuoto, `1/2`, `1`, `2` | Link senza cornice dell’altezza di una riga di testo del livello specificato. Utile per mantenere l’altezza di una cella. |
| `size` | stringa | vuoto | vuoto, `1/2`, `1`, `2` | Dimensione accanto ai campi o in una cella, per esempio `1`. Senza valore si usa la spaziatura della scheda. |
| `state` | stringa | vuoto | vuoto, `missing`, `forbidden` | Con `missing` la destinazione è stata rimossa; con `forbidden` l’utente non ha accesso. Il componente mostra testo attenuato, un’icona di link interrotto e una spiegazione nella lingua della pagina. Non apre `href`. Un valore vuoto indica un link attivo. |
| `target` | stringa | `_self` | — | Destinazione del browser. Con `_blank` compare l’icona `arrow_outward` dopo il testo e il nome accessibile segnala l’apertura in una nuova scheda nella lingua della pagina. |
| `text` | stringa | vuoto | — | Percorso, fonte o numero accanto all’etichetta. Compare all’estremità della scheda o della riga; nella variante `inline` segue il nome con un colore tenue. |
| `aria-label` | stringa | vuoto | — | Nome accessibile che sostituisce l’etichetta visibile quando occorre esplicitare il contesto. In sua assenza viene usata l’etichetta. |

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
| `onClick(handler: function, options?: object\|boolean)` | oggetto | Registra un gestore per l’evento `click` dell’elemento. |

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-reference-link>`, contratto `smart.reference-link`, versione `1.3.6` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Viene annunciato come link. Assegna un’etichetta o un nome con `aria-label`. Il link attivo è raggiungibile con Tab. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## Vedi anche

- [Link di riferimento con classi CSS](/it/components/content/reference-link/) — la stessa presentazione in markup statico.
