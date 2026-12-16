---
title: "Selettore della lingua"
description: "Cambia lingua con un pulsante che mostra il codice corrente e apre il menu. Da otto lingue è disponibile anche la ricerca."
---

# Selettore della lingua

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

Il selettore consente di cambiare la lingua del sito. Nell’intestazione, un pulsante con icona e codice corrente («IT ▾») apre il menu. Da otto lingue compare la ricerca. Nelle impostazioni del profilo puoi mostrare le lingue una accanto all’altra oppure usare un campo del modulo.

## Esempio

:::example {id="smart-components/language/overview" label="Numero di lingue" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Indica le lingue con codici BCP 47 separati da spazi o virgole.

```html
<sf-language languages="ru en"></sf-language>
```

Ogni lingua è indicata con il proprio nome, ad esempio «Italiano», «English», «Deutsch» o «العربية». Il menu affianca il nome nella lingua della pagina, ad esempio «Deutsch · tedesco», omettendolo quando coincide. I nomi più comuni sono inclusi nel componente, gli altri provengono dal browser. Per fornire i tuoi nomi usa `items` come proprietà o blocco JSON. Se contiene voci, sostituisce `languages`.

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "ru"}]}
  </script>
</sf-language>
```

| Campo | Obbligatorio | Funzione |
|:---|:---|:---|
| `code` | Sì | Codice BCP 47 della lingua. |
| `label` | | Nome da usare al posto di quello fornito dal browser. |
| `short` | | Etichetta breve personalizzata per `labels="code"`. |
| `href` | | Indirizzo del sito nella lingua indicata. |
| `missing` | | `true` indica che manca la traduzione della pagina. Vedi [Lingua senza traduzione](#lingua-senza-traduzione). |

Senza `value`, la selezione segue `<html lang>`. Cerca prima lo stesso codice, poi la stessa lingua di base. Se non trova corrispondenze seleziona la prima voce.

Il selettore usa un [pulsante](/it/smart/actions/buttons/) con l’icona `translate`, un [menu contestuale](/it/smart/navigation/context-menu/) con ricerca e un [selettore segmentato](/it/smart/actions/segmented/) per la disposizione in linea. Per identificare una lingua mostra il nome o il codice; una bandiera identificherebbe un paese.

## Varianti

### Aspetto

`mode` • predefinito `auto` • [attributi](#attributi)

Nella modalità predefinita `auto` il pulsante mantiene lo stesso aspetto al variare del numero di lingue.

- Con una sola lingua il selettore è nascosto.
- Da due lingue mostra l’icona, il codice e la freccia («IT ▾»). La larghezza del pulsante resta costante. Il menu ha la larghezza di un pannello delle impostazioni e uno sfondo tenue evidenzia la lingua corrente.
- Da otto lingue (`search-from`) il menu include la ricerca. Puoi cercare «tedesco», «Deutsch» o «de». Su telefono si apre un pannello dal basso con la ricerca in alto, senza aprire automaticamente la tastiera.

Con `mode="inline"` tutte le lingue sono visibili. Le frecce spostano il focus; Invio o Spazio selezionano. Usa `mode="field"` per un [campo del modulo](#campo-del-modulo) con etichetta. `mode="menu"` forza il menu senza ricerca, `"search"` con ricerca. La proprietà `look` e l’attributo `data-look` dell’host indicano la presentazione effettiva.

:::example {id="smart-components/language/looks" label="Menu, ricerca e lingue in linea" preview=inline}
:::

### Pulsante di apertura

`trigger` • predefinito `code` • [attributi](#attributi)

Per `mode="auto"`, `"menu"` e `"search"` puoi scegliere fra tre pulsanti per aprire lo stesso menu.

- `code` (predefinito) mostra l’icona di traduzione, il codice corrente e la freccia: «文A IT ▾».
- `icon` mostra solo l’icona «文A» in un pulsante quadrato, utile nelle intestazioni strette. Il suggerimento indica «Lingua: Italiano».
- `name` mostra l’icona e il nome della lingua corrente, ad esempio «Italiano», con l’aspetto e la larghezza di un collegamento. È adatto al piè di pagina.

:::example {id="smart-components/language/triggers" label="Codice, icona e nome" preview=sandbox log="change" log_console=true log_open=false}
:::

### Codici nella riga di lingue

`labels` • predefinito `name` • [attributi](#attributi)

Con `mode="inline"`, `labels="code"` mostra codici come IT · DE · AR. Il nome accessibile resta il nome completo della lingua. Per personalizzare il testo breve usa `short` in `items`. Il pulsante standard del menu mostra il codice, le voci del menu mostrano i nomi.

:::example {id="smart-components/language/compact" label="Nomi e codici in linea" preview=inline}
:::

### Dimensioni

Scegli `size` dalla scala condivisa: `1/3`, `1/2`, `1` (predefinita), `2` o `3`. Il pulsante e la riga di lingue si allineano a un [pulsante](/it/smart/actions/buttons/) della stessa taglia.

:::example {id="smart-components/language/sizes" label="Taglie da 1/3 a 3" preview=inline}
:::

### Densità

`data-sf-density` • [densità](/it/guide/size-and-type/density/)

Nella densità compatta, con `data-sf-density="compact"` sulla radice della
schermata o del pannello, il selettore di lingua scende di un livello insieme a pulsanti e campi. Non
esiste un attributo di densità separato; un `size` esplicito prevale sulla
densità. Sul telefono i due esempi sono uguali: lì la densità non ha effetto.

:::example {id="smart-components/language/density" label="Normale e compatta" preview=inline}
:::

## Stati

### Lingua senza traduzione

`missing`, `home` • [attributi](#attributi)

Se manca la traduzione di una pagina, mantieni la lingua nel menu. Una nota sotto il nome spiega che la scelta aprirà la pagina iniziale in quella lingua. Nel modello di URL `home`, `{code}` indica il codice della lingua. Nella demo mancano le traduzioni tedesca e francese.

:::example {id="smart-components/language/missing" label="Traduzione mancante per tedesco e francese" preview=sandbox log="change" log_console=true log_open=false}
:::

### Selettore disabilitato

Con `disabled` la lingua corrente resta visibile, ma non può essere cambiata. Un campo disabilitato è escluso dall’invio del modulo.

:::example {id="smart-components/language/state-disabled" label="Selettore disabilitato" preview=inline}
:::

## Comportamento

### Effetti della selezione

La scelta emette prima di tutto l’evento annullabile `change` con `{value, previous, href, dir, reason}`. `reason` vale `press` per la selezione dell’utente o `api` per `select()`. Se il gestore annulla l’evento, la selezione precedente resta attiva. Altrimenti il componente procede così.

1. Aggiorna `value` con il codice selezionato e, se abilitato, lo memorizza con `remember`.
2. Se la lingua ha un `href`, il browser apre la destinazione con `location.assign(href)`.
3. In assenza di URL, `apply="page"` chiama `SF.language.use(code)` per tradurre le stringhe dei componenti e impostare `lang` su `<html>`. Imposta anche `dir` su `rtl` per le lingue da destra a sinistra e su `ltr` per le altre.

Usa `apply="none"` in un modulo di impostazioni quando la lingua viene applicata dal server. In questo caso cambia soltanto il valore del campo.

La demo cambia lingua nel proprio riquadro. Anche i controlli di paginazione sotto il selettore adottano la lingua scelta.

:::example {id="smart-components/language/apply" label="Applicare la lingua" preview=sandbox log="change" log_console=true log_open=false}
:::

### Un URL per ogni lingua

Per URL come `/it/` o `/en/`, imposta un modello `href` con `{code}`. Un `href` specificato nella singola voce di `items` ha la precedenza.

```html
<sf-language languages="ru en" href="/{code}/"></sf-language>
```

Se il sito mantiene il percorso (ad esempio da `/it/docs/install/` a `/en/docs/install/` in Docara) o usa un router, annulla `change` e gestisci la navigazione.

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="Modello di URL" preview=sandbox log="change" log_console=true log_open=false}
:::

### Memorizzare la scelta

Con `remember="site"`, il codice viene salvato sotto la chiave `sf-language/site` in `SF.Preferences`. Nel browser la chiave di `localStorage` è `sf-pref:sf-language/site` e il valore è JSON, ad esempio `"it"`. Anche un host registrato con `SF.Preferences.useHost` riceve la preferenza.

Ripristina la lingua prima del primo rendering per evitare un cambio visibile all’apertura. Inserisci questo script all’inizio di `<head>`, prima del Core.

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

Il selettore legge `<html lang>` e mostra la lingua corrispondente. Nei siti con un URL per lingua il server può effettuare direttamente il reindirizzamento.

### Campo del modulo

`mode="field"`, `name`, `label` • [attributi](#attributi)

Con `mode="field"` il selettore assume l’aspetto di un elenco a discesa con etichetta sopra il campo, come gli altri controlli delle impostazioni.

:::example {id="smart-components/language/field" label="Lingua dell’interfaccia in un modulo" preview=sandbox log="change" log_console=true log_open=false}
:::

### Invio con un modulo

Con `name` il selettore invia il codice della lingua insieme al modulo, senza un input aggiuntivo. Il ripristino del modulo riporta il valore iniziale e un campo disabilitato è escluso dall’invio.

:::example {id="smart-components/language/form" label="Invio del modulo" preview=sandbox log="change" log_console=true log_open=false}
:::

### Uso da JavaScript

`select({value})` seleziona la lingua come un clic, con `reason: "api"`. Restituisce `{outcome: "applied", value}` oppure `{outcome: "refused", reason}`. I motivi sono `unknown` per un codice assente, `unchanged` se la lingua è già attiva, `disabled` per un controllo disabilitato e `prevented` se il gestore ha annullato `change`. Per aprire o chiudere il menu in modalità `menu` o `search` usa `toggleMenu()`.

:::example {id="smart-components/language/api" label="Scelta da JavaScript" preview=sandbox log="change" log_console=true log_open=false}
:::

## Utilizzo

### Nell’intestazione del sito

Usa `size="1/2"` nello slot `tools` dell’[intestazione del sito](/it/smart/composite/site-header/), accanto a un selettore di tema della stessa altezza.

```html
<sf-header-site>
  <sf-language slot="tools" languages="ru en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### Nel menu delle impostazioni

