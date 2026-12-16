---
title: "Ridimensionamento"
description: "Una maniglia sul bordo del pannello regola la larghezza con il trascinamento o la tastiera. Un doppio clic ripristina la larghezza iniziale."
---

# Ridimensionamento

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

La maniglia permette di regolare la larghezza trascinando il bordo con il mouse, la penna o il dito, oppure usando le frecce della tastiera. Un doppio clic ripristina la larghezza iniziale. Puoi usarla per una colonna di menu, un pannello laterale o un elenco accanto a una vista di dettaglio.

## Esempio

:::example {id="smart-components/resizer/overview" label="Larghezza del menu"}
:::

## Markup

La maniglia si posiziona sul bordo finale (`inline-end`) del genitore. Se il pannello è un altro antenato, indica in `target` il selettore dell’antenato più vicino da usare. Se il pannello ha `position: static`, la maniglia gli assegna `relative`.

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="Larghezza del menu"></sf-resizer>
</nav>
```

- `min` e `max` impostano la larghezza minima e massima in qualsiasi unità CSS, compresi i token. Le percentuali si riferiscono al genitore del pannello. I valori predefiniti sono `12rem` e `40rem`.
- `property` indica la variabile CSS in cui scrivere la larghezza. Se la ometti, la larghezza viene scritta direttamente in `inline-size` sul pannello.
- `step` imposta l’incremento delle frecce in pixel, con valore predefinito 16. Tenendo premuto `Shift` l’incremento viene moltiplicato per quattro. La zona di presa è centrata sul bordo ed è larga 24 px, oppure 44 px per il tocco. A riposo è visibile solo il bordo sottile del pannello. Dopo una breve sosta del puntatore compare una linea di 2 px. Durante il trascinamento o al focus la linea compare subito. Il focus da tastiera disegna un anello intorno alla zona di presa.

Se il pannello scorre o ritaglia i contenuti (`overflow` diverso da `visible`, come nelle aree `.sf-workspace`), la maniglia viene posizionata fuori dall’area ritagliata sul bordo misurato del pannello e rimane ferma mentre scorrono le righe. Occupa il settimo livello (`z-index: 70`), sopra il contenuto posizionato del pannello, come la radice del [menu di amministrazione](/it/sets/admin/admin-menu/) al sesto livello, e sotto i livelli a comparsa della pagina.

## Varianti

### Bordo

Per collocare la maniglia sul bordo iniziale, usa `edge="inline-start"`. Il valore predefinito è `inline-end`.

:::example {id="smart-components/resizer/edge" label="Maniglia sul bordo iniziale del pannello"}
:::

### Compressione del pannello

Con `collapsible` puoi comprimere il pannello. Trascina il bordo oltre la larghezza minima per un’altra metà di quel valore. Il pannello si riduce al bordo, alla maniglia e al pulsante «Mostra». Trascina in senso opposto o premi «Mostra» per riaprirlo. Con il focus sulla maniglia, `Enter` alterna lo stato compresso e l’ultima larghezza. Il pannello compresso riceve `data-folded` e il suo contenuto viene nascosto. La preferenza comprende la larghezza e lo stato compresso. Se il sito gestisce la persistenza, riceve `width: 0` e restituisce `value="0"`.

:::example {id="smart-components/resizer/collapsible" label="Pannello comprimibile"}
:::

## Stati

### Stato disabilitato

Con `disabled` la maniglia è visibile ma non modifica la larghezza.

:::example {id="smart-components/resizer/state-disabled" label="Maniglia disabilitata"}
:::

## Comportamento

### Lingua

Il nome e il suggerimento seguono la lingua dell’antenato più vicino con `[lang]`, quindi quella del documento e infine l’inglese. Ecco le diciture del pacchetto italiano e del dizionario inglese di riserva.

| Lingua | Nome | Suggerimento | Valore | Compresso | Pulsante |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ru` | Изменить ширину | Тяните или нажимайте стрелки; двойной щелчок возвращает ширину. | 27 % | Свёрнуто | Показать |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

Le chiavi del dizionario sono `label`, `hint`, `value` (`{n}` rappresenta la percentuale), `folded` e `show`.

`SF.language.use('en')` cambia la lingua e aggiorna subito il nome della maniglia presente nella pagina. Puoi registrare altre lingue nel dizionario condiviso.

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

