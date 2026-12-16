---
title: "Contrasto"
description: "Il contrasto determina la leggibilità del testo e la facilità con cui si individua un controllo."
---

# Contrasto

Il contrasto permette di leggere il testo e individuare i controlli. Per scegliere i colori, il framework usa le soglie misurabili delle WCAG e le verifica con test di contratto.

## Soglie

| Elemento | Soglia | Criterio |
|:---|:---|:---|
| Testo destinato alla lettura | 4,5 : 1 | WCAG 1.4.3 |
| Bordo di un controllo, icona significativa, indicatore di focus | 3 : 1 | WCAG 1.4.11 |
| Margine di un’area, separatore | Nessuna soglia prescritta | Non serve a individuare elementi interattivi |
| Elemento disabilitato | Nessuna soglia prescritta | Deve comunque rimanere riconoscibile ([Stato disabilitato](/it/guide/colour/colour-roles/#stato-disabilitato)) |

## Contrasto dei ruoli neutri

Rapporti di contrasto dei ruoli neutri sullo sfondo della pagina `--sf-surface-page`, calcolati dai valori delle primitive:

| Ruolo | Tema chiaro | Tema scuro | Uso |
|:---|---:|---:|:---|
| `--sf-on-surface` | 17,2 : 1 | 14,7 : 1 | Testo principale |
| `--sf-on-surface-variant` | 6,5 : 1 | 5,9 : 1 | Testo secondario |
| `--sf-on-surface-muted` | 3,2 : 1 | 2,9 : 1 | Solo elementi disabilitati o decorativi |
| `--sf-outline` | 3,1 : 1 | 4,1 : 1 | Bordo di un controllo |
| `--sf-outline-variant` | 1,3 : 1 | 1,9 : 1 | Margine di un’area |
| `--sf-outline-disabled` | 1,9 : 1 | 2,3 : 1 | Bordo di un controllo disabilitato |

**Il bordo di un controllo ha un contrasto vicino alla soglia.** Un bordo pieno con rapporto 4,5 : 1 o 6 : 1 risalta troppo. Il bordo di un’area (1,3 : 1) rende invece difficile individuare un campo, soprattutto sui dispositivi touch, dove il passaggio del puntatore non può evidenziarlo. Per i controlli si usa quindi una linea vicina alla soglia di 3 : 1, con rapporto 3,1 : 1 nel tema chiaro e 4,1 : 1 in quello scuro.

**Il testo secondario cambia in base al livello del pannello.** Nel tema scuro le superfici diventano più chiare man mano che si alzano. Un unico colore per il testo secondario non garantirebbe sempre il rapporto 4,5 : 1. Ogni superficie sopra la pagina ha quindi un proprio ruolo: `--sf-on-surface-card-variant`, `--sf-on-surface-raised-variant`, `--sf-on-surface-popup-variant` o `--sf-on-surface-popup-nested-variant`. La classe dello sfondo, ad esempio `bg-surface-popup`, lo applica automaticamente ([Elevazione, superfici e ombre](/it/guide/colour/elevation/)).

**Anche su uno sfondo di contenitore il testo secondario ha un ruolo dedicato.** Lo sfondo `--sf-surface-container` è semitrasparente. Nel tema chiaro scurisce lo sfondo sottostante e nel tema scuro lo schiarisce. Su questo contenitore, `--sf-on-surface-variant` raggiunge solo 4 : 1 sopra la pagina e 3,5 : 1 sopra un’area nel tema scuro, e 4,3 : 1 sopra `--sf-surface-3` nel tema chiaro. Il ruolo `--sf-on-surface-container-variant` (`neutral-35` nel tema chiaro, `neutral-85` nel tema scuro) mantiene almeno 4,5 : 1 su ogni superficie, dalla pagina fino a `--sf-surface-3`:

| Superficie sotto il contenitore | Tema chiaro | Tema scuro |
|:---|---:|---:|
| Pagina `--sf-surface-page` | 6,4 : 1 | 8,6 : 1 |
| Area `--sf-surface-area` | 6,2 : 1 | 7,6 : 1 |
| `--sf-surface-2` (scheda nel tema scuro) | 5,7 : 1 | 6,6 : 1 |
| `--sf-surface-3` (superficie rialzata nel tema scuro) | 5,1 : 1 | 5,7 : 1 |

I componenti che collocano il contenuto su uno sfondo di contenitore e l’utility `bg-surface-container` applicano questo ruolo al posto di `--sf-on-surface-variant`. Le tracce degli indicatori, come barre di avanzamento e cursori, non contengono testo e mantengono il ruolo originale ([Superfici e contenuto](/it/guide/colour/colour-roles/#superfici-e-contenuti)).

## Verificare il contrasto

I seguenti test di contratto verificano le soglie:

- `control-boundary` calcola il contrasto del bordo a partire dalle primitive.
- `elevation-text` verifica il contrasto del testo ai vari livelli di elevazione e sul contenitore `--sf-surface-container`.
- `muted-role` e `icon-colour-roles` impediscono di usare ruoli a basso contrasto per contenuti destinati alla lettura.

Questi test fanno parte dei sorgenti del framework e sono esclusi dal pacchetto distribuito. Quando personalizzi una palette, verifica le stesse coppie con uno strumento che misuri il contrasto secondo le WCAG. Le coppie e le soglie da controllare sono elencate in [Contrasto della nuova palette](/it/guide/colour/palettes/#contrasto-in-una-palette-personalizzata).

## Vedi anche

- [Bordi](/it/guide/colour/colour-roles/#bordi) — ruoli per i bordi.
- [Tre famiglie](/it/guide/colour/transparency/#tre-famiglie) — livelli di opacità dei tratti.
- [Elevazione, superfici e ombre](/it/guide/colour/elevation/) — elevazione e testo secondario.
- [Principi di qualità del framework](/it/guide/standards/quality-principles/) e [Come viene verificato il framework](/it/guide/standards/framework-checks/) — verifiche e standard.
