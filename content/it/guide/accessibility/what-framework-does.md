---
title: "Cosa offre SIMAI Framework"
description: "Focus, tastiera, ruoli, ridimensionamento del testo, movimento, contrasto e lingua: le funzionalità integrate in SIMAI Framework."
---

# Cosa offre SIMAI Framework

Le funzionalità elencate di seguito sono disponibili senza configurazione. Il framework le verifica a ogni rilascio per evitare regressioni.

| Funzionalità | Come funziona |
|:---|:---|
| Ridimensionamento del testo | Testo ed elementi sono dimensionati in `rem`. Le impostazioni dei caratteri del browser e lo zoom della pagina ridimensionano il sito senza tagliare i contenuti. |
| Focus visibile | Ogni elemento raggiungibile con Tab ha un contorno `:focus-visible` del colore `--sf-focus` in entrambi i temi. |
| Tastiera | I componenti smart supportano Tab, Invio, barra spaziatrice, Esc e, all’interno di liste e menu, i tasti freccia. La pagina [Componenti](/it/guide/accessibility/components/) elenca i tasti per ciascun componente. |
| Ruoli e nomi | Il componente imposta il proprio ruolo, nome e stato (`aria-expanded`, `aria-pressed`, `aria-current`) e annuncia le variazioni tramite un’area con `role="status"`. |
| Temi di sistema a contrasto elevato | Con `forced-colors: active` (temi a contrasto di Windows), i componenti mantengono forma, bordi e indicatore di focus usando i colori di sistema. |
| Movimento ridotto | La preferenza `prefers-reduced-motion` e l’opzione per fermare il movimento eliminano animazioni, scorrimento automatico ed effetti. |
| Contrasto maggiore | Con `prefers-contrast: more`, i bordi attenuati e il testo secondario assumono il colore pieno del testo. |
| Trasparenza ridotta | Con `prefers-reduced-transparency`, gli effetti vetro e sfocatura lasciano il posto a sfondi opachi. |
| Tema scuro | Le coppie di colori `light-dark()` seguono il tema di sistema o la scelta della persona. Il contrasto si mantiene in entrambe le modalità. |
| Lingua | Le etichette dei componenti seguono l’attributo `lang` più vicino. Il registro comprende undici lingue e permette di aggiungere traduzioni personalizzate. |
| Scrittura da destra a sinistra | Proprietà logiche definiscono lati e spaziature, così il layout si specchia quando si imposta `dir="rtl"`. |
| Link «Vai al contenuto» | Core inserisce il link all’inizio di `<body>` se la pagina contiene un’area principale e non offre già un collegamento equivalente. |
| Impostazioni di visualizzazione | `SF.displaySettings` e il pannello [Impostazioni di visualizzazione](/it/guide/accessibility/display-settings/) regolano la dimensione del testo fino al 200%, cinque combinazioni di colori, la spaziatura, le immagini e il movimento. Le preferenze vengono memorizzate solo nel browser dell’utente. |

## Compiti di chi realizza il sito

Il significato dei contenuti dipende da chi li scrive. Chi realizza le pagine cura la gerarchia dei titoli, i testi alternativi delle immagini, i link e i messaggi di errore, il contrasto dei colori personalizzati e la disposizione delle colonne con lo zoom. Per verificare il risultato, usa la [lista di controllo per gli autori](/it/guide/accessibility/author-checklist/).

## Vedi anche

- [Superfici e accessibilità](/it/guide/components/surfaces-and-accessibility/) — ruolo dei bordi, altezza dei componenti e colori delle icone.
- [Contrasto](/it/guide/colour/contrast/) — rapporti minimi di contrasto per testo e bordi.
