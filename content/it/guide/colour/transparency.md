---
title: "Trasparenza"
description: "La trasparenza permette di sovrapporre elementi a una superficie anche quando non se ne conosce in anticipo il colore."
---

# Trasparenza

La trasparenza permette di sovrapporre elementi a una superficie anche quando non se ne conosce in anticipo il colore. Un’unica scala di opacità rende riconoscibili stati, sfondi dei contenitori e bordi su qualsiasi sfondo.

## A cosa serve un colore semitrasparente

Un colore semitrasparente lascia intravedere la superficie sottostante. Il fondo di un badge di stato, l’evidenziazione della riga sotto il puntatore, il bordo di un campo e il testo di un elemento disabilitato possono usare lo stesso tono con opacità diverse.

**Un ruolo semitrasparente si adatta a sfondi diversi; un colore opaco è calibrato su uno sfondo preciso.** Un campo con riempimento semitrasparente si distingue in modo simile su una pagina bianca, su uno sfondo grigio e su un pannello rialzato. Un grigio pieno potrebbe confondersi con uno sfondo e risaltare troppo su un altro.

Per questo gli stati, i contenitori e i bordi del framework sono semitrasparenti, mentre il testo principale è opaco.

## Una scala comune

Il livello indica la percentuale di opacità e compare nel nome: `--sf-primary-50--alfa-12` è il tono 50 con opacità del 12%.

La scala è la stessa per tutto il framework e comprende **undici livelli: 4, 8, 12, 16, 20, 24, 28, 32, 48, 64 e 80**. Il contratto `alpha-scale` rifiuta i livelli fuori scala e le primitive il cui nome indica un’opacità diversa da quella effettiva.

Fino a 32 l’incremento è di quattro punti percentuali, poi ci sono tre salti più ampi. Sotto 32 conta **quanto colore traspare**, e quattro punti fanno una differenza visibile. Sopra 32 conta **la leggibilità del tratto**, che cambia poco con incrementi così piccoli.

## Tre famiglie

I livelli si raggruppano in tre famiglie in base alla funzione della trasparenza. Individuare la funzione permette di scegliere il livello di un nuovo ruolo.

**Strato di stato — 4, 8, 12.** Mostra la risposta della superficie al puntatore.

| Funzione | Livello | Ruolo |
|:---|:---|:---|
| Passaggio del puntatore | 4 | `--sf-{ruolo}-state-hover` |
| Selezione | 8 | `--sf-{ruolo}-state-select` |
| Pressione | 12 | `--sf-{ruolo}-state-active` |

Il livello è identico nei due temi. Cambia il tono di partenza: 50 nel tema chiaro e 90 in quello scuro.

**Riempimento — da 12 a 32.** Sfondo di un contenitore nel colore del ruolo e nei suoi vari stati.

| Funzione | Tema chiaro | Tema scuro | Ruolo |
|:---|:---|:---|:---|
| Contenitore | 12 | 24 | `--sf-{ruolo}-container` |
| Contenitore sotto il puntatore | 16 | 28 | `--sf-{ruolo}-container-hover` |
| Contenitore premuto | 20 | 32 | `--sf-{ruolo}-container-active` |

Si applicano due regole:

- **Ogni stato successivo aggiunge quattro punti** all’opacità del riempimento.
- **Il tema scuro aggiunge dodici punti rispetto al tema chiaro.** Lo stesso tono risalta meno su una superficie scura. Dodici punti in più rendono il contenitore altrettanto visibile.

Queste due regole consentono di calcolare il livello di un nuovo ruolo.

**Tratto — 48, 64, 80.** Serve a leggere un contenuto o a individuare un controllo.

| Funzione | Tema chiaro | Tema scuro | Ruolo |
|:---|:---|:---|:---|
| Bordo di un controllo | 80 | 48 | `--sf-outline` |
| Testo e icona disabilitati | 80 | 48 | `--sf-on-surface-disabled` |
| Bordo disabilitato | 48 | 48 | `--sf-outline-disabled` |

Questi livelli si scelgono **in base alla soglia di contrasto** e si verificano con una misurazione ([Contrasto](/it/guide/colour/contrast/)). Ad esempio, `--sf-neutral-50` su bianco ha un contrasto di 4,47 : 1 a piena opacità. All’80% il tratto scende a 3,1 : 1, meno marcato ma ancora sopra la soglia. Nel tema scuro il bordo usa il tono 90 al 48%, con un contrasto di 4,1 : 1 rispetto alla pagina.

