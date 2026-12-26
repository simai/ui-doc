---
title: "Campi dei moduli"
description: "Come i campi smart partecipano ai moduli HTML: invio dei valori, ripristino, validazione e gestione dei valori ereditati."
---

# Campi dei moduli

Un campo smart partecipa a un modulo HTML come un controllo nativo. Il modulo può leggerlo, inviarlo, ripristinarlo e convalidarlo. La pagina descrive la sezione `form` del manifesto, il comportamento dei campi, le composizioni che li aggregano e i tratti condivisi per funzioni come l’ereditarietà dei valori.

## La sezione `form`

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

Questa sezione identifica il valore del componente che funge da valore del campo. Specifica dove ottenere il nome del campo, il valore predefinito e le impostazioni richieste, disabilitate e di sola lettura. Specifica anche il valore da inviare e il valore da ripristinare al ripristino.

## Comportamento garantito dal campo

1. **Associazione al modulo.** Il campo è un elemento personalizzato associato al modulo (`static formAssociated`, `ElementInternals`). Le API e i selettori agiscono direttamente sull’elemento: `form.elements`, `FormData`, `fieldset[disabled]`, `form.reset()` e `:invalid`.
2. **Formato di invio.** È indipendente dalla lingua della pagina. Un campo che mostra `2.567,50` invia `2567.50`, con un punto decimale e senza separatori delle migliaia. Un interruttore attivo senza `value` invia `on`, come una casella di controllo nativa.
3. **Quando inviare un valore.** I campi disabilitati e quelli privi di nome non inviano nulla. I campi in sola lettura inviano il proprio valore.
4. **Ripristino.** Con `form.reset()` il campo torna al valore predefinito senza emettere eventi. Per ripristinare lo stato salvato usa `formStateRestoreCallback`.
5. **Validazione.** Il campo espone `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `form` e `labels`.
6. **Controlli interni.** I componenti usano il DOM ordinario. Un `<input>`, un `<select>` o un interruttore interno con `name` parteciperebbe al modulo della pagina. Ometti `name` sui controlli interni affinché il componente contribuisca solo con il proprio valore.

Lo standard richiede l'invio di valori tramite `ElementInternals`. Alcuni campi inviano ancora il loro valore tramite un `input` nascosto.

## Validazione dei valori

- Ogni campo dichiara gli errori di convalida che può segnalare. Le categorie corrispondono al `ValidityState` del browser:

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid` è lo stato di errore **visibile**. Diventa attivo quando la convalida non riesce dopo che l'utente ha interagito con il campo.
- L’azione `set-error {message}` imposta `custom-error` e impedisce l’invio del modulo. Lo standard richiede sia il blocco dell’invio sia un’indicazione visiva. Attualmente l’azione è disponibile in `sf-input-quantity` e `sf-input-image`.
- Usa `error-message` per fornire testo di errore personalizzato.

```js
// #amount è il campo quantità <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: 'La quantità supera le scorte disponibili' });
amount.form.reportValidity(); // false: il modulo non verrà inviato
```

## Usare una composizione come modulo

Una composizione le cui parti sono campi può dichiarare `"form": {"aggregates": true}`. La build aggiunge questi membri dell’interfaccia:

| Membro | Nome | Comportamento |
|:---|:---|:---|
| Valore | `valid` | Vero quando ogni campo attualmente presente passa la convalida. |
| Valore | `value` | Oggetto che associa i ruoli ai valori dei campi, per esempio `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}`. |
| Azione | `check-validity` | Restituisce `applied` se ogni campo è valido. Altrimenti restituisce `refused {reason: invalid}` e mostra l'errore su ogni campo non valido. |
| Azione | `reset` | Ripristina ogni campo al suo valore predefinito. |

- Le parti omesse da `if` e quelle in un contenitore nascosto (`hidden`) sono escluse da `valid` e `value`. Vedi [Mostrare e nascondere le parti](/it/guide/smart-components/assemblies/#mostrare-e-nascondere-le-parti).
- Nella composizione, `valid` e `value` sono chiavi derivate aggiunte dalla build, leggibili dalle regole e dalle altre chiavi derivate. Nessuno scrive direttamente in queste chiavi. Una composizione genitore può associarle come qualsiasi altro valore.
- Un `<form>` nativo intorno alla composizione continua a funzionare perché ciascun campo è associato individualmente al modulo.

Utilizzare una chiave derivata per disabilitare il pulsante di invio mentre il modulo non è valido:

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## Gli eventi `input` e `change`

Entrambi gli eventi segnalano modifiche dell’utente. Il campo emette `change` una sola volta alla conferma del valore, per esempio quando l’utente preme Invio, esce dal campo o preme un pulsante di incremento. Tenere premuto il pulsante genera un solo `change` per l’intera sequenza. Un ripristino al valore ereditato avviato dall’utente segnala la modifica con `source: reset`.

## Tratti condivisi

Un tratto definisce un’interfaccia comune a più componenti. Dichiaralo una volta e includilo nei manifesti dei componenti:

```json
"traits": ["field-inherit@1"]
```

- La directory del tratto contiene `trait.json` per impostazioni, valori, eventi e azioni, un frammento di template incluso con `<x-include>` e una directory `lang/`.
- La build integra il tratto nell’interfaccia del componente. La verifica rifiuta membri omonimi nel tratto e nel componente.
- La documentazione e Studio descrivono il tratto una sola volta e rimandano a quella descrizione.
- L’evento di un tratto ha la forma `sf-<trait>-<verb>` e include `tag` in `detail`. Il modulo può usare un solo gestore per tutti i campi. Un componente può aggiungere `<tag>-<verb>` come alias.

## Valori ereditati con `field-inherit`

Un campo può mostrare un valore ereditato dalla sezione, dal template o dalle impostazioni globali. Usano il tratto `field-inherit` i componenti `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-color`, `sf-switch` e `sf-input-quantity`. Il tratto espone questi membri:

| Membro | Nomi |
|:---|:---|
| Impostazioni | `inherited-value` (opzionale), `inherited-text` (visualizzazione del testo), `reset-label` |
| Valore | `is-inherited` |
| Azione | `reset-to-inherited`, che restituisce `applied` o `refused` |
| Evento | `sf-field-reset {tag, value, inherited-value, name}`, un evento cancellabile |

Mentre il campo non ha alcun valore proprio:

- Il campo mostra il valore ereditato come suggerimento. In modalità colori forzati usa il colore del testo della pagina, anziché quello di sistema dei segnaposto, per indicare l’ereditarietà.
- Il modulo riceve un valore vuoto e l'host ha l'attributo `data-inherited`.
- Un valore ereditato **non soddisfa `required`**. L'utente deve fornire un valore.

```html
<sf-input name="title" label="Intestazione" inherited-value="Notizie aziendali"
          inherited-text="Dalle impostazioni della sezione" required></sf-input>
```

## Vedi anche

- [Il modello dei componenti](/it/guide/smart-components/model/): valori predefiniti e correnti.
- [Uso nella pagina](/it/guide/smart-components/page/): evento `change` e richieste annullabili.
- [Verifiche](/it/guide/smart-components/quality/): validazione dei campi dei moduli.
