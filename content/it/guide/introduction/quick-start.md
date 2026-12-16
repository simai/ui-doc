---
title: "Guida rapida"
description: "Crea la tua prima pagina senza installare pacchetti, configurare un bundler o scrivere codice lato server."
---

# Guida rapida

Per creare la prima pagina bastano un browser, un editor di testo e un server HTTP locale. La pagina carica i file del framework da una CDN, senza richiedere l’installazione di pacchetti, una fase di compilazione o codice lato server. La pagina deve usare la codifica UTF-8: SIMAI Framework supporta solo questa, mentre altre codifiche (per esempio windows-1251) non sono supportate.

## Creare una pagina con Core

Questo esempio mostra una pagina minima con gli stili di Core, i token, le classi di utilità e un componente basato su classi.

Crea una cartella vuota e salva il file seguente come `index.html`. La CDN distribuisce il framework dal pacchetto npm `@simai-studio/ui`. Tutti e tre gli URL specificano la versione `5.20261213.2224` del pacchetto, corrispondente alla release `ui-87018fb0417e`. Per usare un’altra release, sostituisci la versione in tutti e tre gli URL. Vedi [Come fissare una release](/it/guide/connection/versions/):

```html
<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>La mia prima pagina con SIMAI Framework</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework è pronto</h1>
      <p class="sf-body-medium color-on-surface">
        Gli stili, i token e le classi di utilità funzionano.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">Pulsante con classi CSS</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

Avvia un server locale da questa cartella:

```bash
python3 -m http.server 8080
```

Apri `http://localhost:8080`. Dovresti vedere una scheda con margini interni, colore di sfondo, angoli arrotondati, tipografia del framework e un pulsante.

Le classi dell’esempio illustrano i [livelli del framework](/it/guide/introduction/levels/#i-livelli-del-framework). `p-4`, `radius-2` e `bg-surface-container` sono classi di utilità. `sf-h-2` e `sf-body-medium` appartengono alla tipografia di Core. Il pulsante richiede quattro classi: la radice `sf-button`, l’aspetto (`sf-button--default`; sono disponibili anche `tonal`, `outline` e `ghost`, vedi [Aspetto dei pulsanti](/it/components/actions/buttons/#aspetto)), lo **schema cromatico** (`sf-button--primary`) e la dimensione (`sf-button--size-1`). Inserisci l’etichetta in `<span class="sf-button-text-container">`. Senza una classe per lo schema cromatico, il pulsante non riceve i colori dello schema. La tipografia è già inclusa nel foglio di stile di Core. Il Loader riconosce le classi di utilità e del componente nella pagina e carica automaticamente i moduli necessari.

La riga con `window.sfPath` è facoltativa. Se la ometti, Core ricava la cartella `distr/` dall’URL del proprio script e usa così la stessa versione del pacchetto. Nell’esempio il percorso è esplicito per mostrare da dove vengono caricati i moduli. Vedi [Impostazioni globali](/it/guide/connection/project-setup/#impostazioni-globali).

La pagina carica `core.css` e `core.js` in formato leggibile. Il Loader scarica i moduli delle utilità e dei componenti in formato minificato. Il pacchetto npm contiene solo i moduli minificati, che rimangono tali anche in modalità debug (`?sf-debug`). Per leggere il codice dei moduli, usa una copia locale della distribuzione. Vedi [File minificati](/it/guide/connection/loader/#file-minimizzati). La riga `<link rel="icon" href="data:,">` evita che la richiesta della favicon generi un errore `404` nella console.

L’esempio usa `window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` per mostrare subito la scheda, senza indicatore di caricamento prima dell’evento `sf-loader-ready`. In un progetto puoi omettere questa impostazione: l’indicatore predefinito compare solo se il caricamento dura più di 300 ms. Vedi [Cosa succede all’apertura della pagina](/it/guide/connection/loader/#cosa-succede-all-apertura-della-pagina).

## Verificare il caricamento

Apri gli strumenti per sviluppatori del browser:

- Nella scheda Rete (Network), verifica che non ci siano risposte `404` e che tutti i file del framework provengano da `cdn.jsdelivr.net/npm/@simai-studio/ui@<versione>`.
- Nella console, verifica che non ci siano errori di caricamento o avvisi sull’uso del ramo `main` senza una revisione fissa.
- Digita `window.SF?.Loader`. L’espressione deve restituire l’oggetto Loader anziché `undefined`.

## Prima visita con la CDN

Alla prima apertura il browser scarica molti file di piccole dimensioni dalla CDN e i componenti smart possono impiegare qualche secondo a comparire. Alle visite successive il browser usa i file nella cache e l’attesa è generalmente impercettibile. Per un progetto in produzione, [ospita i file del framework sul tuo server](/it/guide/connection/project-setup/#cdn-o-copia-locale).

## Aggiungere componenti smart

I componenti smart sono inclusi nella stessa distribuzione, nella cartella `distr/smart/`. Il Loader li individua tramite `window.sfPath`. Per aggiungere un pulsante smart alla [pagina con Core](#creare-una-pagina-con-core), inserisci questo elemento:

```html
<sf-button text="Salva" scheme="primary" size="1"></sf-button>
```

Quando incontra `<sf-button>`, il Loader carica il pulsante smart, il componente basato su classi che ne definisce l’aspetto e la [base comune dei componenti smart](/it/guide/connection/loader/#base-condivisa-dei-componenti-smart). La base viene caricata una sola volta per pagina. Se ospiti la distribuzione sul tuo server, consulta l’[ordine di caricamento](/it/guide/connection/project-setup/#ordine-di-caricamento). Per scegliere come distribuire i file, vedi [CDN o copia locale](/it/guide/connection/project-setup/#cdn-o-copia-locale). Per aggiungere un pacchetto, vedi [Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti). Per fissare o cambiare release, vedi [Come fissare una release](/it/guide/connection/versions/) e [Come aggiornare il progetto](/it/guide/connection/updating/#aggiornare-il-progetto).

## Provare senza creare un progetto

In [SIMAI Playground](https://play.simai.io/) puoi aprire un esempio, modificarne le classi e vedere subito il risultato nel browser. Questo passaggio è facoltativo: la pagina appena creata è sufficiente per usare il framework in un progetto.
