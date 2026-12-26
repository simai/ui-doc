---
title: "SVG-Füllung in Markenfarben"
description: "Füllt das SVG-Icon mit dem markentypischen Farbton der sozialen Netzwerk- oder Dienstleistungsplattform."
---

# SVG-Füllung in Markenfarben

Die Markenklassen setzen `fill` für SVG-Grafiken auf die Farbe des jeweiligen Dienstes. Beispiele sind `fill-telegram`, `fill-vk` und `fill-youtube`.

## Beispiel

### Farben

:::example {id="utilities/svg/svg-fill-brand" label="Markenfarben"}
:::

### Beim Hinzufügen

Führen Sie den Mauszeiger über das Symbol: Das neutrale Symbol erhält die firmenbezogene Farbe.

:::example {id="utilities/svg/svg-fill-brand-hover" label="Markenfarbe mit hover:fill-*"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:fill-fb`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Neutral Icon mit Farbe beim Hovern

Eine Reihe von Sozialmedien-Symbolen ist in einem neutralen Farbton dargestellt; das Markenfarbton erscheint beim Hovern:

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Die Hintergrundfarbe der Sozialen Netzwerkschaltfläche wird durch die Klassen [eigenen Hintergrundfarben](/de/utilities/background/background-color-brand/).

## Einschränkungen

- Die Firmenfarben werden durch eine Zahl definiert und ändern sich nicht mit der Thematik. `fill-tiktok` und `fill-qq` sind schwarz, `fill-tumblr` ist fast schwarz: auf dunkler Hintergrundfläche sind sie nicht sichtbar. Für eine dunkle Thematik geben Sie ein Hintergrundsymbol oder einen neutralen Farbton als Rolle vor.
- Ein Symbol-Link ohne Text benötigt eine Unterschrift: `aria-label` am Link.
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Füllungsfarbe](/de/utilities/svg/svg-fill-color/)
- [Hintergrundfarbe des Firmenfarbtons](/de/utilities/background/background-color-brand/)
