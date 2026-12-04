---
title: "Componenti compositi in un layout"
description: "Un componente smart composito espone gli slot supportati dalla propria implementazione e si collega ai componenti vicini tramite layout.scope."
---

# Componenti compositi in un layout

Un componente smart composito riunisce più componenti smart in un unico flusso di lavoro. Vedi [Composizioni](/it/guide/smart-components/assemblies/). Nel layout, il tipo espone gli slot supportati dall’implementazione, per esempio una barra degli strumenti, un’area per i contenuti e i controlli di paginazione.

Per **collegare componenti compositi senza scrivere codice nel progetto**, inseriscili sotto un elemento padre `layout.scope` comune. Le sue route collegano un’uscita di un componente a un ingresso di un altro. Per esempio, le righe selezionate in una tabella possono fornire il contesto a una seconda tabella. Quest’ultima passa allo stato di caricamento e invia all’applicazione una richiesta di dati. Per route, porte tipizzate e risposte dell’applicazione, vedi [Ruoli e connessioni](/it/guide/smart-components/assemblies/#ruoli-e-collegamenti) e [Dati del server](/it/guide/smart-components/data/).

Nel layout, una route specifica solo **gli estremi del collegamento e le porte pubblicate**. La validazione di Document rifiuta una route se la porta non esiste o se il suo [tipo di valore](/it/guide/layouts/reference/value-types/) è incompatibile. Un componente composito collocato accanto ad altri in un’area della pagina identificata da un nome prende il nome di [frammento di interfaccia](/it/guide/layouts/building/interface-fragments/).

Uno slot entra nel contratto del componente composito quando l’implementazione lo supporta e un test lo conferma. Uno slot assente nel manifest produce `slot_unknown`. Vedi [Regole degli slot](/it/guide/layouts/building/slots/#regole-degli-slot). Usa un componente composito per un flusso ripetibile, come una tabella filtrabile o una procedura guidata. Per una pagina isolata le cui parti non formano un componente riutilizzabile, usa i tipi integrati e i blocchi.
