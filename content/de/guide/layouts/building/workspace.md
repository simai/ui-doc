---
title: "Arbeitsbereich"
description: "Liste, Gesprächsansicht und Bedienfeld an die verfügbare Breite anpassen und den Zustand des Arbeitsbereichs steuern."
---

# Arbeitsbereich

Ein **Arbeitsbereich** gliedert den Bildschirm einer Anwendung in Navigationsleiste, Liste, Hauptansicht und Panel. Ein Chat zeigt dort beispielsweise die Gesprächsliste, das geöffnete Gespräch und dessen Quellen an. Die Anordnung richtet sich nach der Breite des Arbeitsbereichs. Das funktioniert auch eingebettet in eine andere Seite oder in einem Seitenpanel. Die Stile liegen in `core.css`, das Skript in `core.js`. Beide sind bereits enthalten.

## Beispiel

:::example {id="guide/workspace/overview" label="Liste, Gespräch und Leiste"}
:::

## Markup

Bereiche sind direkte untergeordnete Elemente von `.sf-workspace` in dieser Reihenfolge; jede ist optional. Die Reihenfolge in der Struktur entspricht der Lesreihenfolge und der Übergänge über `Tab`. Die Arbeitsbereich nimmt die Höhe des Elternelements ein und wird jeweils selbst gesteuert.

- `.sf-workspace-rail` — Schiene;
- `.sf-workspace-list` — Liste;
- `.sf-workspace-main` — Hauptbereich, innerhalb dessen die Schaltfläche `.sf-workspace-back` liegt;
- `.sf-workspace-panel` — Leiste.

## Anpassung an die verfügbare Breite

| Breite des Blocks | Was ist auf dem Bildschirm angezeigt? |
| :--- | :--- |
| von einer breiten (64rem) | Schienen, Liste, Hauptbereich und offene Leiste nebenbei |
| von mittlerem (40rem) | Schienen, Liste und Hauptbereich; die offene Leiste fährt über die Oberfläche |
| bereits | Liste mit Schienen oder Hauptbereich; die offene Palette fährt über die Oberfläche |

Grenzen definieren Klassen, da der Anfrage an den Container Variablen nicht ausliest: `sf-workspace--split-g6`, `-h0`, `-h2`, `-h4` (32, 40, 48, 56rem; Standardwert `h0`) und `sf-workspace--wide-h4`, `-h6`, `-h8`, `-i0`, `-i2` (56, 64, 72, 80, 96rem; Standardwert `h6`). Die mittlere Grenze sollte kleiner als die breite sein.

Breiten der Bereiche – öffentliche Variablen:

| Variable | Standardmäßig | Was bestimmt |
| :--- | :--- | :--- |
| `--sf-workspace-rail` | `auto` | Breite des Schwellens; ohne Bedeutung – nach Inhalt |
| `--sf-workspace-list` | `var(--sf-g0)`, 20rem | die Breite der Liste neben dem Hauptbereich |
| `--sf-workspace-panel` | `var(--sf-g1)`, 22rem | Die Breite der Leiste – Spalte und Oberfläche |
| `--sf-workspace-gap` | `var(--sf-0)` | Abstand zwischen den Bereichen |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | Farbe der Linie zwischen den Bereichen |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | Hintergrund der Paneloberfläche |

Der Hauptbereich belegt den Rest. In dem Dokument mit dem Schreiben von rechts nach links steht der Schienenabschnitt rechts, und die Platte fährt links hinaus.

## Zustand

Das Zustandsdefiniert Attributen auf `.sf-workspace`:

- `data-sf-workspace-view="list"` oder `"main"` – welche Bereiche wird der enge Block angezeigt; sonst wird die Liste angezeigt. Der Mittelbreite des Attributs gilt nicht.
- `data-sf-workspace-panel="open"` — Leiste ist offen; ohne sie ist sie an keiner Breite sichtbar. Die offene Leiste bleibt offen, wenn die Breite gewechselt wird.
- `data-sf-workspace-list="hidden"` — die Liste ist bei jeder Breite nicht vorhanden, zum Beispiel, wenn ein Gespräch in der Seitenleiste einmal geöffnet ist; die „Zurück“-Buttons sind ebenfalls dann nicht vorhanden.

## Schmale Ansichten und Zurück-Schaltfläche

`.sf-workspace-back` ist nur im engen Block sichtbar, wenn die Hauptregion angezeigt wird und ein Zurück-Verbindung besteht. Ein Klick zeigt die Liste an; eine Aktivierung ist nicht erforderlich; um den Klick selbst zu verarbeiten, rufen Sie `preventDefault()` auf.

Markieren Sie die offene Zeile der Liste mit `aria-current`: beim Zurückkehren zur Liste fokussiert sich der Fokus auf diese Zeile. Bei Übergang in den Hauptbereich fokussiert sich der Fokus auf die Schaltfläche „Zurück“. Der Fokus wird nur dann verschoben, wenn der Bereich, in dem er war, ausgeblendet wurde.

## Überlagerndes Bedienfeld

Unterhalb der breiten Grenze schiebt sich die offene Leiste über den Hauptbereich, wobei der restliche Arbeitsbereich dunkler wird. Solange sie über dem Bereich liegt, verhält sie sich wie [ausfahrende Leiste](/de/smart/overlays/drawer/):

- Der Fokus verschiebt sich nach innen;
- Die übrigen Bereiche sind nicht verfügbar (`inert`), `Tab` bleibt in der Leiste;
- `Escape`, falls die Leiste der oberste Schicht ist und das Schließen durch Drücken auf die Verdunkelung erfolgt;
- Beim Schließen des Fokus kehrt er an die Stelle zurück, von der er ursprünglich geöffnet wurde.

Bei `prefers-reduced-motion: reduce` erscheint die Leiste ohne Bewegung.

## Beispielablauf

```js
const workspace = SF.workspace(element);
workspace.show('main');   // oder 'list'
workspace.panel(true);    // öffnen; panel(false) schließt, panel() schaltet um
workspace.view;           // 'list' oder 'main'
workspace.panelOpen;      // true oder false
workspace.layout;         // 'narrow', 'split' oder 'wide'
```

Die Attribute funktionieren ähnlich: Das Kern-Modul überwacht sie auf jeder `.sf-workspace`. Die Arbeitsbereich, der später eingefügt wurde, mit bereits geöffneter Palette, wird beim ersten Attributänderung, beim ersten Klick oder beim Aufruf von `SF.workspace(element)` erfasst; in diesem Fall müssen Sie ihn selbst aufrufen. Innerhalb des verschatteten DOM überwacht das Kern-Modul des Arbeitsbereichs nicht.

Bei dem Element treten Ereignisse auf, unabhängig davon, wie das Zustandsänderung erfolgt:

- `sf-workspace-view` — `detail: {view}`, bei dem der angezeigte Ansichttyp geändert wurde;
- `sf-workspace-panel` — `detail: {open}`, wenn die Palette geöffnet oder geschlossen wurde, aber nicht beim Übergang aus der Spalte in die Oberfläche.

Beim Beispiel der Schaltfläche werden `show()` und `panel()` ausgelöst, die Zeile unter der Arbeitsfläche zeigt `view`, `panelOpen` und `layout` an, der Protokoll zeigt die Ereignisse an. Beschränken Sie das Beispiel durch die Schaltfläche der Größe: bei geringer Breite ist nur ein Bildschirm sichtbar, die Leiste fährt über den Bereich hinaus.

:::example {id="guide/workspace/script" label="Arbeitsbereich aus Skript" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
