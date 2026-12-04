---
title: "Bestätigungscode"
description: "Erfassen Sie einen Einmalcode in einem Eingabefeld und zeigen Sie seine Zeichen in einzelnen Zellen."
profile: reference
---

# Bestätigungscode

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Das Codefeld nimmt einen Einmalcode aus einer Nachricht oder App entgegen und verteilt seine Zeichen auf sichtbare Zellen. Darunter liegt ein einziges natives Eingabefeld. Einfügen, automatisches Ausfüllen, Passwortmanager und Screenreader arbeiten deshalb mit dem gesamten Code.

## Beispiel

:::example {id="components/verification/overview" label="Sechsstelliger Code" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## HTML-Struktur

`div.sf-verification-form` enthält die Beschriftung `label.sf-verification-form-label`, `sf-verification` mit `input.sf-verification-input` und den Hinweis `sf-verification-form-hint`.

- Der Wrapper `sf-verification-form` trägt die Größenklasse und die Einstellungen. Setzen Sie `data-length` auf die Anzahl der Zeichen (Standard 6, maximal 12) und `data-mode` auf den akzeptierten Zeichensatz. Das Skript findet Kontrollen mit `.sf-verification-form`.
- `sf-verification` mit der gleichen Größenklasse rahmen die Zellen ab. Das Skript fügt die `sf-verification-cell` Zellen hinzu und versteckt sie vor assistiver Technologie.
- Ein `input.sf-verification-input` mit `type="text"` enthält den gesamten Code. Er ist transparent und überlagert die Zellen. Das Skript setzt `maxlength` auf die Codelänge und fügt `autocomplete="one-time-code"` und, für einen numerischen Code, `inputmode="numeric"` hinzu, falls diese Attribute fehlen.
- Verwenden Sie für die Beschriftung ein `label`, dessen `for` auf die `id` des Felds verweist. Setzen Sie den Hinweis neben die Beschriftung und verknüpfen Sie ihn über `aria-describedby` mit dem Feld. So gibt ein Screenreader die Beschriftung als Namen und den Hinweis als Beschreibung aus.
- Beschriftung und Hinweis sind optional. Ohne sichtbare Beschriftung benötigt das Feld `aria-label`.
- `sf-verification-separator` zeigt einen kurzen Strich zwischen Zellgruppen. `sf-verification-form-wrap` gehört zur früheren HTML-Struktur mit einem Eingabefeld pro Zelle, die CSS noch unterstützt. Für neues HTML benötigen Sie diese Konstruktion nicht.

## Varianten

### Darstellung

`sf-verification--filled` • [Bezugsklasse](#css-klassen)

Standardmäßig hat jede Zelle einen Rand. Stellen Sie `sf-verification--filled` auf `sf-verification` ein, um stattdessen eine Tonfüllung zu verwenden. Während das Feld Fokus hat, verwenden die Zellen einen Oberflächenhintergrund und einen Rand. In beiden Varianten verwendet die Zelle für das nächste Zeichen die Primärfarbe.

:::example {id="components/verification/styles" label="Zellen mit Rahmen und Hintergrund"}
:::

### Größe

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [Klassenreferenz](#css-klassen)

Wählen Sie eine der fünf Größen von `sf-verification--size-1/3` bis `sf-verification--size-3` auf dem Rahmen, mit passendem `sf-verification-form--size-*` auf dem Wrapper. Zellenhöhen entsprechen Tasten und Felder in der gleichen Größe: 28, 32, 40, 48, und 56 px, oder 24, 28, 36, 44, und 52 px auf Telefonen. Skalieren skaliert die Zellen und ihren Text zusammen. Passen Sie die anderen Felder in der Form.

:::example {id="components/verification/sizes" label="Größen des Codefelds"}
:::

### Zeichen

`data-mode="numeric"` (Standard) akzeptiert nur Ziffern. `data-mode="alphanumeric"` akzeptiert lateinische Buchstaben und Ziffern. Jeder andere Wert akzeptiert alle Zeichen außer Leerzeichen. Das Skript filtert Zeichen beim Tippen und Einfügen.

Der [smart code input](/de/smart/forms/code-input/) unterstützt ein benutzerdefiniertes Alphabet, das leicht verwechselte Zeichen wie 0, O, 1 und I, Großbuchstabenkonvertierung und Gruppierung wie 3 + 3 ausschließt.Verwenden Sie seine `charset`, `uppercase` und `groups` Attribute.

:::example {id="components/verification/modes" label="Zeichen"}
:::

### Länge

`data-length` setzt die Anzahl der Zellen und die Eingabegrenze. Falls weggelassen, verwendet das Steuerelement die Eingaben `maxlength`. Wenn beide fehlen, ist die Voreinstellung sechs Zeichen.

:::example {id="components/verification/length" label="Codes mit vier und sechs Zeichen"}
:::

## Zustände

Das native Feld steuert Fokus und Deaktivierung, eine Klasse am Wrapper kennzeichnet einen Fehler. Der Hover-Zustand erscheint automatisch.

### Fehler

Die Klasse `error` am umschließenden Element gibt den Zellen und dem Hinweis die Fehlerfarbe. Verknüpfen Sie den Fehlerhinweis über `aria-describedby` mit dem Eingabefeld und setzen Sie am Feld `aria-invalid="true"`. Sobald der Benutzer den Code neu eingibt, entfernt das Skript die Fehlerklasse und `aria-invalid`.

:::example {id="components/verification/state-error" label="Ungültiger Code"}
:::

### Nicht verfügbar

Das native `disabled` Attribut dimmt die Zellen. Das Feld kann keinen Fokus empfangen und wird aus Formular-Einreichungen weggelassen.

:::example {id="components/verification/state-disabled" label="Deaktiviertes Codefeld"}
:::

### Fokus

Focus hebt die Zelle hervor, die das nächste Zeichen erhält. Klicken oder Drücken von Tab erzeugt den gleichen Fokusstil wie in Textfeldern. Ein 2 px Rand in der Fokusfarbe sitzt innerhalb der Zelle, ohne ihre Größe zu ändern oder einen äußeren Ring hinzuzufügen. Klicken Sie auf das Beispielfeld oder drücken Sie Tab, um es zu fokussieren.

:::example {id="components/verification/state-focus" label="Code mit Tastaturfokus"}
:::

## Barrierefreiheit

- Der Code wird in ein einziges Feld eingegeben: Der Screenreader liest ihn vollständig, nicht Zeichen für Zeichen. Die Felder sind von Hilfstechnologien ausgeblendet.
- `autocomplete="one-time-code"` lässt ein Telefon einen Code aus einer Nachricht automatisch ausfüllen. Einfügen füllt auch den gesamten Code aus.
- Code-Nummern laufen immer von links nach rechts, auch in rechts nach links.
- Verwenden Sie den Hinweis, um dem Benutzer zu sagen, wie viele Zeichen eingegeben werden und wo der Code gefunden werden soll. Beschreiben Sie Fehler im Text.
- Im erzwungenen Farbmodus verwenden die Zellen und Fokusrand Systemfarben.

## JavaScript

Das Eingeben des endgültigen Zeichens versendet das blubble `verification:complete` Ereignis auf dem Wrapper. `detail.value` enthält den Code. Die Bewerbung entscheidet, ob das Formular eingereicht werden soll.

:::example {id="components/verification/complete" label="Bestätigungscode prüfen" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` stellt drei Funktionen frei. Geben Sie den Wrapper oder ein Element darin als `target`.

| Funktion | Funktion |
|:---|:---|
| `SF.Verification.getValue(target)` | Gibt den eingegebenen Code nach `data-mode` zurück. |
| `SF.Verification.setValue(target, value)` | Schreibt den Code, aktualisiert die Zellen und gibt `true` zurück. Bei einem vollständigen Code wird `verification:complete` ausgelöst. |
| `SF.Verification.initAll(root)` | Initialisiert Codefelder innerhalb von `root`. Das Skript initialisiert neue Codefelder auf der Seite automatisch. |

## CSS-Klassen

**`sf-verification`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-verification` |
| Bestandteile | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| Modifikatoren | `sf-verification--filled` |
| Größen | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-verification-form` |
| Bestandteile | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| Modifikatoren | `sf-verification-form--filled` |
| Größen | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-verification`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-verification-background-color` | Zellenfüllung im Ruhezustand: Oberfläche als *bordered*, tonale Füllung als *filled*; bei *filled* im Fokus, Fehler und nicht erreichbare Felder sind eigen. | `var(--sf-transparent)` (abhängig von Darstellung) |
| `--sf-verification-border-color` | Zellgrenze in Ruhe. Hover, Strom, Fehler und deaktivierte Staaten verwenden ihre eigenen Grenzen. Gefüllte Zellen haben keine Ruhegrenze. | `var(--sf-outline)` |
| `--sf-verification-border-width` | Dicke der Zellrandlinie | `var(--sf-px)` |
| `--sf-verification-radius` | Eckradius der Zellen und der Fokusring um sie herum. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | Zeichenfarbe. Fehler und deaktivierte Zustände verwenden ihre eigenen Farben. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | Zellbreite und -höhe. Wenn eingestellt, gilt dieser Wert für jede Größe. | `var(--sf-ui-1--control-height)` (abhängig von Größe) |
| `--sf-verification-gap` | Abstand zwischen den Zellen. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | Zellenumrandung für einen Codefehler. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-verification`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-verification--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-verification--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## Siehe auch

- [Textfelder](/de/components/forms/inputs/)
