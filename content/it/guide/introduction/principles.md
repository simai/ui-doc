---
title: "Principi"
description: "I principi alla base di SIMAI Framework e delle scelte descritte nella guida."
---

# Principi

Questi principi valgono per tutta la guida.

1. **Un’unica fonte di riferimento.** Le modifiche al framework si apportano nei sorgenti, da cui vengono generate le distribuzioni. La documentazione, il materiale di riferimento e i contratti leggibili dalle macchine derivano dagli stessi sorgenti e vengono verificati rispetto a essi.
2. **Versioni fissate esplicitamente.** Ogni progetto adotta una versione precisa del framework. Per aggiornarlo, sceglie esplicitamente una nuova versione.
3. **Modifiche prevedibili.** La rimozione di un nome pubblico viene annunciata in anticipo. Ogni modifica che richiede un intervento nel progetto compare nel registro delle modifiche con una data di rimozione e segue il [ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/).
4. **Una convenzione per ogni scelta.** I controlli condividono la scala dimensionale, i nomi delle impostazioni, i ruoli dei colori e l’evento `change` per segnalare un cambio di valore. Se un componente viola una convenzione, si tratta di un difetto.
5. **Standard del web.** Il framework usa proprietà personalizzate CSS, livelli della cascata, `light-dark()`, proprietà logiche per entrambe le direzioni di scrittura, elementi HTML personalizzati e accesso da tastiera. Puoi usarlo senza npm e senza bundler.
6. **Contratti leggibili dalle macchine.** Ogni componente smart ha un manifest, le modifiche sono documentate in un registro, ogni distribuzione ha un record di rilascio e i layout hanno uno schema JSON. La guida spiega alle persone lo stesso comportamento che i contratti descrivono agli strumenti di IA e ai controlli automatici.
7. **Una base aperta.** Core, il Loader, le utilità, i componenti, i componenti smart, gli standard e le porte sono disponibili con licenza Apache 2.0, anche per uso commerciale. La licenza non concede diritti sui nomi SIMAI o SIMAI Framework. I componenti distribuiti in un [pacchetto di un prodotto](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti) seguono la licenza del prodotto. Il codice di terzi conserva la propria licenza.
8. **Estendere Core tramite pacchetti.** I progetti condividono un solo Core e possono così ricevere gli aggiornamenti centralmente. Usa i punti di estensione documentati del Loader, della base dei componenti smart e del sistema delle lingue:
   - Registra un pacchetto con `SF.RuleLoader.registerPackage` e la dichiarazione `SF_BOOT_CONFIG.packages` ([Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)).
   - Registra una lingua con `SF.language.register` e `SF.language.registerAll` ([Registrare e selezionare una lingua](/it/guide/size-and-type/language/#registrare-e-selezionare-una-lingua)).
   - Scegli un tema ([Scelta del tema della pagina](/it/guide/colour/themes/#come-viene-scelto-il-tema-della-pagina) e [Temi personalizzati del progetto](/it/guide/colour/themes/#tema-personalizzato-del-progetto)).
   - Usa il registro dei tipi per la composizione ([API di costruzione e rendering](/it/guide/layouts/reference/api/) e [Tipi personalizzati](/it/guide/layouts/reference/custom-type/)).

   Un pacchetto raggruppa i componenti smart del suo proprietario secondo lo standard `simai.component-package`. Consulta [Pacchetti di componenti dei prodotti](/it/guide/introduction/structure/#pacchetti-di-componenti-dei-prodotti) e lo [standard dei pacchetti di componenti](/it/guide/standards/map/#pacchetto-di-componenti-simai-component-package). Un pacchetto aggiunge funzionalità lasciando intatti i file del framework e il suo codice nella pagina. L’API pubblica di estensione garantisce la compatibilità. Le modifiche seguono il [ciclo di vita previsto](/it/guide/connection/change-lifecycle/) e compaiono nel registro delle modifiche.
