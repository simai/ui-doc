---
title: "Textfeld"
description: "Erfasst eine einzelne Zeile, etwa Name, E-Mail, Passwort, Telefonnummer oder Adresse, mit Beschriftung, Hinweis, Fehlermeldung und Eingabemaske."
---

# Textfeld

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.0]{variant=outline scheme=on-surface size=1/2}

Das Textfeld nimmt eine Zeile auf, etwa Name, E-Mail, Passwort, Telefonnummer, Webadresse oder Suchbegriff. Es unterstützt Beschriftung, Eingabehinweis und Fehlertext. Das Formular übermittelt den Wert wie bei einem gewöhnlichen Eingabefeld.

Die Variante mit CSS-Klassen für statisches Markup ohne JavaScript beschreibt [Textfelder](/de/components/forms/inputs/).

## Beispiel

Füllen Sie das Formular aus und wählen Sie „Anmelden“. Ein leeres Pflichtfeld oder eine unvollständige E-Mail-Adresse führt zu einer Meldung. Korrigieren Sie die Eingabe und verlassen Sie das Feld. Unter dem Beispiel stehen die Ereignisse und übermittelten Werte.

:::example {id="smart-components/inputs/overview" label="Anfrage" preview=sandbox log_console=true log_open=false}
:::

Geben Sie die Beschriftung und den Namen für das Formular an:

```html
<sf-input label="Geschäftliche E-Mail-Adresse" name="email" input-type="email" required></sf-input>
```

## Wann das Feld passt

