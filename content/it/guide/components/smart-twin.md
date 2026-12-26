---
title: "Il componente e la sua versione smart"
description: "Come sono collegati un componente e la sua versione smart con lo stesso nome, e quale scegliere."
---

# Il componente e la sua versione smart

Molti componenti hanno una versione smart, come `.sf-button` e `<sf-button>` oppure `.sf-input` e `<sf-input>`. Questa pagina spiega il rapporto fra le due forme e quando usarle.

Il componente smart genera **le stesse classi** del componente di base. Per esempio, `<sf-button appearance="outline" scheme="primary" size="1">` crea al suo interno `<button class="sf-button sf-button--outline sf-button--primary sf-button--size-1">`. La regola del Loader per il pulsante smart indica esplicitamente la dipendenza dal pulsante di base, che fornisce gli stili.

Questo comporta tre cose:

- Il pulsante smart e quello scritto in HTML hanno lo stesso aspetto e reagiscono allo stesso modo al cambio di tema.
- Le impostazioni corrispondono: il modificatore `sf-button--outline` e l’attributo `appearance="outline"` selezionano lo stesso aspetto.
- Una correzione visiva si apporta una sola volta, nel componente di base.

Quale scegliere:

| Esigenza | Scelta |
|:---|:---|
| Serve solo l’aspetto e il server o il template di progetto genera il markup | Componente di base |
| Servono stato, eventi, dati o interazioni da tastiera più articolate di quelle native | Componente smart |
| Il browser invia un modulo | Campi di base, oppure smart quando occorre il loro comportamento |

La sezione [Componenti smart](/it/guide/smart-components/) ne descrive la struttura.

**Vedi anche:** [Impostazioni comuni ai componenti](/it/guide/components/settings/#impostazioni-comuni-ai-componenti) per la configurazione e [Componenti smart](/it/guide/smart-components/) per la struttura.
