---
title: "Formularfelder"
description: "Formularfelder bilden die größte Komponentenfamilie. Sie haben einen gemeinsamen Aufbau und folgen denselben Regeln."
---

# Formularfelder

Formularfelder bilden die größte Komponentenfamilie. Hier erfahren Sie, wie ein Feld aufgebaut ist, wie Sie Beschriftungen, Hilfetexte und Fehlermeldungen zuordnen und wie Sie Darstellung, Größe und Gruppierung festlegen.

## Aufbau eines Feldes

Ein Feld umfasst neben dem eigentlichen `<input>` weitere Teile, die unterschiedliche Aufgaben übernehmen:

| Teil | Klasse | Aufgabe |
| :--- | :--- | :--- |
| Umgebendes Element | `label.sf-input` | Verknüpft Beschriftung und Steuerelement und zeigt den Zustand des gesamten Feldes an |
| Beschriftung | `sf-input-label` > `sf-input-text` | Sichtbare Bezeichnung des Feldes |
| Pflichtfeldkennzeichnung | `sf-input-required` | Der Stern gehört nicht zum zugänglichen Namen. Dieser stammt aus `sf-input-text`. Dass die Eingabe erforderlich ist, signalisiert `required`. |
| Eingabebereich | `sf-input-field` | Rahmen, Füllung und Fokusring. Im Inneren liegen das Symbol, das Steuerelement und gegebenenfalls Text am rechten Rand. |
| Steuerelement | Natives `<input>` | Name, Wert, Typ, Fokus, Validierung, Übermittlung und Zurücksetzen |
| Nachricht | `sf-input-hint-text-wrap` | Hilfetext oder Fehlermeldung |

Mehrzeilige Felder, Auswahllisten, Telefon- und Mengenfelder nutzen dieselben Teile mit denselben Aufgaben. Kontrollkästchen, Schalter und Optionsfelder bestehen aus einer Markierung, einer Beschriftung und einer optionalen Beschreibung. Beim Kontrollkästchen sind das `sf-checkbox-box`, `sf-checkbox-label` und `sf-checkbox-description`. Die Namen der entsprechenden Teile von Optionsfeldern und Schaltern leiten sich vom jeweiligen Wurzelnamen ab, etwa `sf-radio-button-box`, `sf-radio-button-description` und `sf-switch-description`.

**Das native Steuerelement verwaltet den Wert.** Der Browser übernimmt Validierung, Übermittlung und Zurücksetzen des Formulars. Die Komponente steuert seine Darstellung.

## Name, Beschriftung und Hilfetext

Drei Angaben haben jeweils eine eigene Aufgabe:

- `name` ist der Feldname, unter dem die Anwendung den Wert beim Absenden erhält.
- Die Beschriftung benennt das Feld für die sichtbare Oberfläche und für assistive Technologien.
- Der Hilfetext erklärt das erwartete Format oder die Folgen der Eingabe.

Ein Platzhalter eignet sich als kurzes Formatbeispiel. **Ein Feld braucht auch eine Beschriftung**, denn der Platzhalter verschwindet beim Tippen. Bei kompakten Feldern kann die Beschriftung visuell verborgen bleiben, solange sie für assistive Technologien verfügbar ist.

JavaScript-Felder verwalten die Verbindungen selbst: Sie übergeben dem Controller den Identifikator, binden die Signatur über `aria-labelledby` (wenn der Autor kein sichtbares Namen angegeben hat), die Nachricht über `aria-describedby` und setzen im Fehlerzustand `aria-invalid` und `aria-errormessage`. Dem Autor genügt eine korrekte Struktur.

## Fehlermeldungen

