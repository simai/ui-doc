---
title: "Badge"
description: "Mostra accanto a un elemento uno stato, una categoria o un contatore."
profile: reference
---

# Badge

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

Il badge mostra uno stato breve, una categoria o un contatore accanto a un oggetto. Completa il contenuto principale. Per un’azione, un filtro o un [avviso](/it/components/feedback/alerts/) usa il componente dedicato. Per uno stato privo di etichetta è adatto un [indicatore a punto](/it/components/feedback/dot/).

## Esempio

:::example {id="components/badges/basic" label="Badge di stato"}
:::

## Markup

Nell’esempio `sf-badge` contiene `sf-badge-text-container` e al suo interno `sf-badge-text`. Per aggiungere un’icona inserisci `sf-icon` dentro `sf-badge-icon-container`.

- Applica a `sf-badge` una classe di variante, una di colore e una di dimensione. Senza variante e colore il badge usa il colore del testo secondario come sfondo. Senza dimensione usa il livello `1/3`.
- Inserisci il testo in `sf-badge-text`. Rimane su una riga e viene troncato con i puntini di sospensione se lo spazio è insufficiente.
- L’icona è facoltativa e può precedere o seguire il testo.

Ancora classi che modificano il badge:

- `sf-badge--line-text` allinea il badge alla riga di testo adiacente. L’altezza corrisponde a quella della riga e la cifra eredita la dimensione dei caratteri. Una sola cifra forma un cerchio alto quanto la riga.
- `sf-badge--disabled` identifica un badge inserito in un elemento disabilitato, ad esempio una scheda selezionabile o una voce di menu. Tutte le varianti usano i colori dello stato disabilitato.
- `sf-badge--dot` mostra un punto senza numero su un elemento di ancoraggio, dimensionato in base a quest’ultimo.
- `sf-badge-spinner` riserva lo spazio dello spinner, che sostituisce l’icona durante il caricamento senza cambiare le dimensioni del badge.

## Varianti

