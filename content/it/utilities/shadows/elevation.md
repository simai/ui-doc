---
title: "Elevazione"
description: "Le classi `elevation-{n}` sono in dismissione dal 1º gennaio 2027. Usa una coppia di classi per lo sfondo e l’ombra del livello."
---

# Elevazione

Le classi `elevation-{n}` verranno rimosse da SIMAI Framework dopo il **1º gennaio 2027**. Usa due classi, una per la superficie e una per l’ombra: `bg-surface-popup shadow-overlay` al posto di `elevation-2` e `elevation-3`. Fino alla scadenza la vecchia classe produce lo stesso risultato della coppia. Evitala nel nuovo markup.

L’elevazione indica il livello dell’elemento: pagina, rialzato, sovrapposto o finestra. La superficie imposta anche il colore del testo secondario. Applica la coppia a pannelli, menu, finestre modali e altri elementi sovrapposti al contenuto.

## Esempio

### Livelli

Ogni pannello è mostrato sullo sfondo di un’area, con le due classi riportate sotto. Cambia il tema: in quello chiaro il livello è indicato dall’ombra, in quello scuro dalla superficie più chiara.

:::example {id="utilities/shadows/elevation" label="I quattro livelli"}
:::

### Ombra senza superficie

Confronta `shadow-overlay` sullo sfondo della pagina e la coppia `bg-surface-popup shadow-overlay`. Nel tema chiaro si assomigliano. Nel tema scuro il pannello con la sola ombra si confonde con lo sfondo.

:::example {id="utilities/shadows/elevation-compare" label="Solo ombra oppure ombra e superficie"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## Utilizzo

### Come scegliere

| Livello | Classi | Superficie | Ombra | Utilizzo |
| :--- | :--- | :--- | :--- | :--- |
| Pagina | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | Riportare l’elemento al livello della pagina |
| Rialzato | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | Elemento in rilievo nel flusso normale |
| Sovrapposto | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | Menu, elenco a discesa, popover o tooltip |
| Finestra | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | Finestra di dialogo o pannello sopra lo sfondo oscurato |

La superficie imposta `--sf-on-surface-variant` così il testo secondario rimane leggibile anche su un pannello rialzato. La classe `bg-surface-*` definisce un livello: dentro un blocco colorato ripristina i ruoli del tema per gli elementi al suo interno, cosa che la precedente classe `elevation-{n}` non faceva. Per l’associazione tra componenti e livelli, vedi [Superficie e ombra](/it/guide/colour/elevation/#posizioni-dei-componenti).

```html
<!-- Prima -->
<div class="elevation-2 radius-surface p-2">Menu</div>
<!-- Dopo -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">Menu</div>
```

I nomi precedenti funzionano fino al 1º gennaio 2027. Le classi `elevation-{n}` corrispondono alle nuove coppie: `0` equivale a `bg-surface-page shadow-flat`, `1` a `bg-surface-card shadow-raised`, `2` e `3` a `bg-surface-popup shadow-overlay`, `4` e `5` a `bg-surface-popup-nested shadow-modal`. Nel nuovo markup usa le coppie. Vedi la tabella in [Aggiornare un progetto](/it/guide/connection/updating/#nuovi-nomi-delle-ombre) e la voce `utility-c20-elevation-former` nel registro delle modifiche.

### Elevazione nel CSS del progetto

Un livello è composto da superficie e ombra. Usale insieme, perché la sola ombra non distingue il livello nel tema scuro.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### Configurazione nel tema

Per modificare le ombre usa le variabili del livello o i due colori dell’ombra nel tema. Per esempio, nel tema scuro puoi rimuovere l’ombra del livello sovrapposto, che si distingue già dalla superficie:

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## Limiti

- Le classi `elevation-{n}` sono in dismissione dopo il 1º gennaio 2027 (`utility-c20-elevation-former`). `sf-upgrade` le individua e suggerisce la coppia da usare. La sostituzione richiede due classi e va applicata nel markup.
- Le due classi del livello impostano `background-color` e `box-shadow`. Altre classi di sfondo o di ombra applicate allo stesso elemento possono sovrascriverle.

## Vedi anche

- [Ombra del riquadro](/it/utilities/shadows/element-shadow/)
- [Superficie e ombra](/it/guide/colour/elevation/)
- [Colore di sfondo](/it/utilities/background/background-color/)
- [Bordi](/it/guide/size-and-type/borders-and-radii/#bordi)