Un nome fornito con `label` resta invariato al cambio di lingua perché proviene dal sito. Vedi [Lingua dell’interfaccia](/it/guide/size-and-type/language/).

### Dove viene salvata la larghezza

Il componente non invia dati al server. Sono previste tre modalità di conservazione della preferenza.

1. Senza `storage-key` e `value`, la larghezza rimane valida fino al ricaricamento della pagina.
2. Con `storage-key` la larghezza viene salvata nel browser come [preferenza personale](/it/guide/smart-components/view-preferences/) sotto la chiave `sf-resizer/<storage-key>`. Se il sito collega la persistenza lato utente (`SF.Preferences.useHost`), viene conservata anche sul server. Un doppio clic elimina il valore salvato.
3. Un sito con preferenze personali che non usa `SF.Preferences.useHost` può ascoltare `sf-resizer-resize`, salvare la larghezza per l’utente nelle fasi `phase: 'end'` e `'reset'`, quindi passarla in `value` all’apertura successiva. `value` ha la precedenza sul valore memorizzato nel browser, pertanto la preferenza segue l’utente anche su un altro computer.

Scegli una sola modalità. Se il sito usa `SF.Preferences.useHost`, imposta sulla maniglia solo `storage-key` e inserisci il valore di `sf-resizer/<storage-key>` nel blocco `data-sf-preferences`. In assenza di una preferenza dell’utente usa `null`. Vedi [Collegare l’archivio dell’host](/it/guide/smart-components/view-preferences/#collegare-un-archivio-dell-host).

L’evento `sf-resizer-resize` contiene `{width, phase}`. La fase vale `move` durante il trascinamento, `end` dopo il rilascio o l’uso di un tasto e `reset` dopo un ripristino. Se la finestra si restringe, la larghezza salvata viene riportata entro i limiti.

La maniglia applica la larghezza salvata nel primo fotogramma dopo l’inizializzazione da parte del loader. Fino a quel momento resta attiva la larghezza CSS predefinita. Su una connessione lenta il bordo può quindi spostarsi. Se il server conosce la preferenza, può impostarla già nel markup del pannello.

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

Senza un valore dal server, la pagina può impostare la variabile subito dopo `core.js`. A quel punto `SF.Preferences` è disponibile e la chiave `sf-resizer/<storage-key>` contiene il valore nel formato `{v: 1, width}`, con la larghezza in pixel.

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

Inserisci lo script dopo il markup del pannello.

### Quando la maniglia è nascosta

Il contenuto accanto al pannello conserva uno spazio di almeno `min`. Se manca spazio, il pannello si restringe e torna alla larghezza scelta appena possibile. La maniglia scompare se l’area che contiene pannello e colonne vicine è più stretta di 40rem, come in `.sf-workspace`, o se `.sf-workspace` usa il layout stretto.

Per misurare lo spazio disponibile si usa il blocco più vicino la cui larghezza è indipendente da quella dei pannelli. I contenitori che si limitano ad avvolgere le colonne vengono ignorati, ad esempio `display: contents`, un blocco in linea, un `float`, una larghezza `max-content` o `fit-content`, o un elemento flex che segue il contenuto senza espandersi. In questi casi si misura il blocco esterno. Un elemento con `container-type` costituisce invece un’area autonoma. Per questo le due colonne del menu di amministrazione mantengono le maniglie su uno schermo largo e le nascondono su uno stretto o su un telefono. In assenza di maniglia compare solo il pannello. Le preferenze di larghezza e compressione restano disponibili per il layout ampio.

### Pannello disposto in colonna sul telefono

Sugli schermi stretti puoi cambiare la direzione del layout. Mostra la maniglia dalla soglia `md` con le utilità di `md` e `hidden` applicate a `<sf-resizer>`. L’elemento gestisce `display`. Vedi [Utilità e componenti](/it/guide/utilities/utilities-and-components/).

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### API `SF.Resizer.attach`

`SF.Resizer.attach(root, {handles, session})` applica lo stesso comportamento a più maniglie. `handles` individua le maniglie all’interno di `root`, anche se vengono rigenerate. `session(handle)` restituisce le opzioni dell’elemento da ridimensionare.

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

Tutti i bordi supportano gli stessi gesti, comandi da tastiera, doppio clic, cursore e valore accessibile.

## Accessibilità

- La maniglia è un separatore con `role="separator"`. Rientra nell’ordine di `Tab` e si collega al pannello tramite `aria-controls`. Se manca un `id`, viene assegnato automaticamente.
- Il valore indica da 0 a 100 la posizione tra `min` e `max`. Il lettore di schermo può annunciare «Larghezza del menu, 27%» o, per un pannello compresso, «Compresso».
- Assegna il nome accessibile con `label`. Il nome predefinito è «Ridimensiona» nella lingua della pagina. Vedi [Lingua](#lingua).
- Le frecce spostano il bordo nella direzione indicata anche nelle scritture da destra a sinistra. `Home` e `End` raggiungono le due estremità.
- Con `collapsible`, `Enter` comprime il pannello o ripristina la larghezza precedente. Negli altri casi ripristina la larghezza degli stili della pagina. Il doppio clic ripristina sempre la larghezza CSS. La barra spaziatrice non esegue operazioni.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `min` | stringa | `12rem` | — | Larghezza minima del pannello, ad esempio `12rem` o `50%`. |
| `max` | stringa | `40rem` | — | Larghezza massima, espressa come lunghezza CSS. |
| `property` | stringa | vuoto | — | Variabile CSS del pannello in cui scrivere la larghezza. In sua assenza viene usato inline-size. |
| `target` | stringa | vuoto | — | Selettore dell’antenato più vicino da usare come pannello. In sua assenza si usa il genitore. |
| `edge` | stringa | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | numero | `16` | da 1 in su | Numero di pixel per ogni pressione di una freccia. Maiusc moltiplica l’incremento per quattro. |
| `storage-key` | stringa | vuoto | — | Salva in questo browser la larghezza e lo stato compresso come preferenza `sf-resizer/<key>` (`SF.Preferences`). Un doppio clic cancella il valore. |
| `label` | stringa | — | — | Nome accessibile. Il valore predefinito è «Ridimensiona» nella lingua della pagina. |
| `disabled` | sì/no | no | — | — |
| `collapsible` | sì/no | no | — | Permette di comprimere il pannello trascinando il bordo oltre `min` di una distanza pari alla metà di `min`. Invio alterna la compressione e l’ultima larghezza, il pulsante «Mostra» riapre il pannello. L’opzione è disattivata per impostazione predefinita. |
| `value` | numero | — | — | Larghezza in pixel fornita dalle preferenze personali dell’host. Ha la precedenza sulla memoria del browser. Con `collapsible`, `0` indica un pannello compresso. |
| `aria-label` | stringa | vuoto | — | — |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

L’elemento emette gli eventi, che risalgono nel DOM. I verbi nei nomi seguono il [vocabolario condiviso](/it/guide/smart-components/names/). Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

| Evento | `detail` | Quando viene emesso |
| :--- | :--- | :--- |
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### Preferenze personali

Chiave `sf-resizer/<storage-key>`, versione del formato `v: 1`. Un «sì» nella colonna «Per il primo rendering» indica che il server può fornire quel campo nel blocco `data-sf-preferences` della pagina.

| Campo | Tipo | Scritto da | Per il primo rendering | Contenuto |
| :--- | :--- | :--- | :--- | :--- |
| `width` | `integer` | `sf-resizer` | sì | Larghezza scelta dall’utente, in pixel CSS. All’applicazione viene limitata all’intervallo tra `min` e `max`. |
| `folded` | `boolean` | `sf-resizer` | no | Il pannello è compresso (`collapsible`). `width` indica la larghezza da ripristinare. |

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-resizer>`, contratto `smart.resizer`, versione `1.5.2` |
| Distribuzione | Versione del Framework `ui-22467e65a6a9` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. Può cambiare nelle versioni successive. Funziona in Studio e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo riconosce un separatore. Fornisci un’etichetta o `aria-label`. Comandi da tastiera: `←`, `→`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`. |
| Sorgente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/resizer` |
| Regola delle classi | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-resizer` |

## Vedi anche

- [Trascinamento](/it/smart/editor/sortable/)
- [Vista dei dati](/it/sets/view/table/)
