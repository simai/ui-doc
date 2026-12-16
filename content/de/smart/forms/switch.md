---
title: "Schalter"
description: "Schaltet eine Einstellung direkt nach der Betätigung ein oder aus."
---

# Schalter

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

Der Schalter aktiviert oder deaktiviert eine Einstellung sofort. Benennen Sie in der Beschriftung den Zustand oder die Funktion, etwa „Benachrichtigungen“ oder „Kompaktmodus“. Ob die Einstellung aktiv ist, zeigt die Schalterposition. Wird der Wert erst mit der Bestätigung eines Formulars übernommen, verwenden Sie ein [Kontrollkästchen](/de/smart/forms/checkbox/).

Die Variante mit CSS-Klassen finden Sie unter [Schalter](/de/components/forms/switch/). `<sf-switch>` erzeugt das Markup anhand der Attribute.

## Beispiel

:::example {id="smart-components/switch/overview" label="Ergebnis" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Ein Schalter benötigt einen zugänglichen Namen und in einem Formular einen Feldnamen und einen Wert:

```html
<sf-switch name="compact" value="on" label="Kompaktmodus"></sf-switch>
```

- Geben Sie einen sichtbaren Namen in `label` oder, wenn die Seite die Beschriftung ausgibt, einen zugänglichen Namen in `aria-label` an. `description` ergänzt eine Erläuterung. Die gleichnamigen Slots `label` und `description` können Markup aufnehmen.
- Gibt die Seite ihre eigene Beschriftung aus, etwa in einer Datensatzleiste, übergeben Sie nur `aria-label`. Der Name geht an das native Eingabefeld, ohne die sichtbare Beschriftung zu verdoppeln. Mit sichtbarer Beschriftung wirkt `aria-label` nicht.
- Damit das Formular die Einstellung übermittelt, geben Sie `name` und `value` an. Ohne `value` übermittelt der aktive Schalter `on`.
- Intern rendert die Komponente ein natives `<input type="checkbox" role="switch">` mit diesen Attributen `name` und `value`. Schalterbahn und Griff gestalten dieses Eingabeelement.

## Varianten

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`size` wählt die Größenstufe `1/2`, `1` oder `2`. Verwenden Sie dieselbe Stufe wie bei Feldern und Schaltflächen im Formular.

:::example {id="smart-components/switch/sizes" label="Größen 1/2, 1 und 2"}
:::

### Länge der Schalterbahn

`short` • Standardwert nein • [Referenz](#attribute)

Die kurze Schalterbahn ist anderthalb statt zweimal so lang wie hoch. Dadurch belegt sie in einer kompakten Einstellungsliste weniger Platz.

:::example {id="smart-components/switch/track" label="Normale und kurze Schalterbahn"}
:::

### Aufbau

`label`, `description`, `help` • [Referenz](#attribute)

`label` benennt die Einstellung und `description` erklärt ihre Wirkung. `help` ergänzt hinter der Beschriftung ein Fragezeichen für zusätzliche Informationen. Die Erklärung öffnet sich beim Aktivieren. Der zugängliche Name enthält die Beschriftung, etwa „Weitere Informationen: …“.

:::example {id="smart-components/switch/labels" label="Beschriftung und Erläuterung"}
:::

## Zustände

### Aktiviert

`checked` • [Referenz](#attribute)

`checked` aktiviert den Schalter. Das Attribut folgt der Position und wird beim Umschalten gesetzt oder entfernt.

:::example {id="smart-components/switch/state-checked" label="Aus- und eingeschaltet"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` verhindert das Umschalten. Das Formular übermittelt den Wert eines deaktivierten Schalters nicht.

:::example {id="smart-components/switch/state-disabled" label="Deaktiviert"}
:::

## Verhalten

### Wert im Formular

Ein aktiver Schalter ist in `FormData` und beim Senden des Formulars enthalten, ein ausgeschalteter fehlt. Beim Zurücksetzen des Formulars erhält der Schalter den Zustand aus dem Attribut `checked` im Markup.

### Einstellung anwenden und Ereignis behandeln

Beim Umschalten löst das interne Eingabefeld das native Ereignis `change` aus. Es steigt durch `<sf-switch>` auf und enthält kein `detail`. Lesen Sie den neuen Wert in `event.target.checked` und übernehmen Sie die Einstellung sofort.

`setChecked()` und `setDisabled()` ändern den Zustand und die Verfügbarkeit per Code, ohne `change` auszulösen. Falls der Server die Einstellung nicht speichert, stellen Sie die ursprüngliche Position wieder her.

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

Im Beispiel rückt der Kompaktmodus die Liste sofort enger zusammen. Aktivieren Sie „Server antwortet nicht“, um ein fehlgeschlagenes Speichern zu testen: Schalter und Liste kehren zum vorherigen Zustand zurück.

:::example {id="smart-components/switch/apply" label="Einstellung mit Rücknahme bei Fehlern" preview=sandbox}
:::

## Barrierefreiheit

- Der Schalter benötigt einen sichtbaren Namen in `label` oder, wenn die Seite die Beschriftung ausgibt, einen Namen in `aria-label`. Dieser wird an das interne Eingabefeld weitergegeben.
- Das interne Eingabefeld mit `role="switch"` meldet einem Screenreader die Rolle und die Position „an“ oder „aus“.
- Jeder Schalter ist ein eigener `Tab`-Stopp. Die Leertaste ändert den Zustand.
- Der Griff ist vor assistiven Technologien verborgen. Das Eingabefeld übermittelt den Zustand.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Größenstufe. Höhere Zahlen ergeben einen größeren Schalter. |
| `short` | Ja/Nein | nein | — | Verkürzt die Schalterbahn von zwei auf anderthalb Höhen, etwa für eine kompakte Zeile. Entspricht der Klasse `sf-switch--short`. |
| `label` | Zeichenfolge | leer | — | — |
| `description` | Zeichenfolge | leer | — | — |
| `help` | Zeichenfolge | leer | — | Erklärung über die Schaltfläche „?“ (`sf-help-mark`). Das Symbol steht mit `--sf-space-1/4` Abstand nach dem letzten Wort der Beschriftung, bei einem Umbruch in deren letzter Zeile. Ein Klick öffnet die Erklärung, ohne den Schalter zu betätigen. Der Slot `help` kann ein eigenes `sf-help-mark` aufnehmen. |
| `position` | Zeichenfolge | `start` | `start`, `end` | Logische Position des Indikators wie bei `sf-checkbox` (C251). Bei `end` steht er hinter der Textspalte am Zeilenende. Die Position folgt der Schreibrichtung. |
| `icon` | Zeichenfolge | leer | — | Dekoratives Symbol am Griff, entsprechend `.sf-switch-inner .sf-icon` (C251). Ohne `icon-on` bleibt es in beiden Zuständen gleich. Mit `icon-on` bezeichnet `icon` den ausgeschalteten Zustand. Die Symbole wechseln erst, wenn der Griff den Rand erreicht. Die Beschriftung benennt weiter die Einstellung. |
| `icon-on` | Zeichenfolge | leer | — | Symbol am Griff im eingeschalteten Zustand, entsprechend `.sf-switch-icon--on` (C251). `icon` steht dann für den ausgeschalteten Zustand (`.sf-switch-icon--off`). |
| `disabled` | Ja/Nein | nein | — | — |
| `name` | Zeichenfolge | leer | — | — |
| `value` | Zeichenfolge | `on` | — | Vom aktiven Schalter übermittelter Wert. Ohne Angabe gilt wie beim nativen Kontrollkästchen `on` (simai/ui-source#38). |
| `invalid` | Ja/Nein | nein | — | Zeigt den Fehlerzustand mit farbigem Rand an der Schalterbahn und `aria-invalid` am nativen Steuerelement. |
| `error-message` | Zeichenfolge | leer | — | Zeigt im Fehlerzustand unter dem Element eine Erklärung in der Fehlerfarbe, wie bei `sf-input` und `sf-input-choice`. Der Text beschreibt das native Steuerelement und erscheint nur mit `invalid`. |
| `checked` | Ja/Nein | nein | — | — |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name ohne sichtbare Beschriftung, etwa wenn die Datensatzleiste bereits eine Beschriftung ausgibt. |
| `inherited-value` | Zeichenfolge | leer | — | Zustand ohne eigenen Wert, `true` oder `on` beziehungsweise `false` oder `off`. Der Griff erscheint in der entsprechenden Position, dezent und mit dem Hinweis „geerbt“. Das Kontrollkästchen übermittelt nichts. Mit diesem Attribut wird „aus“ als eigener Wert `checked="false"` gespeichert. Fehlt `checked`, gilt der geerbte Zustand. Die Schaltfläche zum Zurücksetzen stellt ihn wieder her. |
| `inherited-text` | Zeichenfolge | leer | — | Text des Hinweises bei einem geerbten Wert. Ohne Vorgabe verwendet er die Seitensprache, etwa „geerbt“ oder „inherited“. |
| `reset-label` | Zeichenfolge | leer | — | Zugänglicher Name der Schaltfläche zum Wiederherstellen des geerbten Werts. Ohne Vorgabe verwendet er die Seitensprache, etwa „Auf geerbten Wert zurücksetzen“ oder „Reset to inherited“. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `getInputElement()` | Objekt oder leer | Liefert den internen Schalter oder `null`, wenn er noch nicht gerendert ist. |
| `setChecked(nextValue?: boolean)` | Objekt | Legt Eigenschaft und Zustand `checked` des internen Eingabefelds fest. Löst kein `change` aus. |
| `setDisabled(nextValue?: boolean)` | Objekt | Setzt oder entfernt `disabled` am Tag und am internen Eingabefeld. |
| `setState(nextState: object)` | Objekt | Legt `checked` und `disabled` fest. |
| `onChange(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `change` am Schalter. |
| `onFocus(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `focusin` am Tag. |
| `onBlur(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `focusout` am Tag. |
| `resetToInherited()` | Ja/Nein | Stellt wie die Schaltfläche den geerbten Wert wieder her: Löst das abbrechbare Ereignis `sf-field-reset` aus, entfernt den eigenen Wert und fokussiert das Feld. Gibt `false` zurück, wenn kein eigener Wert vorhanden ist, das Feld deaktiviert oder schreibgeschützt ist oder das Ereignis abgebrochen wurde. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `null` | Der Schalter wurde ein- oder ausgeschaltet. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | Die Schaltfläche zum Wiederherstellen des geerbten Werts wurde aktiviert. Das Formular kann das gemeinsame Ereignis aller solchen Felder am Wert `detail.tag` unterscheiden. Es wird ausgelöst, bevor der eigene Wert entfernt wird. `preventDefault()` erhält ihn. Andernfalls entfernt das Feld den eigenen Wert, löst `change` aus, zeigt den geerbten Wert und erhält den Fokus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-switch>`, Vertrag `smart.switch`, Version `1.10.3` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Schalter gelesen. Benötigt eine Beschriftung oder `aria-label`. Tastatur: `Tab` und Leertaste. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/switch` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-switch` |

## Siehe auch

- [Kontrollkästchen](/de/smart/forms/checkbox/) – Der Wert wird mit der Formularbestätigung übermittelt.
- [Schalter mit CSS-Klassen](/de/components/forms/switch/) – Derselbe Schalter in statischem Markup.
- Rezept: [„Einstellungsformular“](/de/recipes/edit/settings-form/).
