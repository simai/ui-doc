---
title: "Design token"
description: "Come usare le variabili CSS condivise per definire l’aspetto dei componenti e delle classi di utilità di SIMAI Framework nei diversi temi."
---

# Design token

I design token danno un nome ai valori usati negli stili dei componenti e delle classi di utilità. Modificando un token condiviso puoi aggiornare l’intera interfaccia senza intervenire sui singoli componenti.

## Che cos’è un design token

Un **design token** è un valore di design espresso come proprietà CSS personalizzata con il prefisso `--sf-`. Alcuni esempi sono `--sf-primary`, `--sf-surface-page`, `--sf-space-2` e `--sf-focus--width`.

Il nome specifica quale valore occorre in un certo punto. Un pulsante usa il colore di accento principale, `--sf-primary`, senza dover specificare il codice `#005bbe`. Il colore effettivo dipende dal tema e dalla tavolozza del progetto.

I token offrono tre vantaggi:

- **Un solo punto da aggiornare.** Modificando il token si aggiornano tutti i componenti che lo usano.
- **Nomi che spiegano lo scopo.** Da `--sf-on-error-container` puoi dedurre dove applicare il colore anche senza conoscerne il valore.
- **Temi riutilizzabili.** Markup e nomi dei token restano gli stessi. Da un tema all’altro cambiano soltanto i valori.

## Le due fonti dei valori

Nel framework i valori numerici di design provengono da due fonti:

