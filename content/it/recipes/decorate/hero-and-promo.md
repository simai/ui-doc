---
title: "Sezione introduttiva e banner promozionale"
description: "Introduci un sito web e la sua azione principale nell’eroe, mostra un banner promozionale all’interno di una pagina e tieni leggibili le didascalie delle foto."
---

# Sezione introduttiva e banner promozionale

La prima schermata presenta il sito e invita all’azione principale. Usa un titolo grande, un solo messaggio, due pulsanti e un motivo grafico discreto. All’interno della pagina basta un banner con una proposta. Riserva questa impostazione ai siti ed evitala nei moduli e nel pannello di amministrazione.

## Esempio

La prima schermata di simai.io contiene un banner sotto i pulsanti. Attiva «Stile essenziale»: scompaiono il motivo a punti e il gradiente delle parole, mentre il titolo e i pulsanti rimangono al loro posto. Chiudi il banner con la crocetta.

:::example {id="recipes/hero-and-promo/overview" label="Pagina iniziale di simai.io" preview=sandbox log_console=true log_open=false}
:::

## Quando usarla

| Situazione | Soluzione |
|:---|:---|
| Home o pagina di presentazione di un prodotto | Sezione introduttiva con titolo `.title-9` |
| Accesso, registrazione o pagina interna | Sezione più bassa con titolo `.title-7` |
| Una proposta all’interno della pagina o del pannello amministrativo | Banner con fondo colorato, icona, testo, azione e pulsante di chiusura |
| Testo associato a una foto | Metti la didascalia sotto la foto. Se il testo deve sovrapporsi all’immagine, usa una sfumatura in basso o una fascia. |
| Schermate amministrative, tabelle e moduli | Per i messaggi informativi usa un [avviso](/it/smart/feedback/alert/) con `status="info"`. |

## Varianti

### Accesso e pagine interne

Riduci l’altezza della sezione e usa un titolo due livelli più piccolo, `.title-7`.

:::example {id="recipes/hero-and-promo/variants" label="Accesso a Larena" preview=sandbox}
:::

### Testo su un’immagine

Di norma la didascalia sta sotto la foto. Se deve comparire sulla foto, aggiungi una sfumatura scura in basso. Per una didascalia lunga sopra un’immagine ricca di dettagli usa una fascia.

:::example {id="recipes/hero-and-promo/variants-2" label="Didascalie sotto la foto e sulla foto" preview=sandbox}
:::

## Stati

