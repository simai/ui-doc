---
title: "Bestätigungscode"
description: "Nimmt einen Einmalcode aus einer Nachricht, einer App oder einer E-Mail an. Das Feld zeigt einzelne Stellen und unterstützt vollständiges Einfügen und automatisches Ausfüllen."
---

# Bestätigungscode

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

Das Bestätigungscodefeld nimmt einen Einmalcode aus einer Nachricht, einer Authenticator-App oder einer E-Mail an. Es zeigt den Code in einzelnen Zellen an und übermittelt ihn mit dem Formular als einen Wert. Verwenden Sie dieses Feld für einen zugesandten Code, den eine Person eingibt oder einfügt. Selbst gewählte PINs und Passwörter gehören in ein [Textfeld](/de/smart/forms/inputs/) mit `input-type="password"`.

Die Variante mit CSS-Klassen beschreibt [Bestätigungscode](/de/components/forms/verification/). `<sf-input-code>` erzeugt dieses Markup aus den Attributen.

## Beispiel

:::example {id="smart-components/code-input/overview" label="Sechs Ziffern aus einer Nachricht" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## Markup

Ein Tag mit `label` und `name` genügt:

```html
<sf-input-code label="Code aus der Nachricht" name="code"></sf-input-code>
```

- Das Formular übermittelt ein natives Eingabefeld mit dem Namen `name` und `autocomplete="one-time-code"`. Dadurch können Browser und WebOTP den gesamten Code automatisch ausfüllen.
- Ohne sichtbare Beschriftung benennt `aria-label` die Gruppe und das Feld.
- `hint` erläutert die Anzahl der Stellen und woher der Code kommt.

## Varianten

### Ansicht

`appearance` • Standardwert: `bordered` • [Referenz](#attribute)

`appearance="bordered"` (Standard) trennt die Zellen durch Rahmen. `appearance="filled"` füllt die Zellen mit einem Farbton und zeigt am Fokus einen Rahmen.

:::example {id="smart-components/code-input/appearance" label="Varianten bordered und filled"}
:::

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

`size` wählt eine Größenstufe für die Formularfelder: `1/2`, `1` oder `2`.

:::example {id="smart-components/code-input/sizes" label="Größen 1/2, 1 und 2"}
:::

### Zeichen

`mode` • Standardwert: `numeric` • [Referenz](#attribute)

`mode="numeric"` (Standard) akzeptiert Ziffern und zeigt die numerische Tastatur. `mode="alphanumeric"` akzeptiert lateinische Buchstaben und Ziffern. Andere Zeichen werden beim Eingeben oder Einfügen entfernt.

:::example {id="smart-components/code-input/mode" label="Ziffern oder Buchstaben und Ziffern"}
:::

### Eigene Zeichen und Gruppen

`charset`, `uppercase`, `groups` • [Referenz](#attribute)

`charset` ersetzt `mode` durch einen eigenen Zeichensatz. So lassen sich etwa die ähnlichen Zeichen 0, O, 1 und I ausschließen. `uppercase` wandelt eingegebene und eingefügte Buchstaben in Großbuchstaben um, etwa `ab12cd` in `AB12CD`. `groups` teilt das Feld in Gruppen wie 3 + 3 oder 4 + 4. Der Trenner erscheint nur visuell und gehört weder zum Wert noch zum kopierten oder vorgelesenen Text.

:::example {id="smart-components/code-input/charset" label="Gruppen mit eigenem Zeichensatz"}
:::

### Länge

`length` • Standardwert: `6` • [Referenz](#attribute)

`length` bestimmt die Codelänge von 1 bis 12 Zeichen. Jedes Zeichen hat eine eigene Zelle.

Wenn die Zeile nicht in den Container passt, werden die Zellen schmaler, jedoch nie schmaler als 28 px. Acht Zellen passen dadurch in eine 328 px breite Smartphone-Spalte.

:::example {id="smart-components/code-input/length" label="Codes mit 4, 6 und 8 Zeichen"}
:::

### Verborgener Code

`mask` • [Referenz](#attribute)

`mask` zeigt jedes Zeichen als Punkt. Das Eingabefeld wird damit zum Passwortfeld, sodass der Screenreader den Code nicht vorliest.

:::example {id="smart-components/code-input/mask" label="Maskierter Code"}
:::

## Zustände

### Fehler

`invalid`, `error-message` • [Referenz](#attribute)

Setzen Sie `invalid` und `error-message`, wenn die Anwendung den Code ablehnt. Zellen und Meldung verwenden die Fehlerfarbe, das Feld erhält `aria-invalid`. Die Anwendung hebt den Fehlerzustand auch wieder auf.

:::example {id="smart-components/code-input/state-error" label="Abgelehnter Code"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` sperrt die Eingabe und übermittelt den Wert nicht.

:::example {id="smart-components/code-input/state-disabled" label="Deaktiviertes Feld"}
:::

### Schreibgeschützt

`readonly` • [Referenz](#attribute)

`readonly` zeigt den Code ohne Bearbeitungsmöglichkeit.

:::example {id="smart-components/code-input/state-readonly" label="Schreibgeschütztes Feld"}
:::

## Verhalten

### Eingabe und Einfügen

Hinter den Zellen liegt ein einziges echtes Eingabefeld. Die Zellen zeigen nur dessen Zustand an. Cursor und Fokusring markieren die aktuelle Zelle. Die Eingabe füllt die nächste Zelle, `Backspace` wechselt zurück und löscht. Ein eingefügter Code füllt alle Zellen; überschüssige und ungültige Zeichen werden entfernt. Sie können den Code wie normalen Text markieren und kopieren. Die Browser-Autovervollständigung und das Einfügen eines Codes aus einer Nachricht auf dem Smartphone befüllen das Feld vollständig.

Testen Sie im folgenden Beispiel `246 810`. Das Leerzeichen wird entfernt und alle Zellen werden gefüllt.

### Codeprüfung und Ereignisse

Sobald alle Zellen gefüllt sind, meldet `sf-input-code-completed` den `value`. Das Ereignis wird einmal pro vollständigem Code ausgelöst. Die Komponente sendet das Formular nicht selbst ab. Die Anwendung prüft den Code. Die regulären Ereignisse `input` und `change` steigen vom internen Feld ohne `detail` auf.

Im Beispiel akzeptiert die Anwendung `246810`. Für jeden anderen Code zeigt das Feld einen Fehler. Eine neue Eingabe hebt ihn wieder auf. Das Protokoll unter dem Beispiel zeigt die Ereignisse.

:::example {id="smart-components/code-input/verify" label="Codeprüfung" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', 'Der Code ist ungültig.');
});
```

## Barrierefreiheit

- Zellgruppe und Feld erhalten ihren Namen aus `label` oder `aria-label`.
- Wechselt der Cursor die Zelle, meldet eine höfliche Live-Region ihre Position, etwa „Ziffer 3 von 6“. Bei alphanumerischen Codes verwendet sie „Zeichen“.
- `←` und `→` wechseln die Zelle, `Home` und `End` springen zur ersten und letzten Zelle und `Backspace` und `Delete` löschen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `length` | Zahl | `6` | — | Legt 1 bis 12 Zeichen fest. Jedes Zeichen erhält eine Zelle. |
| `default-value` | Zeichenfolge | leer | — | Der Code, den das Formular beim Zurücksetzen wiederherstellt. Ohne value startet das Feld mit diesem Code. |
| `name` | Zeichenfolge | leer | — | Der Formularname, unter dem das Feld seinen Wert übermittelt. |
| `mode` | Zeichenfolge | `numeric` | `numeric`, `alphanumeric` | numeric nimmt Ziffern an und öffnet die numerische Tastatur. alphanumeric erlaubt lateinische Buchstaben und Ziffern. charset überschreibt das Attribut. Andere Zeichen werden beim Eingeben und Einfügen entfernt. Das interne Feld hat kein pattern: Bei einem unvollständigen Code meldet die Komponente too-short in der Seitensprache. |
| `charset` | Zeichenfolge | leer | — | Eigener Zeichensatz mit jedem Zeichen genau einmal, etwa 23456789BCDFGHJKMNPQRTVWXY ohne 0, O, 1 und I. Überschreibt mode. Sind nur Ziffern erlaubt, zeigt das Feld die numerische Tastatur und der Screenreader liest jede Zelle als Ziffer. |
| `uppercase` | Ja/Nein | nein | — | Wandelt eingegebene und eingefügte Buchstaben vor der Prüfung in Großbuchstaben um. Aus ab12cd wird AB12CD, und die Tastatur schlägt Großbuchstaben vor (autocapitalize characters). Aktivieren Sie dies zusammen mit einem Zeichensatz in Großbuchstaben, damit auch Kleinbuchstaben angenommen werden. |
| `groups` | Zahl | `0` | — | Zellen je Gruppe. Der visuelle Trenner teilt beispielsweise 6 Stellen als 3 + 3 oder 8 als 4 + 4. Der Wert liegt zwischen 2 und 6 und unterhalb der Codelänge. 0 schaltet die Trennung aus. Der Trenner gehört weder zum Wert noch zum kopierten, eingefügten oder vorgelesenen Text. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe wie bei sf-input (1/3, 1/2, 1, 2, 3). Sie gilt für Zellen und Schrift. |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `filled` | bordered trennt die Zellen durch Rahmen. filled hinterlegt sie mit einem Farbton und zeigt beim Fokus einen Rahmen. |
| `label` | Zeichenfolge | leer | — | Sichtbare Beschriftung für Zellgruppe und Feld. |
| `hint` | Zeichenfolge | leer | — | Text unter den Zellen, etwa zur Anzahl der Stellen und Herkunft des Codes. |
| `help` | Zeichenfolge | leer | — | Öffnet den Hilfetext über „?“ (sf-help-mark, Variante C133) nach der Beschriftung (C153 (8)), wie `help` bei sf-input. Er steht eine Größenstufe unter dem Wert; die Höhe der Beschriftungszeile bleibt unverändert. Das Symbol erhält einen thematischen Namen („Mehr über &lt;Beschriftung&gt;“). Ohne Hilfetext oder Beschriftung erscheint kein Symbol. |
| `required` | Ja/Nein | nein | — | Das Formular verlangt einen vollständigen Code. |
| `disabled` | Ja/Nein | nein | — | — |
| `readonly` | Ja/Nein | nein | — | — |
| `invalid` | Ja/Nein | nein | — | Die Anwendung kennzeichnet den Code als abgelehnt. Zellen und Hilfetext verwenden die Fehlerfarbe und das Feld erhält aria-invalid. Die Anwendung setzt und entfernt den Zustand. |
| `error-message` | Zeichenfolge | leer | — | Ersetzt den Hilfetext bei einem Fehler und dient als aria-errormessage des Felds. |
| `mask` | Ja/Nein | nein | — | Zeigt jedes Zeichen als Punkt. Das Feld wird zum Passwortfeld und der Screenreader liest den Code nicht vor. |
| `value` | Zeichenfolge | leer | — | Der Code. Bei einem über das Attribut gesteuerten Wert folgt das Attribut der Eingabe. Modus und Längenbegrenzung werden angewandt. |
| `aria-label` | Zeichenfolge | leer | — | Name der Gruppe und des Felds ohne sichtbare Beschriftung. |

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
| `focus(options?: object)` | leer | Fokussiert das Eingabefeld. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `input` | `null` | Der Code wurde durch Eingabe, Einfügen oder Autovervollständigung geändert. Der Wert ist bereits bereinigt und auf die erlaubte Länge gekürzt. Kein `detail`. |
| `change` | `null` | Der Code wurde übernommen. Beim Verlassen des Felds unterscheidet er sich vom Code beim Fokussieren. Das interne input löst das Ereignis einmal aus. Kein detail. |
| `sf-input-code-completed` | `{ value: string }` | Alle Zellen wurden durch eine Benutzereingabe gefüllt. Das Ereignis kommt einmal pro vollständigem Code nach dessen input-Ereignis. Das Element sendet das Formular nicht selbst ab. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-code>`, Vertrag `smart.input-code` Version `1.9.5` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Der Screenreader liest die Komponente als Gruppe. Geben Sie eine Beschriftung oder `aria-label` an. Tastatur: `Tab`, `Backspace`, `Delete`, `←`, `→`, `Home`, `End`. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-code` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-code` |

## Siehe auch

- [Textfeld](/de/smart/forms/inputs/) für selbst gewählte PINs und Passwörter.
- [Bestätigungscode mit CSS-Klassen](/de/components/forms/verification/) zeigt dasselbe Feld in statischem Markup.
