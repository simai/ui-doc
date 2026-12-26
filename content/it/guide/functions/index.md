---
title: "Funzioni"
description: "Le funzioni di SIMAI Framework per gli script della pagina: caricamento, lingua, azioni, schermo e preferenze, con un esempio per ogni funzione."
---

# Funzioni

Negli script della pagina puoi usare SIMAI Framework per attendere il caricamento, creare un elemento, mostrare una data nella lingua corrente, copiare testo, inviare notifiche o mantenere la posizione del lettore in un flusso di contenuti. Ogni pagina spiega cosa fa una funzione, come chiamarla, quando è disponibile e offre un esempio interattivo. Per l’elenco completo dei nomi di `window.SF` suddivisi per livello, consulta l’indice delle [API JavaScript](/it/guide/connection/js-api/).

## Caricamento e disponibilità

Attendi il Loader, carica un componente, crea un elemento o scrivi un componente Smart personalizzato.

- [Disponibilità del Loader](/it/guide/functions/loading/ready/) — `SF.ready`
- [Caricamento su richiesta](/it/guide/functions/loading/loader/) — `SF.Loader`
- [Attendere un elemento](/it/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [Creare un elemento](/it/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [Caricare la base dei componenti Smart](/it/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [Creare un componente Smart](/it/guide/functions/loading/smart/) — `SF.smart`
- [API di un set](/it/guide/functions/loading/package/) — `SF.package`

## Testo, lingua e valori

Formatta un valore nella lingua della pagina, recupera i testi di un componente, inserisci HTML esterno o applica una maschera a un campo.

- [Date, numeri e dimensioni](/it/guide/functions/text/format/) — `SF.format`
- [Lingua della pagina](/it/guide/functions/text/language/) — `SF.language`
- [Testi dei componenti](/it/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [HTML da fonti esterne](/it/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [Maschera di input](/it/guide/functions/text/mask/) — `SF.Mask`

## Azioni nella pagina

Copia un testo, comunica l’esito di un’operazione o cambia il tema.

- [Copiare testo](/it/guide/functions/actions/copy-text/) — `SF.copyText`
- [Copiare il codice in linea](/it/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [Notifiche](/it/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [Tema](/it/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## Schermo e scorrimento

Leggi la larghezza della pagina, conserva la posizione in un flusso di contenuti e posiziona un pannello accanto a un elemento di ancoraggio.

- [Breakpoint](/it/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [Posizione di lettura](/it/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [Ancorare un pannello](/it/guide/functions/screen/position/) — `SF.Position`
- [Dispositivo, layout e puntatore](/it/guide/functions/screen/device/) — `SF.device`
- [Pressione prolungata](/it/guide/functions/screen/long-press/) — `SF.longPress`

## Preferenze personali

Memorizza la vista preferita dall’utente e permettigli di scegliere un’icona.

- [Preferenze della vista](/it/guide/functions/person/preferences/) — `SF.Preferences`
- [Selezione delle icone](/it/guide/functions/person/icons/) — `SF.icons`

## Funzioni dei set

Ogni set di componenti (pro, view, chat, mail, editor, effects, chart) espone le proprie funzioni tramite [`SF.package('<set>')`](/it/guide/functions/loading/package/). Le funzioni disponibili sono descritte nella documentazione del set.