### Aspetto

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [riferimento](#classi)

Il badge predefinito usa uno sfondo grigio tonale `neutral`, anche in assenza di una classe di variante. `sf-badge--tonal` prende il colore di sfondo dal ruolo o dallo stato. `sf-badge--outline` usa solo il bordo ed è adatto a versioni o tipi accanto a un titolo. `sf-badge--main` usa uno sfondo pieno per i contatori che richiedono attenzione con stato di errore (`sf-badge--main sf-badge--error`). Con altri colori `main` produce la variante tonale.

:::example {id="components/badges/types" label="Tipi di badge"}
:::

### Colore

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [riferimento](#classi)

I colori seguono i ruoli del tema `sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary`, `sf-badge--on-surface` e gli stati `sf-badge--info`, `sf-badge--success`, `sf-badge--warning`, `sf-badge--error`. Scegli lo stato in base al significato. `on-surface` non prevede una variante tonale.

:::example {id="components/badges/overview" label="I colori del badge in ogni versione"}
:::

### Colore dalla palette

`sf-badge--<tonalità>` • [riferimento](#classi)

Per un colore derivato dai dati, come la categoria di catalogo o l’etichetta di un progetto, usa solo una tonalità della [tavolozza statica](/it/guide/colour/palettes/#palette-statica) tramite la classe di tonalità: `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet`, per ognuno dei sedici nomi da `red` a `gray`. La classe imposta da sola lo sfondo, con il tono 50 al livello di riempimento 24 (`--sf-teal-50--alfa-24`), e il testo `--sf-on-surface`, quindi il badge rimane leggibile nei temi chiaro e scuro. Evita codici colore arbitrari (`#00838f`). Per esiti come successo o errore usa le classi di stato: con una classe di stato la tonalità non ha effetto. La scheda HTML mostra il markup.

:::example {id="components/badges/palette" label="Badge con colore dalla palette"}
:::

### Dimensione

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [riferimento](#classi)

I tre livelli `sf-badge--size-1/3`, `sf-badge--size-1/2` e `sf-badge--size-1` sono alti 24, 28 e 32 px su computer e telefono. Cambiano insieme testo, spaziatura e icona. A parità di livello, `tonal`, `outline` e `main` mantengono la stessa altezza e si allineano. Usa il livello dei controlli circostanti. Aggiungi `sf-badge--figure` per un contatore a cifra singola con larghezza uguale all’altezza, così da ottenere un cerchio.

:::example {id="components/badges/sizes" label="Dimensioni del badge"}
:::

`--sf-space-1/2` regola la distanza tra testo e bordo, 12 px su computer e 8 px su telefono. La variante compatta `sf-badge--tight` usa invece la spaziatura del proprio livello.

:::example {id="components/badges/tight" label="Badge compatto accanto a un badge standard"}
:::

### Nella riga di testo

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [riferimento](#classi)

Le classi `sf-badge--line-1/2`, `sf-badge--line-1` e `sf-badge--line-2` inseriscono il badge in una riga di testo dello stesso livello. Il badge ne assume l’altezza e usa un testo di un livello inferiore senza aggiungere spaziatura verticale. Le righe di una tabella o di un gruppo di campi mantengono così la loro altezza.

:::example {id="components/badges/line" label="Badge nella riga del testo"}
:::

### Icone

L’icona in `sf-badge-icon-container` può stare all’inizio o alla fine logica del badge e ne eredita colore e dimensione. Per un badge con sola icona o un contatore abbreviato inserisci il testo completo in `sr-only`. Con `sf-badge--icon-only` rimane visibile solo l’icona e il badge diventa quadrato. Il testo nascosto ne conserva il nome accessibile.

:::example {id="components/badges/icons" label="Badge con icone"}
:::

### Badge ancorato a un elemento

Inserisci il contatore o il punto direttamente nell’elemento di ancoraggio. Il Framework si occupa del posizionamento senza utilità aggiuntive. Puoi ancorarlo a un avatar `sf-avatar`, a un pulsante icona `sf-icon-button` o a un contenitore `sf-badge-anchor` intorno a un’icona o a un altro elemento. Il badge deve essere suo figlio diretto.

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

Il centro del badge coincide con l’angolo superiore finale dell’ancoraggio, a destra nei testi da sinistra a destra e a sinistra nella direzione opposta. Su un ancoraggio rotondo si trova a 45° sulla circonferenza, su uno arrotondato nel punto corrispondente dell’arco e su uno quadrato sul vertice. Il badge si sovrappone all’elemento e sporge al massimo per metà della propria dimensione. L’indicatore di stato dell’avatar rimane all’estremità inferiore.

:::example {id="components/badges/anchored" label="Badge ancorato a un elemento"}
:::

Racchiudi l’icona in `sf-badge-anchor`. Il testo del glifo è la sua legatura, quindi il badge deve stare fuori da `sf-icon`. I livelli del contenitore sono `sf-badge-anchor--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` e `--size-3` (predefinito `1`). Le forme sono `sf-badge-anchor--square` (predefinita), `--rounded` (raggio dei controlli) e `--round`. Lo stesso contenitore può ancorare un badge a un elemento di un pacchetto.

:::example {id="components/badges/anchor-wrapper" label="Contenitore intorno a un’icona"}
:::

| Attributo | Effetto |
| :--- | :--- |
| `data-count` | Numero intero. `0`, un valore vuoto o un numero negativo nascondono il badge. |
| `data-dot` | Un punto senza numero segnala una novità. Compare quando `data-count` è assente. |
| `data-cap` | Soglia predefinita `99`. I numeri superiori vengono mostrati come `99+`. |
| `data-label` | Testo personalizzato. Per il punto fornisci una descrizione equivalente. Per il contatore separa le forme del plurale con `\|` e usa `{count}` al posto del numero, ad esempio `{count} richiesta\|{count} richieste\|{count} richieste`. |

`SF.AnchoredBadge` gestisce automaticamente questi badge, compresi quelli aggiunti o modificati in seguito. Alla pagina basta aggiornare gli attributi. `SF.AnchoredBadge.init(scope)` elabora subito un sottoalbero e `update(badge)` un singolo badge. Anche quando più elementi lo richiedono, viene usata una sola istanza dello script. Il nome accessibile dell’elemento di ancoraggio viene aggiornato solo quando cambia, senza duplicare l’annuncio.

La dimensione del badge definisce l'intervallo del punto di ancoraggio:

| Passo dell'ancora | Contatore | Punto | Anello |
| :--- | :--- | :--- | :--- |
| `1/4`, `1/3` | viene disegnato come punto | 6px | 1px |
| `1/2` | viene disegnato come punto | 8px | 2px |
| `1` | altezza 16px | 12px | 2px |
| `2` | altezza 16px | 12px | 2px |
| `3` | altezza 16px | 16px | 2px |

I valori presuppongono una dimensione del carattere radice di 16 px. Il livello di un pulsante icona o di un contenitore è la sua dimensione `--size-N`. Gli avatar `1/4` e `1/3` e gli avatar in linea `--line-1/2` e `--line-1` usano il livello `1/3`. Gli avatar `1/2` e `--line-2` usano `1/2`. Sui livelli `1/3` e `1/2` il contatore appare come un punto, mentre il numero rimane nel nome accessibile e nel suggerimento. Le cifre hanno larghezza uniforme. Una cifra produce un cerchio, due o tre cifre allargano il badge.

Il punto e il contatore ancorati segnalano elementi che richiedono attenzione. Usano sempre lo sfondo `--sf-error` e le cifre `--sf-on-error` del ruolo di errore, nei temi chiaro e scuro. Le altre classi colore del badge non modificano questa variante.

Un anello del colore della superficie separa il badge dall’elemento di ancoraggio. Se la pagina imposta `--sf-badge-ring-color`, l’anello usa quel colore. Altrimenti eredita quello della superficie in rilievo del Framework, ad esempio elenco a discesa, menu contestuale, sottomenu, pannello amministrativo, pannello scorrevole, popover, modale o toast. Come ultima scelta usa `--sf-surface-page`. La regola vale nei temi chiaro e scuro.

I componenti smart [Avatar](/it/smart/content/avatar/), [Icone](/it/smart/content/icons/) e [Pulsanti icona](/it/smart/actions/icon-buttons/) creano il badge tramite `badge-count`, `badge-dot`, `badge-cap` e `badge-label`. Nel [menu laterale compatto](/it/components/navigation/menu/#contatore-e-barra-laterale-compatta) il contatore di una voce si sposta sulla sua icona.

## Accessibilità

- Il badge è testo non interattivo. Non riceve il focus e non richiede un ruolo.
- Esprimi il significato con il testo e usa il colore come ulteriore indicazione.
- Nascondi un’icona decorativa con `aria-hidden="true"`. Per un badge con sola icona o un numero abbreviato come «99+», metti il testo completo in `sr-only` e nascondi la parte visibile al lettore di schermo.
- Fornisci il contesto del conteggio, ad esempio «3 nuovi messaggi». Usa un testo adiacente o `sr-only`.
- Il badge ancorato nasconde cifre e punto al lettore di schermo, aggiungendo la frase a `aria-label` dell’ancoraggio, del collegamento o del pulsante circostante, ad esempio «Anna Rossi, 3 messaggi non letti». Il punto indica una novità. In inglese gli annunci sono «3 unread» e «new». Il nome accessibile contiene sempre il conteggio esatto, anche con `99+`.
- Per annunciare un cambiamento del valore durante l’uso, imposta `aria-live` o `role="status"` sull’area circostante.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-badge` |
| Parti | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| Modificatori | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| Dimensioni | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-badge`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-badge-background-color` | Sfondo del badge. Ha la precedenza sulla classe di tonalità `sf-badge--<tono>`, che usa il tono 50 con un incremento di riempimento di 24. | `var(--sf-surface-container)`; dipende dal tipo, dalla struttura, dallo stato, dal tono |
| `--sf-badge-color` | Colore del testo e dell’icona. Ha la precedenza sulla classe di tonalità `sf-badge--<tono>`, che usa `--sf-on-surface`. | `var(--sf-on-surface)`; dipende dal tipo, dalla struttura, dallo stato, dal tono |
| `--sf-badge-border-color` | Colore del bordo, visibile solo quando il bordo ha uno spessore. A riposo usa il colore grafico del bordo tonale. Compare dove la superficie richiede un contorno, ad esempio su una superficie inversa. Con lo spessore predefinito di zero resta invisibile. | `var(--sf-on-neutral-container-graphic)`; dipende dal tipo, dalla struttura, dallo stato |
| `--sf-badge-border-width` | Spessore dei quattro lati del bordo. Il bordo è disegnato all’interno e sottrae spazio al padding. A parità di dimensione, l’altezza rimane identica con e senza bordo. | `0`; dipende dalla variante |
| `--sf-badge-radius` | Raggio degli angoli. | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | Spazio prima e dopo il testo. Il valore predefinito è --sf-space-1/2 a ogni dimensione. sf-badge--tight (sf-badge tight) usa --sf-space-1/3. Cifre singole e contatori basati su classi usano --sf-space-1/4 per mantenere la forma circolare. Un badge con sola icona (sf-badge--icon-only) usa la spaziatura verticale e rimane quadrato. | `var(--sf-space-1/2)`; dipende dalla dimensione, tight |
| `--sf-badge-padding-block` | Spazio sopra e sotto il testo. | `var(--sf-ui-1/3--space-y-tightness-low)`; dipende dalla dimensione |
| `--sf-badge-gap` | Distanza tra icona e testo. In un badge con nome e valore, controlla lo spazio sui due lati del separatore, pari a `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | Colore dell’anello che separa il badge dall’avatar, dall’icona o dal pulsante icona. Deve corrispondere alla superficie di appoggio. Menu, elenchi, pannelli scorrevoli, finestre modali e toast del Framework lo impostano automaticamente. Specificalo per le superfici personalizzate. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | Separatore di un pixel tra nome e valore nello stesso badge («sf-wizard \| 1.5.3»). Nella variante con bordo usa il colore del bordo, in quella con riempimento usa `--sf-outline`. | `var(--sf-outline)`; dipende dal tipo, dalla struttura, dallo stato |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-badge`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-badge--anchor-border` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## Vedi anche

- [Stato punto](/it/components/feedback/dot/) 
- [Avvisi](/it/components/feedback/alerts/) 
- [Badges componente smart](/it/smart/feedback/badges/) 
