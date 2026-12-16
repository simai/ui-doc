---
title: "Dimensioni adattive"
description: "Una dimensione adattiva ha due valori: uno per la modalità mobile e uno per la modalità desktop."
---

# Dimensioni adattive

Una dimensione adattiva ha un valore per la modalità mobile e uno per la modalità desktop. Il passaggio è automatico, quindi i componenti non richiedono media query proprie per regolare le dimensioni.

## Due modalità

Il Framework prevede due modalità dello schermo: **mobile** e **desktop**. La soglia è una larghezza della finestra di `60rem`, la stessa del prefisso `lg` ([Larghezza della finestra e breakpoint](/it/guide/utilities/conditions/#larghezza-della-finestra-e-breakpoint)). Il valore cambia una sola volta, senza passaggi intermedi.

Ogni livello adattivo contiene una coppia di valori per mobile e desktop. Il componente usa la variabile del ruolo, che seleziona il valore appropriato:

```css
.project-control {
    min-block-size: var(--sf-ui-1--control-height);
}
```

Quando cambia la modalità, il token cambia valore e la regola del componente rimane la stessa.

- Evita una regola `@media` specifica per le dimensioni del componente: alla soglia del cambio di modalità potrebbe disallinearsi rispetto agli altri.

## Cosa cambia

| Famiglia | Livello | Mobile | Desktop |
|:---|:---|---:|---:|
| Corpo del testo | `--sf-text--size-1` | 14 px | 16 px |
| Altezza di riga | `--sf-text--height-1` | 20 px | 24 px |
| Spaziatura | `--sf-space-1` | 12 px | 16 px |
| Spaziatura | `--sf-space-4` | 24 px | 32 px |
| Altezza del controllo | `--sf-ui-1--control-height` | 36 px | 40 px |
| Raggio | `--sf-radius-3` | 16 px | 24 px |

I livelli più piccoli spesso coincidono nelle due modalità (`--sf-space-1/4` = 4 px, `--sf-text--size-1/3` = 12 px). La differenza aumenta ai livelli superiori: un titolo deve ridursi sul telefono, mentre l’etichetta di un controllo è già al limite della leggibilità.

Per tutte le coppie consulta [Valori delle dimensioni verticali](/it/guide/size-and-type/vertical-sizing/). Per i livelli di spaziatura vedi [Scala delle spaziature](/it/guide/size-and-type/spacing-scale/).

## Contratto delle dimensioni verticali

I valori per testo, spaziature e altezze dei controlli sono raccolti in un unico contratto leggibile dalla macchina, `simai.vertical-sizing`, nel file `src/core/contracts/adaptive-sizing.v1.json` dei sorgenti del Framework. La build genera le variabili dal contratto e il comando `npm run adaptive-sizing:check` verifica che i valori generati gli corrispondano.

- Apporta le modifiche al contratto. I file generati verranno aggiornati dalla build.

Il contratto comprende:

- La regola per il corpo del carattere radice (il `rem` del browser rimane invariato nelle due modalità).
- La soglia tra le modalità.
- Il corpo del testo e l’altezza di riga.
- L’altezza dei controlli e la spaziatura verticale interna.
- Gli spazi verticali e il ritmo della pagina.

Queste misure **non** rientrano nel contratto e possono differire tra componenti:

- Rientro di un livello di menu annidato.
- Spaziatura interna orizzontale.
- Larghezza del contenitore e margini della pagina.

Anche queste misure provengono dalle scale. Dove devono coincidere, come nel caso di un campo e del suo elenco, il vincolo deriva dallo [standard di geometria](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche).

## Due scale per le icone

La scala da usare dipende dalla posizione dell’icona:

- **Un’icona autonoma** usa la scala fissa `--sf-icon-size-*`. La modalità non ne cambia la dimensione.
- **Un’icona dentro un controllo** usa l’altezza di riga del controllo ([Parti del componente](/it/guide/size-and-type/size-ladder/#dimensioni-delle-parti-del-componente)). Su uno schermo stretto si riduce insieme al testo. Per la regola e un esempio vedi [Dimensioni delle icone](/it/guide/colour/design-tokens/#dimensioni-delle-icone).

La scala fissa delle icone corrisponde ai corpi del testo desktop: `--sf-icon-size-1` misura 16 px, come `--sf-text--size-1`. L’icona dentro un controllo segue invece l’altezza di riga ed è quindi più grande di un’icona autonoma dello stesso livello: in un controllo di dimensione `1` su uno schermo largo misura 24 px.

## Vedi anche

- [Scala delle dimensioni](/it/guide/size-and-type/size-ladder/) — altezza dei controlli per livello.
- [Standard di geometria](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche) — regole geometriche.
- [Larghezza della finestra e breakpoint](/it/guide/utilities/conditions/#larghezza-della-finestra-e-breakpoint) — prefissi per la larghezza dello schermo.
- [Valori delle dimensioni verticali](/it/guide/size-and-type/vertical-sizing/) — coppie mobile e desktop di tutti i livelli.
