---
title: "Come verificare l’uso del framework nel progetto"
description: "Verifiche di un progetto SIMAI Framework sulla versione fissata, sull’uso dei componenti e sul risultato pubblicato."
---

# Come verificare l’uso del framework nel progetto

Un progetto che usa SIMAI Framework può riutilizzare le [verifiche del framework](/it/guide/standards/framework-checks/). Deve poi accertare tre aspetti specifici del progetto: l’uso della versione fissata, l’integrazione corretta e la corrispondenza del sito pubblicato a quella versione.

Il framework non distribuisce un programma generico per tutti questi controlli. Ogni progetto implementa nel proprio repository le verifiche sulla versione fissata e sul sito pubblicato seguendo le regole qui sotto. Lo strumento `sf-upgrade` va eseguito dai sorgenti del framework alla revisione della versione di destinazione ([Strumento `sf-upgrade`](/it/guide/connection/updating/#strumento-sf-upgrade)).

## Fissare la versione

Il progetto registra nel proprio lock file revisioni esatte e hash dei file della versione del framework e, se presente, la ricevuta del pacchetto di prodotto. Il controllo del progetto rifiuta:

- Una versione fissata meno recente dei file presenti nella distribuzione.
- Un pacchetto di prodotto la cui ricevuta dichiara una versione del framework diversa da quella fissata accanto al pacchetto.

## Verificare ciò che riceve il browser

I file del repository e i test locali riusciti non garantiscono che il browser riceva la stessa versione. Controlla direttamente il sito pubblicato.

- Includi l’identificatore della versione nel percorso dei file oppure nelle chiavi di cache `cacheVersion` e `pluginListVersion` ([Collegamento al progetto](/it/guide/connection/project-setup/)). Una nuova pubblicazione cambia così tutti gli indirizzi e impedisce al browser di usare la vecchia copia.
- Il controllo richiede ogni pagina via HTTP, legge l’indirizzo della distribuzione referenziata e calcola l’hash dei file effettivamente serviti.
- Esegui questa verifica sul sito pubblicato.

## Utilizzo nelle pagine

Per ogni pagina modificata verifica che:

- `SF.deprecations.list()` sia vuoto, ossia che i componenti non abbiano letto vecchi nomi tramite alias. Per i limiti del controllo, vedi [Individuare gli elementi deprecati nella pagina](/it/guide/connection/change-lifecycle/#nomi-deprecati-nella-pagina-in-esecuzione).
- `node scripts/sf-upgrade.mjs <progetto>`, eseguito dai sorgenti del framework, non segnali corrispondenze.
- La console sia priva di errori di caricamento e tutti i componenti siano definiti.
- Tastiera e focus funzionino, entrambi i temi siano leggibili e le larghezze desktop e mobile siano corrette. Verifica anche le due direzioni di scrittura se il progetto le supporta.
- Ogni porta host superi il kit di conformità della versione dichiarata. Registra versione del kit, revisione del progetto ed esito.

## Prove insufficienti

- Un esempio riuscito nel Playground, che usa una versione potenzialmente diversa da quella del progetto.
- Test del progetto eseguiti con una versione differente.
- La sola assenza di errori in console: se manca il template esterno, il componente può usare quello integrato senza emettere errori. Controlla anche il risultato visivo.

## Difetto del framework riscontrato nel progetto

- Segnala il difetto nelle [issue di `simai/ui-source`](https://github.com/simai/ui-source/issues) indicando la versione interessata e la misurazione. Evita di mantenere una correzione permanente nel progetto.
- Se serve una correzione temporanea nel progetto, registra la versione a partire dalla quale potrà essere rimossa.

## Vedi anche

- [Versione distribuita e relativo registro](/it/guide/connection/delivery/#release-e-relativa-scheda) e [Come fissare una versione](/it/guide/connection/versions/) — identificatore e vincolo di versione.
- [Ciclo di vita delle modifiche e compatibilità](/it/guide/connection/change-lifecycle/) e [Aggiornare il progetto](/it/guide/connection/updating/#aggiornare-il-progetto) — nomi precedenti, `SF.deprecations` e `sf-upgrade`.
- [Porte e kit di conformità](/it/guide/standards/ports/) — porte host e verifiche.
- [Come viene verificato il framework](/it/guide/standards/framework-checks/) — controlli già eseguiti nel framework.
