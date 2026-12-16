---
title: "Mehrzeiliges Textfeld"
description: "Erfassen Sie Kommentare, Beschreibungen oder andere mehrzeilige Texte."
profile: reference
---

# Mehrzeiliges Textfeld

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

Ein mehrzeiliges Textfeld erfasst Kommentare, Beschreibungen und anderen freien Text mit Zeilenumbrüchen. Für kurze einzeilige Werte verwenden Sie ein [Textfeld](/de/components/forms/inputs/).

## Beispiel

:::example {id="components/textarea/overview" label="Kommentarfeld mit Hinweis"}
:::

## HTML-Struktur

`label.sf-textarea` enthält die Beschriftung `sf-textarea-label`, das native `<textarea>` und den Hinweis `sf-textarea-hint-text-wrap`.

- Verwenden Sie `<label class="sf-textarea">` mit einer Größenklasse, einer Erscheinungsklasse (`sf-textarea--bordered` oder `sf-textarea--filled`) und den `flex flex-col` Utilities. Das Skript findet Felder mit `label.sf-textarea`.
- Platzieren Sie `sf-textarea-text` in `sf-textarea-label` für das Label. Das Skript verknüpft es mit dem Feld mit `aria-labelledby`, verbindet den Hinweis über `aria-describedby` und weist dem Feld ein `id` zu, wenn es eines fehlt.
- Der native `<textarea>` enthält den Wert `name`, `rows`, `maxlength`, `minlength`, `placeholder`, `autocomplete`, `inputmode`, `spellcheck` und `wrap`. Der Browser validiert und übermittelt ihn ohne zusätzlichen Code. Stellen Sie die Anzahl der sichtbaren Zeilen mit `rows` ein.
- Der Hinweis ist optional. Halten Sie ein separates Etikett, weil der Platzhalter als Benutzertypen verschwindet.

## Varianten

### Darstellung

