---
title: "Mostra e nascondi"
description: "Componente in dismissione, supportato fino al 1º gennaio 2027. Per sezioni espandibili usa la fisarmonica; per un singolo blocco usa details e summary."
profile: reference
---

# Mostra e nascondi

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

`sf-hide-show` è in dismissione in SIMAI Framework. Il componente mantiene l’aspetto e il comportamento attuali fino al 1º gennaio 2027. Il primo utilizzo su ogni pagina viene registrato in `SF.deprecations`. Per il nuovo markup usa le alternative seguenti:

| Prima | Ora |
| :--- | :--- |
| sezione o gruppo di sezioni espandibili con `sf-hide-show` | [Fisarmonica](/it/components/content/accordion/) |
| semplice blocco con un comando «Mostra/Nascondi» | gli elementi nativi `details` e `summary` |

Il markup seguente descrive le pagine che usano ancora il componente precedente.

## Esempio

:::example {id="components/hide-show/overview" label="Pulsanti «Mostra» e «Nascondi»"}
:::

## Markup

La radice `sf-hide-show` dell’esempio contiene i pulsanti con l’attributo `data-action` e il contenuto con `data-content`.

- `data-action` accetta `show`, `hide` o `toggle`. Racchiudi pulsanti e contenuto nella stessa radice. Se annidi un altro `sf-hide-show`, questo controlla solo le proprie parti.
- Puoi contrassegnare più elementi di contenuto: il componente li mostra e li nasconde insieme. Senza `data-content` tutti i discendenti della radice, eccetto i pulsanti, sono considerati contenuto.
- Lo script registra lo stato nell’attributo `data-state` della radice. I valori possibili sono `shown` e `hidden`.
- Il componente non ha un CSS proprio. L’attributo nativo `hidden` nasconde il contenuto e le utilità ne determinano la disposizione.

## Varianti

### Pulsanti

Usa la coppia di pulsanti `show` e `hide` se le due azioni hanno etichette diverse. Dopo l’attivazione lo script nasconde il pulsante premuto e sposta il focus sull’altro. Un solo pulsante `toggle` alterna i due stati e rimane al suo posto.

:::example {id="components/hide-show/toggle" label="Un solo pulsante per alternare gli stati"}
:::

## Stati

### Stato nascosto

Per nascondere il contenuto fin dal caricamento, imposta `data-state="hidden"` sulla radice o `hidden` sul contenuto. In questo modo non appare per un istante prima dell’avvio dello script.

:::example {id="components/hide-show/initial-hidden" label="Stato nascosto"}
:::

## Accessibilità

- Ogni pulsante riceve `aria-controls` con l’elenco degli `id` dei contenuti e `aria-expanded` con lo stato attuale. Se un contenuto è privo di `id`, lo script gliene assegna uno.
- Il contenuto nascosto riceve l’attributo `hidden` e non viene mostrato né annunciato dai lettori di schermo.
- Quando il pulsante premuto scompare, il focus passa all’altro pulsante della coppia.
- Nomina l’azione o il contenuto nell’etichetta, ad esempio «Mostra le condizioni».

## JavaScript

Lo script individua le radici `.sf-hide-show` al caricamento della pagina e nel markup inserito in seguito. Prima di ogni cambiamento di stato emette l’evento `sf-hide-show:change`, che risale il DOM. In `detail` trovi i campi `action` (`show`, `hide` o `toggle`), `hidden` e `shown` (nuovo stato). `preventDefault()` annulla il cambiamento.

:::example {id="components/hide-show/cancel" label="Impedire che il contenuto venga nascosto"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

Il componente registra la classe `HideShow`. `new HideShow(root).init()` inizializza una radice manualmente. I metodi `show()`, `hide()` e `toggle()` cambiano lo stato ed emettono lo stesso evento. `SF.Loader.ready('HideShow', callback)` passa la classe al callback dopo l’evento `sf-loader-init`. I nomi `sf-show`, `sf-hide` e `sf-hide-show-content` sono alias rispettivamente di `data-action="show"`, `data-action="hide"` e `data-content`.

## Vedi anche

- [Fisarmonica](/it/components/content/accordion/)
