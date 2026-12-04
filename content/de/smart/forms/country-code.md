---
title: "Ländervorwahl"
description: "Erfasst eine Telefonnummer mit Länderauswahl, Flagge, Vorwahl und Eingabemaske und übermittelt die Nummer mit dem Formular."
---

# Ländervorwahl

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Vor der Telefonnummer stehen eine Schaltfläche zur Länderauswahl, die Flagge und die Vorwahl. Die Eingabemaske passt sich an das gewählte Land an. Ohne Länderauswahl genügt ein [Eingabefeld](/de/smart/forms/inputs/) mit Maske.

Die Variante mit CSS-Klassen beschreibt [Ländervorwahl](/de/components/forms/country-code/). `<sf-input-country>` erzeugt dieses Markup aus den Attributen.

## Beispiel

:::example {id="smart-components/country-code/overview" label="Ergebnis" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Geben Sie eine Beschriftung, einen Formularnamen und das vorausgewählte Land an:

```html
<sf-input-country label="Telefon" name="phone" iso2="DE"></sf-input-country>
```

`label` ist die sichtbare Beschriftung. Ohne `label` bleibt über dem Feld kein leerer Platz. Liefert die Seite bereits eine Beschriftung, etwa neben dem Feld in einer Datensatzkarte, geben Sie `aria-label` an. Der Name landet dann am nativen Nummernfeld und die Beschriftung erscheint nicht doppelt. Bei sichtbarer Beschriftung hat `aria-label` keine Wirkung. `hint` erläutert die Eingabe unter dem Feld und `placeholder` zeigt im leeren Feld ein Nummernbeispiel. `required` macht die Nummer erforderlich.

### Hilfe an der Beschriftung

`help` • [Referenz](#attribute)

`help` setzt ein „?“ hinter die Beschriftung, das beim Anklicken weitere Informationen öffnet. Die Zeile bleibt gleich hoch. Der zugängliche Name lautet „Details: Telefonnummer für die Zustellung“. `hint` erscheint immer unter dem Feld.

:::example {id="smart-components/country-code/help" label="Hilfe an der Beschriftung"}
:::

## Varianten

### Länderauswahl

`iso2`, `dial-code`, `fixed-country` • [Referenz](#attribute)

`iso2` stellt die Startseite mit einem Zwei-Buch-Code, `dial-code` mit einem Telefon-Code. Der Benutzer kann das Land unter dem Flagg-Schaltfläche verändern: Die kleine Schildschirm unten direkt hinter der Flagge zeigt, dass sich die Liste der Länder auf dem Druck öffnet. `fixed-country` verlässt das Land fest: Keine Schild und Liste, der Code bleibt vor der Nummer.

:::example {id="components/country-code/smart-modes" label="Länderauswahl"}
:::

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

`size` wählt die Größenstufe `1/2`, `1` oder `2`. Beschriftung, Feld und Hinweis behalten auf allen Stufen dieselbe Anordnung.

:::example {id="components/country-code/smart-sizes" label="Größen 1/2, 1 und 2"}
:::

### Maske

`use-mask`, `fixed-mask`, `mask-pattern` • [Referenz](#attribute)

`use-mask="true"` aktiviert die Nummernmaskierung. Die Maske wird aus den Daten des ausgewählten Landes bezogen und ändert sich gemeinsam mit dieser; `fixed-mask` deaktiviert die Landesmasken, und dann wird das allgemeine Muster aus `mask-pattern` verwendet. Die Maske hilft beim Eingeben der Nummer, aber die Existenz der Nummer wird nicht überprüft – dies ist die Aufgabe der Anwendung und des Servers.

:::example {id="smart-components/country-code/masks" label="Maske"}
:::

### Häufig gewählt

`preferred` • [Referenz](#attribute)

`preferred` setzt die Gruppe „Häufig gewählt“ an den Listenanfang. Geben Sie kommagetrennte ISO-Ländercodes an, etwa `RU,KZ,BY`. Die bis zu zwei letzten Auswahlen der Person stehen zuerst. Die Gruppe enthält höchstens sechs Einträge. Ohne `preferred` gibt es keine Gruppe und die Länder bleiben alphabetisch sortiert. Die Seitensprache fügt die Gruppe nicht hinzu. Mit leerem `preferred=""` stehen dort nur die letzten Auswahlen.

:::example {id="smart-components/country-code/preferred" label="Gruppe „Häufig gewählt»" preview=sandbox}
:::

### Eigene Länderliste

`iso2`, `label`, `max-items` • [Referenz](#attribute)

Die Eigenschaft `countries` akzeptiert ein Array von Objekten mit den Feldern `iso2`, `code`, `dialCode`, `label` und optional `maskPattern`. Für bekannte ISO-Codes werden fehlende Felder durch einen integrierten Referenz-Index ergänzt. `max-items` begrenzt die Anzahl der Länder in der Liste. Die Eigenschaft sollte nach der Registrierung des Elements zugewiesen werden – `await customElements.whenDefined('sf-input-country')`.

:::example {id="components/country-code/smart-countries" label="Liste mit zwei Ländern"}
:::

### Gestaltung

`root-class` Fügt dem Kern des SIMAI Framework die folgenden Eigenschaften hinzu: die Oberfläche, der Abstand und der Radius des Containers werden unabhängig von ihren Stilen geändert, während das Feld selbst den Systemradius beibehält.

:::example {id="components/country-code/smart-customization" label="Gestaltung"}
:::

## Zustände

### Geöffnete Liste

`open` • [Referenz](#attribute)

`open` zeigt eine Liste von Ländern an; die Methode zum Öffnen dieser Liste wird in `setState({open: true})` beschrieben.

:::example {id="smart-components/country-code/state-open" label="Geöffnete Länderliste" preview=sandbox}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` schaltet das Feld aus; das nicht erreichbare Feld öffnet die Liste nicht.

:::example {id="smart-components/country-code/state-disabled" label="Deaktiviertes Feld"}
:::

## Verhalten

### Formularwert

Die Nummer enthält einen Standard-`<input type="tel">` mit den übergebenen `name`, `form` und `required`, weshalb sie in `FormData` gelangt, eine native Überprüfung der Gültigkeit durchläuft und der Zurücksetzung der Form die ursprüngliche Nummer und das Land zurückgibt.

:::example {id="components/country-code/smart-form" label="Formularwert"}
:::

### Flaggen und Sprache

Die Flagge ist ein Symbol der Emoz des Landes. `flag-base` stellt eine Folie mit Flaggbilder: die Komponente nimmt die Datei `<iso2>.svg` aus.

Die Bezeichnungen der Länder und die Feldüberschriften folgen der Sprache der Seite. Der Attribut `locale` ermöglicht die explizite Auswahl der Sprache, beispielsweise `locale="fr"`. Für französische Bezeichnungen wird zunächst nach einer registrierten Zeichenkette `country-<ISO2>` für `sf-input-country` gesucht, danach wird der Name über `Intl.DisplayNames` vom Browser angefordert. Falls kein Übersetzung verfügbar ist, wird der Name aus den Daten des Landes oder dessen Code verwendet.

### Zustand per Code und Ereignis

Wenn die Nummer oder das Land festgelegt ist, wird die natürliche Ereignis `change` des Innenfeldes durch `<sf-input-country>`; `detail` hat es nicht. Lesen Sie die Nummer aus `event.target.value` und das Land und die Code aus den Eigenschaften `state`: `value`, `iso2`, `dialCode`, `open` und `disabled`.

`setState()` verwendet dieselben Felder: `iso2` ändert das Land und behält den lokalen Teil der Nummer; `value` ändert die Nummer; `open` öffnet die Liste. Änderungen der Nummer oder des Landes aus `setState()` werden ebenfalls an `change` gesendet.

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="Nummer und Land per Code" preview=sandbox log="change" log_open=false}
:::

## Barrierefreiheit

- Geben Sie in `label` eine sichtbare Beschriftung an. Die Komponente verbindet sie mit dem Nummernfeld. Stellt die Seite die Beschriftung bereit, setzen Sie `aria-label`.
- Die Schaltfläche mit dem Flag symbolisiert eine Liste mit Einzelwahlmöglichkeiten. Die Pfeile `Home`, `End` und die Eingabe der ersten Buchstaben ermöglichen das Navigieren durch die Liste, ohne die Position zu ändern; `Enter` oder `Space` wählen ein Land aus, `Escape` schließt die Liste ohne Auswahl. In beiden Fällen wird der Fokus auf die Schaltfläche zurückgekehrt.
- `Tab` wird aus dem Komponent herausgegeben und nicht in der Liste gehalten.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Die Größe des Feldes, wie in sf-input (1/3, 1/2, 1, 2, 3): Rahmen, Flagge und die Nummer in derselben Größe. |
| `width` | Zeichenfolge | leer | Leerzeichen, `short`, `medium`, `long` | Passt die Feldbreite an den erwarteten Wert an. `short` entspricht 20 Zeichen auf der Breitenskala (`--sf-field--width-short`; Datum, Zahl, Code), `medium` entspricht 28 Zeichen (Name, Telefon), `long` 44 Zeichen (Pfad, E-Mail, Adresse). Das Feld überschreitet weder diese noch die Containerbreite. Die Zeichenbreite folgt Schriftgröße, Dichte und Bildschirmtyp: bei Schriftgröße 16 sind es 160 / 224 / 352 px, in kompakter Dichte und auf dem Smartphone 140 / 196 / 308 px. Leer (Standard) bedeutet die volle Containerbreite. |
| `label` | Zeichenfolge | leer | — | — |
| `required` | Ja/Nein | nein | — | Pflichtfeld: Ein einzelner Ländercode reicht nicht. |
| `name` | Zeichenfolge | leer | — | Die Feldbezeichnung in der Form; mit diesem geht eine Nummer mit. |
| `hint` | Zeichenfolge | leer | — | — |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Beschriftungstext (C153 (8)), eine Textstufe kleiner als der Wert. Die Höhe der Beschriftungszeile bleibt gleich. Der zugängliche Name nennt das Thema („Details: &lt;Beschriftung&gt;“). Ohne Angabe erscheint kein Symbol. |
| `invalid` | Ja/Nein | nein | — | Der Zustand des Fehlers: Der Rand und die Linie unter dem Feld übernehmen die Fehlfarbe, während das numerische Feld das Attribut `aria-invalid` erhält. |
| `error-message` | Zeichenfolge | leer | — | Fehler unter dem Feld anstelle der Hilfestellung, solange das Feld einen Fehler aufweist. |
| `placeholder` | Zeichenfolge | — | — | — |
| `disabled` | Ja/Nein | nein | — | — |
| `locale` | Zeichenfolge | leer | — | Die Sprache der Bezeichnungen von Ländern und der Beschriftung von Feldern. Standardmäßig wird die Sprache der Seite verwendet. |
| `use-mask` | Ja/Nein | nein | — | — |
| `fixed-mask` | Ja/Nein | nein | — | Bei `use-mask` eine Maske für alle Länder - `mask-pattern` - statt ihre bei jedem Land. |
| `hide-code` | Ja/Nein | nein | — | Der Ländercode wird vor der Nummer angegeben. |
| `mask-style` | Zeichenfolge | `native` | — | — |
| `fixed-country` | Ja/Nein | nein | — | Nur ein Land aus `iso2` oder `dial-code`: Flagge und Code ist ein Bild, nicht eine Liste. |
| `iso2` | Zeichenfolge | leer | — | — |
| `dial-code` | Zeichenfolge | leer | — | — |
| `mask-pattern` | Zeichenfolge | leer | — | — |
| `flag-base` | Zeichenfolge | leer | — | — |
| `eager-flags` | Ja/Nein | nein | — | Alle Flaggen der Liste werden sofort geladen, sobald die Liste erstellt wird, und nicht erst, wenn die einzelnen Zeilen auf dem Bildschirm erscheinen. |
| `show-mask-placeholder` | Ja/Nein | nein | — | — |
| `mask-placeholder-char` | Zeichenfolge | `_` | — | — |
| `max-items` | Zahl | `0` | — | — |
| `preferred` | Zeichenfolge | leer | — | Nicht notwendig. Länder oben auf der Liste in der Gruppe „Frequently Choose“, ISO-Codes: RU, KZ,BY. Die ersten gehen bis zu den letzten zwei Menschenwahlen, nur nicht mehr als sechs Zeilen. Ohne die Gruppe-Attribut gibt es keine und Länder nach Sprache auch; leere Bedeutung zeigt nur die letzten Wahlen. |
| `value` | Zeichenfolge | leer | — | — |
| `open` | Ja/Nein | nein | — | — |
| `aria-label` | Zeichenfolge | leer | — | Ein unbeschriftetes Feld für die Telefonnummer, ohne sichtbare Kennzeichnung. |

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
| `setState(nextState?: object)` | Ja/Nein | Fordert `disabled`, `open` (oder `active`), `value`, `iso2` und `dialCode` an; das neue `value` wird von `input` und `change` gesendet. Gibt `true` oder `false` zurück, solange das Feld nicht gezeichnet ist. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `null` | Die Nummer oder das Land ist endgültig ausgewählt; `detail` nicht. |
| `input` | `null` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-country>`, Vertrag `smart.input-country` Version `1.11.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Es wird als Textfeld gelesen; eine Beschriftung oder `aria-label` ist wünschenswert; über die Tastatur: `Tab`, `Enter`, `Leerzeichen`, `Esc`, `↓`, `↑`, `Home`, `End`; Suche nach den ersten Buchstaben. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-country` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-country` |

## Siehe auch

- [Textfeld](/de/smart/forms/inputs/) - Telefon ohne Wahl des Landes, mit einer Maske.
- [Code des Landes für Klassen](/de/components/forms/country-code/) zeigt dasselbe Feld in statischem Markup.
- Rezepte: [Die Auftragsabwicklung](/de/recipes/edit/checkout/)
