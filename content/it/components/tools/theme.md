---
title: "Tema"
description: "Passa dal tema chiaro a quello scuro o ripristina la preferenza di sistema."
profile: reference
---

# Tema

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

Il tema determina l’aspetto chiaro o scuro dell’intera interfaccia. Senza una preferenza salvata, il Framework segue l’impostazione di sistema. Il pulsante del tema permette di scegliere esplicitamente uno schema.

## Esempio

:::example {id="components/theme/overview" label="Pulsante per il tema scuro" preview=sandbox}
:::

In questo sito il tema è gestito dalle preferenze della documentazione. Nell’anteprima i pulsanti mostrano il markup senza cambiare il tema del sito. In una pagina normale funzionano appena si carica Core e non richiedono altro codice.

## Markup

L’esempio usa un pulsante con icona senza sfondo, con la classe `sf-theme-button` e un’icona vuota. Il Framework fornisce il nome accessibile, l’icona e il suggerimento.

- Aggiungi `sf-theme-button` a un normale pulsante del Framework o a un pulsante con icona. La classe conserva l’aspetto del pulsante.
- Il pulsante senza `data-theme` alterna tema chiaro e scuro come `<sf-button-icon theme-cycle>`. L’icona rappresenta il tema attuale: luna per quello scuro, sole per quello chiaro. Il nome indica il tema («Tema: scuro»), mentre il suggerimento spiega l’effetto del clic («Tema: scuro. Premi per passare al tema chiaro»). Il pulsante non ha uno stato premuto. Il Framework aggiorna icona, nome e suggerimento all’avvio e dopo ogni cambio di tema. Sostituisce solo un’icona vuota o una delle due icone predefinite; un’icona personalizzata rimane invariata.
- Il pulsante seleziona la modalità indicata da `data-theme="system"`, `"light"` o `"dark"`.
- Il Framework applica la classe `theme-light` o `theme-dark` all’elemento `html`. I colori di componenti e utilità seguono il tema attivo.

## Varianti

### Scelta della modalità

Per scegliere esplicitamente il tema di sistema, chiaro o scuro, usa il [selettore segmentato](/it/smart/actions/segmented/) `<sf-segmented theme-switch>`: la pista è alta quanto un pulsante e l’indicatore evidenzia la modalità attiva. Per realizzare la stessa scelta con le classi usa pulsanti `sf-theme-button` con `data-theme` distanziati di 8 (`gap-1/3`). Viene selezionato il pulsante corrispondente alla modalità attiva, inizialmente `system`. Il pulsante singolo senza `data-theme` è adatto all’intestazione del sito. Usa un selettore di modalità nell’intestazione o nelle impostazioni quando serve il ritorno al tema di sistema.

:::example {id="components/theme/preferences" label="Scelta della modalità" preview=sandbox}
:::

## Utilizzo

### Scelta del tema nelle impostazioni del profilo

Quando c’è spazio, tre pulsanti `sf-theme-button` con icone ed etichette rendono esplicita la scelta e permettono di tornare al tema di sistema. Nell’esempio la scheda mostra il tema selezionato: il sito gestisce un proprio tema (`SF_BOOT_CONFIG.theme = false`), quindi la scelta si applica solo alla scheda. Sulla tua pagina SIMAI Framework cambia il tema dell’intera pagina senza il codice aggiuntivo dell’esempio.

:::example {id="components/theme/settings-card" label="Tema nelle impostazioni"}
:::

Nell’intestazione usa un pulsante singolo se il tema è un comando secondario. Se serve anche il ritorno al tema di sistema usa un [selettore segmentato](/it/smart/actions/segmented/) con `theme-switch`. Nelle impostazioni usa il gruppo di pulsanti con etichette.

## Accessibilità

- All’avvio e a ogni cambio di tema il Framework imposta `role="radio"` e `aria-checked` sui pulsanti con `data-theme`, anche se aggiunti in seguito. Rappresentano una scelta esclusiva. Raggruppali in un elemento con `role="radiogroup"` e `aria-label` («Scelta del tema»).
- Oltre a `aria-checked`, il Framework assegna la classe `active` al pulsante selezionato per distinguere visivamente la modalità attiva. Per uno smart component la classe va sul pulsante interno.
- Un pulsante senza `data-theme` riceve il nome «Tema: scuro» o «Tema: chiaro» nella lingua della pagina e il suggerimento `title` che descrive l’effetto del clic. L’attributo `aria-pressed` è assente.
- Il cambio di tema mantiene il focus sul controllo corrente.

## JavaScript

`SF.Loader.setTheme(preference)` accetta `system`, `light` o `dark`; per qualsiasi altro valore restituisce `false`. La scelta esplicita viene salvata per 30 giorni nel cookie `sf-theme`, con percorso `/` e senza dominio: è comune alle pagine dell’host corrente e non si estende ai sottodomini. `setTheme('system')` elimina il cookie e ripristina il tema di sistema, che il Framework aggiorna al variare delle preferenze. `SF.Loader.changeTheme()` alterna tema chiaro e scuro come un pulsante senza `data-theme`.

Al cambio di tema, `window` riceve l’evento `sf-theme-change`. In `detail`, il campo `theme` indica il tema attivo (`light` o `dark`) e `preference` indica la modalità scelta (`system`, `light` o `dark`).

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

Se la pagina gestisce il tema in un altro modo, imposta `SF_BOOT_CONFIG.theme = false` prima dell’avvio di Core. Il Framework manterrà le classi esistenti senza leggere la preferenza salvata.

## Vedi anche

- [Tema chiaro e scuro](/it/guide/colour/themes/#temi)
- [Tutte le variabili](/it/guide/colour/all-tokens/)