- **Eine Zeile, die der Mensch selbst schreibt**: Name, Post, Passwort, Telefon, Adresse der Website, Suchfrage.
- **Nummer, die im Gesamt geschrieben wird**: Summe, Gewicht, Größe - Feld mit `input-type="number"`, siehe [Werttyp](#werttyp).

## Wann ein anderes Feld passt

- **Text in mehreren Zeilen** [Mehrzeiliges Textfeld](/de/smart/forms/textarea/).
- ** Kleine Gesamtzahl, die nach Schritt geändert wird**: Die Menge der Ware, Gäste - [Menge](/de/smart/forms/quantity/).
- **Wahl aus bekannten Optionen** [Optionsfelder](/de/smart/forms/radio/) für mehrere sichtbare, [Auswahl per Suche](/de/smart/forms/lookup/) für eine lange Liste von Personen oder Objekten.
- **Datum oder Zeit** [Kalender](/de/smart/forms/datepicker/).
- **Telefon mit Wahl des Landes** [Ländervorwahl](/de/smart/forms/country-code/).

## Häufige Aufgaben

### Beschriftung und Hinweis

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` • [Referenz](#attribute)

Die Beschriftung benennt das Feld für Benutzer und Screenreader. Der Hinweis bleibt darunter sichtbar. `placeholder` zeigt ein Beispiel im leeren Feld, das beim Eingeben verschwindet. `required` markiert das Feld mit einem Stern und blockiert das Absenden ohne Wert. `help` zeigt hinter der Beschriftung ein „?“ für weitere Informationen, ohne die Zeile zu vergrößern.

:::example {id="smart-components/inputs/label" label="Beschriftung und Suche" preview=inline}
:::

Wenn die Seite die Beschriftung ausgibt oder das Feld ohne sichtbare Beschriftung im Bedienfeld steht, wie bei der Suche im Beispiel, setzen Sie `aria-label`. Damit erhält das Eingabefeld einen zugänglichen Namen. Bei sichtbarer Beschriftung bleibt `aria-label` ohne Wirkung. Die Slots `hint` und `error` nehmen Markup anstelle von Hinweis- und Fehlertext an.

Platz für [Das Zeichen »?](/de/smart/feedback/help-mark/) in der Beschriftung nicht. Die Felder mit Erklärungen zur Beschriftung werden auf den Klassen gesammelt - siehe [Textfelder → Feld mit Hilfe an der Beschriftung](/de/components/forms/inputs/#feld-mit-erläuterung-zur-beschriftung).

### Werttyp

`input-type`, `autocomplete`, `inputmode` • nach Standard `input-type="text"` • [Referenz](#attribute)

Der Typ sagt dem Browser, was in dem Feld ist: Er überprüft die Post und die Adresse der Website, versteckt das Passwort, bietet eine Autoverfüllung und die erforderliche Bildschirm-Tastatur. `minlength`, `maxlength` und `pattern` überprüft der Browser auch vor dem Versenden des Formulars.

:::example {id="smart-components/inputs/types" label="Werttypen" preview=inline}
:::

| Wert | Wann das Feld passt |
|:---|:---|
| `text` | Name, Name, jeder Text in der Zeile |
| `email` | Mail: Browser überprüft die Adresse, Telefon zeigt die Tastatur mit „@“ |
| `password` | Passwort: Symbole versteckt |
| `tel` | Telefon: Zahlen-Keyboard; das Format gibt [Maske](#maske) |
| `url` | Adresse des Websites: Der Browser überprüft, ob es vollständig ist |
| `search` | Suche nach einer Seite oder einer Liste |
| `number` | Zahl, die vollständig gedruckt wird: Summe, Gewicht; `min`, `max` und `step` setzen Grenzen und Schritte |

Für eine kleine ganze Zahl, die besser mit den Knoten „−“ und „+“ gewechselt wird, nehmen Sie [Menge](/de/smart/forms/quantity/).

### Symbole und Text im Feld

`icon-start`, `text-start`, `text-end`, `hint-icon` • [Referenz](#attribute)

Der Zeichen am Anfang weist darauf hin, dass ein Eingabe, der Text am Anfang - ein dauerhaftes Teil des Wertes ("https://», "+7"), das nicht in den Wert enthält, der Text am Ende - eine Einheit oder Währung, der Zeichen am Ende des Rahmens weist auf eine Hinweise. Der Anfang und das Ende folgen der Richtung des Briefes, so dass die gleiche Markierung rechts und links ist. Die Inhalte werden von `start` und `end` übertragen.

:::example {id="smart-components/inputs/composition" label="Symbol und Text" preview=inline}
:::

Dekorative Zeichen: den Sinn, den sie tragen, wiederholen Sie in einer Beschriftung oder einem Hinweis.

### Länge und Zeichenzähler

`maxlength`, `counter`, `minlength` • [Referenz](#attribute)

Mit `maxlength` erscheint der Zeichenzählger am Ende der Zeile unter dem Feld, wenn der Wert 80 % der Grenze erreicht hat; über die Grenze hinaus werden der Zählgerät und das Rahmen zu Fehlerfarben. `counter` zeigt der Zählgerät immer. Kurz gesagt `minlength` wird die Form nicht verschickt.

:::example {id="smart-components/inputs/counter" label="Zeichenzähler" preview=inline}
:::

### Aktionen im Feld

`clearable`, `input-type`, `shortcut` • [Referenz](#attribute)

Feldaktivitäten sind Zeichen innerhalb des Rahmenes, am Ende: ohne Unterlage, in Ruhe mit der Farbe der Erklärung, wenn Sie die Farbe des Textes anwenden und drücken. Druckzone - auf der ganzen Höhe des Feldes, das Fokusrahmen umgibt das Zeichen selbst.

- `clearable` zeigt bei Text im Feld das Kreuz „Löschen“. Es leert das Feld, sendet `input` und `change` und setzt den Fokus zurück ins Feld. Bei der Suche (`input-type="search"`) ersetzt dieses Kreuz auch ohne Einstellung das Browsersymbol.
- Das Passwortfeld (`input-type="password"`) hat das Auge „Siehe das Passwort“; nach dem Druck werden die Augen übergeschaltet und das Passwort kann wieder versteckt werden.
- `shortcut` zeigt am Feldende ein Tastenkürzel, etwa ⌘K. Die Seite muss das Kürzel selbst behandeln.

Von dem Text bis zum Rand stehen die Symbole so: Reinigung, dann die Wirkung des Feldes (Augen), dann der Schütze oder der Kalender bei den Feldern mit der Wahl.

:::example {id="smart-components/inputs/actions" label="Leeren, Passwortanzeige und Tastenkürzel"}
:::

### Maske

`mask`, `mask-pattern`, `mask-options` • [Referenz](#attribute)

Eine Maske hilft, einen Wert in dem richtigen Format zu eingeben: Telefon, Dokumentnummer, Code.

:::example {id="smart-components/inputs/mask" label="Telefonnummer mit Eingabemaske" preview=sandbox log_console=true log_open=false}
:::

In der Form `0` - die Nummer, `a` - die Buchstabe, `*` - jedes Symbol, `{…}` - die dauerhafte Teil: `+{7}` im Beispiel. `\` zeigt das Symbol an, die übrigen Symbole werden nur angezeigt. Die Bedeutung des Feldes speichert die Nummer zusammen mit dem Format - `+7 (900) 123-45-67`. `mask-lazy="false"` zeigt die gesamte Vorlage sofort, `mask-placeholder-char` stellt das Symbol eine leere Position, `mask-options` - vollständige JSON-Einstellungen, z. B. die Zahlenmaske `{"mask": "Number"}`. Grammatik des Templates und die Einstellung der Zahlen - auf der Seite [„Textfelder“](/de/components/forms/inputs/#eingabemaske).

Beachten Sie: Die Maske hilft beim Eingaben, überprüft aber nicht den Wert.

### Geerbter Wert

`inherited-value`, `inherited-text`, `reset-label` • [Referenz](#attribute)

Der nachgewiesene Wert ist nur dann gültig, wenn das Feld nicht mehr seinen eigenen Name hat: Name aus den Einstellungen des Websites, der Wert des Elternteils.

:::example {id="smart-components/inputs/inherited" label="Name des Absenders" preview=sandbox log_console=true log_open=false}
:::

Vor dem Abwurf kommt das abgebrochenene Ereignis `sf-field-reset`; aus dem Abwurfcode macht `resetToInherited()`.

## Aussehen

### Ansicht

`appearance` • Standardwert: `bordered` • [Referenz](#attribute)

Feld mit Rahmen - Standard-Show an jedem Ort und in jeder Form. Schleim - nur für die Suche und Filter über der Tabelle oder Liste, auf einem weißen Platz; auf dem grauen Bereich, grauen Platten und Farbgrund, es fällt mit dem Platz. In einer Form werden Arten nicht vermischt ([Formen: Hintergrund und Gruppenordnung](/de/guide/colour/forms/#die-passende-feldvariante-wählen)).

:::example {id="smart-components/inputs/appearance" label="Varianten" preview=inline}
:::

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

Die Größe stellt das Feld in eine Linie mit Knoten: das Feld jeder Größe einer Höhe mit einem Button der gleichen Größe wie im Beispiel. `1/3` - kompaktes Panel-Suchen, `3` - große Suchen auf der Hauptseite.

:::example {id="smart-components/inputs/sizes" label="Größen" preview=inline}
:::

### Rundung

`radius` • Standardwert: `default` • [Referenz](#attribute)

Die Drehzahl wiederholt die Knoten neben: `rounded` - um die Suche neben den runden Knoten, `square` - für das Feld, das mit anderen verbindet.

:::example {id="smart-components/inputs/radius" label="Rundung" preview=inline}
:::

## Zustände

### Deaktiviert

`disabled` • [Referenz](#attribute)

Das nicht verfügbare Feld kann nicht geändert werden, und es wird nicht mit der Form verschwinden.

:::example {id="smart-components/inputs/state-disabled" label="Deaktiviertes Feld"}
:::

### Schreibgeschützt

`readonly` • [Referenz](#attribute)

Ein Lesenwert kann ausgeteilt und kopiert werden, und es geht mit der Form.

:::example {id="smart-components/inputs/state-readonly" label="Schreibgeschützt"}
:::

### Fehler

`invalid`, `error-message` • [Referenz](#attribute)

Der Fehler zeigt, dass der Wert korrigiert werden muss: Die Nachricht wird an die Stelle des Hinweises angezeigt und wird mit dem Feld in Verbindung gebracht. Der Fehler setzt und entfernt die Seite.

:::example {id="smart-components/inputs/state-error" label="E-Mail-Feld mit Fehler" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

Das Feld kehrt wieder zu einem normalen Aussehen als Ganzes zurück - die Fehler, die Nachricht und `aria-invalid` verschwinden.

## Steuerung per Code

### Wert und Ereignisse

`value`, `default-value` • [Referenz](#ereignisse)

In `<sf-input>` liegt der gewöhnliche `<input>` mit übertragenem `name`, daher kommt die Bedeutung in `FormData` und die Form. `value` - die Werte, die von der Seite verwaltet wird: Wenn das Feld neu geschnitten wird, zeigt es. `default-value` - nur die ursprüngliche Bedeutung, weiter das Feld speichert, was der Mensch eingeführt hat. Die Eigenschaft `value` des Elements liest und stellt die aktuelle Bedeutung.

| Ereignis | Auslöser |
|:---|:---|
| `input` | bei jeder Änderung beim Einführen |
| `change` | Der Begriff ist angenommen: Der Mensch ist aus dem Feld gegangen. |
| `sf-field-reset` | Der Mensch hat einen Abzug zu einem vererbten Wert gedrückt. |

`input` und `change` steigen vom Feld über `<sf-input>` auf. Sie haben kein `detail`. Lesen Sie den Wert aus `event.target.value`. Das Protokoll unter [Beispiel:](#beispiel) zeigt die Ereignisse.

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()` übersetzt den Fokus in das Feld; `getInputElement()` gibt selbst `<input>` zurück, wenn seine Methoden benötigt werden, z. B. `checkValidity()`.

## Barrierefreiheit

- Gib eine sichtbare Beschriftung in `label`: Sie ist mit dem Feld verbunden und gibt ihm einen Namen. Ein `placeholder` gibt keinen Namen. Wenn die Beschriftung eine Seite herauszieht, geben Sie `aria-label`.
- Hinweis und Meldung über einen Fehler sind mit dem Feld über `aria-describedby` verbunden; bei `invalid` erhält das Feld `aria-invalid` und `aria-errormessage`, ohne das wird `aria-invalid` entfernt.
- Die Kennzeichen an den Rändern des Feldes sind dekorativ: Wiederholen Sie die Bedeutung, die sie tragen, in einer Beschriftung oder einem Hinweis.
- Feld - eine gewöhnliche Stopps `Tab` mit der Textrechte wie in jedem Feld; sichtbares Fokus wird beim Arbeiten mit der Tastatur erhalten.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Der Stufe der Steile der Steuerelemente, auf dem das Feld steht, ist die Höhe sf-button und sf-button-icon derselben Größe. sf-input und jedes Feld der Familie (Suchung von Werte, Anzahl, Datum, Code, Farbe, Telefon, Mehrfachfeld, Formattext, Fallliste, Datei-Laden, Bild) steht in allen fünf Stufen. |
| `width` | Zeichenfolge | leer | Leerzeichen, `short`, `medium`, `long` | Passt die Feldbreite an den erwarteten Wert an. `short` entspricht 20 Zeichen auf der Breitenskala (`--sf-field--width-short`; Datum, Zahl, Code), `medium` entspricht 28 Zeichen (Name, Telefon), `long` 44 Zeichen (Pfad, E-Mail, Adresse). Das Feld überschreitet weder diese noch die Containerbreite. Die Zeichenbreite folgt Schriftgröße, Dichte und Bildschirmtyp: bei Schriftgröße 16 sind es 160 / 224 / 352 px, in kompakter Dichte und auf dem Smartphone 140 / 196 / 308 px. Leer (Standard) bedeutet die volle Containerbreite. |
| `radius` | Zeichenfolge | leer | Leerzeichen, `default`, `square`, `rounded` | Die Drehzahl des Feldes wie bei `radius` Button: leer und `default` - drehzahl der Kontrollelementen, `square` - ohne Drehzahl, `rounded` - Pille (Seitenfeld neben drehzahlten Button). `--sf-input-radius` stärker. |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `filled`, `hidden`, `plain` | Feldtyp: im Rahmen, mit einer Füllung oder versteckt. `plain` - ohne Rahmen, Füllung und Drehungen, Text am Rand des Feldes, bei der Fokus unter der Farbelinie `primary`: so ist die Wert auf dem Suchespunkt des Panels (Filter Fenster Wert von Feld). |
| `label` | Zeichenfolge | leer | — | Sichtbare Feldbeschriftung oberhalb des Felds, eine Textstufe unterhalb des Werts (14 neben 16, auch mobil 14; C153 (1)). Sie benennt das eingebettete Element. Ohne Beschriftung setzen Sie `aria-label`. |
| `required` | Ja/Nein | nein | — | Das Feld muss einen Wert enthalten: Der Beschriftung erhält eine Verpflichtungskennzeichnung – „*“ mit der Farbe des Beschriftungen (C153 (2); das Formular sagt einmal, dass es bedeutet: „* – verpflichtete Felder“), und das eingebautes Element ist die Einschränkung `required`. |
| `placeholder` | Zeichenfolge | leer | — | Beispiel im leeren Feld in zurückhaltender Farbe. Es verschwindet beim Tippen und ersetzt die Beschriftung nicht. |
| `input-type` | Zeichenfolge | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | Welches Text ein Feld - Typ des eingebauten `input`: `text`, `email`, `password`, `search`, `tel`, `url` oder `number` (mit `min`, `max` und `step`). Das Zahlenfeld zeichnet nicht das Browser-Strahl, die Zahlen einer Breite (C153 (7)); die genauen Zahlen mit einer Einheit oder Schritten - die Sache sf-input-quantity (`steppers="none"`). |
| `autocomplete` | Zeichenfolge | leer | — | Autoverfüllungs-Anzeige für den Browser, wie `autocomplete` (email, tel, current-password, off). |
| `inputmode` | Zeichenfolge | leer | * Leere, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | Welche Tastatur wird das Telefon wie `inputmode` des Browsers (numeric, decimal, tel, email, url, search) öffnen. |
| `minlength` | Zeichenfolge | leer | — | Die geringste Anzahl von Zeichen, wie `minlength` des Browsers; die kürzere Bedeutung ist falsch. |
| `maxlength` | Zeichenfolge | leer | — | Wie viele Zeichen sollte nicht mehr (C153 (10), C141 (1)) sein. Der Rechner wird mit 80% am Ende der Nachrichtlinie angezeigt; außerhalb des Rechners und des Rahmens werden die Farbe der Fehler, und das Feld ist falsch (`too-long`), so dass das Formular nicht gesendet wird. Der Text wird nie geschnitten, wie der eingebauten `maxlength` tun würde; das Feld mit einer Maske hält die eingebauten Grenze. Die Leere ist weder Grenze noch Rechner. |
| `counter` | Ja/Nein | nein | — | Mit `maxlength`: Der Zähler ist immer zu sehen, nicht nur von 80 % der Grenze (C153 (10), C141 (1)). |
| `pattern` | Zeichenfolge | leer | — | Ein regelmäßiger Ausdruck, dem alle Werte entsprechen müssen, wie bei `pattern` des Browsers; die nicht übereinstimmende Bedeutung ist falsch. |
| `min` | Zeichenfolge | leer | — | Die geringste Zahl im Zahlenfeld (`input-type="number"`); die geringste Zahl ist ein Fehler. |
| `max` | Zeichenfolge | leer | — | Die größte Zahl im Zahlenfeld (`input-type="number"`); die größte Zahl ist ein Fehler. |
| `step` | Zeichenfolge | leer | — | Schritt im Zahlenfeld: nach Standard `1`, `any` - jede Zahl; die Zahl nicht nach Schritt - Fehler. |
| `hint` | Zeichenfolge | leer | — | Eine Hinweislinie unter dem Feld; bei einem Fehler an seiner Stelle eine Fehlermeldung. |
| `help` | Zeichenfolge | leer | — | Hilfe hinter „?“ (sf-help-mark, Darstellung C133) am Ende der Beschriftung (C153 (8)), eine Textstufe kleiner als der Wert und so groß wie die Beschriftung. `--sf-space-1/4` folgt ihrem letzten Wort bei unveränderter Zeilenhöhe. Zugänglicher Name „Details: &lt;Beschriftung&gt;“. Ohne Angabe erscheint kein Symbol. |
| `default-value` | Zeichenfolge | leer | — | Anfangswert und Rücksetzwert des Formulars, ohne den aktuellen Wert danach zu steuern. Ohne Angabe gilt `value`. |
| `name` | Zeichenfolge | leer | — | Name, unter dem die Bedeutung mit dem Formular wie `name` des Browsers verschwindet. |
| `icon-start` | Zeichenfolge | leer | — | Das Zeichen am Anfang des Feldes vor dem Wert (Buchstab, Umschlag). |
| `text-start` | Zeichenfolge | leer | — | Kurztext am Anfang des Feldes, vor dem Wert, - ein Paar `text-end` (C153 (9)): „https://», „@“, „+7“. Die Farbe der Anzeige, auf der Abstrich des Feldes, ist nicht Teil des Wertes; es beschreibt das eingebauten Element. |
| `text-end` | Zeichenfolge | leer | — | Kurztext am Ende des Feldes nach dem Wert: Einheit oder Währung (kg, ₽, %). |
| `shortcut` | Zeichenfolge | leer | — | Tastenkürzel aus dezent eingefärbten Tasten am Feldende. Tasten werden durch `+` getrennt, etwa `mod+k` (⌘K auf Mac, Strg K auf anderen Systemen), `shift+mod+p`, `/` oder `escape`. `mod` ergibt Cmd auf Apple und Strg auf anderen Systemen. Die Tasten sind eine Textstufe kleiner als der Wert. Steht in `aria-keyshortcuts` des Felds und dient als Hinweis. Das Feld reagiert nicht selbst auf die Tasten. Ohne Angabe erscheinen keine Tasten. |
| `hint-icon` | Zeichenfolge | leer | — | Ein Hinweis am Ende des Feldes (info, help). |
| `disabled` | Ja/Nein | nein | — | Das Feld nimmt keine Einführung und keine Ausrichtung an und verlässt sich nicht mit der Form; es sieht unzugänglich aus. |
| `readonly` | Ja/Nein | nein | — | Der Wert kann gelesen, ausgezeichnet und kopiert werden, aber nicht geändert werden; er verschwindet mit der Form. |
| `clearable` | Ja/Nein | nein | — | Das Reinigungszeichen (×) am Ende des Feldes, während das Feld einen Wert hat (C123), mit dem Namen „Reinigen“: Der Druck reinigt das Feld, berichtet darüber über die Ereignisse `input` und `change` und kehrt den Fokus zurück. Es ist keine Tab-Stopp: stattdessen reinigt das Feld Escape, und im leeren Feld geht Escape weiter. Das Suchfeld (`input-type` `search`) hat beide ohne Einstellung statt das eigene Browser-Signal. |
| `invalid` | Ja/Nein | nein | — | Es bemerkt die Bedeutung als falsch auf der Seite: Fehlerrahmen, `aria-invalid` im eingebauten Element und `error-message` unter dem Feld. Ohne sie zeigt das Feld seine Fehler (C153 (3)): nach einem erfolglosen Versand - jedes falsche Feld (erst bekommt die Fokus), dann wenn man das Feld verlassen, das der Mensch geändert hat; die Fehler verschwindet, sobald die Bedeutung richtig ist, und die Worte der Komponente, nie - das aufstehende Fenster des Browsers. |
| `error-message` | Zeichenfolge | leer | — | Text unter dem Feld, bis die Bedeutung falsch ist, Farbe der Fehler statt der Hinweise; für Hilfstechnologie - eine Meldung von Fehlerfeld. |
| `mask` | Ja/Nein | nein | — | Einleitungsmaske: Die Aufstellung hält `mask-pattern` (oder `mask-options`), die ständigen Symbole wird von der Maske gezeichnet. |
| `mask-pattern` | Zeichenfolge | leer | — | Maske mit aktivem `mask`: `0` steht für eine Ziffer, `a` für einen Buchstaben, `*` für ein beliebiges Zeichen, `{...}` für einen festen Teil des Werts, `[ ]` für den optionalen Rest und `\` für die Maskierung des Folgezeichens. Andere Zeichen werden lediglich angezeigt. Beispiel: `+{7} (000) 000-00-00`. |
| `mask-lazy` | Zeichenfolge | leer | — | Bei der Maske: `true` (oder leer) zeigt die konstanten Symbole nur nach der Menge an, `false` - die ganze Maske mit den Symbolen-Füllungen sofort. |
| `mask-placeholder-char` | Zeichenfolge | leer | — | Platzhalterzeichen für noch nicht ausgefüllte Positionen bei aktiver Maske und `mask-lazy` gleich false. Ohne Angabe das Maskenzeichen `_`. |
| `mask-options` | Zeichenfolge | leer | — | Die vollständige Maske in JSON - so dass es nicht `mask-pattern` ausdrücken; wichtiger `mask-pattern`. |
| `value` | Zeichenfolge | leer | — | Wenn die Seite sie schreibt, steuert sie das Feld; die Eigenschaft `value` liest das eingegrafte. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Feldname für Screenreader, wenn keine sichtbare Beschriftung vorhanden ist. |
| `inherited-value` | Zeichenfolge | leer | — | Die Bedeutung, zu der das Feld zurückkehrt, bis es nicht sein hat, ist die Bedeutung nach Vorabgabe aus der Elterninstellung, der Marke, des Themas. Angezeigt als vererbt - mit der Farbe des Vorbildes und mit dem Zeichen "vererbt", nie als Bedeutung: die Bedeutung der Form bleibt leer. Wenn das Feld seine Bedeutung hat, kehrt die Abschiebebuch zurück. Das Zahlenfeld ist sf-input mit inputmode numeric oder decimal, es nimmt das Attribut auch. |
| `inherited-text` | Zeichenfolge | leer | — | Das Wort der Zeichnung, die während der Erbewertung angezeigt wird. Wenn nicht angegeben - in der Sprache der Seite („Erbewertung“, „Inherited“). |
| `reset-label` | Zeichenfolge | leer | — | Der benutzerdefinierte Name des Buttons, der das Feld zur vererbten Wert zurückgibt. Wenn nicht angegeben, in der Sprache der Seite („Return to inherited“, „Reset to inherited“). |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Render-Vorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `getInputElement()` | Objekt oder leer | Gibt das interne Eingabefeld zurück oder `null`, solange es noch nicht gerendert wurde. |
| `onInput(handler: function, options?: object\|boolean)` | Objekt | Sie unterschreibt `input` beim Tag. |
| `onChange(handler: function, options?: object\|boolean)` | Objekt | Sie unterschreibt `change` beim Tag. |
| `onKeyUp(handler: function, options?: object\|boolean)` | Objekt | Sie unterschreibt `keyup` beim Tag. |
| `onKeyDown(handler: function, options?: object\|boolean)` | Objekt | Sie unterschreibt `keydown` beim Tag. |
| `onFocus(handler: function, options?: object\|boolean)` | Objekt | Sie unterschreibt `focusin` beim Tag. |
| `onBlur(handler: function, options?: object\|boolean)` | Objekt | Sie unterschreibt `focusout` beim Tag. |
| `resetToInherited()` | Ja/Nein | Gibt das Feld auf den ursprünglichen Wert zurück, wie ein Reset-Button: das angefohlene `sf-field-reset` sendet, das Feldwert löscht und den Fokus auf das Feld zurückgibt. Gibt `false` zurück, wenn nichts zurückgesetzt werden kann, das Feld nicht verfügbar ist, es nur für Lesezugriff ist oder die Aktion abgebrochen wurde. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `null` | Die Bedeutung ist angenommen - der Mensch ist aus dem Feld verlassen; `detail` nicht. |
| `input` | `null` | Der Wert ändert sich nach Einführung; `detail` gibt es nicht. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | Die Person wählt „Geerbte Farbe wiederherstellen“. Dieses Ereignis ist allen solchen Feldern gemeinsam. Ein Formular empfängt sie und unterscheidet die Felder anhand von `detail.tag`. Das Ereignis kommt vor dem Leeren. `preventDefault()` erhält den Wert. Andernfalls leert sich das Feld, löst das reguläre `change` aus, zeigt den geerbten Wert und erhält den Fokus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input>`, Vertrag `smart.input` Version `1.17.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Liest sich wie ein Textfeld; eine Beschriftung oder `aria-label` erforderlich; mit der Tastatur: `Tab`; eine gewöhnliche Berichtigung des Textes. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input` |

## Siehe auch

- [Mehrzeiliges Textfeld](/de/smart/forms/textarea/) - Text in mehreren Zeilen.
- [Kalender](/de/smart/forms/datepicker/) wählt ein Datum.
- [Textfelder in Klassen](/de/components/forms/inputs/) zeigt dasselbe Feld in statischem Markup.
- Die Rezepte: [„Kopieren“](/de/recipes/notify/copy/), [„Fenster mit Form“](/de/recipes/edit/dialog-form/), [„Panel über die Liste“](/de/recipes/find/list-toolbar/), [„Speicher und Fehler in Form“](/de/recipes/edit/save-and-errors/), [„Liste der Aufzeichnungen“](/de/recipes/find/resource-list/), [Entfernung](/de/recipes/remove/delete/), [Vorhangfilter](/de/recipes/find/filter-drawer/), [„Form der Anpassung“](/de/recipes/edit/settings-form/)
