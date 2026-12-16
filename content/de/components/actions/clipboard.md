---
title: "In die Zwischenablage kopieren"
description: "Einen festen Wert oder den Text eines anderen Elements in die Zwischenablage kopieren und das Ergebnis melden."
profile: reference
---

# In die Zwischenablage kopieren

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Mit einer Schaltfläche lassen sich Befehle, Schlüssel oder Bestellnummern kopieren. Als Quelle dient ein fester Wert oder der Text eines anderen Elements. Platzieren Sie die Schaltfläche neben dem Text. Der Text sollte sichtbar bleiben, damit er sich auch von Hand auswählen lässt. Die [Smart-Komponente zum Kopieren](/de/smart/actions/copy-button/) bringt Beschriftung und Tooltip mit. Für eigene Schaltflächen verwenden Sie die hier beschriebenen Attribute.

## Beispiel

:::example {id="components/clipboard/overview" label="Befehl kopieren"}
:::

## Markup

Das Beispiel verwendet einen nativen `<button type="button">` mit einem Symbol der Klasse `sf-icon`. Ein Attribut gibt an, was kopiert werden soll. Dafür ist keine eigene CSS-Klasse erforderlich. Für die Darstellung gelten die üblichen Schaltflächenklassen. Ohne diese Klassen zeigt der Browser seine Standardschaltfläche. Direkt neben Text eignet sich eine Symbolschaltfläche ohne Hintergrund mit `sf-icon-button sf-icon-button--icon sf-icon-button--plain`.

- `data-sf-copy` enthält den zu kopierenden Wert, etwa `data-sf-copy="BE-2048"`.
- `data-sf-copy-target` verweist über `#id` auf ein Element, dessen gesamter Text kopiert wird. Bei `<input>` und `<textarea>` wird `value` gelesen, bei Codeblöcken der Text ohne Zeilennummern. Sind beide Quellattribute gesetzt, meldet die Komponente einen Fehler.
- Dieselben Attribute funktionieren auf `sf-button` und `sf-button-icon`.
- Hat die Schaltfläche keinen sichtbaren Text, benennen Sie die Aktion mit `aria-label`, etwa „Bestellnummer kopieren“.
- Mit `data-success` und `data-error` legen Sie die Rückmeldungen fest. Die Standardmeldung bei Erfolg lautet „Kopiert“. Das Ziel für die Ansage eines Screenreaders geben Sie mit `data-status="#id"` an. Ohne dieses Attribut erzeugt die Komponente hinter der Schaltfläche einen visuell ausgeblendeten Statusbereich.
- `data-duration` legt in Millisekunden fest, wann das ursprüngliche Symbol wieder erscheint. Zulässig sind 1000 bis 10000, der Standardwert ist 2000.

## Varianten

### Darstellung

