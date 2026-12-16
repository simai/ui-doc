---
title: "Emoji"
description: "Componente in dismissione, supportato fino al 1º gennaio 2027. Nel testo puoi inserire direttamente l’emoji, senza una classe CSS."
profile: reference
---

# Emoji

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` è in dismissione in SIMAI Framework (C187 (8)). Mantiene l’aspetto attuale fino al 1º gennaio 2027. Il primo utilizzo su ogni pagina viene registrato in `SF.deprecations`. Nel nuovo markup inserisci direttamente nel testo i caratteri emoji, senza alcuna classe. Per comunicare stati e azioni usa [icone](/it/components/content/icons/) e parole.

Di seguito viene descritta la precedente struttura — per le pagine che la utilizzano ancora.

## Esempio

:::example {id="components/emoji/overview" label="Emoji nella riga di testo"}
:::

## Markup

Il markup minimo dell’esempio consiste in `<span class="sf-emoji">` con l’emoji al suo interno.

- Senza una classe di dimensione, l’emoji usa il livello `1` del testo normale.
- Per un’emoji significativa imposta `role="img"` e `aria-label`. Per un’emoji decorativa usa `aria-hidden="true"` (vedi «Accessibilità»).

## Varianti

### Dimensione

I valori `1/3`, `1/2`, `1`, `2` e `3` corrispondono ai livelli di testo: scegliete il livello corrispondente alla riga in cui si trova il carattere. Un carattere più grande della riga lo sposta: un carattere di dimensione 2 in una riga del livello 1 la porta a 28 px invece che 24, un carattere di dimensione 3 a 36 px. Posizionate il carattere più grande separatamente, fuori dal paragrafo.

:::example {id="components/emoji/sizes" label="Dimensioni delle emoji"}
:::

## Accessibilità

- Per un’emoji che comunica un significato imposta `role="img"` e usa `aria-label` per esprimerlo a parole. Altrimenti il lettore di schermo può ignorare il simbolo o annunciarne il nome di sistema.
- Nascondi il simbolo decorativo: `aria-hidden="true"`.
- Non comunicare lo stato, l'errore o l'azione solo con emoji: accanto c'è bisogno di testo.

:::example {id="components/emoji/semantics" label="Emoji informative e decorative"}
:::

## JavaScript

Il markup `sf-emoji` funziona senza JavaScript. Puoi anche creare un elemento con la classe `Emoji`: `emoji` contiene il simbolo, `name` il suo codice breve alternativo e `label` o `title` il nome accessibile. Usa `decorative` per nascondere il simbolo alle tecnologie assistive e `size` per la dimensione. Senza `decorative` l’elemento riceve `role="img"` e `aria-label`. Il componente non emette eventi.

`skin` specifica la tonalità della pelle con un numero da `1` a `5` oppure con `light`, `medium-light`, `medium`, `medium-dark` o `dark`. È una parte della sequenza Unicode: la classe aggiunge il modificatore alle emoji che lo supportano, come mani e persone, e lascia invariati gli altri simboli.

`SF.Loader` appare all'evento `sf-loader-init` su `window`; `SF.Loader.ready('Emoji', callback)` trasmette la classe quando è registrato.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'Festa', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'Ciao', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Dimensioni | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-emoji`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## Vedi anche

- [Icons ](/it/components/content/icons/) 
