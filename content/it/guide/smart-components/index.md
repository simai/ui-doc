---
title: "Componenti smart"
description: "Lo standard SIMAI Framework per i componenti smart: interfaccia in quattro parti, directory di cinque file, viste iniziali, porte dichiarate sugli elementi, runtime condiviso, composizioni, dati del server, pacchetti dei partner, localizzazione, accessibilità e verifiche."
---

# Componenti smart

Lo standard dei componenti smart di SIMAI Framework si applica sia a un singolo interruttore sia a un’intera schermata di amministrazione. Questa guida spiega come aggiungere componenti a una pagina, comporre schermate, collegare dati e sviluppare nuovi componenti.

> **Versioni trattate.** La guida descrive lo standard `simai.smart-component` 1.3.15, il vocabolario `simai.smart-vocabulary` 1.1.5 e la directory del componente in versione 1.4, con cinque file scritti dall’autore. Ogni componente smart di SIMAI Framework ha un manifesto standard, una vista iniziale e una directory in versione 1.4. Vedi [Confronto con il modello precedente](/it/guide/smart-components/comparison/) per la corrispondenza con i concetti precedenti.

## Il modello in breve

Ogni componente smart espone la stessa interfaccia in quattro parti:

:::diagram {engine=mermaid title="Interfaccia del componente smart: impostazioni e azioni in ingresso, valori ed eventi in uscita"}
flowchart LR
    settings["Impostazioni"] --> box["Componente smart: parte o composizione"]
    actions["Azioni"] --> box
    box --> values["Valori"]
    box --> events["Eventi"]
:::

- **Impostazioni** e **azioni** sono gli ingressi. La pagina o la composizione che contiene il componente fornisce le impostazioni e richiede le azioni.
- **Valori** ed **eventi** sono le uscite. Descrivono ciò che il componente contiene e ciò che è accaduto.
- Questi quattro elenchi definiscono tutta l’interfaccia visibile alla pagina, a Studio e agli strumenti per l’IA.

