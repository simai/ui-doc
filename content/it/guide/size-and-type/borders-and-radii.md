---
title: "Bordi, arrotondamenti ed elevazione"
description: "Un bordo permette di individuare un controllo o di riconoscere il limite di un’area."
---

# Bordi, arrotondamenti ed elevazione

Bordi, raggi degli angoli ed elevazione definiscono la forma di un elemento e la sua posizione tra i livelli della pagina. Qui trovi le scale, i ruoli e i criteri per sceglierli.

## Bordi

Un bordo rende riconoscibile un controllo o delimita un’area. I ruoli dei bordi ne definiscono la funzione. Lo spessore e lo spazio che il bordo occupa nell’altezza del controllo ne determinano la geometria.

### Due funzioni del bordo

Un bordo può **rendere riconoscibile un controllo** oppure **delimitare un’area** e dividerla al suo interno. Ogni funzione ha un ruolo:

| Elemento da disegnare | Ruolo |
|:---|:---|
| Bordo di un controllo: campo, pulsante con contorno, casella di controllo, pulsante di opzione, interruttore | `--sf-outline` |
| Linea continua per individuare un elemento: cursore di scorrimento, bordo di tag, badge o avviso | `--sf-outline` |
| Bordo esterno di un’area: pannello, scheda, tabella | `--sf-outline-variant` |
| Separatore interno: riga di tabella o voce di elenco | `--sf-outline-variant` |
| Bordo di un controllo disattivato | `--sf-outline-disabled` |
| Indicazione di stato: errore, successo, avviso | `--sf-error-outline` e ruoli analoghi |

