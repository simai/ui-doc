---
title: "Sfondi"
description: "Come scegliere lo sfondo di pagine, aree, schede, popup e suggerimenti, sovrapporre strati semitrasparenti ed evidenziare una selezione."
---

# Sfondi

In SIMAI Framework lo sfondo dipende da dove si trova l’elemento: sulla pagina, in un’area adiacente, in una scheda o in una finestra a comparsa. Ogni superficie ha un ruolo che funziona nei temi chiari e scuri, con qualsiasi colore del tema. Sopra la superficie si applicano strati semitrasparenti per la base dei controlli, gli stati al passaggio del puntatore, i controlli disattivati o l’oscuramento dietro una finestra. Lo stesso strato si adatta così a sfondi diversi.

Valgono due regole:

- **Ogni superficie ha uno sfondo opaco**, scelto fra cinque ruoli.
- **Sopra la superficie si applica uno strato semitrasparente** con un valore della [scala di trasparenza](/it/guide/colour/transparency/).

I componenti del Framework usano questi ruoli per gli sfondi. Lo stesso vale per un componente personalizzato: scegli la superficie per ottenere uno sfondo, un colore del testo e un’ombra coerenti.

## Cinque superfici

| Superficie | Ruolo | Utilità | Dove si usa | Ombra |
|:---|:---|:---|:---|:---|
| Pagina | `--sf-surface-page` | `bg-surface-page` | Contenuto principale, area di lavoro, colonna di un pannello a scomparsa | Nessuna |
| Area | `--sf-surface-area` | `bg-surface-area` | Colonna laterale, elenco accanto all’area di lavoro, barra di navigazione laterale, piè di pagina | Nessuna, il bordo è una linea |
| Scheda | `--sf-surface-card` | `bg-surface-card` | Scheda, riquadro o pannello nel flusso della pagina | Nessuna, il bordo è una linea. Al passaggio del puntatore: `--sf-shadow-raised` |
| Popup | `--sf-surface-popup` | `bg-surface-popup` | Menu, elenco a discesa, popover, calendario, notifica, finestra, pannello a scomparsa in sovrapposizione | `--sf-shadow-overlay`, oppure `--sf-shadow-modal` per una finestra |
| Inversa | `--sf-surface-inverse` | `bg-surface-inverse` | Suggerimento breve, riquadro scuro su pagina chiara | Nessuna |

Il testo usa `--sf-on-surface`, il testo secondario `--sf-on-surface-variant`. Su una superficie inversa usa `--sf-on-surface-inverse`.

Due varianti completano i ruoli principali. La **superficie rialzata** `--sf-surface-raised` si usa per una scheda al passaggio del puntatore, l’indicatore del segmento selezionato e il cursore di uno slider. Il **popup annidato** `--sf-surface-popup-nested` è il sottomenu aperto da un menu. Entrambe le varianti servono nel tema scuro, dove ogni superficie sopra la pagina è di un tono più chiara della sottostante. Nel tema chiaro hanno lo stesso colore della pagina e si distinguono per bordo e ombra.

L’esempio mostra le cinque superfici nei due temi: un’area con un elenco di sezioni, una pagina con una scheda, un menu e un suggerimento.

:::example {id="guide/colour/surfaces-places" label="Cinque superfici"}
:::

Nel tema chiaro pagina, scheda e popup hanno lo stesso sfondo bianco. A distinguerli sono il bordo `--sf-outline-variant` e l’ombra. Nel tema scuro l’ombra si vede appena e il colore indica il livello: più una superficie è in alto, più è chiara. Per questo ogni elemento sopra la pagina usa **sia lo sfondo sia l’ombra della propria superficie** ([Superficie e ombra](/it/guide/colour/elevation/)).

### Errori da evitare

- Evita i singoli toni della palette per lo sfondo di una superficie (`--sf-surface-2` … `--sf-surface-5`, `--sf-neutral-95`). Un tono fisso non descrive la posizione e può risultare inadeguato cambiando tema.
- Evita di assegnare un nuovo sfondo a una scheda dentro un’altra scheda. Basta il bordo `--sf-outline-variant`.
- Per un suggerimento breve usa la superficie inversa. Se contiene pulsanti o link, usa invece un popover.

## Strati semitrasparenti

Uno strato semitrasparente lascia intravedere lo sfondo. Lo stesso ruolo funziona sulla pagina, su una scheda e in un menu a comparsa.

