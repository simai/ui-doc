---
title: "Gruppo di avatar"
description: "Mostra una persona con la fonte, un gruppo di partecipanti, un avatar con due righe di testo o un profilo."
---

# Gruppo di avatar

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

Il componente offre composizioni predefinite: una persona con la fonte, un gruppo con il conteggio dei membri rimanenti, un avatar con due righe di testo o un profilo. Per un singolo avatar con nome accessibile, descrizione o scheda usa [Avatar](/it/smart/content/avatar/), che supporta l’intera scala delle dimensioni.

Con le [classi CSS degli avatar](/it/components/content/avatars/) puoi creare avatar, gruppi e schede con didascalia anche in markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/avatars/overview" label="Persona e fonte"}
:::

## Markup

Con `template` scegli la composizione. Gli altri attributi forniscono i dati richiesti dal modello:

```html
<sf-avatar-group template="user" name="Anna Bianchi" source="example.com"></sf-avatar-group>
```

- `user` mostra l’immagine di `image-url`, il nome di `name` e la fonte di `source` con un’icona di link.
- `group` dispone in fila gli avatar di `avatars` e conta i partecipanti aggiuntivi indicati da `avatars-more`.
- `label` mostra l’immagine di `avatar-url` con il titolo `label-text` e la seconda riga `label-second-text`.
- `profile` mostra la foto del profilo con il segno di verifica.
- `default` mostra un singolo avatar da `image-url`. Usa `active` per l’indicatore di presenza o `check` per il segno di verifica.

I modelli della versione indicata usano gli stessi elementi grafici di `sf-avatar`. Il modello `user` aggiunge la fonte sotto il nome e `label` aggiunge una seconda riga. Se ti basta un singolo avatar, puoi usare direttamente `<sf-avatar>`.

## Comportamento

### Passare i dati in un solo attributo

Puoi fornire i valori nei singoli attributi oppure nel JSON di `fields`, usando nomi in camelCase o snake_case, per esempio `imageUrl`, `label_text` e `avatars`. Il JSON di `property` accetta `roundSize`, `labelSize` e `profileSize`. Un attributo esplicito prevale sul campo JSON corrispondente. Le dimensioni seguono la scala del Framework, fra cui `1/4`, `1/3`, `1/2`, `2` e `3`.

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/anna.jpg", "name": "Anna Bianchi"}, {"imageUrl": "/team/ivan.jpg", "name": "Ivan Rossi"}]'
  avatars-more="5"></sf-avatar-group>
```

## Accessibilità

- Le foto degli avatar hanno testo alternativo vuoto. Nei modelli `user` e `label` il testo adiacente identifica la persona tramite `name` e `label-text`.
- Le singole immagini non sono pulsanti. Nel modello `group` il membro espone un nome accessibile da `name` o dalle iniziali. Per aprire un profilo, fornisci un controllo interattivo con un nome che identifichi la persona e l’azione.
- Il gruppo annuncia il totale dei partecipanti. Se sono forniti più di quattro membri, «+N» è un pulsante con nome accessibile che apre l’elenco completo. Se conosci solo il numero aggiuntivo, «+N» è testo.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `fields` | stringa | vuoto | — | Oggetto JSON con i campi disponibili anche come attributi: `imageUrl`, `avatarUrl`, `avatarSize`, `active`, `check`, `name`, `source`, `labelText`, `labelSecondText`, `avatars` e `avatarsMore`. L’attributo esplicito prevale sul campo corrispondente. |
| `property` | stringa | vuoto | — | Oggetto JSON con le dimensioni disponibili anche negli attributi `round-size`, `label-size` e `profile-size`. |
| `image-url` | stringa | vuoto | — | Immagine per i modelli `default`, `user` e `profile`. |
| `avatar-url` | stringa | vuoto | — | Immagine per il modello `label`. |
| `avatar-size` | stringa | vuoto | — | Dimensione nei modelli `default` e `user`, da `1/4` a `3`. Accetta anche i valori precedenti `tiny`, `small`, `big` ed `extra_big`. |
| `check` | booleano | falso | — | Aggiunge il segno di verifica nell’avatar predefinito. |
| `name` | stringa | vuoto | — | Nome della persona nel modello `user`. |
| `source` | stringa | vuoto | — | Fonte indicata sotto il nome nel modello `user`, accanto a un’icona di link. |
| `label-text` | stringa | vuoto | — | Titolo nel modello `label`. |
| `label-second-text` | stringa | vuoto | — | Seconda riga nel modello `label`. |
| `avatars-more` | stringa | vuoto | — | Numero di persone oltre a quelle elencate in `avatars`. Aumenta il conteggio «+N» e il totale nel nome accessibile del gruppo. In assenza di altri membri da mostrare, il conteggio rimane semplice testo. Una breve stringa non numerica viene visualizzata così com’è. |
| `round-size` | stringa | vuoto | — | Dimensione degli avatar in `group` e, se impostata, nel modello predefinito. Gli avatar si sovrappongono di 4 px fino alla dimensione `1` e di 8 px con `2` e `3`. A partire da `1/2` l’anello dell’indicatore di presenza è di 2 px (C132). |
| `label-size` | stringa | vuoto | — | Dimensione dell’avatar nel modello `label`. |
| `profile-size` | stringa | vuoto | — | Dimensione dell’avatar nel modello `profile`: `2` o `3`. Accetta ancora `small` e `big`. |
| `active` | booleano | falso | — | Indica che la persona è online nel modello predefinito. Se imposti anche `check`, prevale il segno di verifica. |
| `avatars` | elenco | `[]` | — | Membri del gruppo (C152 (6)). Ogni voce può avere una foto sopra le iniziali, `text` per le iniziali, un nome, uno stato di presenza (`online` o `away`) e una tinta. Il nome identifica l’avatar, fornisce le iniziali e il colore e compare nel suggerimento. Sono visibili fino a quattro membri. Con più di quattro, «+N» apre l’elenco completo. Accetta anche un array serializzato in JSON. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-avatar-group>`, contratto `smart.avatar-group`, versione `1.5.3` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il modello di gruppo assegna il ruolo di gruppo e un nome che include il totale dei partecipanti. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/avatar-group` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-avatar-group` |

## Vedi anche

- [Avatar](/it/smart/content/avatar/) — un singolo avatar con nome, stato e descrizione.
- [Avatar con classi CSS](/it/components/content/avatars/) — markup statico.