Der Fehler wird vom Klassen `error` auf der Oberfläche und dem Kontrollelement definiert. Die Meldung wird in den gleichen Bereich gestellt, wie die Hinweise, mit der Angabe, dass es sich um einen Fehler handelt; `aria-invalid`, `aria-describedby` und `aria-errormessage` setzen den Feldskript selbst ein:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Projektcode</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">Verwenden Sie lateinische Buchstaben ohne Leerzeichen</span>
</label>
```

Das Zustandsänderung erfolgt über `SF.Input.setState(Element, {invalid: true, errorMessage: '…'})` (anstelle von `invalid` kann `error` verwendet werden); die Funktion aktualisiert automatisch die Klassen und Verbindungen. Um den Fehler zu beheben, übergeben Sie `{invalid: false, errorMessage: 'Hinweis zum Text'}` oder eine leere Zeichenkette, falls keine Hinweise vorliegen: Ein `invalid: false` entfernt die Klassen und `aria-invalid`, behält jedoch die Nachricht.

## Darstellung und Größe der Felder

Die Felder haben zwei Arten: `bordered` (Grenze) und `filled` (Tonalfüllung). Solange der Fokus innerhalb eines Felds mit Füllung ist, erscheint es wie ein Feld mit Grenze – so wird klar, dass hineingeschrieben werden kann. Felder mit Fehlern, die nicht erreichbar sind und ausschließlich zum Lesen bestimmt sind, behalten ihren ursprünglichen Erscheinungsbild.

Alle Felder der Form verwenden eine einheitliche Höhe (`1/2`, `1`, `2`) und eine einheitliche Geometrie: Textfeld, Mehrzeilige Eingabe, Dropdown-Liste und Telefonfeld mit einem einheitlichen Format stehen in einer Spalte mit übereinstimmenden Rändern, wobei die ausgestellte Liste sich an das jeweilige Feld ausrichtet ([Größe: eine Treppe für alle Komponenten](/de/guide/components/settings/#eine-gemeinsame-größenskala-für-alle-komponenten), [Innerer Abstand innerhalb des Steuerelements und gemeinsame Achsen](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung)). Der Kontrollkästchen, die Radioknopf- und Schaltfläche wird auf der Textzeile und in der Mitte der ersten Zeile der Beschriftung angezeigt.

## Gruppen und Änderungsereignisse

Verknüpfte Schaltflächen und Radioknöpfe werden in `<fieldset>` mit `<legend>` gruppiert; der Gruppe muss ein gemeinsames, sichtbares Name zugewiesen sein. Bei Änderung des Werts informiert der normale Kontrollmechanismus über das native Ereignis `change`, das vom `<input>` ausgelöst wird. Smart-Componenten melden das gleiche Ereignis `change`: bei Schaltflächen, Radioknöpfen, Schalters und Eingabefeldern tritt das Ereignis vom internen nativen Kontrollmechanismus aus, bei Dropdown-Listen, Datumswahl- und Knopfgruppen wird es direkt vom Tag ausgegeben. Ein Wert, der aus dem Code festgelegt wurde, und das Ereignis `change` wird nicht berücksichtigt.

## Ein vollständiges Formular

Der folgende Beispiel ist eine Registrierungsform: drei Felder, ein Kontrollkästchen und eine Absendeknopf, der eine Schrittweise-Ausführung `1` ermöglicht. Daher haben die Felder und die Schaltfläche die gleiche Höhe und gemeinsame Ränder; das Kontrollkästchen beginnt an der gleichen Kante wie die Felder und die Schaltfläche. Zwischen den Feldern liegt ein Abstand `gap-1` (`--sf-space-1`), zwischen den Feldern und der Schaltfläche `gap-3` (`--sf-space-3`), wie in allen Formularen. Die Breite einer einkolonnigen Form wird durch die Zeilenlänge begrenzt: die Klasse `measure` (etwa 65 Zeichen) verhindert, dass die Felder sich auf den gesamten Bildschirm ausdehnen ([Zeilenlänge](/de/utilities/typography/text-max-width/)).

Der Attribut `novalidate` deaktiviert Browser-Popup-Meldungen, aber nicht die eigentliche Validierung: Die Richtigkeit des Werts wird von `required`, `type`, `minlength` und `pattern` entschieden, während der Skript dies bei `checkValidity()` abfragt. Die Meldung wird in einem Feld angezeigt – in seinem Teil `sf-input-hint-text-wrap`, neben der Hinweise. Versuchen Sie, das Formular mit leerem Inhalt abzusenden oder das Feld zu verlassen, ohne es zu füllen. Die Struktur und das Skript sind auf den Registerkarte „Beispiel“ verfügbar; hier geht das Formular nicht weg, sondern zeigt das Ergebnis an.

:::example {id="guide/form-fields/signup" label="Registrierungsformular" preview=sandbox}
:::

So läuft die Prüfung ab:

1. Beim Tippen bleibt das Feld zunächst ohne Fehlermeldung. Geprüft wird beim Verlassen des Feldes (`blur`) und beim Absenden des Formulars.
2. Beim Absenden werden alle Felder geprüft. Enthält das Formular Fehler, wird die Übermittlung abgebrochen. Der Fokus wechselt zum **ersten ungültigen Feld**. Nutzende können es sofort korrigieren, und der Screenreader liest Beschriftung und Fehlermeldung vor.
3. Nach der Korrektur zeigt das Feld wieder seinen Hilfetext an. Speichern Sie ihn vor der ersten Fehlermeldung und übergeben Sie ihn an `errorMessage`.
4. Die Server-Validierung bleibt Aufgabe der Anwendung: die Antwort des Servers wird an das `SF.Input.setState` des entsprechenden Feldes übermittelt. Wenn der Server eine Seite liefert, in der das Feld bereits einen Fehler enthält, befindet sich der Fehlermeldungstext in der Teilbereich `sf-input-hint-text-wrap`, nicht als Hinweis. Der Anwendung wird der Hinweistext im Attribut `data-hint` der Oberfläche `sf-input` zugewiesen; der Beispiel-Script liest den Hinweis dort ab und gibt ihn zurück, sobald das Feld korrigiert wurde. Die Variablen `aria-invalid` und `aria-errormessage` werden beim Laden des Feldes vom Skript selbst gesetzt; die Angabe von `aria-invalid` in der Server-Markup ist erforderlich, nur wenn die Seite ohne JavaScript funktionieren soll.
5. Verbergen Sie den Stern mit `aria-hidden` vor Screenreadern. Die Pflichtangabe vermittelt `required`. Erklären Sie das Zeichen für sehende Personen einmal vor dem ersten Feld, etwa mit `<p class="text-1/2 color-on-surface-variant">Mit * gekennzeichnete Felder sind Pflichtfelder</p>`.
6. Die Zustimmungsabfrage erhält `required` auf `input`. `SF.Input` und `SF.Checkbox.setState` setzen den Fehlertext nicht, daher erledigt der Formularskript dies selbst: die Klasse `error` auf `sf-checkbox`, `aria-invalid="true"` auf `input` sowie der Text in der Teilfläche `sf-checkbox-description`, auf die `aria-describedby` zeigt. Sobald die Abfrage abgeklickt wurde, entfernt das Skript alles. Der Aussehen der Abfrage in der Fehlermeldung – im Beispiel [Abfrage → Fehler](/de/components/forms/checkbox/#fehler).
7. In einem Formular innerhalb von `sf-modal` sind die Felder Kopien. Beim erneuten Rendern können sie ersetzt werden. Siehe [Slots zeigen Kopien an](/de/smart/overlays/modal/#slots-werden-als-kopien-gerendert). Ordnen Sie die Hilfetexte daher anhand von `name` zu und ermitteln Sie die Felder bei jeder Prüfung neu.

**Siehe auch:** [Größe: eine Treppe für alle Komponenten](/de/guide/components/settings/#eine-gemeinsame-größenskala-für-alle-komponenten) – Größe; [Zustände](/de/guide/components/states/) – Zustände; [Zugänglichkeit: was die Komponente bietet und was dem Autor bleibt](/de/guide/components/surfaces-and-accessibility/#barrierefreiheit-in-der-komponente-und-im-projekt) – Zugänglichkeit; [Interne Abstand innerhalb des Kontrollbereichs und allgemeine Achsen](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung) – Ausrichtung verbundener Teile.