| Strato | Valori | Ruoli | Impiego |
|:---|:---|:---|:---|
| Base del controllo | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | Campo con riempimento, pulsante tonale senza accento, tag |
| Strato di stato | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | Passaggio del puntatore, selezione in un insieme, pressione su un elemento privo di riempimento, come una voce di menu o una riga di tabella |
| Stato disattivato | 12, testo 80 / 48 | `--sf-surface-disabled`, `--sf-on-surface-disabled` | Riempimento e testo di un controllo disattivato |
| Oscuramento | 64 | `--sf-scrim-color` | Pagina dietro una finestra o un pannello a scomparsa |
| Vetro su una foto | 48 / 64 / 80 | `--sf-surface-media`, `-hover`, `-active`, classe `sf-surface-media` | Didascalia e pulsanti sopra foto e video |

La base e lo strato di stato si sommano. Se si passa il puntatore sopra una voce di menu con riempimento, lo strato di hover si sovrappone alla base. Per il testo secondario sulla base o sotto uno strato usa `--sf-on-surface-container-variant`. Con il normale `--sf-on-surface-variant`, su una scheda scura coperta da uno strato il contrasto scende sotto 4,5 : 1 ([Contrasto](/it/guide/colour/contrast/)).

:::example {id="guide/colour/surfaces-layers" label="Tre superfici"}
:::

I valori sono uguali su ogni superficie e in entrambi i temi. Cambia solo il tono a cui si applicano: grigio nel tema chiaro, quasi bianco in quello scuro. Le righe mantengono così un rilievo simile sulla pagina, sulla scheda e nel menu.

### Oscuramento ed effetto vetro

Una finestra o un pannello a scomparsa modale bloccano le interazioni con la pagina sottostante. La pagina è coperta da uno **strato di oscuramento** `--sf-scrim-color`, nero al 64% in entrambi i temi. La classe di utilità è `bg-scrim`. La finestra usa una superficie popup con l’ombra `--sf-shadow-modal`.

Didascalie e pulsanti sopra una foto usano l’**effetto vetro**. La classe `sf-surface-media` applica nero al 48%, sfocatura, testo bianco e strati di stato propri. La foto resta uguale al cambio di tema e anche il vetro mantiene lo stesso aspetto.

:::example {id="guide/colour/surfaces-scrim-glass" label="Oscuramento ed effetto vetro"}
:::

La finestra, il pannello a scomparsa, il menu dell’intestazione su telefono e la finestra di ricerca usano tutti lo stesso oscuramento. Il velo leggero `--sf-surface-veil` (8%) non segnala il blocco della pagina e non va posizionato dietro una finestra.

## Selezione e voce corrente

Gli elementi selezionati e la voce corrente usano lo stesso ruolo su tutte le superfici: **`--sf-primary-container`**, con testo `--sf-on-primary-container`. Vale per la sezione corrente in un elenco, la voce di menu selezionata, la scheda a pillola attiva, il chip selezionato e il giorno scelto nel calendario. Il ruolo segue il colore del tema e resta visibile su pagina, area, scheda e popup, come nel primo esempio.

Lo strato `--sf-surface-state-select` (8%) è più discreto. Serve per una selezione esplicita dell’utente, come una riga con una casella spuntata o un elemento che viene trascinato. Nel tema scuro la differenza tra il riempimento della selezione e quello al passaggio del puntatore è meno evidente. La voce di navigazione corrente ha quindi un secondo segnale oltre al colore: testo in grassetto, una barra o un segno di spunta.

## Stati e colori

I sette ruoli cromatici `primary`, `secondary`, `tertiary`, `info`, `success`, `warning` ed `error` seguono lo stesso schema:

| Intensità | Sfondo | Testo | Bordo | Stati |
|:---|:---|:---|:---|:---|
| Tenue | `--sf-{role}-container` (+ `-hover`, `-active`) | `--sf-on-{role}-container` | `--sf-{role}-outline` | `--sf-{role}-state-hover`, `-select`, `-active` |
| Forte | `--sf-{role}` (+ `-hover`, `-active`) | `--sf-on-{role}` | — | — |

