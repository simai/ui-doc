---
title: "Markenfarben für Hintergründe"
description: "Füllt den Element mit dem markenbezogenen Farbton der Sozialen Netzwerke oder des Dienstes – z. B. für „Teilen“-Buttons und Profile-Links."
---

# Markenfarben für Hintergründe

Die Klassen `bg-{Dienst}` setzen die Markenfarbe eines sozialen Netzwerks oder Messengers als Hintergrund. Sie eignen sich für Teilen-Schaltflächen und Profilverweise, bei denen der Dienst an seiner Farbe erkennbar sein soll.

## Beispiel

### Dienstfarben

Jedem Beispiel ist eine Klasse zugeordnet, die es einhüllt.

:::example {id="utilities/background/background-color-brand" label="Markenfarben"}
:::

### Farbe beim Hinzufügen

Beim Hinzufügen des Präfixes `hover:` wird die Farbe des Dienstes beim Positionieren des Mauszeigers angezeigt.

:::example {id="utilities/background/background-color-brand-hover" label="hover:bg-whatsapp und hover:bg-telegram"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-fb` | `background-color: #2B74E1` | — |
| `bg-fb-messenger` | `background-color: #e72c83; background-image: linear-gradient(to bottom, #e72c83 0%, #a742c6 100%)` | — |
| `bg-youtube` | `background-color: #F60D00` | — |
| `bg-whatsapp` | `background-color: #30B944` | — |
| `bg-instagram` | `background-color: #d6249f; background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%)` | — |
| `bg-wechat` | `background-color: #2CAD19` | — |
| `bg-tiktok` | `background-color: #000000; .bg-tiktok:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tiktok:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-sinaweibo` | `background-color: #E32429` | — |
| `bg-qq` | `background-color: #000000; .bg-qq:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-qq:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-telegram` | `background-color: #36A7E7` | — |
| `bg-snapchat` | `background-color: #FDFC02` | — |
| `bg-kuaishou` | `background-color: #F74908` | — |
| `bg-qzone` | `background-color: #FACE00` | — |
| `bg-pinterest` | `background-color: #CD0900` | — |
| `bg-twitter` | `background-color: #349AEF` | — |
| `bg-reddit` | `background-color: #F74502` | — |
| `bg-quora` | `background-color: #B92C26` | — |
| `bg-skype` | `background-color: #00aff0; background: linear-gradient(#88d9f8, #00aff0)` | — |
| `bg-msteams` | `background-color: #2C3794` | — |
| `bg-linkedin` | `background-color: #2466C2` | — |
| `bg-vk` | `background-color: #0077FF` | — |
| `bg-viber` | `background-color: #7360F2` | — |
| `bg-vimeo` | `background-color: #1AB7EA` | — |
| `bg-ok` | `background-color: #EE8208` | — |
| `bg-tumblr` | `background-color: #001935; .bg-tumblr:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tumblr:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-behance` | `background-color: #0057FF` | — |
| `bg-soundcloud` | `background-color: #FF5500` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:bg-fb`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |

## Anwendung

Die Marke-Farbe ändert sich nicht gemeinsam mit der Thematik. Wählen Sie die Farbe des Textes und des Symbols selbst und prüfen Sie den Kontrast: Bei heller Hintergrundfarbe (`bg-snapchat`, `bg-qzone`) ist ein dunkler Text erforderlich, bei allen anderen Fällen ein heller Text.

```html
<a class="inline-flex items-center gap-1 p-x-3 p-y-2 radius-ui bg-telegram color-on-surface-inverse-fixed"
   href="https://t.me/share/url?url=…">Telegram</a>
```

Halten Sie für eine ruhige Reihe von Knöpfen eine neutrale Färbung und zeigen Sie den Farbton des Dienstes nur beim Hovern an:

```html
<a class="p-x-3 p-y-2 radius-ui bg-surface-container color-on-surface hover:bg-vk" href="…">VK</a>
```

## Einschränkungen

- `bg-fb-messenger` im Ausgabe schreibt den Element nicht: die Klasse schreibt den Gradienten in die Eigenschaft `background-color`, und der Browser wirft dieses Wert weg.
- `bg-instagram` und `bg-skype` definieren den Gradient der Eigenschaft `background`; dieser Klasse wird das Hintergrundbild, die Größe und die Position, die von anderen Klassen festgelegt sind, entfernt.
- Das Familien-Attribut für die Bildschirmbreite existiert nicht; es gibt nur `hover:`.

## Siehe auch

- [Hintergrundfarbe](/de/utilities/background/background-color/)
- [Textfarbe](/de/utilities/text-formatting/text-color/)
