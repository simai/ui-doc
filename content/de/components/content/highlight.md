---
title: "Syntaxhervorhebung"
description: "Heben Sie die Syntax in Codeblöcken hervor und ergänzen Sie eine Werkzeugleiste mit Sprache und Kopierfunktion."
profile: reference
---

# Syntaxhervorhebung

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Die Syntaxhervorhebung färbt Code in `pre code` ein und ergänzt eine Werkzeugleiste mit Sprachbezeichnung und Kopierschaltfläche. Verwenden Sie die Komponente für Codebeispiele in Dokumentationen und Entwickleroberflächen. Für kurze Bezeichner im Fließtext genügt `code`.

## Beispiel

:::example {id="components/highlight/overview" label="Codeblock mit Syntaxhervorhebung"}
:::

## HTML-Struktur

Der Code steht als Text in `<pre><code data-lang="html">`. Das Skript ergänzt den Wrapper `sf-highlight sf-code-surface`, die Werkzeugleiste und den Scrollbereich automatisch.

- Legen Sie die Sprache mit `data-lang` oder einer `language-*` Klasse auf `code` fest. Unterstützte Sprachen umfassen `xml` (auch `html`), `css`, `scss`, `javascript` (`js`), `typescript` (`ts`), `json`, `bash` (`sh`, `shell`), `php`, `python`, `sql`, `yaml` (`yml`), `markdown` (`md`), `blade`, `dotenv` (`env`), `1c` und `plaintext` (`text`).
- Das Skript trimmt Leerzeichen und leere Zeilen vom Anfang und Ende des Codes.
- Entfliehen Sie Code in `code`, zum Beispiel `&lt;` für `<`.
- Lange Linien scrollen horizontal, bis der Benutzer das Einwickeln in die Symbolleiste ermöglicht. Code läuft immer von links nach rechts, auch auf Seiten von rechts nach links.

## Varianten

### Panel

`data-chrome` am Element `code` oder am umschließenden Element steuert die Leiste über dem Code. `auto` zeigt standardmäßig die Sprache und die Kopierschaltfläche. `none` zeigt nur den Code, etwa bei kurzen Ausschnitten im Fließtext. Bei `static` entfallen Leiste und Scrollcontainer. Verwenden Sie diese Einstellung, wenn die Seite beides selbst bereitstellt. Ein statischer Block erhält vom Framework weder Fokus noch Scrollfunktion. Damit lange Zeilen per Tastatur lesbar bleiben, muss die Seite wie im Beispiel selbst `tabindex="0"` setzen und Scrollen ermöglichen.

:::example {id="components/highlight/chrome" label="Block mit und ohne Werkzeugleiste"}
:::

### Dateiname

Setzen Sie `data-title` auf `code`, `pre` oder den Wrapper, um das Symbolleisten-Sprachen-Label durch einen Dateinamen zu ersetzen. Hervorhebung folgt immer noch `data-lang`. In einem Terminalblock (`sf-highlight--terminal`) ersetzt der Dateiname das Terminal-Label und das Symbol bleibt sichtbar.

:::example {id="components/highlight/title" label="Dateiname in der Werkzeugleiste"}
:::

### Lange Zeilen umbrechen

Neben der Kopiertaste bietet die Symbolleiste eine Wrap-Taste, die zwischen horizontalem Scrollen (Standard) und Umwickeln wechselt. Die Seite braucht keine zusätzliche Kontrolle.

Mit `data-wrap="true"` am umschließenden Element startet der Block mit Zeilenumbruch. Ist ein Umbruch für diesen Code ungeeignet, können Sie die Schaltfläche mit `data-wrap-control="none"` ausblenden. Die Schaltfläche gibt ihren Zustand über `aria-pressed` bekannt. Ihre Beschriftung lässt sich mit `data-wrap-label` anpassen.

:::example {id="components/highlight/wrap" label="Lange Zeilen umbrechen"}
:::

### Zeilennummern

Legen Sie `data-lines` auf `code` fest, um jede Zeile mit ihrer Nummer in einer separaten Spalte anzuzeigen. Verwenden Sie `data-lines="false"`, um die Nummerierung zu deaktivieren. Zahlen beginnen bei einem. Verwenden Sie `data-start`, um die reale Startzeile eines Auszugs anzugeben.

:::example {id="components/highlight/line-numbers" label="Zeilennummern"}
:::

### Sprache

Unterstützte Sprachen verwenden ihre eigene Hervorhebungs-Grammatik. Wenn die Sprache fehlt oder nicht unterstützt wird, zeigt der Block Klartext an und die Symbolleiste zeigt den Namen aus `data-lang` an. Das Attribut wrapper .s `data-highlight-state` akzeptiert `ready` und `unsupported`.

:::example {id="components/highlight/fallback" label="Bekannte und unbekannte Sprache"}
:::

## Barrierefreiheit

- Der Kopierbutton ist in der Seitensprache der zugängliche Name . Copy Code . Eine visuell versteckte Statusregion gibt das Ergebnis bekannt. Überschreiben Sie die Formulierung mit `data-copy-label` und `data-copy-success` auf `code` oder dem Wrapper.
- Die Scroll-Region nimmt Tastatur Fokus, so dass Benutzer eine lange Linie mit den Pfeiltasten lesen können.
- Zeilennummern sind vor assistive Technologie verborgen, so dass Bildschirmleser nur den Code bekannt geben.
- Halten Sie den Code lesbar ohne Hervorhebung. Farbe allein kann keine Bedeutung vermitteln.
- Im kontrastreichen Modus hat die Oberfläche einen Rand in der Systemtextfarbe.

## JavaScript

Skript markiert bei Seitenladen die Blöcke `pre code` sowie die später hinzugefügten Blöcke. Der Objekt `SF.Highlight` bietet zwei Funktionen:

- `SF.Highlight.highlight(code)` zeigt ein `code` Element, sofern nicht bereits hervorgehoben. Es gibt ein Versprechen mit `true` zurück.
- `SF.Highlight.refresh(target, source)` zeigt erneut alle Blöcke innerhalb von `target` an. Falls vorhanden, ersetzt der String `source` den Codetext. Gibt ein Versprechen mit der Liste der Blöcke zurück.

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

Die Komponente sendet keine Ereignisse aus. Sie stellt ihre Hervorhebungs-Engine als `window.hljs` aus und registriert sie unter `hljs`. `SF.Loader.ready('hljs', callback)` ruft die Funktion auf, sobald die Registrierung abgeschlossen ist. `SF.Loader` ist beim `sf-loader-init` Event auf `window` verfügbar.

## CSS-Klassen

**`sf-highlight`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-highlight` |
| Bestandteile | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| Modifikatoren | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-code-surface` |
| Bestandteile | `sf-code-surface__scroll` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-code-surface`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-highlight-radius` | Rundung des Codeblocks. Der Hüter, in dem der Codeblock ist, z. B. ein Codeblock in einer Chatnachricht — bestimmt die Rundung des Blocks. | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | Hintergrund füllen hinter der Symbolleiste und Code. | `var(--sf-surface-container)` |
| `--sf-highlight-color` | Standardtextfarbe für Code ohne Token-spezifische Farbe. | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | Farbe des Blockrandes und der Linie unter der Symbolleiste. | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | Breite des Blockrandes und der Linie unter der Symbolleiste. | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## Siehe auch

- [Kopieren in die Zwischenablage](/de/components/actions/clipboard/)
- [Dokument](/de/components/content/doc/)
- Rezepte: [Kopieren in die Zwischenablage](/de/recipes/notify/copy/)
