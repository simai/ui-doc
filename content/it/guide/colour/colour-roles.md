---
title: "Ruoli di colore"
description: "I ruoli descrivono la funzione di un colore e lo associano a un tono della palette per ciascun tema."
---

# Ruoli di colore

Un ruolo definisce la funzione di un colore e seleziona un tono della palette per ciascun tema. I componenti possono così usare lo stesso ruolo nel tema chiaro e in quello scuro.

## Che cos’è un ruolo di colore?

Un **ruolo di colore** è un token il cui nome indica una funzione, come l’accento principale, lo sfondo di un’area, il testo su uno sfondo di errore o un bordo.

Componenti e utilità usano i ruoli per scegliere i colori. Un pulsante richiede `--sf-primary` e il tema fornisce il tono.

Il passaggio del puntatore, la selezione e la pressione hanno ruoli dedicati, tra cui `-hover`, `-active` e `-state-*`. Applicali con una normale proprietà CSS o con un’utilità.

## Ruoli, colori in primo piano e contenitori

Ogni colore di accento o di stato dispone di una **famiglia di ruoli**. Lo schema è lo stesso per `primary`, `secondary`, `tertiary`, `success`, `warning`, `error` e `info`. La tabella mostra la famiglia `primary`.

| Ruolo | Funzione | Tema chiaro | Tema scuro |
|:---|:---|:---|:---|
| `--sf-primary` | Riempimento pieno di accento, testo e icone | Tono 40 | Tono 80 |
| `--sf-primary-hover` / `-active` | Accento al passaggio del puntatore e alla pressione | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | Testo e icone su `--sf-primary` | Bianco | Tono 20 |
| `--sf-primary-container` | Sfondo di accento tenue | Tono 50 al 12% | Tono 50 al 24% |
| `--sf-primary-container-hover` / `-active` | Contenitore al passaggio del puntatore e alla pressione | 16% / 20% | 28% / 32% |
| `--sf-on-primary-container` | Testo e icone sul contenitore | Tono 10 | Tono 90 |
| `--sf-on-primary-container-graphic` | Elementi grafici grandi sul contenitore | Tono 50 | Tono 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | Strato di stato su qualsiasi superficie | Tono 50 al 4 / 8 / 12% | Tono 90 al 4 / 8 / 12% |
| `--sf-primary-container-strong` | Sovrapposizione di accento più intensa | Tono 50 al 24% | Tono 90 al 24% |
| `--sf-primary-outline` | Bordo di accento | Tono 50 | Tono 60 |

Per usare le famiglie di ruoli, segui queste indicazioni.

- **Abbina sfondo e contenuto.** Usa `--sf-on-primary` su `--sf-primary` e `--sf-on-primary-container` su `--sf-primary-container`. Ogni coppia mantiene il contrasto in entrambi i temi. Una coppia diversa, come `--sf-on-surface` su `--sf-primary`, potrebbe raggiungere la soglia soltanto in un tema.
- **Scegli il livello di risalto.** Usa un riempimento pieno di accento per l’azione principale della schermata. Usa un contenitore per un pulsante tonale, un badge di stato o una riga selezionata.
- **I contenitori sono traslucidi.** Il tono 50 si fonde con la superficie sottostante, così il contenitore resta visibile su una pagina bianca, uno sfondo grigio o un pannello rialzato. Vedi [Opacità](/it/guide/colour/transparency/).
- **Il tema scuro sceglie toni propri.** L’accento pieno diventa più chiaro (tono 80) e il testo sovrapposto più scuro (tono 20), mantenendo la leggibilità.

I pulsanti usano i ruoli in queste combinazioni.

| Stile del pulsante | Sfondo | Testo e icona |
|:---|:---|:---|
| Pieno (`default`) | `--sf-primary` | `--sf-on-primary` |
| Tonale (`tonal`) | `--sf-primary-container` | `--sf-on-primary-container` |
| Con contorno (`outline`) oppure `ghost` | Trasparente | `--sf-primary` |
| Pieno o tonale disabilitato | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