1. Le **primitive di colore** definiscono le gradazioni della tavolozza e le rispettive varianti semitrasparenti, come `--sf-neutral-50` e `--sf-primary-50--alfa-12`.
2. La **scala dimensionale** definisce i valori progressivi e l’unità da un pixel. Vedi [Unità di base e scala delle primitive](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive) e [Valori proporzionali](/it/guide/size-and-type/scales/#livelli-proporzionali).

I ruoli e i token di componenti e utilità fanno riferimento a queste due fonti. Cambiando la tavolozza o la scala, l’aggiornamento raggiunge quindi ogni elemento che le usa.

I valori letterali sono ammessi nei seguenti casi:

- Come valore di riserva dentro `var()`. Per esempio, `var(--sf-black, #000)` usa `#000` soltanto se la variabile non è disponibile.
- Per lo zero, che ha lo stesso significato in ogni scala.
- Per il raggio `1000px` degli elementi a pillola: il valore è intenzionalmente sovradimensionato per arrotondare completamente le estremità.

Il contratto `token-derivation` segnala i token che definiscono un proprio colore o una lunghezza al di fuori delle primitive e delle eccezioni ammesse.

## I tre livelli: primitiva, ruolo e token del componente

Ogni livello fa riferimento al precedente.

| Livello | Cosa rappresenta | Esempio | Dipende dal tema? |
|:---|:---|:---|:---|
| Primitiva | Un colore o una dimensione specifici | `--sf-primary-40`, `--sf-neutral-50--alfa-80` | No |
| Ruolo (token semantico) | La funzione del colore o della dimensione | `--sf-primary`, `--sf-on-surface`, `--sf-outline` | Sì |
| Token del componente | Una proprietà di una parte del componente | `--sf-button--background-color`, `--sf-icon--color` | Attraverso il ruolo |

Un pulsante con sfondo pieno nel colore di accento principale usa tutti e tre i livelli:

```css
/* Primitiva dichiarata su :root */
--sf-primary-40: #005bbe;

/* Ruolo: la classe del tema definisce entrambi i valori */
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));

/* Token del componente negli stili del pulsante */
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

Il componente usa il ruolo e il ruolo usa le primitive. Scegli dove intervenire in base allo scopo della modifica:

- Le **primitive** definiscono i colori effettivi. Modificale per cambiare la tavolozza del marchio.
- I **ruoli** definiscono la funzione e il comportamento nei temi. Modifica il ruolo per cambiare una regola, per esempio per rendere meno evidente il bordo dei campi.
- I **token del componente** consentono alle sue varianti e ai suoi stati di cambiare internamente l’aspetto delle singole parti. Il progetto non li imposta direttamente.

**Quale livello usare nel progetto?**

- Usa i **ruoli** nell’interfaccia e nei fogli di stile del progetto.
- Fai riferimento direttamente a una primitiva per configurare un tema o per scegliere un colore che deve restare identico al cambio di tema.
- Personalizza il design attraverso i token condivisi. Per modificare più a fondo l’aspetto di un componente smart, usa il suo template. Vedi [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design).

## Come leggere i nomi

Le regole di denominazione permettono di interpretare un token prima di consultare il riferimento.

**Prefisso.** I token del framework iniziano con `--sf-`. Assegna ai token del progetto un prefisso distinto, come `--project-…`, per evitare conflitti durante gli aggiornamenti.

**Il trattino singolo** unisce le parole di un nome, come in `--sf-surface-container` e `--sf-on-primary-container`.

**Il doppio trattino** separa l’elemento a cui appartiene il token dalla proprietà o variante.

| Nome | Elemento | Proprietà |
|:---|:---|:---|
| `--sf-focus--color` | Indicatore di focus | Colore |
| `--sf-primary-50--alfa-12` | Gradazione 50 della tavolozza principale | Opacità del 12% |
| `--sf-button--background-color` | Pulsante | Colore di sfondo |
| `--sf-input-field--border-color` | Campo di un controllo di input | Colore del bordo |

**I numeri identificano i valori della scala.** Per i colori, il numero indica una gradazione (`-40`) o una percentuale di opacità (`--alfa-12`). Per le dimensioni indica una posizione nella scala, come in `--sf-space-2` e `--sf-radius-1\/2`. Nei riferimenti frazionari occorre anteporre una barra inversa alla barra: `var(--sf-space-1\/2)`. Senza questo carattere di escape il browser scarta la dichiarazione.

**I modificatori dei ruoli** ricorrono nelle varie famiglie di colori:

| Parte del nome | Significato | Esempio |
|:---|:---|:---|
| `on-` | Contenuto, per esempio testo o icone, sullo sfondo del ruolo | `--sf-on-primary` |
| `-container` | Riempimento tenue nella tonalità del ruolo per una piccola superficie | `--sf-error-container` |
| `-hover`, `-active` | Lo stesso ruolo al passaggio del puntatore o alla pressione | `--sf-primary-hover` |
| `-state-…` | Strato semitrasparente applicato alla superficie per uno stato: `-hover`, `-select` o `-active` | `--sf-primary-state-select` |
| `-strong` | Sovrapposizione più marcata nella tonalità del ruolo | `--sf-primary-container-strong` |
| `-variant` | Versione meno contrastata del ruolo | `--sf-on-surface-variant`, `--sf-outline-variant` |
| `surface-<posizione>` | Sfondo per una posizione specifica: `page`, `area`, `card`, `raised`, `popup` o `popup-nested`. Vedi [Superfici](/it/guide/colour/surfaces/). | `--sf-surface-card` |
| `-inverse` | Coppia che inverte chiaro e scuro | `--sf-surface-inverse` |
| `-fixed` | Valore che resta identico al cambio di tema | `--sf-on-surface-fixed` |
| `-outline` | Bordo nella tonalità del ruolo | `--sf-error-outline` |
| `-disabled` | Elemento disabilitato | `--sf-surface-disabled`, `--sf-on-surface-disabled` |

I nomi delle primitive semitrasparenti usano la grafia `alfa`, per esempio `--sf-primary-50--alfa-12`. La [scala delle opacità neutre](/it/guide/colour/transparency/#la-parte-neutra-della-scala) usa il prefisso `--sf-alpha-*`.

## Dove sono dichiarati i token

Core distribuisce i token in `core.css`. Le primitive e i ruoli di colore, i valori delle scale, le ombre e le opacità si trovano in `sf.base`. Le variabili interne dell’area di visualizzazione sono in `sf.tokens`. Le unità di base delle dimensioni (`--sf-px`, da `--sf-a0` a `--sf-i9`) e i valori di `z-index` sono dichiarati su `:root` fuori dai livelli della cascata. Vedi [Livelli della cascata CSS](/it/guide/colour/cascade-layers/).

- Le **primitive di colore** sono dichiarate una sola volta su `:root`, indipendentemente dal tema.
- I **ruoli di colore** sono dichiarati sulle [classi del tema](/it/guide/colour/themes/#temi), `.theme-light` e `.theme-dark`.
- I **token del componente** sono dichiarati negli stili del componente sul suo selettore radice o sul selettore di una delle sue parti.

**I ruoli di colore sono disponibili solo dove si applica una classe del tema.** Di norma lo script di Core assegna la classe a `<html>` (vedi [Come viene selezionato il tema della pagina](/it/guide/colour/themes/#come-viene-scelto-il-tema-della-pagina)). Se lo script è assente o disattivato, imposta la classe nel markup. In caso contrario i ruoli rimangono indefiniti e i componenti perdono i loro colori.

La pagina [Tutte le variabili](/it/guide/colour/all-tokens/) è generata dai file compilati di Core e riporta i valori predefiniti. Le primitive di colore, dimensione e opacità hanno pagine dedicate. Per conoscere il valore esatto di un token in una release, consulta `distr/core/css/core.css` nella relativa distribuzione. Per i token adattivi trovi il valore desktop nella media query dedicata agli schermi larghi.

## Dimensioni delle icone

La scala da usare dipende dalla posizione dell’icona.

Un’**icona indipendente**, per esempio un indicatore di stato, un contrassegno o un elemento decorativo, usa `--sf-icon-size-*`. I valori sono fissi a tutte le larghezze dello schermo.

| Token | Dimensione | Token | Dimensione |
|:---|---:|:---|---:|
| `--sf-icon-size-1/4` | 10 px | `--sf-icon-size-2` | 20 px |
| `--sf-icon-size-1/3` | 12 px | `--sf-icon-size-3` | 24 px |
| `--sf-icon-size-1/2` | 14 px | `--sf-icon-size-4` | 28 px |
| `--sf-icon-size-1` | 16 px | `--sf-icon-size-5` | 32 px |
| | | `--sf-icon-size-6` | 36 px |
| | | `--sf-icon-size-7` | 40 px |

Un’**icona dentro un controllo**, per esempio un pulsante, un campo, un tag o una voce di elenco, segue l’altezza di riga del controllo. Sia il riquadro sia il glifo dell’icona assumono la stessa altezza della riga, così l’icona vi trova spazio senza allargarla in verticale. Ecco la regola per un pulsante di dimensione `1`:

```css
.sf-button.sf-button--size-1 .sf-icon {
  --sf-icon--font-size: var(--sf-text-height-1);
  --sf-icon--height: var(--sf-text-height-1);
  --sf-icon--width: var(--sf-text-height-1);
}
```

Su uno schermo largo, al valore `1` della scala l’icona indipendente e il carattere hanno per coincidenza la stessa dimensione. Il testo ha [dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/), mentre la scala delle icone indipendenti è fissa. Su uno schermo stretto, al valore `1`, il carattere misura 14 px, la riga 20 px e `--sf-icon-size-1` resta a 16 px. L’icona in un controllo segue invece l’altezza di riga e si riduce insieme al testo.

| Valore `1` della scala | Schermo largo | Schermo stretto |
|:---|---:|---:|
| Dimensione del carattere | 16 px | 14 px |
| Altezza di riga e icona nel controllo | 24 px | 20 px |
| Icona indipendente (`--sf-icon-size-1`) | 16 px | 16 px |

Per il colore, vedi [I tre ruoli di colore delle icone](/it/guide/colour/colour-roles/#tre-ruoli-di-colore-per-le-icone).

## Altri token di Core

Core definisce anche le famiglie seguenti. Trovi i loro valori predefiniti in [Tutte le variabili](/it/guide/colour/all-tokens/).

- **Larghezza dei contenitori:** da `--sf-container-1--size-max` a `--sf-container-8--size-max`, da 60 a 112 rem. Si applicano dal breakpoint `lg`.
- **Opacità degli elementi:** da `--sf-opacity-10` a `--sf-opacity-90`, dal 10% al 90% a incrementi di 10 punti percentuali.
- **Ordine di sovrapposizione:** `--sf-z-index--1` (`-1`), `--sf-z-index-0` (`0`) e da `--sf-z-index-1` a `--sf-z-index-9` (da `10` a `90` a incrementi di `10`).

I livelli di `z-index` indicano l’ordine relativo. Nel progetto è utile associarli a ruoli espliciti, per esempio `--project-layer-modal: var(--sf-z-index-8)`.

## Usare i token nel progetto

**Scegli un ruolo adatto alla funzione.** Questo riquadro per una nota usa token condivisi per lo sfondo, il testo e il bordo:

```css
.project-note {
  background: var(--sf-surface-container);
  color: var(--sf-on-surface);
  border: var(--sf-px) solid var(--sf-outline-variant);
}
```

La nota funziona in entrambi i temi e su sfondi diversi senza regole aggiuntive.

**Dai ai ruoli del progetto nomi descrittivi e usa i valori del framework:**

```css
:root {
  --project-card-radius: var(--sf-radius--surface);
  --project-card-gap: var(--sf-space-3);
}
```

Il nome specifica lo scopo del valore nell’interfaccia del progetto. Il riferimento al framework lo mantiene coerente anche quando personalizzi il design.

**Usa valori già presenti nelle scale.** Prima di scegliere un colore, cerca un ruolo adatto alla funzione. Per l’opacità, scegli un valore della [scala delle trasparenze](/it/guide/colour/transparency/). Un valore scelto a occhio manca di un nome che ne spieghi lo scopo e non supera i controlli sui token.

**Dove sovrascrivere i valori:**

- Imposta le primitive e i ruoli dimensionali su `:root`.
- Imposta i ruoli di colore sulle classi del tema (vedi [Creare un tema di progetto](/it/guide/colour/themes/#tema-personalizzato-del-progetto)).

Carica il CSS del progetto dopo `core.css` e rispetta l’[ordine dei livelli della cascata](/it/guide/colour/cascade-layers/) per dare precedenza ai tuoi valori. Per decidere quali token modificare, vedi [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design).

## Vedi anche

- [Livelli della cascata CSS](/it/guide/colour/cascade-layers/) spiega in quali livelli sono dichiarati i token.
- [Tutte le variabili](/it/guide/colour/all-tokens/) elenca le variabili di Core con i valori predefiniti.
- [Primitive di colore e tavolozze](/it/guide/colour/palettes/) e [Ruoli di colore](/it/guide/colour/colour-roles/) descrivono il sistema cromatico.
- [Unità di base e scala delle primitive](/it/guide/size-and-type/scales/#unità-di-base-e-scala-delle-primitive) e [Valori proporzionali](/it/guide/size-and-type/scales/#livelli-proporzionali) descrivono la scala dimensionale.
- [Verifiche](/it/guide/colour/themes/#verifiche) presenta i contratti di verifica dei token.
- [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design) spiega quali valori modificare nel progetto.
