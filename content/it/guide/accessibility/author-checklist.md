---
title: "Lista di controllo per gli autori"
description: "Cosa verificare prima della pubblicazione del sito: titoli, testi alternativi, lingua, colori, moduli, layout con lo zoom e navigazione da tastiera."
---

# Lista di controllo per gli autori

SIMAI Framework gestisce i componenti. Questa lista riguarda le scelte di chi realizza il sito. Esegui le verifiche sulle pagine finite, con contenuti reali.

## Struttura e testo

- La pagina ha un solo titolo `h1`. Gli altri titoli seguono l’ordine gerarchico senza saltare livelli.
- L’elemento `<html>` ha un attributo `lang`. I passaggi in altre lingue hanno il proprio `lang`.
- La pagina include un’area principale `<main>`, così Core può aggiungere il link «Vai al contenuto».
- Il testo di ogni link ne indica la destinazione. Evita diciture generiche come «qui» e «scopri di più».
- Ogni pulsante costituito da una sola icona ha un attributo `aria-label`.

## Immagini e contenuti multimediali

- Le immagini informative hanno un attributo `alt` che ne comunica il significato. Le immagini decorative hanno un attributo vuoto `alt=""`.
- I video hanno sottotitoli e gli audio hanno una trascrizione.
- Ogni elemento che si muove automaticamente per più di cinque secondi dispone di un pulsante «Pausa».

## Colore

- In entrambi i temi, i colori personalizzati garantiscono un contrasto di almeno 4,5:1 per il testo normale e di almeno 3:1 per il testo grande e i contorni dei controlli.
- Ogni informazione veicolata dal colore è disponibile anche in un’altra forma. Gli stati hanno un’etichetta e gli errori un messaggio.

## Moduli

- Ogni campo ha un’etichetta visibile, anche se contiene già un suggerimento.
- Accanto al campo, il messaggio di errore descrive il problema e indica come correggerlo.
- I campi obbligatori sono riconoscibili anche senza l’asterisco colorato.

## Ingrandimento e schermi stretti

- Con il testo al 200% e una larghezza di 320 px, la pagina si legge senza scorrimento orizzontale.
- Con lo zoom, le colonne **vanno a capo**. Una colonna a larghezza fissa può comprimere il testo accanto fino a lasciare una sola lettera per riga: il problema può passare inosservato perché non compare una barra di scorrimento.
- Con la spaziatura aumentata, il testo rimane interamente visibile e senza sovrapposizioni. Prova un’interlinea di 1,5 volte la dimensione del carattere, uno spazio tra paragrafi di 2 volte, tra lettere di 0,12 volte e tra parole di 0,16 volte.

## Tastiera

- Tutte le azioni disponibili con il mouse sono accessibili dalla tastiera. L’ordine di navigazione con Tab segue l’ordine di lettura.
- Il focus rimane visibile anche in presenza di un’intestazione fissa.
- Quando si chiude una finestra di dialogo, il focus torna al controllo che l’ha aperta.

## Verifica

- Completa le attività principali usando soltanto la tastiera.
- Ascolta la pagina con un lettore di schermo come VoiceOver o NVDA.
- Nelle [impostazioni di visualizzazione](/it/guide/accessibility/display-settings/), porta il testo al 200%, scegli la combinazione giallo su nero e aumenta la spaziatura. Poi ripercorri le pagine.
