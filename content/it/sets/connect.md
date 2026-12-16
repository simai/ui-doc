---
title: "Collegare un set"
description: "Carica uno o più set con data-sf-sets sullo script core di SIMAI Framework. Puoi fissare la versione o indicare un URL personalizzato."
---

# Collegare un set

Aggiungi il nome del set all’attributo `data-sf-sets` dello script core di SIMAI Framework. Il Loader trova una release compatibile e carica solo i componenti del set utilizzati nella pagina.

L’attributo `data-sf-sets` richiede SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) o successivo.

## Caricare un set con un attributo

Questo esempio carica il set degli effetti con SIMAI Framework `5.20261213.2224` e aggiunge un effetto alla pagina:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

Sostituisci `5.20261213.2224` con la versione di `@simai-studio/ui` fissata dal progetto, che deve essere almeno `5.20261103.2154` (vedi [Versioni](/it/guide/connection/versions/)). Il Loader consulta il catalogo comune e sceglie la release compatibile più recente. Qui trova `effects` 1.0.0 e lo carica da jsDelivr.

## Fissare la versione di un set

Aggiungi `@` e il numero di versione dopo il nome del set per caricare sempre la stessa release:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

Con una versione esatta il Loader carica direttamente il pacchetto npm `@simai-studio/effects@1.0.0` senza consultare il catalogo. In produzione fissa la versione affinché cambi soltanto quando decidi di aggiornare il progetto.

## Caricare più set

Separa i nomi dei set con spazi. Ogni set può avere una propria versione:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

Se un set dipende da un altro, dichiarali entrambi. Ad esempio, la chat usa il set `view` per visualizzare le conversazioni. Il Loader richiede che la dipendenza sia dichiarata esplicitamente nella pagina.

## Usare un URL personalizzato

Per caricare un set dal tuo server o da una copia locale, dichiara l’indirizzo in `SF_BOOT_CONFIG` prima di caricare lo script core:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

In `SF_BOOT_CONFIG.packages` puoi usare queste forme:

| Dichiarazione | Significato |
|:---|:---|
| `effects: true` | Sceglie una release dal catalogo, come `data-sf-sets="effects"`. |
| `effects: '1.0.0'` | Carica direttamente questa versione del pacchetto npm, senza consultare il catalogo. |
| `effects: '/assets/sets/effects/dist/smart'` | Carica il set da questo indirizzo. |

Se dichiari lo stesso set in `SF_BOOT_CONFIG` e in `data-sf-sets`, ha la precedenza `SF_BOOT_CONFIG`.

## Risoluzione dei problemi

Se un set non si carica, gli altri componenti della pagina continuano a funzionare. Il Loader scrive un avviso nella console del browser.

| Problema | Risultato |
|:---|:---|
| La pagina non dichiara il set | I suoi elementi personalizzati rimangono indefiniti. `SF.package('effects')` restituisce un errore con la riga da aggiungere. |
| Nel catalogo manca il set o una release compatibile con il Framework della pagina | Il Loader indica il motivo e salta i componenti del set. Usa una versione fissa o un URL personalizzato. |
| Una parola in `data-sf-sets` non è un nome di set valido | Il Loader la ignora e registra un avviso. |
| Il caricamento dei file del set non riesce | L’avviso riporta l’URL. I componenti del set non vengono caricati. |
| La pagina omette un set richiesto da un altro | In modalità debug (`?sf-debug`) il Loader indica la dipendenza mancante. |