Anche uno sfondo colorato tenue è una superficie. I controlli riprendono il suo colore: `--sf-{role}-outline` per il bordo, `--sf-on-{role}-container` per il testo e `--sf-{role}-state-hover` al passaggio del puntatore. Un bordo neutro grigio perde contrasto sul riquadro colorato, mentre quello dello stesso ruolo lo conserva.

:::example {id="guide/colour/surfaces-colour" label="Stati e colori"}
:::

## Superficie sotto un ritaglio

Alcuni dettagli simulano un ritaglio usando il colore della superficie sottostante: l’anello attorno a un badge o all’indicatore di presenza, lo stacco tra avatar sovrapposti, lo spazio attorno al cursore di un interruttore o lo sfondo del bordo di una tabella. Leggono **`--sf-surface-place`**, lo sfondo della superficie corrente. Per impostazione predefinita corrisponde alla pagina. Le utilità `bg-surface-page`, `bg-surface-area`, `bg-surface-card`, `bg-surface-popup`, `bg-surface-popup-nested` e le varianti colorate `bg-{role}`, `bg-{role}-container` dichiarano la propria superficie, come i componenti a comparsa del Framework.

L’esempio disegna direttamente il ritaglio su tre cerchi sovrapposti. Ognuno ha il bordo `3px solid var(--sf-surface-place)`: il bordo riprende sempre il colore di sfondo e fa apparire uno stacco tra i cerchi.

:::example {id="guide/colour/surfaces-place-cutout" label="Il ritaglio riprende il colore della superficie"}
:::

Un componente personalizzato che imposta lo sfondo senza usare un’utilità dichiara direttamente la superficie:

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## Sfondi dei componenti

Ogni componente segue le stesse regole della pagina. La superficie è opaca, gli strati sovrapposti sono semitrasparenti. Lo stesso campo, tag o pulsante si adatta così alla pagina, a un’area laterale, a una scheda o a un popup senza configurazione aggiuntiva.

| Elemento | Sfondo | Motivo |
|:---|:---|:---|
| Campo con bordo, pulsante di un elenco di selezione, area di testo | Nessuno | Il bordo definisce la forma e la superficie fornisce lo sfondo |
| Campo con riempimento | Base `--sf-surface-container`, al passaggio del puntatore `--sf-surface-container-hover` | È semitrasparente e si adatta a qualsiasi superficie |
| Traccia di un controllo segmentato, barra di avanzamento, scheletro di caricamento | Base | Come sopra |
| Indicatore del segmento attivo | Tema chiaro: superficie rialzata con ombra. Tema scuro: `--sf-surface-container-active` sopra la traccia | L’indicatore è sempre più chiaro della traccia |
| Tag, pulsante tonale, badge | Base, oppure sfondo tenue del ruolo per gli elementi di stato | — |
| Scheda a pillola selezionata, pulsante premuto, voce di elenco selezionata | `--sf-primary-container` | Un solo ruolo per la selezione |
| Voce corrente del menu di navigazione | Riempimento più intenso: `--sf-primary-container-active` e testo in grassetto | Si distingue sia dal pannello sia dallo stato al passaggio del puntatore |
| Voce di menu o di elenco al passaggio del puntatore | Strato `--sf-surface-state-select` | Visibile su tutte le superfici e più discreto della selezione |
| Riga di tabella: righe alternate e passaggio del puntatore | Strato `--sf-surface-state-hover`. Usa `--sf-surface-state-select` per una riga con casella spuntata | — |
| Casella di controllo, interruttore o pulsante di opzione | Colore della superficie `--sf-surface-place` | Il ritaglio coincide con lo sfondo |
| Codice, pannello a fisarmonica, messaggio neutro, riquadro dentro una scheda | Base | Un solo ruolo per i riquadri interni |
| Scheda | Sfondo della scheda. Dentro un’altra scheda o una finestra usa solo il bordo `--sf-outline-variant`, senza sfondo | Una scheda interna non aggiunge un altro livello di sfondo |
| Elenco aperto, menu, popover, notifica, finestra | Superficie popup `--sf-surface-popup` | — |
| Elenco o menu aperto da una finestra o da un menu | Popup annidato `--sf-surface-popup-nested` | Nel tema scuro è più chiaro della superficie che lo contiene |
| Suggerimento breve | Superficie inversa `--sf-surface-inverse` | — |
| Elemento disattivato | `--sf-surface-disabled` | — |

### Riquadro dentro una scheda