Il bordo del controllo mantiene un contrasto di 3:1 rispetto alla superficie (WCAG 1.4.11). I bordi delle aree sono più discreti e quelli dei controlli disattivati sono intenzionalmente più tenui. Al passaggio del puntatore, alla pressione e al focus cambia il colore del bordo: aumentare semplicemente l’intensità del grigio non basta. Per i valori e il comportamento dei ruoli nei temi vedi [Bordi](/it/guide/colour/colour-roles/#bordi) e [Contrasto](/it/guide/colour/contrast/).

Le utilità usano i colori dei ruoli:

```html
<div class="border border-outline-variant radius-surface">…</div>
<input class="border border-outline radius-ui">
<ul class="divide-y-1 divide-outline-variant">…</ul>
```

Senza una classe di colore, la classe `border` del core applica un bordo di un pixel nel colore del contorno dell’area (`--sf-outline-variant`): le aree sono più frequenti dei controlli con bordo proprio. Per un colore di stato usa `border-error` o una classe analoga. `divide-y-1` imposta lo spessore dei separatori orizzontali e `divide-x-1` quello dei separatori verticali. Una classe distinta imposta il colore. Vedi [Spessore del bordo](/it/utilities/border/border-width/), [Colore del bordo](/it/utilities/border/border-color/) e [Separatori](/it/utilities/divider/).

### Spessore

La linea più sottile usa `--sf-px`, pari a un pixel esatto ([Valori speciali](/it/guide/size-and-type/scales/#valori-speciali)).

- Evita di esprimere lo spessore in `rem`: aumentando il corpo del carattere, il bordo crescerebbe mentre quello vicino espresso in pixel resterebbe invariato.

Le utilità `border-0`, `border-1` e successive impostano uno spessore esplicito quando serve una linea diversa.

Il bordo rientra nell’altezza del controllo ([Calcolo dell’altezza](/it/guide/size-and-type/size-ladder/#calcolo-dell-altezza)) e occupa parte della spaziatura verticale interna ([Spaziatura interna e assi comuni](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli)).

### Vedi anche

- [Bordi](/it/guide/colour/colour-roles/#bordi) e [Contrasto](/it/guide/colour/contrast/) — colori, contrasto e temi dei bordi.
- [Valori speciali](/it/guide/size-and-type/scales/#valori-speciali) — valore di `--sf-px`.
- [Spaziatura interna e assi comuni](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli) — spaziatura verticale e bordo.

## Arrotondamenti

Gli angoli usano una scala adattiva dei raggi e due ruoli, uno per i controlli e uno per i blocchi. La relazione tra raggio e spaziatura rende riconoscibili i blocchi annidati.

### Scala dei raggi

I raggi seguono la scala adattiva `--sf-radius-*`:

| Livello | Mobile | Desktop |
|:---|---:|---:|
| `0` | 0 | 0 |
| `1/3` | 2 px | 2 px |
| `1/2` | 4 px | 4 px |
| `1` | 8 px | 8 px |
| `2` | 12 px | 16 px |
| `3` | 16 px | 24 px |
| `4` | 24 px | 32 px |

Per cerchi e forme a pillola esistono due token, entrambi pari a 1000 px:

- `--sf-radius-circle` è il livello della scala usato dalla maggior parte dei componenti.
- `--sf-radius-rounded` è il valore dell’utilità `radius-rounded`.

Per cambiare la forma delle pillole nell’intera interfaccia, ridefinisci entrambi.

### Due ruoli

Nel codice applicativo scegli il ruolo adatto:

- `--sf-radius--ui` per un piccolo controllo: campo, pulsante, casella di controllo o suggerimento. Usa il livello `1/2`, pari a 4 px.
- `--sf-radius--surface` per un blocco grande: scheda, pannello, finestra di dialogo, menu, elenco a discesa, calendario o avviso. Usa il livello `1`, pari a 8 px.

Nei nomi CSS dei livelli frazionari devi anteporre una barra inversa alla barra della frazione: `var(--sf-radius-1\/2)`. Senza l’escape la dichiarazione non funziona.

Il raggio di un blocco è doppio rispetto a quello di un controllo. L’angolo interno deve avere un raggio minore dell’esterno affinché la gerarchia resti chiara. Menu ed elenchi a discesa sono superfici, anche quando compaiono sopra la pagina. Un suggerimento è un’etichetta.

Le utilità riflettono i ruoli e i livelli: `radius-ui`, `radius-surface`, `radius-N` ([Nomi delle utilità](/it/guide/utilities/naming/)).

**Un ruolo che fa riferimento a un livello rimane adattivo.** Una media query per la larghezza desktop ridefinisce i livelli su `:root` e il ruolo dichiarato su `:root` assume il valore del livello corrente. Con `--sf-radius--surface: var(--sf-radius-2)` i blocchi hanno un raggio di 12 px su uno schermo stretto e di 16 px su uno largo. Un valore fisso come `8px` elimina l’adattamento.

**Le parti circolari conservano la loro forma.** Un badge, un pulsante mobile, la traccia e il cursore di un interruttore o il cerchio di un pulsante di opzione usano `--sf-radius-circle`. Ridefinire `--sf-radius--ui` cambia l’arrotondamento dei controlli senza alterare queste parti circolari.

**Parti associate direttamente a un livello.** Alcune parti seguono il livello della scala e ignorano le modifiche ai ruoli:

- La variante quadrata di `sf-featured-icon` sceglie il livello in base alla dimensione dell’icona (`1/2`, `1` o `2`).
- I pulsanti di `sf-quantity` usano il livello `1/2`.
- Il bordo degli indicatori `sf-slider-dots--framed` usa il livello `3`.
- I campioni del componente Smart `sf-input-color` (`sf-color-chip`, `sf-color-preset`) usano il livello `1`.
- L’etichetta, il pannello e i pulsanti di azione testuali di `sf-editor-overlay`, insieme al pannello di `sf-editor-inline`, usano il livello `1`. I contorni di hover e selezione dell’overlay hanno angoli retti.

Ridefinire un livello su `:root` cambia tutti gli elementi che lo usano, comprese le utilità `radius-N`.

### Blocchi annidati: spaziatura e raggio dello stesso livello

Il blocco prende spaziatura interna e raggio **dallo stesso livello**: abbina `p-3` a `radius-3`. Per il blocco al suo interno scendi di un livello.

| Livello | Classi | Spaziatura (mobile / desktop) | Raggio (mobile / desktop) |
|:---|:---|---:|---:|
| Esterno | `p-4 radius-4` | 24 / 32 | 24 / 32 |
| | `p-3 radius-3` | 16 / 24 | 16 / 24 |
| | `p-2 radius-2` | 16 / 20 | 12 / 16 |
| Interno | `p-1 radius-1` | 12 / 16 | 8 / 8 |

Il raggio di un livello non supera mai la spaziatura dello stesso livello. Il contenuto si allinea all’angolo senza lasciare vuoti e la coppia `p-N radius-N` si sceglie in un solo passaggio.

La sequenza termina con `radius-1`, il raggio predefinito di un blocco. Per gli elementi più piccoli si applicano le regole dei controlli.

L’esempio mostra quattro blocchi annidati e un pulsante nel più interno:

:::example {id="guide/fundamentals/nesting" label="Blocchi annidati"}
:::

Il livello iniziale dipende dalla profondità del layout. Per una scheda semplice basta `p-2 radius-2`. Per una scheda che ne contiene un’altra, inizia più in alto per lasciare un livello al blocco interno.

- **I controlli mantengono il proprio raggio.** Campi, pulsanti e caselle di controllo usano `--sf-radius--ui` a qualsiasi profondità. La loro dimensione dipende dalla [scala delle altezze](/it/guide/size-and-type/size-ladder/). Nell’esempio il pulsante mantiene il proprio raggio anche nel blocco più interno.

### Vedi anche

- [Spaziatura interna di un blocco](/it/guide/size-and-type/spacing/#spaziatura-interna-dei-blocchi) — spazio dentro il blocco.
- [Scala delle dimensioni](/it/guide/size-and-type/size-ladder/) — livelli dimensionali dei controlli.
- [Nomi delle utilità](/it/guide/utilities/naming/) — sintassi delle utilità `radius-*`.

## Elevazione sulla pagina

L’elevazione indica che un elemento come un menu, una finestra di dialogo o un pannello a scomparsa si trova sopra il contenuto. Scegli il livello in base alla sua funzione.

Un elemento sopra la pagina usa sempre una coppia: la superficie del suo livello e l’ombra corrispondente. Per il motivo, il comportamento nel tema scuro e i livelli dei componenti vedi [Superficie e ombra](/it/guide/colour/elevation/).

| Livello | Ombra | Uso |
|:---|:---|:---|
| Sulla pagina | `--sf-shadow-flat` | Scheda nel flusso o area: bordo lineare senza ombra |
| Rialzato | `--sf-shadow-raised` | Scheda con link al passaggio del puntatore, intestazione durante lo scorrimento, maniglia, riquadro |
| A comparsa | `--sf-shadow-overlay` | Menu, menu contestuale, elenco a discesa, calendario, suggerimento, notifica |
| Modale | `--sf-shadow-modal` | Finestra di dialogo o pannello a scomparsa sopra lo strato di oscuramento |

```html
<div class="bg-surface-popup shadow-overlay radius-surface">Menu contestuale</div>
```

Per una scheda con bordo nel flusso della pagina bastano la superficie e il bordo dell’area.

### Errori da evitare

- Per il contorno di un controllo evita il ruolo del bordo di un’area: non raggiunge la soglia di contrasto di 3:1.
- Per le linee interne di una tabella evita il bordo dei controlli: produrrebbe una griglia in cui tutto sembra ugualmente importante.
- Usa i ruoli invece di scegliere un colore direttamente dalla palette. I ruoli tengono conto di entrambi i temi.
- Per rialzare un elemento scegli una delle quattro ombre e abbinala alla superficie del livello. Una sola ombra si distingue a fatica nel tema scuro e un’ombra personalizzata non si adatta automaticamente al tema.
- Su un pannello rialzato la classe dello sfondo imposta già il testo secondario per quella superficie. Non occorre impostarlo manualmente.

### Vedi anche

- [Superficie e ombra](/it/guide/colour/elevation/) — i quattro livelli con le rispettive ombre e superfici, le utilità `shadow-*` e gli sfondi `bg-surface-*`.
- [Due funzioni del bordo](#due-funzioni-del-bordo) — il bordo di un’area.
