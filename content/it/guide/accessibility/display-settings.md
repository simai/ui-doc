---
title: "Impostazioni di visualizzazione"
description: "Con il pannello sf-display-settings puoi ingrandire il testo fino al 200%, scegliere fra cinque combinazioni di colori e regolare spaziatura, immagini e movimento."
---

# Impostazioni di visualizzazione

Il pannello «Impostazioni di visualizzazione» rende accessibili anche le opzioni che mancano sul dispositivo o che l’utente fatica a trovare. Permette di ingrandire il testo, cambiare i colori, aumentare la spaziatura, mostrare le immagini in scala di grigi o nasconderle e fermare le animazioni. Le preferenze valgono per tutte le pagine del sito e restano nel browser dell’utente. Il pannello non invia dati al server e non scrive cookie.

## Esempio

Usa i pulsanti del pannello per cambiare la dimensione del testo, i colori e la spaziatura dell’intero esempio. Trovi il codice nella scheda JavaScript.

:::example {id="guide/accessibility/display-settings" label="Impostazioni di visualizzazione" preview=sandbox log="sf-display-settings-change" log_open=false}
:::

## Come aggiungere il pannello

Inserisci l’elemento `sf-display-settings`. La modalità predefinita, `layout="disclosure"`, mostra un pulsante nell’intestazione o nel piè di pagina che apre il pannello sotto di sé. Per lasciarlo sempre aperto, per esempio su una pagina dedicata alle impostazioni, usa `layout="panel"`.

```html
<sf-display-settings></sf-display-settings>
<sf-display-settings label="Versione per ipovedenti"></sf-display-settings>
<sf-display-settings layout="panel" show-font show-links></sf-display-settings>
```

L’etichetta predefinita del pulsante è «Impostazioni di visualizzazione». Se il pubblico conosce già una dicitura storica, come «Versione per ipovedenti» su alcuni siti russi, puoi specificarla con `label`. Per offrire la scelta del carattere e la sottolineatura dei link, attiva rispettivamente `show-font` e `show-links`. Questi controlli sono nascosti per impostazione predefinita.

## Controlli del pannello

| Gruppo | Opzioni | Effetto |
|:---|:---|:---|
| Testo | 100%, 125%, 150%, 175%, 200% | Moltiplica la dimensione del testo impostata nel browser. L’opzione 200% consente l’ingrandimento senza scorrimento orizzontale (WCAG 1.4.4 e decreto russo n. 953). |
| Colore | Colori del sito, nero su bianco, bianco su nero, giallo su nero, blu su azzurro, marrone su crema | Le cinque combinazioni di SIMAI Framework offrono un contrasto di almeno 13:1 per il testo e 7:1 per i link. In queste combinazioni i link sono sempre sottolineati. |
| Spaziatura | Normale, ampia | La spaziatura ampia usa i valori WCAG 1.4.12, espressi in multipli del corpo del testo: interlinea 1,5, spazio dopo i paragrafi 2, tra le lettere 0,12 e tra le parole 0,16. |
| Immagini | A colori, in scala di grigi, nascoste | Al posto di un’immagine nascosta compare il testo alternativo dell’attributo `alt`. |
| Movimento | Come sul dispositivo, disattiva | Ferma le animazioni, lo scorrimento automatico e gli effetti anche quando l’utente non ha trovato l’opzione corrispondente sul dispositivo. |
| Vista predefinita | — | Ripristina l’aspetto abituale del sito e cancella le preferenze salvate. |

## Precedenza alle impostazioni del dispositivo

Il pannello rispetta le preferenze già impostate sul dispositivo:

- I livelli di ingrandimento moltiplicano la dimensione del testo scelta nel browser.
- Quando è attivo un tema a contrasto di Windows (`forced-colors`), il gruppo «Colore» è disabilitato e indica che i colori sono definiti dal dispositivo.
- L’opzione «Come sul dispositivo» nella sezione «Movimento» segnala se il dispositivo richiede già di ridurre le animazioni.

## Applicare le preferenze senza il pannello

Core applica le preferenze anche alle pagine prive del pannello. Il sito può inoltre impostare una combinazione di colori tramite un attributo su `<html>` o con l’API [`SF.displaySettings`](/it/guide/functions/person/display-settings/).

## Limiti del pannello

Il pannello lascia la lettura ad alta voce alle tecnologie assistive. Non offre un carattere specifico per la dislessia, un righello di lettura o profili per singole patologie: l’utilità di queste soluzioni non è dimostrata oppure il sistema operativo le gestisce meglio. Per stabilire se il sito è conforme occorre una valutazione separata. Vedi [Standard e dichiarazione di conformità](/it/guide/accessibility/standards/).

## Accessibilità

- Il controllo che apre il pannello è un pulsante HTML con `aria-expanded`. Il tasto Esc chiude il pannello e riporta il focus sul pulsante.
- Il pannello è un gruppo il cui nome è definito da `label`. Ciascuna impostazione raggruppa pulsanti con `aria-pressed`; uno solo risulta premuto.
- I pulsanti «Riduci il testo» e «Ingrandisci il testo» annunciano il nuovo valore senza interrompere la lettura dello screen reader.
