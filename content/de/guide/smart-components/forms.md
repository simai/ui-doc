---
title: "Formularfelder"
description: "Wie Smart-Felder Werte, Validierung und Formularübermittlung behandeln und wie eine Komposition als Formular arbeitet."
---

# Formularfelder

Ein Smart-Feld nimmt wie ein natives HTML-Feld an der Formularübermittlung, Validierung und Rücksetzung teil. Der Manifestabschnitt `form` beschreibt diese Zusagen. Dieses Kapitel behandelt auch Kompositionen als Formulare und gemeinsame Merkmale wie vererbte Werte.

## Abschnitt `form`

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

Dieser Abschnitt erklärt, welchen Wert der Komponente – also den Wert des Feldes, aus dem der Name, der Standardwert, die Pflichtigkeit, die Deaktivierung und der „nur Lesen“-Status stammen – die Formulareingabe beeinflusst und wohin der Zurücksetzungsprozess führt.

## Zusagen des Feldes

1. **Verbindung mit der Form.** Das Feld ist ein Element, das mit der Form (`static formAssociated`, `ElementInternals`) verknüpft ist. `form.elements`, `FormData`, `fieldset[disabled]`, `form.reset()` und `:invalid` sehen das Element selbst, nicht das verborgene `input`.
2. **Format der Form.** Der Wert wird in die Form im Format übermittelt, das unabhängig vom Seitenlanguage ist. Die Zahl wird mit einem Punkt und ohne Tausendertrennzeichen (`2567.50`) übermittelt, obwohl das Feld `2 567,50` anzeigt. Der eingeschaltete Schalter ohne `value` sendet `on`, wie ein normaler Schalters.
3. **Wenn nichts gesendet wird.** Ein abgeschaltetes Feld und ein Feld ohne Name senden nichts; ein „nur zum Lesen“-Feld sendet.
4. **Zurücksetzen.** Das Feld wird nach `form.reset()` auf den Standardwert zurückgesetzt ohne Ereignisse und nach `formStateRestoreCallback` wird der Zustand wiederhergestellt.
5. **Prüfung.** Das Feld liefert `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `form` und `labels`.
6. **Interne Felder sind nicht in der Seitenform enthalten.** Komponenten zeichnen im hellen DOM, weshalb ein interner `<input>`, `<select>` oder ein Schalter mit dem Attribut `name` in die Seitenform gelangen würde. Die internen Felder `name` tragen nicht: Nur das Element selbst wird in die Form aufgenommen.

Zielwert für die Übermittlung des Wertes – `ElementInternals`; ein Teil der Felder übermittelt derzeit den Wert über einen versteckten `input`.

## Feldwert prüfen

- Das Feld gibt an, welche Verstöße melden können. Die Arten sind identisch mit denen des `ValidityState` Browsers:

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid` — **angezeigtes** Zustand. Es wird aktiv, wenn die Prüfung nachdem der Benutzer das Feld berührt hat, nicht bestanden hat.
- Die Aktion `set-error {message}` setzt `custom-error` und das Formular wird nicht gesendet. Ein Fehler, der nur das Feld hervorhebt und die Absendung nicht verhindert, stellt eine Verletzung des Standards dar. Derzeit ist diese Aktion bei `sf-input-quantity` und `sf-input-image` vorhanden.
- `error-message` — eigene Fehlermeldung.

```js
// #amount — Feld der Menge <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: 'Mehr Bestand auf Lager' });
amount.form.reportValidity(); // false: Das Formular wird nicht gesendet.
```

## Komposition als Formular

Die Assembly, deren Komponenten Felder der Form sind, kann `"form": {"aggregates": true}` deklarieren. Die Konstruktion bietet ihr:

| Was | Name | Wie funktioniert es |
| :--- | :--- | :--- |
| Wert | `valid` | Ja, wenn jede vorhandene Teile die Prüfung bestand |
| Wert | `value` | Objekt der Werte der Teile pro Rolle: `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}` |
| Aktion | `check-validity` | antwortet `applied`, wenn alles korrekt ist, sonst `refused {reason: invalid}`, und zeigt eine Fehlermeldung für jede Einzelheit |
| Aktion | `reset` | Jeder Einzelteil wird dem Standardwert zugewiesen. |

