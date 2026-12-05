---
title: "Colore"
description: "Permette di scegliere un colore dalla palette del Framework o del prodotto, impostarne uno personalizzato, ripristinare il colore ereditato e generare il tema dal colore del marchio."
---

# Colore

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.4]{variant=outline scheme=on-surface size=1/2}

Il selettore mostra il colore come campione e come codice. Premilo per aprire la finestra dei colori di SIMAI Framework. Puoi scegliere dalla tavolozza con i nomi dei colori, dai campioni del prodotto o dai colori personalizzati recenti. «Personalizzato» consente di impostare qualsiasi altro colore. Usa il campo per etichette, serie di grafici o temi del sito. Nell’intestazione e nella schermata «Aspetto» può controllare il colore del marchio da cui viene generato il tema.

## Esempio

:::example {id="smart-components/color/overview" label="Risultato" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Assegna al campo un’etichetta e un nome per l’invio del modulo.

```html
<sf-input-color name="accent" label="Colore dell'accento" value="blue"></sf-input-color>
```

`label` è l’etichetta sopra il campo e il nome annunciato dal lettore di schermo. Se manca l’etichetta visibile, ad esempio in una riga di tabella o in un pannello, usa `aria-label`. `value` contiene un nome della tavolozza (`blue`, `green`) oppure il codice personalizzato `#rrggbb`. Il campo accetta la forma breve `#rgb` e la memorizza per esteso, in minuscolo.

## Varianti

### Aspetto

`appearance` • valore predefinito `bordered` • [riferimento](#attributi)

Vista definisce il limite del campione di colore: con un bordo sottile (`bordered`, di default), con il bordo del campo (`outlined`) o con nessun bordo (`plain`). Il colore rimane sempre all'interno del bordo, per cui i tre tipi differiscono solo per il bordo.

:::example {id="smart-components/color/appearance" label="Tipi di campione"}
:::

### Dimensione

`size` • valore predefinito `1` • [riferimento](#attributi)

Dimensione — livello della scala dei campi `1/3`, `1/2`, `1`, `2` o `3`: prendete quello dello stesso livello dei campi adiacenti per avere il colore allineato con essi.

:::example {id="smart-components/color/sizes" label="Dimensioni 1/2, 1 e 2"}
:::

### Tavolozza e colore personalizzato

`palette`, `custom` • valore predefinito entrambi `true` • [riferimento](#attributi)

La finestra si apre sulla tavolozza di SIMAI Framework. Il colore viene memorizzato con un nome indipendente dalla lingua (`blue`). Il tema sceglie la tonalità: lo stesso «Blu» è più chiaro nel tema scuro. Così un’etichetta che usa la tavolozza rimane leggibile in entrambi i temi.

«Personalizzato» apre l’area di saturazione e luminosità, la barra della tonalità, il contagocce se il browser lo supporta e il campo del codice con scelta del formato Hex, RGB, HSL o HSB. Il colore viene aggiunto ai colori personalizzati recenti.

`custom="false"` lascia solo la tavolozza, ad esempio per i colori delle etichette o delle serie di un grafico, quando non servono colori personalizzati. `palette="false"` elimina la palette e apre immediatamente «Il mio».

:::example {id="smart-components/color/palette" label="Tavolozza con o senza colori personalizzati"}
:::

### I colori del prodotto

`swatches` • [riferimento](#attributi)

La prima riga mostra i colori già usati nel prodotto, così si può scegliere il campione esatto. Elencali separati da virgole come `#hex`, `#hex|Nome` o nomi della tavolozza, ad esempio `#3375d9|Blu, green|Verde`. Il nome può contenere più parole.

Nell'esempio ogni serie di grafico ottiene un colore dal proprio campo: scegli il colore del prodotto o personalizzato, e i settori di questa serie verranno ricolorati.

:::example {id="smart-components/color/swatches" label="Colori delle serie del grafico" preview=sandbox}
:::

### Trasparenza

`alpha` • valore predefinito `false` • [riferimento](#attributi)

Con `alpha` i colori personalizzati dispongono della barra di trasparenza e del campo di opacità in percentuale. Il valore può avere la forma `#rrggbbaa`. Il campione semitrasparente mostra a sinistra il colore opaco, a destra il risultato su uno sfondo a scacchi, rendendo riconoscibili anche le tinte più pallide.

Senza `alpha` un codice semitrasparente conserva la tinta e perde la trasparenza.

:::example {id="smart-components/color/alpha" label="Colore con trasparenza"}
:::

### Colore del tema

`variant` • valore predefinito `field` • [riferimento](#attributi)

`variant="theme"` mostra solo il cerchio del colore corrente, come nell’intestazione del sito. Apre la stessa finestra senza testo. Durante il trascinamento il sito mostra subito il tema generato dal colore. La scelta viene confermata al termine della selezione.

Accanto al campo `clearable` appare un altro pulsante: «Ripristina il colore originale del tema»: il tema torna al colore che aveva la pagina prima del campo — al colore di SIMAI Framework, se il sito non ha definito un colore diverso.

:::example {id="smart-components/color/theme" label="Colore del tema nell’intestazione del sito"}
:::

### Colore del marchio

`variant`, `target` • [riferimento](#attributi)

`variant="brand"` è il campo della schermata «Aspetto». Sotto il campo compaiono osservazioni sul colore: testo del pulsante poco leggibile, somiglianza con il colore di errore, tinta quasi grigia o necessità di schiarire o scurire i pulsanti. Il tema si aggiorna come per il selettore circolare.

Il colore del marchio aggiorna quattro tavolozze del tema e lo sfondo di intestazione e copertina (`--sf-brand`, `--sf-on-brand`). I colori di errore, avviso, successo e informazione rimangono indipendenti. `target` è il selettore CSS dell’area a cui applicare il tema, ad esempio l’anteprima nella schermata delle impostazioni. Così l’amministrazione conserva i propri colori. Senza `target` il tema si applica all’intera pagina. Il valore di `theme` e `brand` è sempre un codice senza trasparenza.

Per i dettagli, vedi [Generare tavolozze da un colore](/it/guide/colour/palettes/#generare-palette-da-un-colore).

:::example {id="smart-components/color/brand" label="Colore e logo nell’intestazione" preview=sandbox log="change" log_open=false}
:::

## Stati

### Colore ereditato

`value`, `inherited-value`, `clearable` • [riferimento](#attributi)

Senza una scelta esplicita si usa il colore ereditato dal tema o dall’impostazione superiore. Lo specifica `inherited-value` e `value` rimane vuoto. La dicitura «ereditato» distingue questo stato dall’assegnazione esplicita dello stesso colore: solo il primo segue i cambiamenti del tema.

Con `clearable` il campo mostra «Ripristina il colore ereditato» accanto al colore scelto. Per il marchio (`variant="brand"`) mostra «Ripristina il colore SIMAI». Come le icone per cancellare o mostrare il testo, l’icona non ha sfondo, usa il colore del testo secondario a riposo e quello del testo al passaggio del puntatore. Il focus da tastiera circonda l’icona. Il pulsante accanto al cerchio del tema (`variant="theme"`) rimane esterno e mantiene lo sfondo. Prima del ripristino viene emesso l’evento annullabile `sf-field-reset`. `preventDefault()` conserva il colore scelto. Da codice usa `clear()` per richiedere lo stesso ripristino.

:::example {id="smart-components/color/state-inherited" label="Colore ereditato"}
:::

### Errore

`invalid`, `error-message`, `hint` • [riferimento](#attributi)

`hint` — spiegazione per il campo. Con `invalid` il bordo e la linea sotto il campo vengono colorati del colore di errore e al posto della spiegazione appare `error-message`.

:::example {id="smart-components/color/state-invalid" label="Suggerimento ed errore"}
:::

### Non disponibile

`disabled` • [riferimento](#attributi)

Un campo non disponibile mostra il colore, ma la finestra non si apre.

:::example {id="smart-components/color/state-disabled" label="Campo disabilitato"}
:::

## Comportamento

### Finestra colore

Premi il campione oppure, con il focus sul campo, usa `Enter` o `Space`. Le frecce, `Home` e `End` spostano il focus tra i colori. `Enter` e `Space` selezionano un colore. `Escape` chiude senza scegliere. La scelta di un colore della tavolozza o del prodotto chiude subito la finestra. Prova l’esempio in [Tavolozza e colore personalizzato](#tavolozza-e-colore-personalizzato).

Le parole nell'esempio (`choose-label`) e sul pulsante di tornare (`clear-label`) seguono il linguaggio della pagina; specificateli esplicitamente se sono necessarie variazioni.

### Valore ed eventi

Durante il trascinamento nell’area dei colori o su una barra, ogni movimento emette l’evento `input`, che risale il DOM. La conferma emette `change` una sola volta: alla scelta di un campione, al rilascio della barra, all’uscita dal campo del codice o alla pressione di `Enter`, oppure al ripristino del colore ereditato. I due eventi hanno lo stesso `event.detail`:

| Campo | Contenuto |
| :--- | :--- |
| `value` | Nome colore della pallina o del codice; stringa vuota |
| `name` | valore dell'attributo `name` |
| `theme`, `variables`, `css`, `checks` | e `theme` e `brand` con colore: tema, le sue variabili, regola CSS sotto `:root` e linee di controllo colore |

Esempio di sezione [Colore aziendale](#colore-del-marchio) registra questi eventi nel log. `setValue(value)` imposta il colore come una persona lo farebbe e invia `change` se il colore è cambiato; `clear()` è come `setValue('')`.

### Valore nel modulo

Con `name` il componente inserisce nel modulo un campo nascosto con quel nome. Il valore è il colore scelto oppure una stringa vuota se il colore è ereditato. Il modulo può quindi trasmettere l’assenza di una scelta esplicita. Prova l’esempio a inizio pagina.

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### Tema da JavaScript

Il colore aziendale è comodo da salvare una volta e poi non tenere il campo sulla pagina: `css` in `detail` evento `change` — regola del tema pronta. Salvala nel CSS del sito (secondo accordo — in `@layer project`), e il tema si applica a ogni pagina.

Lo stesso calcolo è disponibile nel codice: `SF.ThemePalette` arriva sulla pagina insieme al campo colore del tipo `theme` o `brand`.

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| Funzione | Effetto |
| :--- | :--- |
| `themeFromColor(color, options)` | tema in colore `#rgb` o `#rrggbb` |
| `themeFromHct({hue, chroma}, options)` | tema del tono e della saturazione |
| `colorToHct(color)` | Come il colore viene letto: `{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | temi variabili `{nome: valore}`: toni e fasi semipubbliche |
| `themeToCss(theme, selector)` | Regola CSS con le stesse variabili della telecamera di chiamata predefinita `:root` |
| `applyTheme(theme, target)` | Scrivendo le variabili nello stile incorporato `target` e restituisce la funzione che le rimuove |

Server o build del progetto richiamano le stesse funzioni dagli originali di SIMAI Framework: il file `src/core/js/theme-palette.js` del repository aperto [`simai/ui-source`](https://github.com/simai/ui-source). La modello HCT proviene dal pacchetto Google `material-color-utilities` (licenza Apache-2.0).

## Accessibilità

- Campo — gruppo; il suo nome è `label`, senza etichetta visibile `aria-label`.
- Esempio — pulsante: `Tab` trasferisce il focus a lui, `Enter` o `Space` aprono la finestra, `Escape` la chiudono.
- Icona di ritorno nel campo — successiva fermata `Tab` dopo il valore; il suo nome e la suggerimento — «Ritorna ereditato» o, con il colore aziendale, «Ritorna il colore SIMAI»; `clear-label` definisce i suoi testi.
- Nella finestra dei colori sono presenti i pulsanti con i seguenti nomi: «Blu», «Colore personalizzato #1f6feb»; il colore selezionato è contrassegnato. Il campo di saturazione, i tratti di tonalità e di trasparenza vengono indicati con i seguenti valori: «tonalità 210°», «trasparenza 50 %».
- I campi di verifica di `brand` — testo normale sotto il campo, vengono letti dal lettore di schermo insieme al campo.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Livello di dimensione del campo, come in sf-input (1/3, 1/2, 1, 2, 3), in modo che il colore accanto al campo testuale sia allineato con esso. |
| `appearance` | stringa | `bordered` | `bordered`, `outlined`, `plain` | Border del campione nel campo: bordered (linea sottile outline-variant), outlined (ramificazione più evidente del campo) o plain (senza bordi). Il colore rimane all'interno del bordo, per cui i tre tipi differiscono. |
| `variant` | stringa | `field` | `field`, `theme`, `brand` | Modalità del componente. field mostra un campo della scala dei controlli con campione, valore e freccia che apre il selettore di Framework. theme mostra il cerchio dell’intestazione e apre la stessa finestra di dimensioni normali, senza testo né riga del tema. brand è il campo della schermata «Aspetto», con le indicazioni di themeChecks sotto il controllo. theme e brand generano il tema sull’elemento target durante la selezione (SF.ThemePalette: quattro tavolozze dinamiche, escluse quelle di stato, e gli sfondi del marchio --sf-brand e --sf-on-brand per intestazione e copertina). Lo confermano alla scelta del colore. Il valore è sempre un codice senza trasparenza. |
| `target` | stringa | vuoto | — | Per theme e brand, selettore CSS dell’elemento che riceve le variabili del tema nell’attributo style. Puoi circoscriverle all’anteprima delle impostazioni. Se il selettore è vuoto si usa la radice del documento. Se non trova corrispondenze il tema non viene applicato. |
| `swatches` | stringa | vuoto | — | I colori che hanno già i prodotti in coma sono ogni #hex, #hex\ | Nome della tavolozza (bla\) | Nome); nel nome possono esserci spazi. Una parte senza nome può elencare diversi colori separati da spazi. Vengono visualizzati nella prima riga del palette nell'interfaccia, in modo che l'utente scelga il colore del brand, piuttosto che cercare il codice a occhio. |
| `palette` | sì/no | sì | — | Mostra le sedici tinte della tavolozza statica. Il valore usa un nome comune a tutte le lingue (blue), mentre il campo ne mostra la traduzione. Il tema sceglie il tono (50 nel tema chiaro, 70 in quello scuro). Con palette="false" restano solo i campioni del prodotto o «Personalizzato». |
| `custom` | sì/no | sì | — | Propone il proprio colore: area dei toni, spettro, la pipetta, presente nel browser, la scala di tonalità e la riga inferiore "codice \ | Applica. `custom="false"` lascia solo la palette (etichette delle attività, serie di grafici). Senza palette "Personalizzato" è sempre proposto. |
| `alpha` | sì/no | no | — | Consente la semitrasparenza per i colori personalizzati e mostra la barra della trasparenza e il campo percentuale. Il valore può essere #rrggbbaa. Senza questa opzione, il campo conserva il colore eliminando il canale alfa e nasconde i colori recenti semitrasparenti. |
| `clearable` | sì/no | no | — | È possibile tornare al colore ereditato. Con l'opzione `theme`: il secondo pulsante riporta il tema al valore presente sulla pagina prima della modifica (colore di SIMAI Framework, se la pagina non ha specificato un valore diverso). |
| `disabled` | sì/no | no | — | — |
| `readonly` | sì/no | no | — | Consente di leggere il colore senza modificarlo, come `readonly` su sf-input. Mostra campione e nome o codice nel colore del testo, con un bordo nel colore del contorno dell’area (`outline-variant`). Non presenta freccia, finestra o ripristino. Il campo non aggiunge una tappa Tab e il lettore di schermo annuncia «nome: valore». Il valore viene inviato con il modulo. Questo è l’aspetto della scheda di un record in visualizzazione (`module.smart-field-renderers`); `disabled` segnala invece che il campo è temporaneamente indisponibile. |
| `name` | stringa | vuoto | — | Nome nel modulo. Sotto di esso c'è un input nascosto che trasmette il valore; è vuoto finché viene applicato il colore ereditato. |
| `label` | stringa | vuoto | — | Firma del campo sopra la riga, come `sf-input`; lo stesso nome del campo di selezione del colore. Per un nome senza etichetta visibile scrivi `aria-label`. |
| `hint` | stringa | vuoto | — | Una traccia sotto un campo come quello di sf-input: il carattere della firma è inferiore al testo di campo. |
| `help` | stringa | vuoto | — | Spiegazione tramite il pulsante «?» (sf-help-mark, variante C133) dopo l’etichetta (C153 (8)), come `help` in sf-input. Usa un livello inferiore al valore, pari a quello dell’etichetta, mantenendo l’altezza della riga. Il nome del pulsante include l’argomento, per esempio «Altre informazioni: codice di accesso». Senza testo o senza etichetta il pulsante non compare. |
| `invalid` | sì/no | no | — | Stato di errore: Il bordo del bordo e la linea sotto il campo prendono il colore dell'errore. |
| `error-message` | stringa | vuoto | — | Errore di campo invece di consiglio mentre il campo si sbaglia. |
| `choose-label` | stringa | — | — | Parole di esempio per il colore. Senza l'attributo componente viene preso il testo nella lingua della pagina (in inglese: «Scegli un colore»). |
| `clear-label` | stringa | — | — | Parole sull'elemento che restituisce il colore ereditato. Senza configurazione – nel linguaggio della pagina; con `variant` `theme` parole di tema per impostazione predefinita, con `variant` `brand` parole del brand ("Restituisci il colore SIMAI"). |
| `value` | stringa | vuoto | — | Colore della tavolozza (red, orange, amber, yellow, lime, green, teal, cyan, sky, blue, indigo, violet, purple, pink, brown, gray), con lo stesso nome in ogni lingua, oppure codice personalizzato #rrggbb (#rrggbbaa con trasparenza). Le forme brevi #rgb e #rgba vengono salvate per esteso in minuscolo. Il valore vuoto indica il colore ereditato. theme e brand memorizzano sempre un codice. |
| `inherited-value` | stringa | vuoto | — | Colore che viene applicato quando nulla è selezionato. Viene mostrato come ereditato, e non come selezionato: in questo modo "non definito" e "stesso colore selezionato" non vengono confusi, e quando il tema cambia, il colore cambia insieme a lui. |
| `inherited-text` | stringa | vuoto | — | Testo visualizzato al posto del valore mentre nulla è selezionato. Se non specificato, viene utilizzato il linguaggio della pagina. |
| `reset-label` | stringa | vuoto | — | Nome disponibile del pulsante che riporta al colore ereditato; `clear-label` lo definisce anche. Se non specificato, viene usato il testo nella lingua della pagina («Ripristina al colore ereditato», «Reset to inherited»). |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Lo schema che disegna l'elemento. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

| Metodo | Valore restituito | Effetto |
| :--- | :--- | :--- |
| `clear()` | sì/no | Restituisce il colore ereditato; lo stesso di setValue(""). Restituisce se il valore è cambiato. |
| `setValue(value: string)` | sì/no | Imposta e conferma il colore come una scelta dell’utente: normalizza il valore, aggiorna value ed emette input, seguito da change se il colore differisce da quello confermato. Restituisce un booleano che indica se il valore è cambiato. |
| `resetToInherited()` | sì/no | Ripristina il valore ereditato come il pulsante di reset. Genera l’evento annullabile `sf-field-reset`, cancella il valore locale e porta il focus sul campo. Restituisce `false` se non c’è nulla da ripristinare, se il campo è disabilitato o di sola lettura, o se l’evento viene annullato. |
| `openPicker(options?: object)` | sì/no | Apre la finestra di colore nella scheda da cui è stato preso il valore o in {view: 'palette' \ | 'proprio'. {anchor} posiziona la finestra sull'elemento della pagina e, al suo richiudimento, restituisce il focus a tale elemento (ad esempio, alla riga del menu delle impostazioni), e non al campo. Restituisce lo stato di apertura della finestra (falso finché il campo è disattivato). |
| `closePicker(options?: object)` | sì/no | Chiude la finestra dei colori e restituisce il focus al pulsante, se non è specificato {restoreFocus: false}. Restituisce true. |

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | Conferma del colore. L’evento viene emesso una volta alla scelta del campione, al rilascio dopo il trascinamento, all’uscita dal campo del codice o con Invio, al termine di una modifica da tastiera sulla barra e alla cancellazione. Contiene il valore e il nome del campo nel modulo. Il valore vuoto ripristina l’ereditarietà. Con la variante theme o brand e un valore esplicito include anche tema, variabili (quattro tavolozze e sfondo del marchio), CSS come regola :root e controlli, con gli stessi nomi degli eventi di sf-theme-generator. |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | Variazione del colore. Si verifica a ogni spostamento nell’area o su una barra, a ogni tasto che produce un codice colore valido e prima di ogni change. Include valore e nome del campo nel modulo. Per le varianti theme e brand include tema, variabili, css e controlli come change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | L’utente ha richiesto il ripristino del valore ereditato. Questo evento è comune a tutti i campi che supportano l’ereditarietà. Il modulo li distingue tramite `detail.tag`. L’evento precede la cancellazione. `preventDefault()` mantiene il valore locale. Altrimenti il campo si svuota, emette il normale `change`, mostra di nuovo il valore ereditato e riceve il focus. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-input-color>`, contratto `smart.input-color` versione `1.20.4` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Durante il caricamento compare un segnaposto a blocco. Il server imposta `data-sf-skeleton="block"`. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Si legge come gruppo; si desidera firmare o `aria-label`; dalla tastiera: `Tab`, `Enter`, `Spazio`, `Esc`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-color` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-color` |

## Vedi anche

- [Palettes ](/it/guide/colour/palettes/)  spiega i colori della tavolozza e come un colore genera le tavolozze dei temi.
- [Temi ](/it/guide/colour/themes/)  copre temi chiari e scuri e temi di progetto personalizzati.
- Recette: [«Disegno: colore e tema»](/it/recipes/edit/brand-theme/)]