I componenti sono progettati per i browser moderni. Si basano sulle funzionalità disponibili in tutti i principali motori dei browser e sfruttano quelle specifiche di un motore solo come miglioramenti facoltativi. Vedi [Browser](/it/guide/smart-components/runtime/#browser). Lo standard non impone versioni minime dei browser.

Un componente può essere una **parte**, implementata direttamente nel codice, oppure una **composizione** di parti descritta da tre concetti:

| Concetto | Significato |
|:---|:---|
| **Parti** | Componenti con ruoli quali ricerca, elenco o sorgente |
| **Dati** | Valori della composizione identificati da un nome. Ogni valore ha un unico proprietario |
| **Regole** | Quando → Solo se → Esegui |

Le parti leggono e scrivono i dati. Le regole gestiscono gli eventi, consentendo alle parti di collaborare senza chiamarsi direttamente. Una composizione espone la stessa interfaccia di una parte e può essere inclusa in una composizione più ampia.

## Da dove iniziare

| Attività | Pagine |
|:---|:---|
| Aggiungere un componente a una pagina | [Il modello dei componenti](/it/guide/smart-components/model/), [Uso nella pagina](/it/guide/smart-components/page/), [Slot](/it/guide/smart-components/slots/) |
| Comporre una schermata | [Composizioni](/it/guide/smart-components/assemblies/), [Regole](/it/guide/smart-components/rules/), [Dati del server](/it/guide/smart-components/data/), [Preferenze di visualizzazione](/it/guide/smart-components/view-preferences/) |
| Visualizzare e modificare le proprietà dei record | [Campi per tipo di proprietà](/it/guide/smart-components/field-renderers/), [Galleria dei tipi di proprietà](/it/guide/smart-components/property-types/) |
| Scrivere un componente | [Directory e manifesto del componente](/it/guide/smart-components/folder/), [Caricamento e runtime condiviso](/it/guide/smart-components/runtime/), [Markup e template](/it/guide/smart-components/markup/), [Verifiche](/it/guide/smart-components/quality/), [Regole per gli autori](/it/guide/smart-components/authors/) |
| Lavorare in Studio o con l’IA | [Studio](/it/guide/smart-components/studio/), [Strumenti per l’IA](/it/guide/smart-components/ai/) |
| Distribuire componenti di partner o progetti | [Pacchetti di partner e progetti](/it/guide/smart-components/packages/), [Verifiche](/it/guide/smart-components/quality/) |

## Pagine della sezione

- [Il modello dei componenti](/it/guide/smart-components/model/): i quattro membri dell’interfaccia, i tipi, i valori, le azioni e i loro esiti, gli effetti collaterali e le versioni dell’interfaccia.
- [Uso nella pagina](/it/guide/smart-components/page/): eventi e azioni dell’elemento, pulsanti con `data-sf-action` e richieste che si possono rifiutare.
- [Directory e manifesto del componente](/it/guide/smart-components/folder/): dove sviluppare il componente, quali cinque file scrivere e quali file genera la build. La pagina tratta anche i nomi riservati, il manifesto completo, le viste salvate, le impronte dei contratti e gli esempi.
- [Markup e template](/it/guide/smart-components/markup/): template HTML, stato ricavato dal markup, markup statico e idratazione.
- [Composizioni](/it/guide/smart-components/assemblies/): proprietario di un dato, chiavi derivate, ruoli e associazioni, visibilità delle parti, ruoli per record, layout, interfaccia, cornice e ambito dell’istanza.
- [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/): istantanee delle viste iniziali generate in fase di build, segnaposto ricavati da istantanee o righe reali e spazio da riservare prima dell’esecuzione del codice. La pagina descrive l’idratazione, le tre fasi del primo disegno senza spostamenti del layout e l’avvio delle parti immediato, alla visualizzazione o all’apertura.
- [Caricamento e runtime condiviso](/it/guide/smart-components/runtime/): il runtime comune agli elementi smart della pagina, la sua ABI, l’ordine di caricamento e il supporto dei browser.
- [Regole](/it/guide/smart-components/rules/): trigger, passaggi consentiti, letture e condizioni, attesa dell’host, rami alternativi, esecuzioni concorrenti e prevenzione dei cicli.
- [Dati del server](/it/guide/smart-components/data/): porte dichiarate sull’elemento, prima risposta e riconvalida in background, sorgenti, risposte dell’host, sette stati dei dati, modifiche e flussi.
- [Preferenze di visualizzazione](/it/guide/smart-components/view-preferences/): salvare le modifiche visive dell’utente. La pagina tratta la chiave della preferenza, i campi del valore, `SF.Preferences`, l’archiviazione nell’host e il ripristino.
- [Slot](/it/guide/smart-components/slots/): contenuto della pagina dentro il componente, slot con interfaccia e slot per record.
- [Campi dei moduli](/it/guide/smart-components/forms/): valori del modulo, ripristino, validazione, uso di una composizione come modulo e valori ereditati.
- [Campi per tipo di proprietà](/it/guide/smart-components/field-renderers/): come `SF.fieldRenderers` mostra una proprietà di un record in una vista, nell’editor o in una cella, in base al tipo.
- [Galleria dei tipi di proprietà](/it/guide/smart-components/property-types/): ogni tipo di proprietà nelle modalità di visualizzazione e modifica.
- [Voci, righe e nodi](/it/guide/smart-components/entries/): stato e selezione dei record, record nelle celle e visualizzazione di una finestra di righe negli elenchi lunghi.
- [Finestre e pannelli](/it/guide/smart-components/layers/): pila condivisa dei livelli, gestione del focus, motivi di chiusura e richieste all’utente.
- [Aspetto](/it/guide/smart-components/look/): quando usare un’impostazione, un template o un nuovo componente e quali variabili CSS sono pubbliche a ogni livello.
- [Lingua](/it/guide/smart-components/language/): file di lingua, ricerca di stringhe per chiave in una regola, etichette per elenchi fissi, precedenza delle lingue e plurali.
- [Accessibilità](/it/guide/smart-components/accessibility/): nomi accessibili, tasti e azioni corrispondenti, annunci delle composizioni.
- [Nomi e vocabolario comune](/it/guide/smart-components/names/): nomi dei tag, verbi, termini per i dati e alias dei nomi precedenti.
- [Pacchetti di partner e progetti](/it/guide/smart-components/packages/): prefissi dei pacchetti, accesso tramite l’interfaccia pubblica e registro degli elementi per ogni versione principale di un pacchetto.
- [Verifiche](/it/guide/smart-components/quality/): verifiche della build, ambiente di prova dell’amministrazione prima del rilascio, profili di qualità, verifiche in CI e registro di debug.
- [Regole per gli autori](/it/guide/smart-components/authors/): quando rigenerare i file dopo una modifica al contratto, acquisire una nuova istantanea dopo una modifica visiva e incrementare la versione dopo aver modificato i file.
- [Studio](/it/guide/smart-components/studio/): come l’editor delle composizioni presenta il modello e lo conserva all’apertura e al salvataggio.
- [Strumenti per l’IA](/it/guide/smart-components/ai/): riepilogo leggibile dalle macchine, manifesti di esempio, catalogo delle parti e modifiche puntuali a un manifesto.
- [Confronto con il modello precedente](/it/guide/smart-components/comparison/): corrispondenza tra i concetti precedenti e quelli attuali.

## Fonti

- Standard per gli autori: `simai.smart-component` 1.3.15. Per lo standard 1.4 della directory con cinque file, vedi `docs/developer/component-files-1.4-report.md` in `simai/ui-source`.
- Runtime condiviso e porte dichiarate sugli elementi: `docs/developer/shared-runtime.md` e `docs/developer/early-port.md` in `simai/ui-source`.
- Schede di collegamento, inventari e controlli delle versioni: `simai.linkage` 1.0.0.
- Vocabolario comune: `simai.smart-vocabulary` 1.1.5.
- Riepilogo per l’IA: `build-ai-summary.mjs` genera `simai.smart-component.ai.json` a partire dallo standard, dal vocabolario, dai manifesti di esempio e da `parts-catalogue.json`, il catalogo delle interfacce dei componenti distribuiti.

In caso di discrepanze fa fede il testo inglese dello standard.