L’impostazione `scheme` del componente sceglie la famiglia di ruoli. Ad esempio, `scheme="primary"` usa la famiglia primaria e `scheme="on-surface"` usa colori neutri per il contenuto. Vedi [Impostazioni dei componenti](/it/guide/components/settings/).

I campioni seguenti usano le variabili della versione corrente. Alterna il tema chiaro e quello scuro nelle impostazioni della documentazione per vedere come cambiano insieme sfondo e testo.

:::example {label="Coppie di colori"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primario</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondario</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Terziario</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Informazione</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Successo</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Avviso</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Errore</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Superficie 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Contenitore di superficie</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Superficie inversa</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## Ruoli di accento

- **Primary** evidenzia l’azione più importante o lo stato selezionato. Limitati a uno o due accenti primari per schermata, in modo che risaltino.
- **Secondary** è un accento simile a quello primario, ma più discreto. Usalo per elementi ricorrenti come voci di menu, schede o pulsanti in un elenco.
- **Tertiary** contrasta con il primario. Serve a distinguere un elemento lasciando in evidenza l’azione principale. Lo usano anche i link visitati e gli sfondi del codice.

I tre accenti distinguono l’azione principale (primary), le azioni frequenti (secondary) e i casi particolari (tertiary).

L’illustrazione mostra l’uso di primary e del suo colore in primo piano, on-primary, nell’interfaccia.

![Pulsante principale, scheda selezionata e messaggio dell’utente in chat nel colore primario](/it/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## Ruoli di stato

- **Info** comunica un’informazione.
- **Success** indica che un’operazione è riuscita.
- **Warning** richiama l’attenzione su una condizione da verificare.
- **Error** segnala un errore o un’azione distruttiva.

I ruoli di stato seguono la stessa [struttura delle famiglie di accento](#ruoli-colori-in-primo-piano-e-contenitori). Nelle [impostazioni dei componenti](/it/guide/components/settings/) corrispondono ai valori di `status`: `info`, `success`, `warning` e `error`. Lo stato `neutral` usa `--sf-neutral`, `--sf-on-neutral` e `--sf-neutral-container`.

Il [colore del marchio](/it/smart/forms/color/#colore-del-marchio) modifica le palette di accento e quella neutra. Le palette di stato usano tinte fisse. Ad esempio, `info` usa il blu (`--sf-blue-50`), quindi i messaggi informativi restano blu con qualsiasi colore del marchio.

Un colore di stato trasmette un significato. Applica il ruolo di errore al bordo, al testo del messaggio e all’icona perché tutti e tre appaiano rossi. Il contratto verifica che le icone di errore non usino il grigio neutro.

Le illustrazioni mostrano nel loro contesto il colore pieno di stato, il contenitore e il bordo.

![Messaggio di errore, pulsante di eliminazione e avviso di errore](/it/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![Etichetta di uno sconto, avviso e indicatore della batteria](/it/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![Stato in linea, conferma di pagamento e notifica di operazione riuscita](/it/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## Superfici e contenuti

Una **superficie** è lo sfondo neutro di una pagina, di un’area o di un pannello. Per scegliere lo sfondo vedi [Superfici](/it/guide/colour/surfaces/).

| Ruolo | Funzione |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | Pagina e area adiacente. La pagina è bianca nel tema chiaro e usa il tono più scuro nel tema scuro. |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | Scheda, superficie rialzata, popup e popup annidato. Nel tema chiaro corrispondono alla pagina, in quello scuro diventano progressivamente più chiari. |
| `--sf-surface-2` … `--sf-surface-5` | Livelli neutri da cui si ottengono le superfici nel tema scuro. I componenti usano le superfici con un nome specifico. |
| `--sf-surface-container` (anche `-hover` e `-active`) | Sfondo neutro traslucido per un campo con riempimento o un pulsante tonale neutro |
| `--sf-surface-inverse` | Superficie inversa per suggerimenti e notifiche toast. È scura nel tema chiaro e chiara in quello scuro. |
| `--sf-surface-veil` | Velo leggero di nero o bianco all’8%. Dietro una finestra di dialogo o un pannello usa `--sf-scrim-color`. |
| `--sf-on-surface` | Testo e icone principali |
| `--sf-on-surface-hover` / `-active` | Testo principale al passaggio del puntatore e alla pressione |
| `--sf-on-surface-variant` | Testo secondario e icone di servizio |
| `--sf-on-surface-container-variant` | Testo secondario su `--sf-surface-container`. I componenti con questo sfondo lo applicano automaticamente. |
| `--sf-on-surface-muted` | Risalto minimo, riservato agli elementi disabilitati o decorativi |
| `--sf-on-surface-inverse` | Testo sulla superficie inversa |

I ruoli che terminano in `-fixed` (`--sf-on-surface-fixed`, `--sf-surface-inverse-fixed` e `--sf-on-surface-inverse-fixed`) mantengono lo stesso valore in entrambi i temi. Usali per gli elementi che devono conservare intenzionalmente il proprio aspetto.

**I livelli delle superfici hanno due funzioni.**

Una *regione dello schermo* viene definita quando costruisci il layout. **Più la regione è vicina al contenuto principale della pagina, più la sua superficie dovrebbe assomigliare a quella della pagina.**

| Regione | Superficie |
|:---|:---|
| Area di lavoro | `--sf-surface-page` |
| Pannello di supporto, ad esempio elenco o barra laterale | `--sf-surface-area` |
| Cornice dell’applicazione, ad esempio barra delle icone o barra di navigazione | `--sf-surface-area` con separatore `--sf-outline-variant` |

Dentro una regione, una scheda usa `--sf-surface-card` e un bordo `--sf-outline-variant`. Per una scheda annidata basta il bordo: il testo secondario conserva un contrasto sufficiente a qualsiasi profondità.

L’esempio mostra tre regioni, alcune schede sulla pagina e un menu sovrapposto.

:::example {id="guide/fundamentals/surfaces" label="Superfici in un layout"}
:::

Nel tema scuro la pagina usa il tono più scuro. L’area adiacente è di un livello più chiara e le superfici sopra la pagina si schiariscono all’aumentare dell’elevazione.

L’*elevazione* cambia con lo stato, ad esempio all’apertura di un menu o di una finestra di dialogo. A ogni livello si abbina [una superficie a un’ombra](/it/guide/colour/elevation/). Nel tema scuro queste superfici derivano dai toni da `--sf-surface-2` a `--sf-surface-5`. Per le regioni dello schermo usa le superfici con un nome specifico.

![Sfondo della pagina, scheda prodotto, tastiera ed elenco di risultati con i rispettivi ruoli di superficie](/it/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**Tre livelli di risalto del testo.** Usa `on-surface` per il contenuto principale, `variant` per le informazioni di supporto e `muted` per il contenuto disabilitato o puramente decorativo. Con circa 3,2:1 nel tema chiaro e 2,9:1 nel tema scuro, `muted` non offre contrasto sufficiente per testo o grafica significativi. Il contratto verifica che etichette, suggerimenti, segnaposto e icone lo evitino. Le utilità per il colore del testo sono `color-on-surface` e `color-on-surface-variant`. Vedi [Colore del testo](/it/utilities/text-formatting/text-color/).

**Testo secondario su un contenitore.** Nel tema scuro lo sfondo traslucido `--sf-surface-container` è più chiaro della superficie sottostante, quindi il contrasto del normale testo secondario scende sotto 4,5:1. Usa `--sf-on-surface-container-variant`. Tag, avatar con iniziali, notifiche, pannelli a fisarmonica, campi di input, tasti, toast e altri componenti con questo sfondo impostano il ruolo automaticamente. Al loro interno `var(--sf-on-surface-variant)` restituisce già il valore corretto. L’utilità `bg-surface-container` imposta il ruolo come `bg-surface-card` e `bg-surface-popup`. Nel CSS personalizzato ridefiniscilo come faresti per una superficie rialzata.

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### Foglio e area incassata

Usa questi ruoli per visualizzare nell’interfaccia un documento, ad esempio un’email, una pagina o un’impaginazione di stampa.

| Ruolo | Tema chiaro | Tema scuro | Funzione |
|:---|:---|:---|:---|
| `--sf-paper` | Bianco | Bianco | Foglio su cui appare il documento |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | Testo sul foglio che non appartiene al documento |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | Area incassata intorno al foglio o all’area di disegno |
| `--sf-paper-primary` | `primary-40` | `primary-40` | Contorno della selezione e altre annotazioni dell’editor sul foglio |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | Contorno al passaggio del puntatore sul foglio |
| `--sf-paper-hover` | `primary-50` al 4% | `primary-50` al 4% | Evidenzia il blocco sotto il puntatore |
| `--sf-paper-select` | `primary-50` all’8% | `primary-50` all’8% | Evidenzia il blocco selezionato |

**Il foglio conserva il suo colore nei due temi.** I colori del documento sono pensati per la carta bianca, quindi il foglio resta bianco e il testo scuro. La coppia `--sf-on-paper` e `--sf-paper` offre 17,2:1 in entrambi i temi. Mantieni i controlli dell’interfaccia sulle superfici dell’interfaccia e usa `--sf-on-surface` per il relativo testo.

**L’area intorno al foglio appare incassata.** Nel tema chiaro si trova un livello sotto `--sf-surface-area` e l’ombra `--sf-shadow-raised` la separa dal foglio bianco. Nel tema scuro usa il tono più scuro, per cui il foglio risalta da solo. Per il testo nell’area incassata, come l’etichetta della larghezza dell’anteprima, usa `--sf-on-surface` e `--sf-on-surface-variant`.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="Anteprima email" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**Le annotazioni dell’editor sul foglio usano i colori del tema chiaro.** Il contorno della selezione, quello al passaggio del puntatore e le evidenziazioni devono restare visibili sul foglio bianco anche con l’editor in tema scuro. Quattro ruoli `--sf-paper-*` mantengono i valori del tema chiaro. Sul foglio, `--sf-paper-primary` offre 6,5:1 e `--sf-paper-outline` supera 3:1. Questi ruoli funzionano anche su un livello della pagina host sovrapposto a un `iframe`. All’interno del foglio, `class="theme-light"` imposta sul valore del tema chiaro tutti i ruoli, compresi quelli dei controlli.

```js
// Lo strato della pagina host evidenzia il blocco selezionato nell’area di disegno.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## Ruoli interattivi

Scegli il ruolo di stato in base alla presenza di un riempimento sull’elemento.

**Per un elemento con riempimento**, il colore passa da `--sf-primary` a `--sf-primary-hover` al passaggio del puntatore e a `--sf-primary-active` alla pressione. Per un contenitore usa `--sf-primary-container`, `--sf-primary-container-hover` e `--sf-primary-container-active`.

**Per un elemento senza riempimento**, come una voce di menu, una riga di tabella o un pulsante con contorno, sovrapponi alla superficie uno strato di stato traslucido.

| Ruolo | Stato |
|:---|:---|
| `--sf-{role}-state-hover` | Puntatore sopra l’elemento |
| `--sf-{role}-state-select` | Elemento contrassegnato in un insieme, ad esempio una riga spuntata o un elemento trascinato |
| `--sf-{role}-state-active` | Premuto |

Lo strato traslucido funziona su qualsiasi superficie sottostante. Per gli elementi neutri usa `--sf-surface-state-*`. In tutti i componenti, gli elementi selezionati o correnti, come voci di menu, schede a pillola e chip, usano `--sf-primary-container` con testo `--sf-on-primary-container`. Vedi [Elementi selezionati e correnti](/it/guide/colour/surfaces/#selezione-e-voce-corrente).

## Bordi

I bordi neutri hanno **due ruoli distinti**.

- **`--sf-outline`** indica un controllo che l’utente deve poter **individuare**, come un campo, un’area di testo, una selezione, una casella di controllo, un pulsante di opzione, un interruttore o un pulsante con contorno. Il contrasto rispetto alla superficie deve essere di almeno **3:1**. Vedi [Contrasto](/it/guide/colour/contrast/).
- **`--sf-outline-variant`** delimita una **regione** o ne divide il contenuto, ad esempio in pannelli, schede, tabelle e righe. Il suo contrasto tenue (circa 1,3:1 e 1,9:1) basta per separare gli spazi ma è troppo basso per il contorno di un controllo.

Il colore dei bordi comunica lo stato del controllo. Al passaggio del puntatore si usa `--sf-primary`, per il focus l’anello `--sf-focus`, per gli errori `--sf-error` e per i bordi disabilitati `--sf-outline-disabled`. Vedi [Focus](/it/guide/size-and-type/focus/). L’esempio mostra le regole per un campo di input.

```css
--sf-input-field--border-color: var(--sf-outline);          /* a riposo */
--sf-input-field--border-color: var(--sf-primary);          /* al passaggio del puntatore */
--sf-input-field--border-color: var(--sf-error);            /* errore */
--sf-input-field--border-color: var(--sf-outline-disabled);  /* disabilitato */
```

I bordi colorati, come `--sf-primary-outline` e `--sf-error-outline`, seguono il modello `--sf-{role}-outline`. Usano il tono 50 nel tema chiaro e 60 in quello scuro.

Nei controlli con riempimento, come i pulsanti tonali e i campi pieni, il controllo si riconosce dal riempimento, dall’etichetta persistente e dallo stato. Il bordo è assente.

I bordi dei controlli superano la soglia di 3:1, con 3,1:1 nel tema chiaro e 4,1:1 nel tema scuro. Per aumentare il contrasto di tutti i controlli, imposta il ruolo comune nel CSS del progetto.

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## Stato disabilitato

| Ruolo | Funzione |
|:---|:---|
| `--sf-surface-disabled` | Riempimento dell’elemento disabilitato |
| `--sf-on-surface-disabled` | Testo e icona disabilitati |
| `--sf-outline-disabled` | Bordo disabilitato |

Quando disabiliti un controllo, sostituisci qualsiasi riempimento (`primary`, `primary-container`) con `surface-disabled`, qualsiasi colore in primo piano (`on-primary`, `on-primary-container`) con `on-surface-disabled` e qualsiasi bordo con `outline-disabled`.

Applica queste regole.

1. **Lo stato disabilitato prevale sullo stato selezionato o acceso.** Una casella spuntata, un pulsante di opzione selezionato o un interruttore acceso usano normalmente il colore primario. Applica i colori disabilitati quando l’utente non può più modificare il valore, così da distinguere un controllo bloccato da uno interattivo.
2. **Usa `--sf-surface-disabled` per il riempimento.** L’opacità del 12% basta per lo sfondo ma non per il testo. Per l’etichetta e il simbolo usa `--sf-on-surface-disabled`.
3. **Mantieni visibile il bordo disabilitato.** Riducine il risalto conservando la forma del controllo.

![Pulsante di catalogo non disponibile, riga del carrello disabilitata e pulsante del modulo inattivo](/it/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

I controlli disabilitati sono esenti dai requisiti di contrasto WCAG. Il framework ne mantiene leggibili le etichette con circa 3,1:1 nel tema chiaro e 4,1:1 nel tema scuro. In questo modo resta visibile anche il segno di spunta di una casella bloccata e l’utente può leggerne il valore.

## Ruoli di colore di servizio

- **Link** usa `--sf-link` con gli stati `-hover`, `-active` e `-visited`. I link usano toni primari, quelli visitati usano toni terziari.
- **Focus** usa `--sf-focus` per l’anello di focus. L’anello segue la palette primaria, con `--sf-primary-50` nel tema chiaro e `--sf-primary-90` nel tema scuro. Il colore pieno garantisce il contrasto richiesto di 3:1. Per spessore, distanza dal bordo e regole di disegno vedi [Focus](/it/guide/size-and-type/focus/).
- **Mark** usa `--sf-mark` per evidenziare un frammento di testo, ad esempio una corrispondenza di ricerca o un’annotazione. Usa giallo traslucido al 24%, con tono 50 nel tema chiaro e 90 in quello scuro.
- **Code** usa `--sf-code`, un tono terziario traslucido, per lo sfondo dei frammenti di codice.

![Anello di focus su un campo ed evidenziazioni delle corrispondenze nel testo e nei risultati di ricerca](/it/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## Tre ruoli di colore per le icone

L’icona e il testo adiacente vengono letti insieme. Adegua il risalto dell’icona a quello del testo con uno dei seguenti ruoli.

| Ruolo | Quando usarlo |
|:---|:---|
| `--sf-on-surface` | L’icona comunica un significato insieme al testo in un titolo, una voce di menu o un pulsante di azione. |
| `--sf-on-surface-variant` | L’icona svolge una funzione di servizio, ad esempio trascinare, chiudere, aprire le impostazioni, mostrare un suggerimento o ordinare una colonna. |
| `--sf-on-surface-disabled` | L’elemento è disabilitato. |

In un controllo colorato usa per l’icona il colore del testo, ad esempio `--sf-on-primary` in un pulsante pieno o `--sf-error` in un campo con errore. Per un’icona di accento o di stato esterna a un controllo, usa il relativo ruolo pieno, ad esempio `--sf-primary` o `--sf-error`.

Evita questi ruoli per le icone che trasmettono informazioni.

- `--sf-on-surface-muted` offre un contrasto troppo basso per gli elementi grafici significativi.
- `--sf-outline`, `--sf-outline-variant` e `--sf-outline-disabled` definiscono i bordi. Se li usassi per le icone, queste cambierebbero a ogni modifica dei bordi del tema.

Per impostazione predefinita l’icona eredita `currentColor`, il colore del testo circostante. Nel markup del progetto applica un’utilità di colore all’icona o a un suo antenato.

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

La regola dell’icona si trova in `sf.base`, quindi le utilità `color-*` possono ridefinirla direttamente sull’icona. I componenti trasmettono il colore tramite la variabile interna `--sf-icon--color`. Negli stili del progetto usa le utilità pubbliche.

### Marchi e SVG incorporati

Per un logo monocromatico o un marchio nell’intestazione applica le utilità `fill-*` e `stroke-*` direttamente all’elemento `<svg>` o alle sue parti. Ad esempio, usa `fill-primary` per un marchio d’accento e `fill-on-surface` per uno neutro. Il marchio seguirà così il tema. Vedi [Colore di riempimento](/it/utilities/svg/svg-fill-color/).

```html
<a href="/" aria-label="Pagina iniziale">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

In alternativa, imposta `fill="currentColor"` o `stroke="currentColor"` nell’SVG e applica un’utilità `color-*` al marchio o al link che lo contiene. Il marchio erediterà il colore del testo.

Per un logo multicolore conserva i colori del marchio e verifica il contrasto con la superficie in entrambi i temi. Per i loghi dei social network usa le [utilità di riempimento dei marchi](/it/utilities/svg/svg-fill-brand/).

## Vedi anche

- [Opacità](/it/guide/colour/transparency/) elenca i livelli di opacità dei ruoli.
- [Tutte le variabili](/it/guide/colour/all-tokens/) riporta i valori dei ruoli nei due temi.
- [Contrasto](/it/guide/colour/contrast/) illustra il contrasto dei ruoli.
- [Focus](/it/guide/size-and-type/focus/) descrive l’anello di focus.
- [Impostazioni dei componenti](/it/guide/components/settings/) documenta `scheme` e `status`.