`sf-textarea--bordered`, `sf-textarea--filled` • [Bezugsklasse](#css-klassen)

Verwenden Sie `sf-textarea--bordered` für einen dünnen Rand vor dem Seitenhintergrund oder `sf-textarea--filled` für eine klangliche Oberfläche in dichten Formen in Karten. Wenn ein ausgefülltes Feld Fokus hat, nimmt es den gleichen Oberflächenhintergrund wie ein umrandetes Feld. Beide Varianten verhalten sich in allen Zuständen gleich. Verwenden Sie ein Erscheinungsbild in einer Form.

:::example {id="components/textarea/variants" label="Feld mit Rahmen oder Hintergrund"}
:::

### Ohne Rahmen

`sf-textarea--flush` • [Bezugsklasse](#css-klassen)

`sf-textarea--flush` ist für Felder innerhalb eines zusammengesetzten Bedienelements gedacht, etwa für den Nachrichteneditor. Rahmen, Hintergrund, Schatten und Fokusdarstellung kommen vom umschließenden Element. Das Feld selbst hat weder Rahmen noch Hintergrund, Schatten, Eckenradius, seitliche Innenabstände, Ziehgriff oder Fokusring. Das gilt auch beim Überfahren und Drücken. Der obere und untere Innenabstand entspricht dem Abstand eines umrandeten Felds einschließlich seiner Rahmenlinie. Der Text steht daher auf derselben Höhe wie in Eingabefeldern und Schaltflächen gleicher Größe. Ein einzeiliges Feld ist ebenso hoch wie diese Elemente. Die automatische Höhe mit `data-auto-grow`, `data-min-rows` und `data-max-rows` funktioniert wie bei den anderen Varianten.

Zeigen Sie den Fokus auf die Composite-Steuerung mit einer Kontur mit `:has(:focus-visible)`, wie im Beispiel. Das Feld selbst zeichnet keine Fokusanzeige. Geben Sie dem Feld einen zugänglichen Namen durch ein sichtbares Etikett oder `aria-label`. Das Parent steuert die Polsterung um den Text. `--sf-textarea-padding-block` und `--sf-textarea-padding-inline` noch die Feld-eigene Polsterung anpassen.

:::example {id="components/textarea/flush" label="Ohne Rahmen"}
:::

### Größe

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [Klassenreferenz](#css-klassen)

Die fünf Größen `sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2` und `sf-textarea--size-3` entsprechen Textfeldern und Schaltflächen. Ein einzeiliger Textbereich ist so groß wie ein Textfeld der gleichen Größe (28, 32, 40, 48 oder 56 px auf dem Desktop). Die Größenverteilung skaliert Label, Text, Hinweis und Polsterung. Passen Sie die anderen Felder und Schaltflächen in der Form an.

Auf Touchscreen-Handys ist Feldtext mindestens 16 px, um zu verhindern, dass iOS Safari im Fokus zoomt. Die Linienhöhe und die Feldhöhe folgen immer noch der Größeneinstellung. Diese Regel gilt für alle Framework Felder und für Ihre Seiteeigene `input`, `textarea` und `select` Elemente.

:::example {id="components/textarea/sizes" label="Größen des mehrzeiligen Textfelds"}
:::

### Breite

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Referenz](#css-klassen)

Wählen Sie die Breite nach dem erwarteten Inhalt. `short` entspricht 20 Zeichen für Datum, Zahl oder Code, `medium` 28 Zeichen für Name oder Telefonnummer und `long` 44 Zeichen für Pfad, E-Mail- oder Postadresse. Setzen Sie die Klasse am Wurzelelement `.sf-textarea`. Das Feld bleibt auf diese Breite und auf die Breite seines Containers begrenzt. Bei 16 px Textgröße entsprechen die Stufen 160, 224 und 352 px, in kompakter Darstellung und auf dem Smartphone 140, 196 und 308 px. Ohne Breitenklasse füllt das Feld den Container. Die Smart-Komponente `sf-input-textarea` setzt mit `width="short | medium | long"` dieselbe Klasse, sodass die Breite bereits beim ersten Anzeigen stimmt.

:::example {id="components/textarea/width" label="Breite des mehrzeiligen Textfelds"}
:::

### Bestandteile

Das Etikett ist erforderlich. Das Sternchen `sf-textarea-required` markiert ein erforderliches Feld visuell und wird von der Hilfstechnologie ausgeblendet. Stellen Sie das `required` Attribut auf `<textarea>` ein, um die Anforderung zu übermitteln. Wenn das Zeichen das Sternchen enthält, setzt das Skript `required` automatisch. Verwenden Sie `sf-textarea-hint-text-wrap` für einen dauerhaften Hinweis unterhalb des Feldes.

:::example {id="components/textarea/composition" label="Bestandteile"}
:::

### Größenänderung

`sf-textarea--resize` • [Bezugsklasse](#css-klassen)

Das Feld hat standardmäßig keinen Größen-Handle. In Formularen wächst es mit dem Text (siehe      .Automatische Höhe ). Verwenden Sie `sf-textarea--resize` nur, wenn ein festes Höhenfeld einen vertikalen Größen-Handle benötigt. Touchscreens zeigen den Griff nie an, da das Eckziel für einen Finger zu klein ist.

:::example {id="components/textarea/resize" label="Optionen für die Größenänderung"}
:::

### Höhe am Text ausrichten

`sf-textarea--auto-grow` • [Bezugsklasse](#css-klassen)

Legen Sie `data-auto-grow` auf `<textarea>` oder die Klasse `sf-textarea--auto-grow` auf dem Root fest, um die Feldhöhe an den Text anzupassen. Setzen Sie Grenzen mit `data-min-rows` (Standard 1) und `data-max-rows` (standardmäßig kein Maximum). Sobald es das Maximum erreicht hat, scrollt das Feld intern. Es schrumpft erneut, wenn Text entfernt wird. Eine Zeile entspricht einem Textfeld der gleichen Größe. Jede weitere Zeile fügt eine Zeilenhöhe hinzu. Das Feld kann nicht manuell verkleinert werden, und `Enter` fügt einen Zeilenbruch ein. Verwenden Sie im Skript `autoGrow`, `minRows` und `maxRows`.

:::example {id="components/textarea/auto-grow" label="Höhe am Text ausrichten"}
:::

### Zeichenzähler

`sf-textarea--over` • [Bezugsklasse](#css-klassen)

Der Zeichenzähler steht am Ende der Zeile unter dem Feld. `sf-textarea-message` enthält den Hinweis `sf-textarea-hint-text-wrap` und den Zähler `sf-textarea-count` mit gleich breiten Ziffern. Der sichtbare Zähler bleibt für Screenreader ausgeblendet. Schreiben Sie die Zeichenzahl stattdessen in ein unsichtbares `sf-textarea-count-said` mit `aria-live="polite"` direkt nach dem Wrapper. Überschreitet der Text die Obergrenze, setzen Sie `sf-textarea--over` für die Fehlerfarbe des Zählers und `error` für den Fehlerrahmen. Das Smart-Feld zeigt den Zähler ab 80 % der Obergrenze automatisch an und setzt bei Überschreitung beide Klassen.

:::example {id="components/textarea/counter" label="Zeichenzähler"}
:::

### Code

`sf-textarea--code` • [Bezugsklasse](#css-klassen)

`sf-textarea--code` zeigt Text in einer monospaced Codeschrift ohne Umwickeln. Lange Linien scrollen horizontal innerhalb des Feldes. Um die Rechtschreibprüfung zu deaktivieren, geben Sie `<textarea>` das `spellcheck="false"` Attribut.

:::example {id="components/textarea/code" label="Eingabefeld für einen Code"}
:::

### Eingabemaske

Verwenden Sie eine Maske nur für ein bestimmtes Mehrlinienformat. Stellen Sie `data-mask="true"` und `data-mask-pattern` auf `<textarea>` ein. Im Muster stellt `0` eine Ziffer dar. Die Maske fügt andere Zeichen ein, einschließlich des Zeilenbruchs `&#10;`. Lassen Sie den Freiformtext entlarvt.

:::example {id="components/textarea/mask" label="Feld mit zweizeiliger Eingabemaske"}
:::

## Zustände

Zustände definieren native Attribut `<textarea>`; die Klasse auf der Hülle ist nur im Falle eines Fehlers erforderlich. Mausaufhoben zeigt den Komponenten selbst an.

### Nicht verfügbar

Das native `disabled` Attribut dimmt das Feld und seinen Text. Das Feld kann keinen Fokus empfangen und wird von Formular-Einreichungen weggelassen.

:::example {id="components/textarea/state-disabled" label="Beide Feldvarianten im deaktivierten Zustand"}
:::

### Schreibgeschützt

Das native `readonly` Attribut hält das Feld fokussierbar und lässt Benutzer Text auswählen und kopieren. Sein Wert wird mit dem Formular eingereicht. Beide Varianten entfernen den Hintergrund und verwenden einen leichteren Rand (`--sf-outline-variant`). Hover lässt das Aussehen unverändert.

:::example {id="components/textarea/state-readonly" label="Schreibgeschützt"}
:::

### Fehler

Stellen Sie `error` auf dem Wrapper und `<textarea>`, um die Grenze zu geben und geben Sie die Fehlerfarbe an. Legen Sie die Fehlermeldung in den Hinweis mit `data-field-message="error"`. Das Skript markiert das Feld mit `aria-invalid="true"` und verbindet die Nachricht mit `aria-errormessage`.

:::example {id="components/textarea/state-error" label="Beide Feldvarianten im Fehlerzustand"}
:::

### Fokus

Klicken oder Drücken von Tab gibt die gleiche Fokus-Anzeige: ein 2 px Rand innerhalb des Feldes in der Fokusfarbe gezeichnet, ohne äußeren Ring. Ein fokussiertes gefülltes Feld nimmt den gleichen Oberflächenhintergrund wie ein gerandetes Feld. Klicken Sie auf das Beispielfeld oder drücken Sie Tab, um es zu fokussieren.

:::example {id="components/textarea/state-focus" label="Feld mit Tastaturfokus"}
:::

## Barrierefreiheit

- Geben Sie ein sichtbares Etikett an und lassen Sie das Skript es mit dem Feld verbinden. Wenn kein sichtbares Etikett vorhanden ist, setzen Sie `aria-label` auf `<textarea>`.
- Das Skript verknüpft Hinweis und Fehlermeldung über `aria-describedby` mit dem Feld. Beschreiben Sie in der Fehlermeldung, wie sich der eingegebene Wert korrigieren lässt.
- Geben Sie die Zeichengrenze im Hinweis an. Allein mit `maxlength` verkürzt der Browser die Eingabe leise.
- Fehler melden Sie bitte im Text: Ein einziger Farbton ist nicht ausreichend. Im Modus der forcierten Farben wird das Fokusring-Element mit dem Systemfarbton dargestellt.
- Geben Sie einen Zeilenbruch ein, ohne das Formular zu übersenden.

## JavaScript

`SF.Textarea.setState(target, state)` ändert den Feldzustand. Übergeben Sie das Wrapper oder eines seiner Kinder als `target`. State-Felder umfassen `value`, `disabled`, `error` (oder `invalid`) und `errorMessage`. Das Skript schreibt Fehler auf den Hinweis und erstellt einen, falls nötig. Ein leerer String löscht ihn. Die Anwendung stellt den ursprünglichen Hinweistext wieder her. Wenn `value` sich ändert, erhält das Feld ein `input`-Ereignis.

Im Beispiel überprüft die Seite die Kommentarlänge bei der Einreichung und löscht den Fehler, sobald der Kommentar lang genug ist.

:::example {id="components/textarea/set-state" label="Fehler per Code setzen" preview=sandbox}
:::

Die Funktion gibt `false` zurück, wenn der Wrapper kein `<textarea>` enthält.

Die Komponente registriert die `Textarea` Klasse. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. Sobald die Klasse registriert ist, gibt `SF.Loader.ready('Textarea', callback)` sie an den Callback weiter.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'Kommentare', name: 'comment', required: false, placeholder: '', hint: 'Bis zu 500 Symbolen', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

Unterstützt werden `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` oder `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (oder `invalid`) mit `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap` sowie `mask` mit `maskPattern` oder `maskOptions`. Ohne Angaben ist das Feld freiwillig und hat weder Beschriftung noch Platzhalter. Geben Sie `label` an und ergänzen Sie `required` und `placeholder` nach Bedarf.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-textarea` |
| Bestandteile | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| Modifikatoren | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| Größen | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-textarea`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-textarea-background-color` | Feld füllen in Ruhe. Hover, Fokus, nur lesen, Fehler, und deaktivierte Zustände verwenden ihre eigenen Füllungen. | `var(--sf-transparent)` (abhängig von Darstellung) |
| `--sf-textarea-border-color` | Feldgrenze in Ruhe. | `var(--sf-outline)` (abhängig von Darstellung) |
| `--sf-textarea-color` | Eingegebene Textfarbe. Der deaktivierte Zustand verwendet seine eigene Farbe. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | Eckenradius des Felds. | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | Inline Polsterung vor und nach dem Text. | `calc(var(--sf-space-1) - var(--sf-px))` (abhängig von Größe) |
| `--sf-textarea-padding-block` | Padding über und unter dem Text. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` (abhängig von Größe) |
| `--sf-textarea-invalid-border-color` | Feldgrenze im Fehlerzustand für das umrandete Erscheinungsbild. | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-textarea`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea`: `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--auto-grow textarea[rows]`: `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-label`: `transparent` | `background-color` |
| `--sf-textarea-label--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-required`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-text`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea .sf-textarea-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea textarea:not(:disabled):not(.disabled):focus`: `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## Siehe auch

- [Textfelder](/de/components/forms/inputs/)
- [Textbereich intelligente Komponente](/de/smart/forms/textarea/)
