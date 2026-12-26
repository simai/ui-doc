---
title: "Indicatore di attesa"
description: "Un arco rotante con un’etichetta segnala un’operazione di durata sconosciuta."
---

# Indicatore di attesa

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

L’indicatore di attesa segnala un’operazione di durata sconosciuta, come una richiesta al server o la preparazione di un rapporto. Se conosci la percentuale completata, usa la [barra di avanzamento](/it/smart/feedback/progress-bar/); se conosci la disposizione del contenuto, usa uno [scheletro di caricamento](/it/smart/feedback/skeleton/). SIMAI Framework usa lo stesso indicatore anche per i [pulsanti](/it/smart/actions/buttons/#caricamento) e i [pulsanti con icona](/it/smart/actions/icon-buttons/#caricamento) nello stato `loading`.

Il componente genera le classi di [Indicatore di attesa](/it/components/feedback/spinner/), utilizzabili anche nel markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/spinner/overview" label="Indicatore con etichetta"}
:::

## Markup

Imposta `infinite` e specifica un’etichetta:

```html
<sf-spinner infinite label="Aggiornamento dell’elenco"></sf-spinner>
```

Usa `infinite` quando la durata dell’attesa è sconosciuta: l’animazione continua finché l’indicatore rimane sulla pagina. Senza questo attributo si ferma dopo un solo giro.

`label` mostra sotto l’arco il nome dell’operazione, per esempio «Aggiornamento dell’elenco». Senza etichetta, o con una stringa vuota, il componente usa la dicitura della lingua corrente: «Caricamento…» in italiano, con «Loading…» come testo di riserva inglese. Puoi personalizzarla indicando cosa sta caricando la pagina.

L’arco copre circa un terzo dell’anello e compie un giro al secondo a velocità costante. I vecchi valori di `kind` (`breathing`, `comet`, `dots`), gli attributi `dots`, `filled`, `direction` e l’attributo di pagina `data-sf-spinner` sono supportati fino al 1º gennaio 2027 e producono lo stesso arco. Nel nuovo markup puoi ometterli. La schermata iniziale con il logo SIMAI è un elemento distinto. Per la versione CSS vedi [Indicatore di attesa](/it/components/feedback/spinner/#markup).

## Varianti

### Dimensione

`size` • predefinito: `1` • [attributi](#attributi)

`size` usa la scala comune: `1/3`, `1/2`, `1` (predefinito), `2` o `3`. A ogni livello il diametro e lo spessore del tratto corrispondono all’icona di un `sf-button` della stessa dimensione. Puoi quindi affiancare l’indicatore al pulsante o sostituire l’icona senza aggiustamenti.

| `size` | Diametro su schermo stretto (px) | Diametro su schermo più largo di 60rem (px) |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

Scegli la dimensione del controllo accanto all’indicatore. Per il caricamento di un’intera area usa `2` o `3`.

:::example {id="smart-components/spinner/sizes" label="Dimensioni"}
:::

### Colore

L’indicatore isolato e la sua etichetta usano il colore discreto `on-surface-variant`, indipendentemente dal colore del testo degli antenati. Dentro un pulsante, un pulsante con icona, un badge o una finestra modale, l’arco assume il colore del componente. Puoi modificarlo con un’utilità sull’elemento visualizzato (`root-class="color-primary"`) o impostando `--sf-spinner-color` su `<sf-spinner>` o su un antenato. Su uno sfondo pieno usa il colore previsto per il testo, per esempio `root-class="color-on-primary"`, per mantenere visibile l’arco.

:::example {id="smart-components/spinner/color" label="Colori dell’indicatore"}
:::

### Etichetta solo per i lettori di schermo

`label-hidden` • [attributi](#attributi)

`label-hidden` nasconde visivamente l’etichetta ma la conserva come nome accessibile: il lettore di schermo annuncia «Caricamento degli ordini», mentre sulla pagina è visibile solo l’anello. È utile quando un pulsante o una riga di tabella già indicano il contenuto in caricamento.

:::example {id="smart-components/spinner/label-hidden" label="Etichetta visibile e nascosta"}
:::

## Comportamento

### Ritardo di visualizzazione

`delay` • predefinito: `1000` • [attributi](#attributi)

L’indicatore appare dopo `delay` millisecondi, per impostazione predefinita un secondo. Le richieste rapide si concludono prima che l’indicatore compaia, evitando un lampo sullo schermo. Con `delay="0"` l’indicatore appare subito. Nell’esempio premi «Carica»: quello a sinistra appare dopo un secondo, quello a destra immediatamente.

:::example {id="smart-components/spinner/delay" label="Ritardo di visualizzazione"}
:::

### Creazione da JavaScript

Per segnalare il caricamento di un’area, crea l’indicatore da JavaScript e rimuovilo quando arrivano i dati:

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: 'Preparazione del rapporto',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

Fai clic su «Prepara il report»: l’area riceve `aria-busy="true"`, lo spinner
con `announce` riceve `role="status"` e lo screen reader pronuncia una volta
«Preparazione del report». Il registro mostra il ruolo e l’etichetta; dopo tre
secondi il report prende il posto dello spinner.

:::example {id="smart-components/spinner/announce" label="Annuncio dell’attesa" preview=sandbox log_console=true log_open=false}
:::

## Accessibilità

- L’etichetta viene letta come testo normale. Usa `announce` per farla annunciare quando compare l’indicatore: l’elemento riceve `role="status"` e `aria-live="polite"`. Basta un annuncio per area, anche se l’elenco contiene più indicatori.
- Assegna `aria-busy="true"` all’area che attende i dati. Al termine, rimuovi l’attributo e l’indicatore.
- L’indicatore non riceve il focus. Durante una richiesta disattiva il pulsante e mostra l’indicatore accanto o al suo interno.
- Se il sistema richiede la riduzione del movimento, l’arco rotante lascia il posto a un anello completo al 32% del colore dell’indicatore. Un arco fermo potrebbe sembrare una misura dell’avanzamento.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Il diametro corrisponde all’icona del pulsante della stessa dimensione. L’indicatore può prenderne il posto. |
| `label` | stringa | — | — | Se vuota, viene usata l’etichetta di caricamento della lingua della pagina («Caricamento…» in italiano). |
| `delay` | intero | `1000` | da 0 | Ritardo in millisecondi. Un’attesa più breve non mostra l’indicatore. Il valore 0 lo mostra subito. Viene riportato in `data-delay`; senza attributo, il foglio di stile applica un secondo. |
| `label-hidden` | booleano | falso | — | Mantiene l’etichetta disponibile al lettore di schermo e ad `announce`, lasciando visibile solo l’anello. Se `label=""`, viene usato il testo di riserva. |
| `kind` | stringa | vuoto | vuoto, `arc` | La forma è sempre un arco. I precedenti `breathing`, `comet` e `dots`, supportati fino al 2027-01-01, producono lo stesso arco, anche tramite `data-sf-spinner` sulla pagina. |
| `infinite` | booleano | falso | — | — |
| `announce` | booleano | falso | — | — |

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
| `refreshSpinner()` | oggetto | Ridisegna la radice associata all’indicatore usando la configurazione corrente. Prima dell’associazione non ha effetto. |
| `getSpinnerRoot()` | oggetto oppure null | Restituisce la radice interna `.sf-loader-container` oppure `null` prima del rendering. |

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-spinner>`, contratto `smart.spinner`, versione `1.5.4` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Con `announce` viene annunciato come stato. È consigliata un’etichetta o un nome tramite `aria-label`. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## Vedi anche

- [Indicatore di attesa](/it/components/feedback/spinner/) — versione con classi CSS.
- [Barra di avanzamento](/it/smart/feedback/progress-bar/) — per operazioni con una percentuale nota.
- [Scheletro di caricamento](/it/smart/feedback/skeleton/) — riserva lo spazio del contenuto in arrivo.
- Ricetta: [Primo rendering della pagina](/it/recipes/progress/first-paint/).
