---
title: "Come vengono caricate le utilità"
description: "Il Loader individua le classi nel markup e carica automaticamente soltanto i moduli delle utilità usate."
---

# Come vengono caricate le utilità

Il Loader individua le classi nel markup e carica automaticamente soltanto i moduli necessari. Per il funzionamento generale consulta [Come funziona il Loader](/it/guide/connection/loader/). Qui vedremo come seleziona le utilità.

## Caricamento su richiesta

Ogni famiglia di utilità è suddivisa in **moduli** per condizione. In genere il valore di base, i singoli breakpoint e i singoli stati hanno moduli distinti. Per il padding ci sono, ad esempio, `padding/default`, `padding/sm` fino a `padding/xxl`. La distribuzione include file come `utility/padding/md/css/md.css` e la versione compressa `md.min.css` nella stessa cartella. Normalmente il Loader usa il file compresso. Per usare quello leggibile, attiva il debug con `SF_BOOT_CONFIG.minified = false`, il parametro URL `?sf-debug` o l'attributo `data-sf-debug` su `<html>`. Vedi [Come funziona il Loader](/it/guide/connection/loader/).

Il Loader esamina il markup, divide l'attributo `class` nelle singole classi e le confronta con le regole dei moduli. Se trova `md:p-x-4`, carica `padding/md`. Se non trova corrispondenze non carica alcun modulo. Continua a osservare la pagina dopo il caricamento e riconosce anche le classi aggiunte da uno script.

I moduli seguono un ordine fisso: prima quelli senza condizione, poi `sm`, `md`, `lg`, `xl`, `xxl` e infine `hover`, `focus`, `focus-visible`, `active`. In questo modo il breakpoint più ampio prevale su quello più stretto e lo stato sul valore di base.

Tutte le utilità appartengono al livello di cascata `sf.utilities`. Per le conseguenze pratiche vedi [Ruoli di utilità e componenti](/it/guide/utilities/utilities-and-components/#ruoli-di-utilità-e-componenti).

## Regole esatte

La regola di ogni modulo contiene un **elenco finito** delle proprie classi. Quando viene compilato il Framework, i nomi vengono ricavati dal foglio di stile. Un refuso o un valore inesistente, come `gap-999` o `flex-invalid`, non carica inutilmente un modulo: la classe resta senza effetto.

Una classe simile a una esistente può comunque non essere supportata. Verifica il nome nel riferimento delle utilità prima di usarlo.

## Compatibilità

I nomi non più canonici continuano a funzionare durante il periodo di compatibilità. [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/) descrive come vengono segnalati e rimossi.

Il Loader riconosce alcuni alias dei moduli. Per i precedenti `column-gap/*`, da `column-gap/default` a `column-gap/xxl`, carica i moduli canonici `gap/*`. L'alias determina il file caricato; la pagina di riferimento dell'utilità elenca le classi effettivamente disponibili. Con un piano delle risorse bloccato per la produzione, il Loader usa i file indicati nel piano senza risolvere gli alias.

Per sostituire un vecchio nome:

1. Cerca il nome canonico nella pagina di riferimento dell'utilità.
2. Sostituisci il vecchio nome e verifica che il modulo corretto venga caricato.
3. Controlla l'aspetto senza condizioni, a diverse larghezze dello schermo e in entrambe le direzioni di scrittura.

## Pacchetto completo

La distribuzione include anche tutte le utilità nel file `core/css/utility.full.css`. Puoi usarlo dove il Loader non è disponibile, ad esempio in un ambiente senza JavaScript. Nelle pagine ordinarie il Loader carica direttamente i moduli usati.

**Vedi anche:** [Come funziona il Loader](/it/guide/connection/loader/) per il Loader e la distribuzione, [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/) per aggiornamenti e compatibilità e [Ruoli di utilità e componenti](/it/guide/utilities/utilities-and-components/#ruoli-di-utilità-e-componenti) per il livello di cascata delle utilità.
