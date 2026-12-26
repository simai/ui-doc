---
title: "Colore del testo"
description: "Applica al testo un ruolo cromatico che si adatta automaticamente ai temi chiaro e scuro."
---

# Colore del testo

Le classi `color-*` impostano il colore tramite i ruoli del tema: testo su una superficie (`color-on-surface`), ruoli di accento e stato (`color-primary`, `color-error`) e testo sui relativi sfondi pieni. Ogni ruolo si adatta automaticamente ai temi chiaro e scuro. Non esistono classi per i singoli livelli della tavolozza. Per una tonalità che non corrisponde a un ruolo, usa la [tavolozza statica](/it/guide/colour/palettes/#palette-statica).

## Esempio

### Testo su una superficie

L’esempio mostra tre livelli di testo su una superficie normale, il testo su una superficie inversa e due colori indipendenti dal tema. Cambia tema: i ruoli cambiano colore mentre i valori `-fixed` rimangono invariati.

:::example {id="utilities/text-formatting/text-color" label="Ruoli del testo su una superficie"}
:::

### Accento e stato

Ruoli di accento e di stato su una superficie normale.

:::example {id="utilities/text-formatting/text-color-accent" label="Ruoli di accento e di stato"}
:::

### Testo su sfondo pieno

Il ruolo `color-on-*` è leggibile sullo sfondo pieno del ruolo `bg-*` corrispondente.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* su sfondo pieno"}
:::

### Testo e icona in un contenitore

Su un contenitore con sfondo tenue `bg-*-container` usa `color-on-*-container` per il testo e `color-on-*-container-graphic` per le icone.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container e -graphic"}
:::

### Stati

Il prefisso applica il colore solo nello stato indicato. Passa il puntatore sul primo esempio, sposta il focus sul secondo con Tab o un clic e tieni premuto il terzo.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus: e active:"}
:::

### Valori speciali

`color-inherit` e `color-current` ereditano il colore del genitore anche per gli elementi che hanno un colore proprio, come i pulsanti. `color-transparent` rende invisibile il testo.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `color-{valore}` | `color: var(--sf-{valore})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{valore}` | `color: var(--sf-on-{valore})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{valore}` | `color: var(--sf-on-surface-{valore})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{valore}-container` | `color: var(--sf-on-{valore}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{valore}-container-graphic` | `color: var(--sf-on-{valore}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Le altre classi elencate nella voce `utility-c17-legacy-palette-classes` del registro sono in dismissione e funzionano fino al 2027-01-01. Nel nuovo markup scegli la classe di ruolo più vicina per tonalità, per esempio `color-on-surface` (vedi [Aggiornare un progetto](/it/guide/connection/updating/)).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — nessun prefisso; stati — `active:`, `focus:`, `hover:`. Esempio: `active:color-transparent`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Variabili

Le classi usano questi token del tema. Modificare un token influisce sulle classi, sui componenti e sul tema ovunque venga usato. Impostalo nel tema del progetto anziché su un singolo elemento. Consulta [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | definito dal tema |
| `--sf-on-hue` | definito dal tema |
| `--sf-on-hue-container` | definito dal tema |
| `--sf-on-hue-container-graphic` | definito dal tema |

## Utilizzo

### Testo su una superficie

Per il normale testo su una superficie sono disponibili tre livelli:

| Classe | Utilizzo |
|:---|:---|
| `color-on-surface` | Testo principale |
| `color-on-surface-variant` | Testo secondario: spiegazioni, didascalie e metadati |
| `color-on-surface-inverse` | Testo sulla superficie inversa `bg-surface-inverse` |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">Titolo e testo principale</h2>
  <p class="color-on-surface-variant">Descrizione secondaria o metadati</p>
</article>
```

`color-on-surface-fixed` e `color-on-surface-inverse-fixed` rimangono invariati al cambio di tema. Usali per il testo su uno sfondo anch’esso fisso, per esempio una fotografia.

### Accenti e stati

`color-primary`, `color-secondary` e `color-tertiary` applicano i ruoli di accento. `color-success`, `color-warning` e `color-error` applicano quelli di stato. `color-on-surface-disabled` imposta il colore del testo disabilitato. Per un messaggio informativo usa `color-info`.

Su uno sfondo colorato abbina i ruoli: con `bg-primary` usa `color-on-primary`, con `bg-primary-container` usa `color-on-primary-container`. L’abbinamento funziona anche quando `color-on-primary` è applicata a un elemento annidato: su uno sfondo pieno `bg-<ruolo>` l’elemento riceve il colore del testo previsto per quel fondo. Un `code` inserito in un riquadro colorato ne ricava automaticamente il colore di primo piano e la propria base cromatica, senza bisogno di una classe di colore separata. Il suffisso `-graphic` è destinato a icone e grafica sul contenitore. Per il testo usa la variante senza suffisso.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">Salvataggio non riuscito</span>
</div>
```

### Stati

I prefissi `hover:`, `focus:` e `active:` cambiano il colore rispettivamente al passaggio del puntatore, al focus e alla pressione. `focus:` si attiva ogni volta che l’elemento riceve il focus, anche con un clic.

```html
<a class="color-on-surface hover:color-primary" href="/it/">Documentazione</a>
```

## Limitazioni

- `color-secondary` identifica un accento cromatico, senza indicare l’importanza del testo. Per il testo secondario usa `color-on-surface-variant`.
- `--sf-surface-disabled` è un colore di riempimento quasi trasparente per elementi disabilitati. Applicato al testo lo rende illeggibile. Per il testo disabilitato usa `color-on-surface-disabled`.
- Non esiste una classe predefinita per il token `--sf-on-surface-muted`. È meno marcato di `--sf-on-surface-variant`. Se il progetto richiede questo livello, definisci una classe e verificane il contrasto in entrambi i temi:

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- La famiglia non ha prefissi di larghezza: il colore del testo non cambia con la larghezza dello schermo.
- Il colore da solo non comunica il significato a tutti. Accompagna gli stati di errore e successo con testo o icone.

## Vedi anche

- [Ruoli cromatici](/it/guide/colour/colour-roles/)
- [Colori e temi](/it/guide/colour/palettes/)
- [Colore di sfondo](/it/utilities/background/background-color/)