- Teile für `if` und Teile im versteckten Container (`hidden`) in `valid` und `value` sind nicht enthalten – siehe [Zusammenstellungen](/de/guide/smart-components/assemblies/#bausteine-ein-und-ausblenden).
- Innerhalb der Komposition `valid` und `value` sind abgeleitete Schlüssel, die durch die Konstruktion hinzugefügt werden: Regeln und andere abgeleitete Schlüssel werden davon gelesen, niemand schreibt. Der Elternschlüssel bindet sie wie jedes andere Wert.
- Die normale `<form>` um die Komposition herum funktioniert weiter, da jede Komponente direkt mit der Form verknüpft ist.

Die Absenden-Knopf wird deaktiviert, solange das Formular falsch ist, durch abgeleiteten Schlüssel:

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## Die Ereignisse `input` und `change`

Sie unterliegen der allgemeinen Regel: Änderungen des Menschen, `change` – ein Mal pro Fixierung des Wertes: Enter, Verlassen des Feldes, Drücken der Schritt-Taste. Wenn der Mensch die Schritt-Taste hält, `change` tritt ein pro ganze Serie. Zurücksetzen auf das erbtätige Wertes – Änderung des Menschen mit `source: reset`.

## Gemeinsame Merkmale

Allgemeine Eigenschaft (Trait) – Teil der Schnittstelle, der mehreren Komponenten gemeinsam ist. Sie wird einmal beschrieben und wird dem Manifest hinzugefügt:

```json
"traits": ["field-inherit@1"]
```

- Linie – ein Ordner mit `trait.json` (ihren Einstellungen, Werten, Ereignissen und Aktionen), ein Teil des Templates, der von `<x-include>` eingefügt wird, und dem Ordner `lang/`.
- Die Anlage fügt eine Linie an das Interface der Komponente hinzu. Übereinstimmung von Namen der Linie und der Komponente ist ein Fehler der Prüfung.
- Die Dokumentation und die Studio zeigen einen Teil der Kante einmal, mit einem Link.
- Das Ereignis, das eine Stelle mitbringt, wird nach der Stelle benannt: `sf-<Kante>-<Verb>`, und trägt `tag` in `detail`, weshalb die Form es einmal für alle Felder hört. Die Komponente kann ein eigenes `<Tag>-<Verb>` als Alias hinzufügen.

## Merkmal `field-inherit` für einen geerbten Wert

Das Feld kann den Wert eines übergeordneten Levels anzeigen: vom Abschnitt, vom Template oder aus den allgemeinen Einstellungen. Die Zeile wird in `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-color`, `sf-switch` und `sf-input-quantity` verwendet und liefert:

| Teil | Namensbezeichnungen |
| :--- | :--- |
| Einstellungen | `inherited-value` (optional), `inherited-text` (Wörter), `reset-label` |
| Wert | `is-inherited` |
| Aktion | `reset-to-inherited`, ist verantwortlich für `applied` oder `refused` |
| Ereignis | `sf-field-reset {tag, value, inherited-value, name}`, abweichendes |

Solange das Feld kein eigenes Wert hat:

- Das ererbte Wert wird als Hinweis angezeigt, nicht als Wert; im Modus der festgelegten Farben wird es in der Farbe des Seiteninhalts dargestellt, als Hinweis „erbt“, und nicht in der Systemfarbe des Hinweises.
- Leerwert wird in die Form übermittelt, auf dem Host steht jedoch `data-inherited`;
- Das erbt Wert **erfüllt nicht `required`**: es ist eine Hinweis, kein Antwort.

```html
<sf-input name="title" label="Titel" inherited-value="Aktuelle Nachrichten der Firma"
          inherited-text="Aus den Einstellungen des Abschnitts" required></sf-input>
```

## Siehe auch

- [Komponentenmodell](/de/guide/smart-components/model/) — Standardwert und aktueller Wert.
- [Seite](/de/guide/smart-components/page/) – Ereignis `change` und abgelehnte Anfragen.
- [Prüfungen](/de/guide/smart-components/quality/) – Prüfung von Formfeldern.
