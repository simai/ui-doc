---
title: "Bandiera"
description: "Mostra la bandiera di un paese con la stessa immagine su tutte le piattaforme."
profile: reference
---

# Bandiera

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

La bandiera identifica un paese con un’immagine in un campo telefonico, in un elenco di paesi o accanto a un prezzo o a un indirizzo. Le immagini del set hanno lo stesso aspetto su tutte le piattaforme. Le bandiere emoji dipendono dal font di sistema e su Windows possono apparire come due lettere.

## Esempio

:::example {id="components/flag/overview" label="Bandiere dei paesi"}
:::

## Markup

L’esempio mostra il markup minimo: vuoto `<span class="sf-flag sf-flag--rect" data-country="ru">`.

- `data-country` contiene il codice paese ISO 3166-1 alpha-2 di due lettere, senza distinzione tra maiuscole e minuscole. Lo script inserisce l’immagine `<img>` nell’elemento.
- `sf-flag--rect` e `sf-flag--circle` selezionano rispettivamente l’immagine rettangolare e quella circolare, con le relative proporzioni. Il rettangolo è la forma predefinita.
- `data-alt` fornisce l’alternativa testuale dell’immagine. Senza questo attributo la bandiera è decorativa (vedi «Accessibilità»).
- `data-lazy="false"` carica subito il file. Altrimenti il caricamento inizia quando la bandiera entra nell’area visibile. Un lungo elenco di paesi richiede così solo le immagini necessarie.
- Per usare una raccolta personalizzata, imposta `data-flag-base` sull’elemento o su un antenato. Segui la struttura della raccolta del Framework: `<base>/rect/<codice>.svg`, `<base>/circle/<codice>.svg` e `<base>/index.json` con i codici disponibili per ogni forma. Senza l’attributo, il percorso proviene dal runtime del Framework.

## Varianti

### Forma

`sf-flag--rect`, `sf-flag--circle` • [riferimento](#classi)

`sf-flag--rect` — rettangolo 28×20, forma predefinita per i campi, le liste e le tabelle. `sf-flag--circle` — cerchio 24×24 accanto alle immagini profilo, dove la forma generale è più importante. Il flag tondo è un disegno separato e non un rettangolo tagliato: per il Nepal viene mantenuta la forma del tessuto, per Singapore un mezzo mese con stelle. Pertanto, la forma è scelta dalla classe, e non da `border-radius`. Se il codice non contiene il file con la forma desiderata, lo script mostra una forma alternativa e cambia la classe.

Ogni forma comprende 247 codici. Per 37 bandiere i file derivano da [flag-icons](https://github.com/lipis/flag-icons) (licenza MIT), con colori adattati alla palette. Le versioni circolari sono ritagliate da quelle rettangolari. I crediti si trovano nel file `flags/index.json` del componente.

:::example {id="components/flag/shapes" label="Bandiera rettangolare e circolare"}
:::

### Dimensione

L'altezza è definita dalla variabile pubblica `--sf-flag-size`, la larghezza viene calcolata in base alle proporzioni della forma. Per impostazione predefinita, il flag rettangolare ha un'altezza pari a una riga di testo della scala 1/2 (20 px, 16 px su telefono e in area compatta), il flag circolare ha un'altezza pari a una riga della scala 1 (24 px, 20 px). Il valore dimensionale da utilizzare deriva dalle scale della griglia, ad esempio `var(--sf-text-height-1)`, e deve essere assegnato all'elemento o al proprio livello. Il nome precedente `--sf-flag--size` è ancora riconoscibile.

:::example {id="components/flag/sizes" label="Dimensioni della bandiera"}
:::

## Stati

### Senza immagine

Finché il file non è caricato o il codice non è definito, l'elemento mantiene le dimensioni e mostra un fondo neutro: la riga non salta quando l'immagine appare.

:::example {id="components/flag/state-empty" label="Bandiera senza immagine"}
:::

## Accessibilità

- Senza `data-alt` l'immagine ottiene `aria-hidden="true"` e un `alt` vuoto: il lettore di schermo la salta. È corretto quando il nome del paese o il codice sono scritti accanto.
- Specifica il nome del paese in `data-alt` solo quando la bandiera fornisce quell’informazione da sola, ad esempio accanto a un prefisso telefonico.
- La bandiera identifica un paese. Una lingua può essere parlata in più paesi, e nello stesso paese si possono parlare più lingue. Scrivi il nome del paese accanto alla bandiera. In un selettore di lingua, presenta ciascuna lingua con il suo nome nativo e applica `lang` all’etichetta.
- Il tema determina il raggio degli angoli e il colore del contorno. Il bordo sottile `--sf-outline-variant` distingue anche una bandiera bianca dallo sfondo della pagina.

:::example {id="components/flag/accessibility" label="Bandiere con etichette"}
:::

## JavaScript

Lo script inizializza le bandiere presenti al caricamento e quelle aggiunte successivamente. L’oggetto `SF.Flag` diventa disponibile con lo script del componente, che il loader carica quando trova `.sf-flag` nella pagina. Il componente non emette eventi.

- `SF.Flag.render(element)` aggiorna la bandiera. Lo script non rileva le modifiche a `data-country` o alla forma: dopo averle applicate, chiama `render`.
- `SF.Flag.mount(element)` inizializza una bandiera. `SF.Flag.mountAll(root)` inizializza tutte le bandiere dentro `root`. Entrambi rispettano il caricamento differito.

Il nome `SF.flag` indica lo stesso oggetto.

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-flag` |
| Modificatori | `sf-flag--circle`, `sf-flag--rect` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-flag`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-flag-size` | Altezza della bandiera sulla scala delle dimensioni (var(--sf-icon-size-3)). La larghezza segue le proporzioni della forma. Le dimensioni naturali sono 28 × 20 px per il rettangolo e 24 × 24 px per il cerchio. | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | Raggio degli angoli del rettangolo; il cerchio rimane cerchio se la variabile non è definita. | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | Colore del sottile contorno che distingue le parti bianche della bandiera da uno sfondo bianco. | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | Spessore di questa linea, disegnato all'interno del bordo dell'immagine. | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | Sfondo del segnaposto visibile mentre si carica l’immagine della bandiera. | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-flag`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-flag--default-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-flag--circle`: `var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## Vedi anche

- [Prefisso telefonico internazionale](/it/components/forms/country-code/)
