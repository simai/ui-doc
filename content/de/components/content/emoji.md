---
title: "Emoji"
description: "Die Komponente wird zum 1. Januar 2027 eingestellt. Schreiben Sie Emojis in neuem HTML direkt als Zeichen ohne CSS-Klasse."
profile: reference
---

# Emoji

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` wird aus SIMAI Framework entfernt (C187 (8)). Die Komponente behält ihr Verhalten bis zum 2027-01-01 bei. Ihre erste Verwendung auf einer Seite wird in `SF.deprecations` protokolliert. Schreiben Sie Emojis in neuem HTML direkt als Zeichen, ohne CSS-Klasse. Verwenden Sie für Zustände und Aktionen [Symbole](/de/components/content/icons/) und Text.

Die folgende Referenz beschreibt das bisherige HTML für Seiten, auf denen die Komponente bereits verwendet wird.

## Beispiel

:::example {id="components/emoji/overview" label="Emoji im Fließtext"}
:::

## HTML-Struktur

Das Beispiel oben zeigt den minimalen Aufbau: Das Zeichen steht in einem `<span class="sf-emoji">`.

- Ohne Größenklasse verwendet das Emoji wie normaler Text die Stufe `1`.
- Verwenden Sie für bedeutungstragende Emojis `role="img"` mit `aria-label` und für rein dekorative Emojis `aria-hidden="true"` (siehe „Barrierefreiheit“).

## Varianten

### Größe

Die Größen `1/3`, `1/2`, `1`, `2` und `3` entsprechen den Textgrößen. Wählen Sie dieselbe Stufe wie für den umgebenden Text. Ein größeres Zeichen erhöht die Zeilenhöhe: Größe 2 macht eine Textzeile der Stufe 1 statt 24 px nun 28 px hoch, Größe 3 erhöht sie auf 36 px. Stellen Sie große Emojis außerhalb des Absatzes dar.

:::example {id="components/emoji/sizes" label="Emoji-Größen"}
:::

## Barrierefreiheit

- Ein bedeutungstragendes Emoji benötigt `role="img"` und ein `aria-label`, das seine Bedeutung beschreibt. Andernfalls liest der Screenreader den systemeigenen Namen vor oder überspringt das Zeichen.
- Blenden Sie dekorative Symbole mit `aria-hidden="true"` aus.
- Ergänzen Sie Emojis für Statusmeldungen, Fehler oder Aktionen immer durch Text.

:::example {id="components/emoji/semantics" label="Bedeutungstragendes und dekoratives Emoji"}
:::

## JavaScript

Das HTML für `sf-emoji` funktioniert ohne Skript. Die Komponente registriert die Klasse `Emoji`. Sie erzeugt das Element aus den Parametern `emoji` (Zeichen), `name` (Kurzcode anstelle eines Zeichens), `label` oder `title` (zugänglicher Name), `decorative` (für assistive Technologien ausblenden) und `size`. Ohne `decorative` setzt sie `role="img"` und `aria-label`. Die Komponente sendet keine Ereignisse.

Mit `skin` wählen Sie den Hautton: `1` bis `5` oder `light`, `medium-light`, `medium`, `medium-dark`, `dark`. Der Hautton gehört zum Zeichen selbst. Die Klasse hängt den Modifikator an Emojis an, die ihn unterstützen (etwa Hände oder Personen). Andere Zeichen bleiben unverändert.

Sobald `SF.Loader` verfügbar ist, wird an `window` das Ereignis `sf-loader-init` ausgelöst. `SF.Loader.ready('Emoji', callback)` übergibt dem Callback die registrierte Klasse.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'Feier', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'Hallo', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Größen | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-emoji`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## Siehe auch

- [Ikonen](/de/components/content/icons/)
