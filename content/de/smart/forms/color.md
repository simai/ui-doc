---
title: "Farbe"
description: "Wählt eine Framework-Palettenfarbe, eine Produktfarbe oder eine eigene Farbe, stellt die geerbte Farbe wieder her und erzeugt ein Site-Theme aus einer Markenfarbe."
---

# Farbe

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.1]{variant=outline scheme=on-surface size=1/2}

Das Farbfeld zeigt die gewählte Farbe als Muster und Code. Ein Klick öffnet den Framework-Farbdialog mit benannten Palettenfarben, vorhandenen Produktfarben, zuletzt verwendeten eigenen Farben und der Option „Eigene Farbe“. Nutzen Sie das Feld etwa für Markierungen, Diagrammreihen und die Gestaltung einer Website. Im Seitenkopf und auf der Seite „Darstellung“ kann dieselbe Auswahl die Markenfarbe für das Website-Theme festlegen.

## Beispiel

:::example {id="smart-components/color/overview" label="Ergebnis" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Das Feld braucht eine Beschriftung und für die Formularübermittlung einen Namen:

```html
<sf-input-color name="accent" label="Akzentfarbe" value="blue"></sf-input-color>
```

`label` beschriftet das Feld sichtbar und gibt ihm einen zugänglichen Namen. Wo keine sichtbare Beschriftung über dem Feld steht, etwa in einer Tabellenzeile oder einem Panel, setzen Sie `aria-label`. `value` ist der Name einer Palettenfarbe (`blue`, `green`) oder ein eigener Farbcode `#rrggbb`. Die Kurzschreibweise `#rgb` wird als vollständiger Kleinbuchstabencode gespeichert.

## Varianten

### Ansicht

`appearance` • Standardwert: `bordered` • [Referenz](#attribute)

Die Art gibt, was ein Farbmuster beschränkt: mit einem dünnen Rahmen (`bordered`, Standard), einem Feldrahmen (`outlined`) oder mit nichts (`plain`).

:::example {id="smart-components/color/appearance" label="Farbmuster"}
:::

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

Größe - die Stufe der Felder Skala `1/3`, `1/2`, `1`, `2` oder `3`: Nehmen Sie die gleiche wie bei den Feldern in der Nähe, damit die Farbe mit ihnen auf einer Linie.

:::example {id="smart-components/color/sizes" label="Größen 1/2, 1 und 2"}
:::

### Palette und eigene Farbe

`palette`, `custom` • standardmäßig sind beide `true` • [Referenz](#attribute)

Das Fenster öffnet sich auf der Palette: die Farben des SIMAI Framework mit den Namen. Die Farbe der Palette wird mit dem Namen (`blue`) gespeichert, der in jeder Sprache identisch ist, und die Farbe wählt das Thema: im dunklen Thema ist die gleiche "Blue" hell. Daher wird die Zeile, die mit der Farbe der Palette gekürzt ist, in beiden Themen gelesen.

"Swe" öffnet die Wahl jeder Farbe: das Feld der Fülle und Licht, den Farbton, die Pipette (wo sie von dem Browser angegeben wird) und die Code-Serie - die Art des Codes (Hex, RGB, HSL oder HSB) und der Code selbst.

`custom="false"` verlässt nur das Palette - so wählen Sie die Farbe der Zeichnung oder der Zeichnung, wo Ihre Farbe nicht benötigt wird. `palette="false"` löscht das Palette und das Fenster öffnet sofort "Sie".

:::example {id="smart-components/color/palette" label="Nur Palette oder Palette mit freier Farbwahl"}
:::

### Produktfarben

`swatches` • [Referenz](#attribute)

Die erste Zeile im Fenster zeigt die Farben, die bereits im Produkt vorhanden sind: Der Nutzer wählt eine vorgegebene Farbe, anstatt sie visuell zu wählen. Die Farben werden durch Komma aufgeführt, jede als `#hex`, `#hex|Titel` oder der Name der Farbe aus der Farbpalette: `#3375d9|Blau, green|Grün`. Der Name kann aus mehreren Wörtern bestehen.

In diesem Beispiel erhält jede Serie des Diagramms eine Farbe aus ihrem Feld: Wählen Sie eine Produktfarbe oder eine eigene Farbe, und die Spalten dieser Serie werden entsprechend farbig.

:::example {id="smart-components/color/swatches" label="Datenreihenfarben im Diagramm" preview=sandbox}
:::

### Transparenz

`alpha` • Standardwert: `false` • [Referenz](#attribute)

Mit `alpha` hat seine Farbe Transparenzbänder und das Untransparenzfeld in Prozenten, und die Bedeutung kann `#rrggbbaa` sein. Das Modell der halbtransparenz Farbe ist in Halbe geteilt: links die gleiche Farbe ohne Transparenz, rechts - die Farbe wie es auf dem Schachspiel ist.

Ohne `alpha` wird der teilweise transparente Code seine Transparenz verlieren und stattdessen eine Farbe beibehalten.

:::example {id="smart-components/color/alpha" label="Farbe mit Transparenz"}
:::

### Farbton des Farbschemas

`variant` • Standardwert: `field` • [Referenz](#attribute)

`variant="theme"` - nur ein Kreis der aktuellen Farbe, wie in der Website-Handschuhe. Es öffnet das gleiche Fenster ohne Text. Während die Farbe führt, wird das Thema von ihm umgesetzt und die Website zeigt sofort der Person seine Farbe.

Mit `clearable` neben dem Kreis steht die zweite Schaltfläche - "Return the original color of the topic": das Thema kehrt zu der Farbe, die an der Seite vor dem Feld war - die Farbe SIMAI Framework, wenn die Website nicht angegeben hat.

:::example {id="smart-components/color/theme" label="Farbton des Farbschemas in der Kopfzeile"}
:::

### Firmenfarbe

`variant`, `target` • [Referenz](#attribute)

`variant="brand"` - das Feld für die Bildschirm-Einstellungen "Format". Unter den Zeilen geht es, was eine Person über die Farbe wissen muss: Text auf dem Button ist schlecht gelesen, der Farbe ähnelt der Farbe der Fehler oder fast grau, die Buttonen erhalten eine hellere oder dunklerer Farbe.

Die Markenfarbe bestimmt vier Themenpaletten und die Hintergrundfarbe des Headers und des Covers (`--sf-brand`, `--sf-on-brand`). Die Farben für Statusanzeigen – Fehler, Warnung, Erfolg, Informationen – werden nicht weitergeführt. `target` – CSS-Selektor für den Bereich, auf den das Thema angewendet wird, beispielsweise das Vorschaubereich im Einstellungen-Bereich, damit die Admin-Oberfläche ihre Farben automatisch speichert. Ohne `target` wird das Thema auf die gesamte Seite angewendet. Die Werte von `theme` und `brand` sind immer Code, ohne Transparenz.

Wie sich Paletten aus einer einzigen Farbe erzeugen lassen, beschreibt [Paletten](/de/guide/colour/palettes/#wie-aus-einer-farbe-paletten-entstehen).

:::example {id="smart-components/color/brand" label="Markenfarbe als Kreis in der Kopfzeile" preview=sandbox log="change" log_open=false}
:::

## Zustände

### Geerbte Farbe

`value`, `inherited-value`, `clearable` • [Referenz](#attribute)

Bis nichts ausgewählt ist, wirkt die Farbe, die von oben kommt - vom Thema oder von der Elterninstellung; es wird `inherited-value` angegeben, und `value` bleibt leer. Die vererbte Farbe zeigt das Feld mit dem Beschriftung "erbe" an, nicht als die Bedeutung: "nicht angegeben" und "eine gleiche Farbe Aufgabe" unterscheiden sich, und wenn Sie das Thema ändern, folgt es nur der erste.

Mit `clearable` steht neben dem gewählten Farbwert ein Symbol zum Wiederherstellen der geerbten Farbe. Bei der Markenfarbe (`variant="brand"`) heißt es „SIMAI-Farbe wiederherstellen“. Das Symbol steht wie Löschen oder das Augensymbol im Textfeld ohne Hintergrund im Feld. Es verwendet zunächst die Hinweisfarbe und beim Darüberfahren die Textfarbe. Bei Tastaturfokus erscheint ein Fokusring. Beim Theme-Kreis (`variant="theme"`) steht die gefüllte Schaltfläche außerhalb des Felds. Zuerst kommt das abbrechbare Ereignis `sf-field-reset`. `preventDefault()` hält den gewählten Wert fest. `clear()` führt die Aktion aus dem Code aus.

:::example {id="smart-components/color/state-inherited" label="Geerbte Farbe"}
:::

### Fehler

`invalid`, `error-message`, `hint` • [Referenz](#attribute)

`hint` - Erläuterung unter dem Feld. `invalid` die Rahmen und die Linie unter dem Feld sind mit der Farbe des Fehleres gekleidet, und statt der Erläuterung steht `error-message`.

:::example {id="smart-components/color/state-invalid" label="Erläuterung und Fehler"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

Das Feld ist nicht zugänglich, und zwar zeigt es eine Farbe, aber das Fenster kann nicht geöffnet werden.

:::example {id="smart-components/color/state-disabled" label="Deaktiviertes Feld"}
:::

## Verhalten

### Dialog zur Farbwahl

Klicken Sie auf das Farbmuster oder drücken Sie bei fokussiertem Feld `Enter` oder `Space`. Pfeiltasten, `Home` und `End` wechseln zwischen Farben. `Enter` und `Space` wählen eine Farbe. `Escape` schließt den Dialog ohne Auswahl. Bei einer Paletten- oder Produktfarbe schließt sich der Dialog sofort. Probieren Sie es im Abschnitt [Palette und eigene Farbe](#palette-und-eigene-farbe) aus.

Die Worte auf der Stichprobe (`choose-label`) und auf dem Rückkehr-Button (`clear-label`) folgen der Sprache der Seite; geben Sie sie offen, wenn andere benötigt werden.

### Wert und Ereignisse

Während eine Farbe verwendet wird – wenn der Benutzer eine Linie über das Feld zieht, oder eine Farbstreifen verwendet – sendet das Element bei jedem Schritt ein Ereignis `input`. Wenn die Farbe festgelegt ist – wenn eine Farbe aus der Palette oder des Produkts ausgewählt wird, eine Farbstreifen freigegeben wird, ein Feld gelassen wird oder auf `Enter` geklickt wird, und auf "Zurück zum Erbe" geklickt wird – sendet das Element einmal `change`. Beide Ereignisse haben die gleiche `event.detail`:

| Feld | Inhalt |
|:---|:---|
| `value` | Name der Farbe oder Code; leer Zeile - wieder vererbt |
| `name` | Die Bedeutung des Attributs `name` |
| `theme`, `variables`, `css`, `checks` | Die Begriffe `theme` und `brand` mit Farbe: Thema, ihre Variablen, CSS-Regel für `:root` und Farbprüfstrings. |

Ein Beispiel der Abschnitt [Firmenfarbe](#firmenfarbe) schreibt diese Ereignisse in das Zeitschrift. `setValue(value)` stellt die Farbe genauso wie ein Mensch und senden `change`, wenn die Farbe geändert hat; `clear()` - dasselbe wie `setValue('')`.

### Formularwert

Mit dem Attribut `name` legt das Element ein verstecktes Feld mit diesem Namen in Form. Sein Wert ist die gewählte Farbe und während der Erbe - eine leere Zeile, so dass das Format "nicht angegeben" ohne zusätzliche Code übertragen. Versuchen Sie im Beispiel am Anfang der Seite.

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### Farbschema per Code

Die Firmenkleine kann einfach einmal gespeichert werden und nicht mehr das Feld auf der Seite halten: `css` in `detail` Ereignisse `change` - die fertige Regel des Themas. Speichern Sie es in der CSS-Website (nach Vereinbarung - in `@layer project`), und das Thema wirkt auf jeder Seite.

Die gleiche Berechnung ist im Code verfügbar: `SF.ThemePalette` erscheint zusammen mit einem Farb-Feld vom Typ `theme` oder `brand`.

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| Funktion | Wirkung |
|:---|:---|
| `themeFromColor(color, options)` | Thema aus Farbe `#rgb` oder `#rrggbb` |
| `themeFromHct({hue, chroma}, options)` | Die Thematik, hinsichtlich Ton und Intensität. |
| `colorToHct(color)` | Wie der Farbschild lautet: `{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | Veränderliche Themen `{Name: Bedeutung}`: Töne und halbdurchsichtige Stufen |
| `themeToCss(theme, selector)` | Die CSS-Regel mit den gleichen Variablen unter dem Selektor, standardmäßig `:root` |
| `applyTheme(theme, target)` | Es werden Variablen in den eingebetteten Stil `target` definiert und eine Funktion zurückgegeben, die diese Variablen wieder entfernt. |

Server oder Projekt-Milage verursachen die gleichen Funktionen aus den SIMAI Framework-Quellen: Datei `src/core/js/theme-palette.js` des offenen Repository [`simai/ui-source`](https://github.com/simai/ui-source). HCT-Modell - aus Google Pack `material-color-utilities` (Apache-2.0 Lizenz).

## Barrierefreiheit

- Das Feld ist eine Gruppe; sein Name ist `label`, ohne sichtbare Beschriftung - `aria-label`.
- Beispiel - Button: `Tab` übersetzt die Fokus auf sie, `Enter` oder `Space` öffnet das Fenster, `Escape` schließt es.
- Das Rückkehrszeichen im Feld ist die nächste Stopp `Tab` nach dem Wert; sein Name und die Anweisung ist „Rückkehr der Erben“ oder, bei Firmenaufnahme, „Rückkehr der Farbe SIMAI“; `clear-label` stellt seine Worte.
- In der Farbfenster sind die Buttonen mit den Namen: „Blue“, „Ihre Farbe #1f6feb“; die ausgewählte Farbe ist markiert. Die Fülle der Fülle, die Farbschichten und Transparenz nennen ihre Bedeutung mit den Worten: „Funktion 210°“, „Untransparent 50%“.
- Die Schritte der Prüfung bei `brand` sind ein normaler Text unter dem Feld, die von einem Screenreader zusammen mit dem Feld gelesen werden.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Die Größe des Feldes, wie in sf-input (1/3, 1/2, 1, 2, 3), sodass die Farbe direkt neben dem Textfeld die gleiche Größe hat. |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `outlined`, `plain` | Die Grenze im Feld: Umrandet (feine Linien-Variante), hervorgehoben (deutlichere Umrandung) oder ohne Grenze. Die Farbe bleibt innerhalb der Umrandung, daher gibt es drei Varianten. |
| `variant` | Zeichenfolge | `field` | `field`, `theme`, `brand` | Legt die Darstellung fest. field ist ein reguläres Eingabefeld mit Farbmuster, Wert und Pfeil und öffnet den Framework-Farbdialog. theme zeigt nur einen Kreis in der aktuellen Farbe wie im Seitenkopf. Es öffnet denselben Dialog in Standardgröße ohne Text und Theme-Zeile. brand ist das Feld für die Einstellungen „Darstellung“ und zeigt darunter die Farbhinweise aus themeChecks des Core. theme und brand dienen der Markenfarbe: Während Sie die Farbe ändern, berechnen sie das Theme für target neu (SF.ThemePalette: vier dynamische Paletten, niemals Statusfarben, und die Markenflächen --sf-brand und --sf-on-brand für Seitenkopf und Titelbild). Beim Auswählen wird das Theme übernommen. Der Wert ist stets ein Farbcode ohne Transparenz. |
| `target` | Zeichenfolge | leer | — | Theme- oder Brand-Variant: CSS-Selektor des Elements, auf dem das Thema mit Stilvarianten (Speicher auf der Bildschirm-Einstellungen, damit die Administrator ihre Farben bewahrt) gestellt wird; leer - die Wurzel des Dokuments. |
| `swatches` | Zeichenfolge | leer | — | Die Farben, die bereits im Produkt vorhanden sind, werden durch Komma getrennt: jeder #hex, #hex|Name oder Name aus der Farbpalette (blue|Name); die Namen können Leerzeichen enthalten. Der Abschnitt ohne Namen kann mehrere Farben durch Leerzeichen auflisten. Diese werden als erste Zeile der Palette im Fenster angegeben, damit der Benutzer die Markenfarbe wählt, anstatt einen Code "blind" zu wählen. |
| `palette` | Ja/Nein | ja | — | Die Farbe wird mit dem Namen (blue) gespeichert, der in allen Sprachen identisch ist; das Feld zeigt das übersetzte Wort und die Ton wählt das Thema (50 in Licht, 70 in Dunkel). palette="false" - nur die Proben des Produkts oder eine "Sie". |
| `custom` | Ja/Nein | ja | — | Bietet das Fenster "Farben" seine eigene Farbpalette? Es umfasst den Farbtonbereich, einen Farbwähler (wie er im Browser vorhanden ist), eine Farbpalette und die untere Leiste "Code | Anwenden". `custom="false"` bietet das Fenster "Farben" standardmäßig nur die Farbpalette (Task-Marker, Diagrammreihen). Ohne die Farbpalette "Farben" wird standardmäßig eine weitere angeboten. |
| `alpha` | Ja/Nein | nein | — | Kann seine Farbe halbtransparent darstellen: Es werden Transparenz-Streifen und ein Prozentfeld (#rrggbbaa) erstellt. Ohne diese Transparenz wird die halbtransparente Farbe beibehalten, aber die Transparenz verloren, und halbtransparente neue Farben werden nicht angezeigt. |
| `clearable` | Ja/Nein | nein | — | Kann die gewählte Farbe wieder zur vererbten Farbe zurückgegeben werden? Mit der Variante `theme`: Der zweite Button bringt das Thema zurück zu dem, was auf der Seite vor der Änderung war (SIMAI Framework Farbe, wenn die Seite nicht die eigene angegeben hat). |
| `disabled` | Ja/Nein | nein | — | — |
| `readonly` | Ja/Nein | nein | — | Farbe kann gelesen werden, aber nicht ändern, wie `readonly` bei sf-input: Muster und Name oder Textfarbe-Code, Rahmen - Linie (`outline-variant`), ohne Schiff, Fenster und Abfälle; das Feld ist nicht seine Stopp Tab, der Bildschirmdiktator lesen "Name: Bedeutung" zusammen mit dem Feld. Es wird mit Form gesendet. So zeichnet die Farbe das Aufzeichnungsblatt (`module.smart-field-renderers`) an; `disabled` bleibt ein Feld, das der Mensch jetzt nicht nutzen kann. |
| `name` | Zeichenfolge | leer | — | Das Feld in der Form. Darunter verborgener Input überträgt einen Wert; er ist leer, solange die ererbte Farbe aktiv ist. |
| `label` | Zeichenfolge | leer | — | Beschriftung des Feldes über der Zeile, wie bei `sf-input`; es ist das gleiche Name des Feldes für die Auswahl der Farbe. Für den Namen ohne sichtbare Beschriftung schreiben Sie `aria-label`. |
| `hint` | Zeichenfolge | leer | — | Hinweis für das Feld, ähnlich wie bei sf-input: Schriftart für die Beschriftung, um eine Stufe unterhalb des Textes des Feldes. |
| `help` | Zeichenfolge | leer | — | Öffnet den Hilfetext über „?“ (sf-help-mark, Variante C133) nach der Beschriftung (C153 (8)), wie `help` bei sf-input. Er steht eine Größenstufe unter dem Wert; die Höhe der Beschriftungszeile bleibt unverändert. Das Symbol erhält einen thematischen Namen („Mehr über &lt;Beschriftung&gt;“). Ohne Hilfetext oder Beschriftung erscheint kein Symbol. |
| `invalid` | Ja/Nein | nein | — | Der Zustand ist Fehler: Der Rand und die Linie unter dem Feld nehmen die Fehlfarbe an. |
| `error-message` | Zeichenfolge | leer | — | Fehler unter dem Feld anstelle der Hilfestellung, solange das Feld einen Fehler aufweist. |
| `choose-label` | Zeichenfolge | — | — | Wörter auf dem Farbmuster. Ohne das Attribut nimmt die Komponente den Text in der Sprache der Seite (in englischer Sprache - "Vorwählen Sie eine Farbe"). |
| `clear-label` | Zeichenfolge | — | — | Wörter auf dem Element, der die vererbte Farbe zurückgibt. Keine Einstellung - in der Sprache der Seite; mit `variant` `theme` nach Vorabschreibung des Themas Wort, mit `variant` `brand` - das Wort der Marke („SIMAI Farbe zurückgeben“). |
| `value` | Zeichenfolge | leer | — | Farbe: ein Name aus der Farbpalette (rot, orange, bernsteingelb, gelb, leuchtgrün, grün, Türkis, Cyan, Himmelblau, blau, Indigo, Violett, Lila, Pink, Braun, Grau), der auf allen Sprachen gleich ist, oder eine eigene Farbnummer #rrggbb (oder #rrggbbaa mit Transparenz; #rgb und #rgba werden als vollständige Zeichenketten gelesen und gespeichert). Leer – kein Farbton ausgewählt, übernimmt den zuvor verwendeten Farbton. Die Theme- und Markenoptionen speichern die Farbnummer. |
| `inherited-value` | Zeichenfolge | leer | — | Die Farbe, die wirkt, bis nichts ausgewählt wird. Zeigt als erbe, nicht als ausgewählt: so "nicht angegeben" und "der gleiche Farbe angegeben" nicht verwechselt werden, und wenn das Thema geändert wird, ändert sich die Farbe zusammen mit ihr. |
| `inherited-text` | Zeichenfolge | leer | — | Der Text, der angezeigt wird, wenn noch nichts ausgewählt ist. Wenn kein Wert angegeben ist, wird die Sprache der Seite verwendet. |
| `reset-label` | Zeichenfolge | leer | — | Der Name des Button, der die vererbte Farbe zurückgibt, ist verfügbar; `clear-label` wird auch angegeben. Wenn nicht angegeben, ist es in der Sprache der Seite („Return to inherited“). |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Vorlage, mit der ein Element gezeichnet wird. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `clear()` | Ja/Nein | Gibt die ererbte Farbe zurück; entspricht dem Setzen von "". Gibt an, ob der Wert geändert wurde. |
| `setValue(value: string)` | Ja/Nein | Es setzt und fixiert die Farbe so, wie der Benutzer es tut: Es normalisiert sie, spiegelt sie im Wert wider und sendet die Eingabe und anschließend die Änderung, falls sich die Farbe von der fixierten Farbe unterscheidet. Es gibt zurück, ob sich der Wert geändert hat. |
| `resetToInherited()` | Ja/Nein | Gibt das Feld auf den ursprünglichen Wert zurück, wie ein Reset-Button: das angefohlene `sf-field-reset` sendet, das Feldwert löscht und den Fokus auf das Feld zurückgibt. Gibt `false` zurück, wenn nichts zurückgesetzt werden kann, das Feld nicht verfügbar ist, es nur für Lesezugriff ist oder die Aktion abgebrochen wurde. |
| `openPicker(options?: object)` | Ja/Nein | Das Fenster wird auf der Tab, von der die Wertquelle stammt, geöffnet oder auf {view: 'palette' \| 'own'}. Das Fenster wird an das Element der Seite angehängt und beim Schließen den Fokus wieder darauf zurückgegeben (z.B. auf eine Menüzeile der Einstellungen), anstatt auf das Feld. Es gibt zurück, ob das Fenster geöffnet ist (false, solange das Feld deaktiviert ist). |
| `closePicker(options?: object)` | Ja/Nein | Wenn das Fenster geschlossen wird und der Fokus auf den Button zurückkehrt, außer wenn {restoreFocus: false} angegeben ist. Gibt `true` zurück. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | Die Farbe ist endgültig ausgewählt: einmal beim Auswahl des Musters, beim Freisetzen nach dem Überlaufen auf dem Feld der Farbtonen oder der Bar, beim Abwarten von dem Feld des Codes oder Enter, beim Stoppen der Taste auf der Bar und beim Reinigen - nicht auf jedem Schritt der Überlaufen. Es trägt einen Sinn und einen Namen in Form; ein leeres bedeutet, dass die vererbte Farbe wieder wirkt. Bei der Variante Theme oder Brand und der angegebenen Bedeutung trägt noch ein Thema, seine Varianten (vier Paletten und die Marke), ihre CSS in der Regel :root und ihre Überprüfung - die gleichen Namen wie bei den Ereignissen sf-theme-generator. |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | Farbe bewegt sich: in jedem Schritt der Schaltfläche über das Feld von Farbtonen oder Streifen, auf jedem Tastatur im Feld Code, die Farbe gibt, und vor jeder Änderung. Es trägt einen Wert und den Namen in Form. Bei Varianten Theme oder Brand - Theme, Varianten, CSS und Prüfen wie Change. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | Die Person wählt „Geerbte Farbe wiederherstellen“. Dieses Ereignis ist allen solchen Feldern gemeinsam. Ein Formular empfängt sie und unterscheidet die Felder anhand von `detail.tag`. Das Ereignis kommt vor dem Leeren. `preventDefault()` erhält den Wert. Andernfalls leert sich das Feld, löst das reguläre `change` aus, zeigt den geerbten Wert und erhält den Fokus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-color>`, Vertrag `smart.input-color` Version `1.20.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Als Gruppe erkennbar. Geben Sie möglichst eine Beschriftung oder `aria-label` an. Tastatur: `Tab`, `Enter`, `Leerzeichen`, `Esc`. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-color` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-color` |

## Siehe auch

- [Paletten](/de/guide/colour/palettes/) - die Farben der Palette und als eine Farbe werden die Paletten des Themas gebaut.
- [Thema(s)](/de/guide/colour/themes/) – Helle und dunkle Themen sowie eine eigene Projekt-Thema.
- Rezepte: [„Farbe und Thema“](/de/recipes/edit/brand-theme/)