:::example {id="recipes/hero-and-promo/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Riduci la larghezza del primo esempio. Il titolo `.title-9` passa automaticamente al livello previsto per il telefono e i pulsanti si dispongono in colonna a larghezza piena. Nel banner l’azione scende sotto il testo e la crocetta resta nell’angolo.

## Densità

Sul sito la sezione introduttiva usa la densità standard. Il banner promozionale può comparire anche nel pannello amministrativo compatto di Larena. Qui il pulsante dell’azione e quello di chiusura scendono di un livello e anche il testo si riduce.

:::example {id="recipes/hero-and-promo/density" label="Densità standard e compatta" preview=sandbox}
:::

## Testi dell’interfaccia

- Sopra il titolo scrivi il nome del prodotto o della sezione, ad esempio «SIMAI Framework 5» o «Larena».
- Esprimi un solo vantaggio nel titolo, ad esempio «Una base comune per siti e pannelli di amministrazione». Applica il gradiente a una, due o tre parole.
- Sotto il titolo basta una frase che approfondisca l’idea.
- Nomina l’azione o la destinazione sui pulsanti, ad esempio «Inizia» e «Documentazione».
- Nel banner inserisci una proposta e una sola azione, ad esempio «Collega il tuo dominio» e «Collega». Assegna alla crocetta il nome «Nascondi offerta».

## Componenti

| Parte | Implementazione | Impostazioni |
|:---|:---|:---|
| Motivo a punti | Foglio di stile della pagina | Distanzia i punti di `--sf-space-1`. Usa il colore primario con opacità di livello 24 (32 nel tema scuro). Sfuma i punti verso il centro e sotto il testo. |
| Testo sopra il titolo | Testo | Corpo piccolo, colore primario e peso medio |
| Titolo | `h1` con [utilità per la dimensione del testo](/it/utilities/) | `.title-9` sulla home e sulle pagine di presentazione, `.title-7` nelle pagine di accesso e interne. Il livello si adatta al telefono. Usa `text-wrap: balance`. |
| Gradiente sulle parole | Stile della pagina | Dal primario al viola, tono 50 oppure 80 nel tema scuro. Applicalo solo con `data-sf-style="expressive"`. |
| Stile della sezione | `data-sf-style` sulla sezione | `expressive` abilita punti e gradiente; `strict` li omette, come nel pannello amministrativo. |
| Pulsanti | [Pulsante](/it/smart/actions/buttons/) | Pulsante principale pieno e secondario con `appearance="outline"`, separati da 8 px |
| Banner promozionale | Superficie `primary-container`, [pulsante](/it/smart/actions/buttons/) e [pulsante di chiusura](/it/smart/actions/close/) | Un solo messaggio e una sola azione. La crocetta nasconde il banner. |
| Testo sulla foto | [Utilità per la sfumatura](/it/utilities/background/gradient/) | `gradient-scrim` per una sfumatura morbida in basso o `gradient-scrim gradient-scrim-plate` per una fascia. Imposta il bianco per il testo. |

## Accessibilità

Percorso da tastiera:

1. Usa l’`h1` della pagina per il titolo principale, raggiungibile con i comandi del lettore di schermo per i titoli. Nascondi il motivo decorativo con `aria-hidden`.
2. Tab passa a «Inizia», «Documentazione», «Collega» e alla crocetta del banner.
3. Quando il banner si chiude, riporta il focus sul titolo.

| Elemento | Annuncio del lettore di schermo | Origine |
|:---|:---|:---|
| Titolo | «Una base comune per siti e pannelli di amministrazione, intestazione di livello 1» | `h1`. Il gradiente lascia intatto il testo. |
| Banner | Regione «Offerta» | `aria-label` su `aside` |
| Pulsante di chiusura | «Nascondi offerta» | `aria-label` |
| Foto | «Abetaia ai piedi delle colline» | `role="img"` e `aria-label` |

## Indicazioni pratiche

:::example {id="recipes/hero-and-promo/do-dont" label="Soluzioni consigliate ed errori frequenti" preview=sandbox}
:::

- **Un solo banner promozionale per pagina.** Più banner di seguito sembrano pubblicità e rischiano di essere ignorati tutti.
- **Metti la didascalia sotto la foto.** Sovrapponi il testo soltanto se necessario, con una sfumatura che ne garantisca la leggibilità.
- **Mantieni essenziale il pannello amministrativo.** Riserva punti e gradienti ai siti e usa nel pannello lo stile sobrio dei componenti.

## Blocco per l’IA

```html
<!-- Ricetta «Sezione introduttiva e banner promozionale» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Usa un h1 nella sezione introduttiva. Imposta class="title-9" sulla home e sulle pagine di destinazione, class="title-7" nelle pagine di accesso, registrazione e interne. Applica text-wrap: balance.
2. Metti il nome del prodotto sopra il titolo e una sola frase sotto. Usa un sf-button pieno e uno con appearance="outline", con gap-1/3. Sul telefono impilali a larghezza piena.
3. Imposta data-sf-style="expressive" oppure "strict" sulla sezione. Solo expressive usa il motivo a punti e un gradiente su una, due o tre parole. Usa --sf-space-1, la scala delle opacità e i toni della tavolozza. Nascondi il motivo alle tecnologie assistive con aria-hidden. Nei pannelli amministrativi ometti le decorazioni.
4. Inserisci al massimo un banner in un aside con aria-label="Offerta", bg-primary-container e color-on-primary-container. Aggiungi un’icona, il testo, un sf-button size="1/2" e un sf-button-close con aria-label="Nascondi offerta". Dopo la chiusura porta il focus sul titolo.
5. Posiziona la didascalia sotto la foto. Per scrivere sulla foto usa class="gradient-scrim" per una sfumatura in basso o "gradient-scrim gradient-scrim-plate" per una fascia. Usa testo bianco.
6. Negli esempi usa illustrazioni piatte. Durante il caricamento delle immagini riserva un’area surface-container con rapporto 16:9. -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">Siti e interfacce di amministrazione <span class="hero-accent">su una fondazione</span></h1>
    <p class="hero-lead">Componenti, temi e ricette per siti, portali e documentazione di Larena.</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="Inizia" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="Documentazione" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="Offerta">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">Collega il tuo dominio</p><p class="m-0 text-1/2">Incluso nel piano Business.</p></div>
  <sf-button size="1/2" text="Collega" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="Nascondi offerta"></sf-button-close>
</aside>
```

## Dove si usa

| Prodotto | Schermata |
|:---|:---|
| simai.io | Home page e pagine prodotto |
| Siti web Larena | Home, pagine di presentazione e accesso |
| Interfaccia di amministrazione Larena | Banner promozionale “Collega il tuo dominio” |

## Note di implementazione

Definisci il motivo a punti nel foglio di stile della pagina con i valori del sistema, come nell’esempio.

## Vedi anche

- [Pulsante](/it/smart/actions/buttons/) — Azioni primarie e secondarie
- [Avviso](/it/smart/feedback/alert/) — messaggi informativi nelle interfacce di amministrazione
- [Scheda](/it/components/content/card/) — Altre offerte nella sezione