Un totale, un gruppo di campi correlati o le condizioni di un’offerta possono stare in un riquadro interno. Usa la base `--sf-surface-container` con un arrotondamento `--sf-radius--ui`. La base ha un colore neutro all’8% ed è di un tono più scura della superficie in entrambi i temi. I campi al suo interno usano un bordo, perché un campo con riempimento sarebbe quasi invisibile. Evita lo sfondo opaco dell’area: in un’area laterale il riquadro scomparirebbe, mentre su una scheda scura sembrerebbe incassato.

### Su una superficie colorata

Uno sfondo colorato tenue (`bg-primary-container` e gli altri ruoli tenui) adatta al proprio colore la base e gli strati. Un campo con riempimento, un tag o la traccia di un controllo segmentato assumono la stessa tinta della superficie, con un’intensità maggiore. Uno sfondo colorato forte, ad esempio un’intestazione `bg-primary`, adatta sia i ruoli neutri sia l’accento. Un pulsante pieno, una casella spuntata o un interruttore attivo assumono il colore del testo della superficie: su un’intestazione blu il pulsante diventa bianco. I riquadri opachi interni, come schede, menu e notifiche, ripristinano il normale colore del testo del tema.

### Densità

La densità compatta modifica le dimensioni. I colori dei componenti rimangono uguali con la densità normale e con quella compatta.

## Come scegliere lo sfondo

1. **Contiene i contenuti principali?** Usa la pagina `--sf-surface-page`.
2. **È una colonna accanto ai contenuti principali** (elenco, navigazione, barra laterale)? Usa l’area `--sf-surface-area` e separala dalla pagina con una linea `--sf-outline-variant`.
3. **È un blocco distinto nel flusso della pagina?** Usa una scheda `--sf-surface-card` con il bordo `--sf-outline-variant`. Aggiungi l’ombra solo se la scheda è un link e il puntatore si trova sopra di essa.
4. **Si apre sopra la pagina e si può chiudere?** Usa un popup `--sf-surface-popup` con ombra `--sf-shadow-overlay`. Se blocca la pagina, come una finestra o un pannello a scomparsa modale, usa l’ombra `--sf-shadow-modal` e l’oscuramento `--sf-scrim-color`.
5. **È un suggerimento breve?** Usa la superficie inversa `--sf-surface-inverse`.
6. **È un controllo o una reazione al puntatore su una di queste superfici?** Usa uno strato semitrasparente: base del controllo, strato di stato o stato disattivato.
7. **È l’elemento selezionato o corrente?** Usa `--sf-primary-container`.
8. **È un messaggio di stato?** Usa lo sfondo tenue del ruolo `--sf-{role}-container` e applica lo stesso ruolo ai controlli al suo interno.

Se il caso non rientra in nessuna categoria, chiedi al team del Framework se serve una nuova superficie prima di introdurre una tonalità personalizzata.

## Nomi

I nomi degli sfondi seguono lo schema **ruolo, variante, stato**. Le parole indicano la funzione di ogni parte:

| Parte | Esempi |
|:---|:---|
| Ruolo della superficie | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| Variante | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| Stato | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| Bordo nella tinta del ruolo | `--sf-primary-outline`, `--sf-error-outline` |

I nomi precedenti basati su numeri di tono e di livello (`surface-0`, classi di elevazione), i suffissi `-transparent-*`, `outline-{role}` e `disable` restano sinonimi dei nuovi nomi fino al 1º gennaio 2027. Una coppia di classi di superficie sostituisce `elevation-N`: vedi [Come aggiornare il progetto](/it/guide/connection/updating/#nuovi-nomi-delle-ombre). La tabella di corrispondenza ricavata dal registro delle modifiche è in [Nomi precedenti delle variabili](/it/guide/connection/updating/#nomi-precedenti-delle-variabili).

## Vedi anche

- [Superficie e ombra](/it/guide/colour/elevation/) — ombra di ogni superficie e oscuramento
- [Trasparenza](/it/guide/colour/transparency/) — scala dei valori e tre famiglie
- [Ruoli cromatici](/it/guide/colour/colour-roles/) — i ruoli dei colori e il loro impiego
- [Contrasto](/it/guide/colour/contrast/) — soglie e misurazioni per il testo secondario
- [Colore di sfondo](/it/utilities/background/background-color/) — utilità `bg-*` nel catalogo
