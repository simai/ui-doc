---
title: "Principi di qualità"
description: "Regole comuni per utility, componenti di base, componenti smart e layout del framework."
---

# Principi di qualità

I principi di qualità si applicano a utility, componenti di base, componenti smart e layout. Integrano gli [standard](/it/guide/standards/map/) che disciplinano i componenti compositi e il ciclo di vita delle modifiche. Le verifiche del framework ne controllano il rispetto.

## Ogni regola ha una verifica

A ogni regola del framework corrisponde una verifica. Altrimenti anche una piccola modifica può violare la regola senza essere rilevata.

In pratica:

- Introduci ogni nuova regola insieme al relativo test.
- Se un difetto supera la suite, aggiungi una regola e una verifica che lo rilevi.

## Misurare la geometria del risultato visibile

Lo standard di geometria previene le differenze di dimensione e allineamento. Le parti seguono una scala comune, la spaziatura verticale tiene conto del bordo e le parti correlate condividono gli stessi assi. Per le formule consulta [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/), [Spaziatura interna del controllo e assi comuni](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli) e [Geometria: standard e verifica](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche).

Regole per le verifiche geometriche:

- **Il test di contratto verifica il meccanismo; la misurazione nel browser verifica il risultato.** Il test accerta la presenza della regola CSS. Il browser misura ciò che l’utente vede.
- Misura tutte le varianti, dimensioni e configurazioni grafiche alle larghezze desktop e mobile, con tolleranza zero.
- Prima di chiudere la modifica, confronta le dimensioni del componente con la scala e verifica l’allineamento delle parti correlate.

## Accessibilità

- L’anello di focus è una linea continua di 2 px a 1 px dall’elemento. Le misure in pixel restano indipendenti dal corpo radice e mantengono il focus visibile anche su un controllo con riempimento dello stesso colore ([Focus](/it/guide/size-and-type/focus/)).
- A riposo il bordo del controllo ha un contrasto di almeno 3:1 con la superficie, secondo WCAG 1.4.11. Il passaggio del puntatore e il focus aumentano il contrasto.
- Ogni componente ha un nome accessibile. I widget indicano i tasti supportati. Una finestra di dialogo mantiene il focus al suo interno e lo ripristina alla chiusura.

Il contrasto viene calcolato dalle primitive dei token e misurato nel browser in entrambi i temi. Le verifiche ricavano i valori attesi dai token per evitare che un numero obsoleto provochi un errore anche quando il risultato è corretto.

## Usare i token

Colori, dimensioni, spaziature e ombre derivano dai token.

- Evita valori autonomi nel componente: non seguirebbero il cambio di tema o di livello.
- La verifica `declared-tokens` rifiuta i riferimenti a token privi di dichiarazione.
- Prima di considerare inutilizzato un token, controlla i fogli di stile compilati. Le utility generate possono leggere nomi assenti dai singoli file sorgente.

Per i dettagli consulta [Token di design](/it/guide/colour/design-tokens/) e [Contrasto](/it/guide/colour/contrast/).

## Lati logici e direzione di scrittura

- Esprimi i lati con `start`/`end` e `inline`/`block`.
- Usa lo stesso markup per le due direzioni di scrittura senza duplicare il contenuto per RTL.
- Lascia a CSS e DOM la gestione della direzione, mantenendo l’ordine dei dati.
- Nei parametri dei componenti usa `icon-start` e `icon-end`.

Vedi [Direzione del testo](/it/guide/size-and-type/directions/).

## Lingua dell’interfaccia

I testi propri dei componenti (nomi accessibili, etichette predefinite, suggerimenti e messaggi) usano l’inglese come lingua predefinita e il russo su una pagina russa. Un’unica funzione condivisa determina la lingua. Il testo fornito dall’applicazione viene mostrato così com’è. Per i dettagli consulta [Lingua dell’interfaccia](/it/guide/size-and-type/language/).

## Registrare la decisione insieme alla misurazione

Una volta risolta una questione visiva, registra la decisione, le misure prima e dopo la modifica e la verifica che le controlla. La registrazione evita di riaprire problemi già risolti o di adottare come riferimento un valore errato per mancanza di contesto.

## Vedi anche

- [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/) e [Geometria: standard e verifica](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche) — scala dimensionale e standard di geometria.
- [Focus](/it/guide/size-and-type/focus/) e [Lingua dell’interfaccia](/it/guide/size-and-type/language/) — focus, direzione di scrittura e lingua.
- [Token di design](/it/guide/colour/design-tokens/) e [Contrasto](/it/guide/colour/contrast/) — token e contrasto.
- [Come viene verificato il framework](/it/guide/standards/framework-checks/) — controlli che applicano questi principi.