Se nell’intestazione manca spazio, inserisci «Lingua» accanto al tema e alla dimensione del testo nel menu [Impostazioni](/it/smart/navigation/settings/) con `look="drill"`. La riga mostra la lingua corrente e apre l’elenco al suo posto. Ascolta `sf-settings-changed` con `id: "language"` e passa alla pagina corrispondente. Usa il nome di ogni lingua nella lingua stessa.

:::example {id="smart-components/language/settings-menu" label="Lingua nel menu delle impostazioni" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### Nel piè di pagina

Con `trigger="name"` il nome della lingua corrente ha l’aspetto di un collegamento ed eredita il colore e la dimensione del testo circostante, quindi nel piè di pagina il testo piccolo ne determina anche la dimensione. Il menu è lo stesso del pulsante nell’intestazione.

:::example {id="smart-components/language/footer" label="Lingua nel piè di pagina" preview=sandbox log="change" log_console=true log_open=false}
:::

### Lingue da destra a sinistra

Per arabo, ebraico, persiano, urdu e altre lingue da destra a sinistra viene impostato `dir="rtl"`. La disposizione si specchia e l’inizio della riga passa a destra. Un sito che gestisce la navigazione può leggere in anticipo la direzione in `detail.dir` dell’evento `change`.

:::example {id="smart-components/language/rtl" label="Arabo e disposizione da destra a sinistra" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accessibilità

- Il nome accessibile del pulsante associa l’etichetta e il nome della lingua, ad esempio «Lingua: Italiano». Il codice visibile è escluso dal nome. Il pulsante comunica che apre un menu e se è espanso.
- La riga di lingue è un gruppo di pulsanti di scelta con il nome in `label`, «Lingua» in italiano. Ogni voce dichiara il proprio `lang`: il lettore di schermo pronuncia «Deutsch» in tedesco. Tab raggiunge la lingua attiva, frecce, Home ed End spostano il focus, Invio o Spazio selezionano.
- Il menu prende il nome da `label`. Ogni riga è una voce di menu a scelta singola nella propria lingua. Le frecce spostano il focus, digitare una lettera salta alla voce corrispondente, Invio seleziona ed Esc chiude e riporta il focus al pulsante. Con ricerca, il focus parte dal campo e Freccia giù raggiunge le voci. Nel pannello su telefono il focus iniziale resta sulla lingua scelta per evitare l’apertura della tastiera.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `languages` | stringa | vuoto | — | Lingue come codici BCP 47 separati da spazio o virgola: «ru en de ar», «pt-BR». Ognuna è indicata nella propria lingua e in inglese: i nomi delle 56 lingue supportate sono forniti con il componente (`data/names.json`, CLDR), qualsiasi altra è nominata dal browser (`Intl.DisplayNames`). Un `published` impostato ne prende il posto, e un `items` impostato prende il posto di entrambi. |
| `published` | stringa | vuoto | — | Lingue pubblicate del sito come codici («en ru ar»; ognuno è una locale, uno slug o un alias del registro delle lingue SIMAI): il selettore del §6 dello standard di localizzazione (1.10.0). L’elenco viene dal registro (`SF.locales`, core): le lingue pubblicate nell’ordine del registro, ognuna con il proprio nome nel registro nella propria lingua, con lo slug del registro come segmento dell’indirizzo (zh-Hans diventa zh-hans) e la direzione di scrittura del registro; un codice assente dal registro viene ignorato (decisione del proprietario C278). Prende il posto di `languages`; un `items` impostato prende il posto di entrambi. Con un core che non pubblica il registro, i codici vengono letti come `languages`. |
| `href` | stringa | vuoto | — | Indirizzo del sito in ogni lingua come modello: `{code}` è il codice della lingua BCP 47, `{slug}` il suo segmento dell’indirizzo (lo slug del registro, `zh-hans`; altrimenti il codice in minuscolo), `{path}` il resto del percorso di questa pagina. «/{code}/» produce /ru/ e /en/; «/{slug}/{path}» è la regola del §6 dello standard di localizzazione (1.10.0): su /ru/framework/button/?tab=api#props la riga inglese porta a /en/framework/button/?tab=api#props, cioè il segmento della lingua viene sostituito e il resto del percorso, la query e l’ancora vengono conservati (se il percorso della pagina non inizia con la lingua, non si conserva nulla). Una lingua con un proprio `href` lo mantiene. Una lingua con indirizzo porta a una navigazione invece di essere applicata alla pagina, e la sua riga del menu è un vero link: un’ancora con questo `href`, `hreflang` e `aria-current="page"` sulla lingua in cui è aperta la pagina. |
| `missing` | stringa | vuoto | — | Codici con traduzione assente per la pagina, ad esempio `de fr`. Rimangono nel menu con una nota che spiega la destinazione. |
| `home` | stringa | vuoto | — | Indirizzo della pagina iniziale del sito in ogni lingua come modello con `{code}` o `{slug}` («/{slug}/»): dove porta una lingua di `missing`. Se omesso, una lingua mancante usa il proprio `href`. |
| `mode` | stringa | `auto` | `auto`, `inline`, `menu`, `search`, `field` | Con `auto` da due lingue compare il pulsante con menu, da otto anche la ricerca. Su telefono la ricerca si apre dal basso. `inline` mostra un selettore segmentato, `field` un `sf-dropdown` con etichetta. `menu` e `search` forzano il menu senza o con ricerca. Con una sola lingua nessuna modalità mostra un selettore. |
| `inline-max` | intero | `1` | da 1 | Numero massimo di lingue da mostrare in linea in modalità automatica. Dal rilascio 1.4.0 il valore predefinito è 1: da due lingue compare il menu. Usa `mode="inline"` per mostrare esplicitamente una riga. |
| `search-from` | intero | `8` | da 2 | Soglia per aggiungere la ricerca nel menu automatico. |
| `labels` | stringa | `name` | `name`, `code` | Nelle righe mostra nomi nativi o codici maiuscoli, conservando il nome accessibile completo. Non modifica menu o pulsante. Il vecchio booleano `compact` è un alias di `labels="code"`. |
| `size` | stringa | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Taglia del pulsante o del selettore segmentato. Le voci di menu sono alte 32 px fino a `1/2` e 40 px da `1`. La taglia `1/2` si adatta allo slot `tools` di `sf-header-site`. |
| `trigger` | stringa | `code` | `code`, `icon`, `name` | Per il menu: `code` mostra icona, codice e freccia. `icon` offre un pulsante quadrato con nome accessibile e suggerimento localizzati. `name` mostra il nome nella lingua stessa con aspetto da collegamento, senza sfondo, ereditando colore e dimensione. La sottolineatura segnala interazione, focus e menu aperto. Mantiene il nome accessibile e non aggiunge un suggerimento. Prima del caricamento il Core riserva lo spazio con `--sf-language--trigger`. |
| `shrink` | stringa | `none` | `none`, `code` | Con `code` la barra può nascondere l’icona di traduzione lasciando codice, freccia, nome accessibile e suggerimento. `none` disattiva la riduzione. Un’intestazione con compressione automatica o passaggio `fit` imposta `data-shrunk` prima di comprimere la navigazione. Non riguarda `icon`, `name`, `inline` e `field`. |
| `apply` | stringa | `page` | `page`, `none` | Senza `href`, `page` applica `SF.language.use(code)`, `lang` e `dir` su `<html>`. Con `none` cambia solo il valore, per l’applicazione successiva dal server. |
| `remember` | stringa | vuoto | — | Nome della preferenza: ad esempio `site` genera `sf-language/site` in `SF.Preferences` e `sf-pref:sf-language/site` in `localStorage`. Anche il gestore di preferenze dell’utente può riceverla. Il sito la ripristina prima del rendering. Il componente legge la lingua di `<html lang>`. |
| `label` | stringa | — | — | Nome del gruppo e del menu. Il pulsante lo abbina al nome nativo della lingua. In italiano il valore predefinito è «Lingua». |
| `name` | stringa | vuoto | — | Nome del campo che invia il codice della lingua. Il ripristino del modulo riporta la scelta originale; il controllo disabilitato è escluso. |
| `disabled` | booleano | falso | — | Disabilita il pulsante o il selettore. |
| `value` | stringa | vuoto | — | Codice scelto. In assenza di un valore esplicito, usa la lingua di `<html lang>` se presente nell’elenco, con preferenza per il codice esatto, altrimenti la prima voce. |
| `items` | elenco | `[]` | — | Elenco di oggetti `{code, label?, short?, href?, missing?}` passato come proprietà o in un blocco JSON del server. I campi facoltativi personalizzano nome, codice breve, URL e indicazione di traduzione assente. Un elenco non vuoto sostituisce `languages`. |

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
| `select(args: object\|string)` | oggetto | Sceglie il codice come una pressione ed emette `change` con `reason: api`. I motivi del rifiuto sono `unknown`, `unchanged`, `disabled` e `prevented`. |

### Eventi

Gli eventi vengono emessi sull’elemento e risalgono nel DOM. I loro nomi seguono il [vocabolario comune](/it/guide/smart-components/names/). Per gli eventi condivisi vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | È stata scelta una lingua: richiesta emessa prima di qualsiasi modifica. Se annullata, non cambia nulla (il selettore torna indietro); un sito che naviga da sé (un router, una pagina Docara che conserva il percorso) la annulla e naviga. Se non annullata, il valore diventa il codice, `remember` lo memorizza e l’elemento apre `href` (una riga-link del menu aperta in una nuova scheda non emette change) oppure, con `apply page`, applica la lingua alla pagina. Nome a cui collegarsi. |

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-language>`, contratto `smart.language`, versione `1.10.4` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Il server riserva lo spazio con `data-sf-skeleton="block"`. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Pulsante o gruppo di scelta con nome localizzato. Tab raggiunge la scelta corrente, le frecce spostano il focus, Invio o Spazio selezionano ed Esc chiude il menu. Su telefono il pannello dà il focus alla lingua corrente. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## Vedi anche

- [Intestazione del sito](/it/smart/composite/site-header/) — dove collocare la scelta della lingua.
- [Selettore segmentato](/it/smart/actions/segmented/) — base della riga di lingue.
- [Menu contestuale](/it/smart/navigation/context-menu/) — base delle modalità `menu` e `search`.
- [Intestazione del sito](/it/recipes/navigate/site-header/) — ricetta in inglese.
