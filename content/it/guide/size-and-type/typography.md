---
title: "Tipografia"
description: "Scegli il ruolo del testo nel markup per impostare dimensione, interlinea, famiglia e spessore in modo coerente nell’interfaccia."
---

# Tipografia

SIMAI Framework usa ruoli tipografici. Indica nel markup la funzione del testo: il ruolo stabilisce la dimensione, l’interlinea e lo stile. Modificando una variabile condivisa aggiorni la tipografia di tutta l’interfaccia.

## Scegliere un ruolo tipografico

Scegli il ruolo in base alla **funzione del testo**: titolo, paragrafo o etichetta. Il ruolo imposta dimensione, interlinea, famiglia e stile alle diverse larghezze del viewport. Per modificare il carattere o la dimensione ovunque compaia quel ruolo, aggiorna le sue variabili.

I ruoli sono organizzati in quattro famiglie:

| Ruolo | Funzione | Dimensioni o livelli | Classe | Livelli della scala |
|:---|:---|:---|:---|:---|
| Etichetta | Etichette di controlli, annotazioni e testo di supporto | small, medium, large | da `.sf-label-small` a `.sf-label-large` | 1/4, 1/3, 1/2 ([fissi a ogni larghezza del viewport](#differenze-tra-etichette-e-corpo-del-testo)) |
| Corpo | Paragrafi | small, medium, large | da `.sf-body-small` a `.sf-body-large` | 1/2, 1, 2 |
| Titolo | Titoli del documento | 1–6 | da `.sf-h-1` a `.sf-h-6` e da `h1` a `h6` | 6, 5, 3, 2, 1, 1 ([Scala dei titoli](#scala-dei-titoli)) |
| Display | Testi brevi e numeri in evidenza | 1–6 | da `.sf-display-1` a `.sf-display-6` | 12, 11, 10, 9, 8, 7 |

Per distinguersi dai livelli dei titoli, le dimensioni di etichette e corpo del testo hanno un nome. I titoli sono ordinati per importanza decrescente: `h1` è il più grande e usa il livello `6`.

## Scala dei titoli

Un titolo di livello inferiore non è mai più grande di un titolo di livello superiore. I primi due livelli spiccano per dimensione, poi gli intervalli si riducono. `h5` e `h6` hanno la stessa dimensione del corpo del testo, ma uno spessore diverso.

| Livello | Livello della scala | Dimensione / interlinea su desktop | Dimensione / interlinea su mobile |
|:---|:---|---:|---:|
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

I titoli usano l’interlinea della famiglia `title`. Su mobile, `h3` usa il livello 3 per la dimensione del carattere e il livello 4 per l’interlinea (vedi [Interlinea](#interlinea)). I margini sopra e sotto i titoli sono indipendenti dal livello e usano `--sf-heading--space-top` e `--sf-heading--space-bottom`. Vedi [Testo predefinito](/it/guide/size-and-type/default-text/).

:::example {id="guide/fundamentals/heading-ladder" label="Livelli dei titoli da h1 a h6"}
:::

Scegli il livello del titolo HTML secondo la struttura del documento. Puoi cambiarne la dimensione visiva con una [classe di dimensione del titolo](/it/utilities/typography/title-size/).

Questo esempio usa tre ruoli:

```html
<h2 class="sf-h-2">Titolo della sezione</h2>
<p class="sf-body-medium">Testo principale dell’interfaccia.</p>
<span class="sf-label-small">Etichetta di supporto</span>
```

Per un controllo più fine usa le classi numeriche da `.sf-text-1/4` a `.sf-text-12` o le [utilità `text-N`](/it/guide/utilities/values/#scala-dell-interfaccia-0-1-4-1-3-1-2-da-1-a-8). Ciascuna imposta dimensione e interlinea per un livello.

## Scala delle dimensioni del carattere

La scala responsive del testo va da `1/4` a `12`. Su desktop è suddivisa in tre intervalli:

| Intervallo | Livelli | Incremento | Valori su desktop (px) |
|:---|:---|---:|:---|
| Piccolo | `1/4`–`1/2` | 2 px | 10, 12, 14 |
| Normale | `1`–`6` | 4 px | 16, 20 … 36 |
| Grande | `7`–`12` | 8 px | 40, 48 … 80 |

Su mobile l’incremento degli intervalli normale e grande è la metà di quello desktop. La differenza è maggiore nei corpi grandi: il livello `12` misura 48 px su mobile e 80 px su desktop. I livelli piccoli su mobile sono 10, 12 e 12 px.

Il [riferimento delle dimensioni verticali](/it/guide/size-and-type/vertical-sizing/) elenca dimensione del carattere e interlinea per tutti i livelli in entrambe le modalità.

Il livello di testo minimo supportato è `1/4`. Le variabili obsolete `--sf-text--size-1/5`, `1/6` e `1/7` non hanno un’interlinea o un ruolo corrispondente. Evitale nel nuovo codice. La data di rimozione è in [Nomi delle variabili obsolete](/it/guide/connection/updating/#nomi-precedenti-delle-variabili).

Nessun ruolo tipografico usa 13 px. Il valore esiste nella scala delle primitive come `b3`.

## Interlinea

Il testo usa due famiglie di interlinee:

- Il **corpo del testo** usa `--sf-text--height-*`, circa 1,5 volte la dimensione del carattere.
- I **titoli** usano `--sf-title--height-*`, circa 1,2 volte la dimensione del carattere.

Arrotonda il risultato **per difetto** a un multiplo di 4 px, o di 8 px da 80 px in su. Fanno eccezione tre interlinee dei titoli: 18 px per `--sf-title--height-1` su desktop e `--sf-title--height-2` sui telefoni e 26 px per `--sf-title--height-5` sui telefoni. Al livello desktop `6`, ad esempio, il carattere misura 36 px. L’interlinea del corpo passa da 36 × 1,5 = 54 a 52 px. Quella dei titoli passa da 36 × 1,2 = 43,2 a 40 px. Lo spazio aggiuntivo aiuta a seguire il paragrafo, mentre l’interlinea più stretta tiene unite le righe di un titolo.

Titoli e testo in evidenza usano la famiglia `title`. Etichette e paragrafi usano `text`. Una classe numerica `text-N` usa normalmente l’interlinea del corpo. Aggiungi `.heading` per usare quella dei titoli mantenendo la dimensione del carattere:

```html
<div class="text-6 heading">Testo grande su due righe</div>
```

Le [utilità per l’interlinea](/it/utilities/typography/line-height/) offrono anche valori senza unità: `line-none` (1), `line-tight` (1,25), `line-snug` (1,375), `line-normal` (1,5), `line-relaxed` (1,625) e `line-loose` (2).

## Differenze tra etichette e corpo del testo

Alcune dimensioni di etichette e corpo coincidono. Scegli in base al comportamento:

| Comportamento | `body` | `label` |
|:---|:---|:---|
| Cresce sugli schermi ampi | Sì | No |
| Include il margine inferiore del paragrafo | Sì | No |

I paragrafi crescono con l’area di lettura e includono uno spazio prima del paragrafo successivo. L’etichetta rimane abbinata al proprio controllo. In entrambe le modalità `small` misura 10/12 px, `medium` 12/16 px e `large` 14/20 px (dimensione/interlinea). Per confronto, `.sf-body-small` misura 12/16 px sui piccoli schermi e 14/20 px su quelli ampi.

- Usa un ruolo del corpo per il testo che deve crescere con il viewport.

## Famiglie di caratteri e spessori

Imposta i caratteri di corpo, titoli e testo in evidenza con `--sf-text--family`, `--sf-heading--family` e `--sf-display--family`. Tutti e tre usano per impostazione predefinita **Inter Variable** con la stessa sequenza di caratteri di riserva:

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

Il framework include i file dei caratteri e il browser li carica direttamente dalla distribuzione. Sono suddivisi per scrittura con `unicode-range`: vengono scaricati solo i sottoinsiemi necessari per i caratteri della pagina.

Prima che Inter venga caricato, il browser usa `Inter Fallback`, una variante locale di Arial con metriche adattate. Per gli spessori da 100 a 549 usa Arial normale, da 550 a 1000 Arial Bold, mantenendo il risalto del testo. Inter usa `font-display: optional`. Alla prima visita la pagina può mantenere il carattere di riserva evitando spostamenti se Inter arriva in ritardo. Nelle visite successive può usare subito la copia in cache. Il progetto non deve riservare altezza o precaricare il carattere.

Usa questi token per lo spessore:

| Token | Spessore | Token | Spessore |
|:---|---:|:---|---:|
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 | | |

Le utilità e gli elementi di base offrono anche nomi abbreviati: `--sf-font-weight-light` (300), `--sf-font-weight-regular` (400), `--sf-font-weight-medium` (500) e `--sf-font-weight-bold` (700). Gli spessori predefiniti sono 400 per il corpo, 700 per i titoli e 300 per il testo in evidenza. I componenti usano 400 e 500 per etichette, pulsanti e campi, e 600 o 700 per gli elementi selezionati. I titoli grandi `sf-display-*` usano 300. Fornisci gli spessori 300, 400, 500, 600 e 700 oppure un asse di spessore variabile. Se manca uno spessore, il browser lo simula a partire dalla variante più vicina, cambiandone l’aspetto. Le sequenze di caratteri di sistema sono disponibili come `--sf-mono`, `--sf-sans` e `--sf-serif`. Per il codice si usa `--sf-mono`.

Inter comprende il latino e le sue estensioni, il cirillico, il greco e il vietnamita. Per l’arabo, l’ebraico e le scritture asiatiche non coperte, il browser sceglie un carattere di sistema. Se serve un carattere specifico per queste scritture, forniscilo nel progetto.

Campi, pulsanti, elenchi e altri componenti, anche smart, leggono `--sf-text--family`. Cambiando questa variabile aggiorni anche i controlli.

Per cambiare carattere in tutto il progetto, ridefinisci le variabili di famiglia e spessore. Ruoli, adattamento al viewport e spaziatura restano invariati. Questo esempio carica il carattere del progetto e lo applica alle tre famiglie:

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

Le dichiarazioni `@font-face` di Inter rimangono in `core.css`. Il browser scarica il file solo quando serve per il testo della pagina. Se nessuna famiglia seleziona Inter, i suoi file non vengono scaricati.

Per mantenere Inter aggiungendo una scrittura non coperta, inserisci subito dopo Inter un carattere per quella scrittura. Il browser sceglie il carattere per ciascun simbolo. In questo esempio latino e cirillico continuano a usare Inter, mentre l’arabo usa il secondo carattere:

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

Vedi [Testo predefinito](/it/guide/size-and-type/default-text/) per le variabili lette dal testo senza classi e gli stili predefiniti di paragrafi, elenchi e titoli.

## Lunghezza della riga

La scala delle larghezze di lettura usa un numero approssimativo di caratteri: `--sf-measure-20`, `-28`, `-36`, `-44`, `-52`, `-64`, `-80` e `-96`. La larghezza nominale di un carattere (`--sf-measure--char`) equivale a metà del corpo del testo. Ogni livello comprende N unità di questa larghezza. Con un carattere di 16 px le larghezze sono 160, 224, 288, 352, 416, 512, 640 e 768 px. Si adattano al testo in aree compatte, sui telefoni e quando cambia la dimensione dei caratteri del browser, mantenendo pressoché stabile il numero di caratteri.

| Livello | Uso |
|:---|:---|
| `--sf-measure-20` | Menu più stretto o valore breve, come data, numero o codice |
| `--sf-measure-28` | Valore di media lunghezza, come nome o numero di telefono |
| `--sf-measure-36` | Menu più largo |
| `--sf-measure-44` | Elenco a discesa, pannello, modulo, suggerimento, testo di aiuto, etichetta, pannello di dimensione `1/2` o valore lungo come un percorso, un’email o un indirizzo |
| `--sf-measure-52` | Modulo popup ampio, finestra di conferma, area delle notifiche o pannello di dimensione `1` |
| `--sf-measure-64` | Pannello di dimensione `2` o messaggio di benvenuto della chat |
| `--sf-measure-80` | Finestra con modulo o colonna di lettura |
| `--sf-measure-96` | Finestra o colonna di lettura ampia |

Limita la larghezza della colonna con `measure-narrow`, `measure` o `measure-wide` (52, 80 o 96 caratteri). Vedi [Lunghezza della riga](/it/utilities/typography/text-max-width/). Per qualsiasi livello usa [`w-measure-*` o `max-w-measure-*`](/it/utilities/sizes/width/). La larghezza dei campi dipende dai valori previsti: `short` corrisponde a 20 caratteri, `medium` a 28 e `long` a 44. Vedi [Larghezze dei campi di testo](/it/components/forms/inputs/#larghezza).

## Link

I link di testo senza classi usano `--sf-link`. Gli stati al passaggio del puntatore, attivo e visitato usano `--sf-link-hover`, `--sf-link-active` e `--sf-link-visited`. Vedi [Ruoli di colore di servizio](/it/guide/colour/colour-roles/#ruoli-di-colore-di-servizio). La sottolineatura ha uno scostamento di `--sf-a3`. I link conservano il [contorno di focus](/it/guide/size-and-type/focus/) per la navigazione da tastiera.

## Nomi delle variabili

I nomi della scala di base del testo usano due trattini: `--sf-text--size-*`, `--sf-text--height-*` e `--sf-title--height-*`. Usa queste forme nel tuo codice.

## Vedi anche

- [Ruoli di colore di servizio](/it/guide/colour/colour-roles/#ruoli-di-colore-di-servizio) per i colori di link e focus.
- [Flusso del testo](/it/guide/size-and-type/spacing/#flusso-del-testo) per la spaziatura del testo continuo.
- [Scala dell’interfaccia](/it/guide/utilities/values/#scala-dell-interfaccia-0-1-4-1-3-1-2-da-1-a-8) per le utilità `text-N`.
- [Testo predefinito](/it/guide/size-and-type/default-text/) per gli stili di Core applicati al testo senza classi.
- [Riferimento delle dimensioni verticali](/it/guide/size-and-type/vertical-sizing/) per dimensione del carattere e interlinea a ogni livello.