## Superfici neutre

Il tono delle superfici neutre semitrasparenti segue il tema: `neutral-50` in quello chiaro e `neutral-90` in quello scuro. Alla superficie si aggiunge grigio nel primo caso e un colore quasi bianco nel secondo. In entrambi si percepisce una leggera variazione della stessa superficie. I livelli sono quindi uguali nei due temi:

| Funzione | Livello | Ruolo |
|:---|:---|:---|
| Passaggio del puntatore | 4 | `--sf-surface-state-hover` |
| Selezione | 8 | `--sf-surface-state-select` |
| Pressione | 12 | `--sf-surface-state-active` |
| Contenitore | 16 | `--sf-surface-container` |
| Contenitore sotto il puntatore | 20 | `--sf-surface-container-hover` |
| Contenitore premuto | 24 | `--sf-surface-container-active` |
| Velo della superficie | 32 | `--sf-surface-container-strong` |

Ogni ruolo ha un livello distinto perché deve essere riconoscibile a occhio. Il contenitore parte da 16 per distinguersi dalla superficie premuta, che usa 12. Il velo supera il livello del contenitore più marcato perché il contenitore **poggia sulla pagina**, mentre il velo **la ricopre**.

Fa eccezione il **velo** `--sf-surface-veil`. Usa nero puro nel tema chiaro e bianco puro in quello scuro, con opacità dell’8%. Serve ad attenuare ciò che si trova sotto. Sotto una finestra modale o un pannello a scomparsa si usa invece lo **sfondo di oscuramento** `--sf-scrim-color`, nero al livello 64 in entrambi i temi ([Oscuramento e vetro](/it/guide/colour/surfaces/#oscuramento-ed-effetto-vetro)).

Il margine dell’area `--sf-outline-variant` usa il 24% in entrambi i temi.

## La parte neutra della scala

Talvolta basta una trasparenza neutra, per esempio per dare a un pannello un leggero contrasto rispetto allo sfondo. I livelli `--sf-alpha-*` derivano tutti da `--sf-alpha-base`, nero nel tema chiaro e bianco in quello scuro. L’esempio applica una leggera velatura al pannello:

```css
.project-panel {
  background-color: var(--sf-alpha-4);
}
```

La scala regola **l’intensità del contrasto**, quindi una sola dichiarazione funziona in entrambi i temi. Sono dichiarati solo i livelli effettivamente usati: **4, 8, 12 e 16**. Per uno stato, un contenitore o un bordo, scegli il ruolo specifico al posto di `--sf-alpha-*`.

## Scegliere il livello di un nuovo ruolo

1. Identifica la funzione del colore: risposta a un gesto, contenitore o tratto da leggere.
2. Scegli un livello della sua famiglia. Per uno stato, usa lo stesso livello nei due temi; per un contenitore, aggiungi dodici punti al livello chiaro per ottenere quello scuro.
3. Per un tratto, misura il contrasto rispetto alla superficie e verifica la soglia.
4. Se manca la combinazione tra tono e livello, aggiungi una primitiva usando un livello della scala.

## Errori da evitare

- **Non attenuare testo o icone riducendone l’opacità.** Un segno trasparente sembra disabilitato e lascia intravedere lo sfondo. Per il testo secondario usa il colore opaco `--sf-on-surface-variant`. La trasparenza del ruolo `--sf-on-surface-disabled` è riservata allo stato disabilitato.
- **Non sovrapporre due ruoli semitrasparenti per ottenere una terza sfumatura.** Il risultato non ha un nome e non è verificabile.
- **Non usare un ruolo di bordo per il testo, né un ruolo di testo per i bordi.** Personalizzare i bordi di un tema deve lasciare intatto il testo.

## Vedi anche

- [Nomi delle primitive](/it/guide/colour/palettes/#nomi-delle-primitive) — nomi delle primitive semitrasparenti.
- [Ruoli dei colori](/it/guide/colour/colour-roles/) — ruoli costruiti sui livelli di opacità.
- [Contrasto](/it/guide/colour/contrast/) — soglie di contrasto per i tratti.
- [Verifiche](/it/guide/colour/themes/#verifiche) — contratto `alpha-scale`.