Neben Text, in einem Codeblock oder an einem Eingabefeld empfiehlt sich die [Symbolschaltfläche ohne Hintergrund](/de/components/actions/icon-buttons/#ohne-hintergrund) mit `sf-icon-button--plain`. Ihr Symbol erscheint in Ruhe gedämpft, beim Überfahren in der normalen Farbe und beim Drücken in der Primärfarbe. In einer Werkzeugleiste können Sie dieselbe Aktion als Symbolschaltfläche mit Hintergrund oder als [beschriftete Schaltfläche](/de/components/actions/buttons/) darstellen.

:::example {id="components/clipboard/appearance" label="Darstellungsvarianten"}
:::

### Größe

Die Größenklassen richten sich nach dem verwendeten Schaltflächentyp. Symbolschaltflächen unterstützen `sf-icon-button--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` und `--size-3` auf der gemeinsamen Höhenskala. Verwenden Sie neben Text der Stufe `1/2` eine Schaltfläche derselben Stufe.

:::example {id="components/clipboard/sizes" label="Größen der Kopierschaltfläche"}
:::

### Position

`sf-clipboard--overlay` · [Klassenreferenz](#klassen)

Bei einem mehrzeiligen Textblock setzt `sf-clipboard--overlay` die Schaltfläche in die obere Ecke am Ende der Leserichtung. Der Block benötigt `position: relative` oder die Hilfsklasse `relative`. Bei einem einzeiligen Befehl, Code oder Link bleibt die Schaltfläche im Textfluss: Verwenden Sie für die Zeile `flex items-cross-center gap-1/2` und setzen Sie die Schaltfläche hinter den Text.

:::example {id="components/clipboard/position" label="Schaltfläche über dem Block und in der Textzeile"}
:::

## Zustände

### Kopiervorgang

Während des Schreibens setzt das Skript `aria-disabled="true"`. Eine erneute Betätigung löst keinen weiteren Kopiervorgang aus. Anschließend entfernt das Skript das Attribut.

Das Symbol erscheint währenddessen gedämpft. Die Schaltfläche reagiert optisch weder auf Überfahren noch auf Drücken und zeigt den normalen Mauszeiger. Der Tastaturfokus bleibt erhalten.

:::example {id="components/clipboard/state-pending" label="Laufender Kopiervorgang"}
:::

### Ergebnis

Bei Erfolg wechselt das Symbol standardmäßig für zwei Sekunden zu `check`. Der Screenreader liest die Meldung aus `data-success` bei der nächsten Gelegenheit vor. Bei einem Fehler erscheint `error`, und über der Schaltfläche steht die Meldung aus `data-error`. Verweigert der Browser das Kopieren, markiert das Skript den Quelltext und fordert zum Drücken von Strg+C auf (auf dem Mac ⌘C). Die benachbarten Elemente behalten ihre Position. Im Beispiel fehlt das Zielelement der zweiten Schaltfläche. Betätigen Sie beide, um die Rückmeldungen zu vergleichen.

:::example {id="components/clipboard/state-result" label="Erfolgreiches und fehlgeschlagenes Kopieren"}
:::

## Barrierefreiheit

- Verwenden Sie einen nativen `<button>`. Er erhält den Tastaturfokus und lässt sich mit der Eingabe- oder Leertaste auslösen.
- Der zugängliche Name nennt den kopierten Inhalt, etwa „Befehl kopieren“.
- Der Statusbereich trägt `role="status"`, `aria-live="polite"` und `aria-atomic="true"`, damit Screenreader das Ergebnis vorlesen.
- Bei Symbolschaltflächen zeigt der Framework-Tooltip den Namen beim Überfahren und bei Tastaturfokus an. Ein zusätzliches `title`-Attribut ist entbehrlich.
- Lassen Sie den kopierten Text auf der Seite sichtbar und auswählbar.
- Im Modus für hohen Kontrast verwenden Symbol und Fokusring Systemfarben.
- Die Position über dem Textblock folgt der Schreibrichtung. Bei rechtsläufigem Text liegt die Schaltfläche rechts oben, bei linksläufigem Text links oben.

## JavaScript

Das Skript initialisiert Schaltflächen mit `data-sf-copy` oder `data-sf-copy-target` beim Laden und erkennt später eingefügte Schaltflächen. `SF.Clipboard` stellt drei Funktionen bereit.

- `SF.Clipboard.bind(button)` initialisiert eine Schaltfläche von Hand.
- `SF.Clipboard.copy(button)` kopiert ihren Wert wie beim Betätigen.
- `SF.Clipboard.unbind(button)` löst die Bindung und entfernt den automatisch angelegten Statusbereich.

In einem sicheren Browserkontext erfolgt der Zugriff über `navigator.clipboard`. Steht diese Schnittstelle nicht zur Verfügung, verwendet das Skript ein vorübergehend angelegtes, ausgeblendetes Feld. Mit `SF.copyText` können Sie denselben Vorgang ohne Schaltfläche auslösen.

Die Schaltfläche sendet folgende Ereignisse, die im DOM aufsteigen:

| Ereignis | Zeitpunkt | `detail` |
|:---|:---|:---|
| `sf:copy-success` | Der Wert wurde kopiert. | `method`: `native` oder `legacy`. `text`: der kopierte Text. |
| `sf:copy-error` | Der Wert konnte nicht kopiert werden. | `code`: `missing_source`, `missing_target`, `ambiguous_source`, `empty_source` oder `denied` (der Browser hat den Zugriff verweigert). |

Das Beispiel fängt beide Ereignisse ab und zeigt unter der Schaltfläche den kopierten Text oder den Fehlercode an.

:::example {id="components/clipboard/events" label="Ereignisse beim Kopieren" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

Die Komponente registriert die Klasse `Copy`. Sie erzeugt eine Schaltfläche aus den Parametern `text`, `copy`, `done`, `error`, `label`, `size`, `type` und `scheme`. Mit dem Ereignis `sf-loader-init` auf `window` steht `SF.Loader` bereit. Nach der Registrierung übergibt `SF.Loader.ready('Copy', callback)` die Klasse an den Callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'BE-2048', label: 'Bestellnummer kopieren', done: 'Bestellnummer kopiert'}});
  document.querySelector('#order').append(copy.render());
}));
```

## Klassen

| Element | Klassen |
|:---|:---|
| Bestandteile | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| Modifikatoren | `sf-clipboard--overlay` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## Variablen

Die internen Variablen verbinden die Modifikatoren mit den einzelnen Teilen der Komponente. Namen und Aufbau können sich ändern. Passen Sie die Darstellung des Projekts über gemeinsame Tokens an. Für Änderungen am inneren Aufbau einer Smart-Komponente verwenden Sie deren Vorlage. Siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen).

| Variable | Standardwert | CSS-Eigenschaft oder Variable |
|:---|:---|:---|
| `--sf-clipboard--box` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-clipboard--overlay`: `var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-clipboard--overlay`: `var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | Im Basisstil nicht gesetzt. Beispiel für einen Modifikator: `.sf-clipboard--overlay`: `var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## Siehe auch

- [Kopierschaltfläche](/de/smart/actions/copy-button/) — Smart-Komponente zum Kopieren des Inhalts eines anderen Elements mit Rückmeldung
- [Symbolschaltflächen](/de/components/actions/icon-buttons/)
- [Syntaxhervorhebung](/de/components/content/highlight/)
