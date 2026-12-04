---
title: "Formulare: Hintergrund und Gruppierung"
description: "Hintergrund, Feldvariante, Abstände und Gruppierung passend zum Platz des Formulars auswählen."
---

# Formulare: Hintergrund und Gruppierung

Ein Formular hat keinen eigenen Hintergrund. Es liegt direkt auf der Seite, in einer Karte oder in einem seitlichen Bedienfeld. Rahmen kennzeichnen die Eingabefelder. Überschriften und Abstände trennen die Gruppen. Das folgende kurze Formular zeigt diese Regeln zusammen.

## Beispiel

:::example {id="guide/colour/forms/page" label="Kurzes Formular direkt auf der Seite"}
:::

Achten Sie auf folgende Details:

- Das Formular steht direkt unter der Seitenüberschrift und braucht weder Karte noch eigenen Hintergrund ([Platzierung des Formulars](#platzierung-des-formulars)).
- Alle Felder haben einen Rahmen ([Feldvariante wählen](#die-passende-feldvariante-wählen)).
- Zwischen den Feldern ist der Abstand kleiner als vor den Schaltflächen. Für eine einzelne Gruppe entfällt die Gruppenüberschrift ([Abstände und Gruppen](#abstände-und-gruppen)).
- Für den kurzen Projektcode ist das Feld schmaler als für den Projektnamen ([Zeilen und Feldbreiten](#zeilen-und-feldbreiten)).

## Platzierung des Formulars

Ein kurzes Formular für eine einzelne Aufgabe, etwa ein Projekt anzulegen, sich anzumelden oder eine Anfrage zu stellen, steht direkt auf der Seite. Wie das Beispiel oben zeigt, würde eine Karte hier nur einen zusätzlichen Rahmen erzeugen.

Einstellungen lassen sich abschnittsweise ändern. Jeder Abschnitt erhält daher eine eigene Karte mit Überschrift. Die Schaltflächen gelten für das gesamte Formular und stehen unter der letzten Karte.

:::example {id="guide/colour/forms/cards" label="Einstellungsseite mit einer Karte pro Abschnitt"}
:::

Ein seitlich eingeblendetes Bedienfeld oder ein Dialog bildet bereits einen eigenen Bereich. Verzichten Sie darin auf zusätzliche Karten. Kennzeichnen Sie die Gruppen mit Überschriften. Bei Bedarf können Sie dazwischen eine Trennlinie setzen.

:::example {id="guide/colour/forms/panel" label="Formular im seitlichen Bedienfeld"}
:::

Auf einer grauen Fläche, etwa in einer Seitenleiste, steht das Formular in einer Karte. Die verfügbaren Flächen beschreibt der Abschnitt [Hintergründe](/de/guide/colour/surfaces/).

:::example {id="guide/colour/forms/do-place" label="Beispiel zur Platzierung des Formulars"}
:::

## Die passende Feldvariante wählen

Ein Feld mit Rahmen ist die Standardvariante für alle Formulare. Der Rahmen bleibt auf weißen, grauen und farbigen Hintergründen sichtbar.

Verwenden Sie Felder mit Füllung (`appearance="filled"`) nur für Such- und Filterfelder über Tabellen oder Listen. Dafür ist ein weißer Hintergrund erforderlich, etwa direkt auf der Seite, in einer Karte oder in einem eingeblendeten Bedienfeld. Auf grauen oder farbigen Flächen hebt sich die Füllung zu wenig vom Hintergrund ab.

:::example {id="guide/colour/forms/filter" label="Filter über der Tabelle"}
:::

Verwenden Sie innerhalb eines Formulars durchgehend dieselbe Feldvariante.

:::example {id="guide/colour/forms/do-field" label="Beispiel zur Wahl der Feldvariante"}
:::

## Abstände und Gruppen

| Abstand zwischen | Abstand |
| :--- | :--- |
| Feldern derselben Gruppe | `--sf-space-1` (`gap-1`) |
| Antwortoptionen derselben Frage | `--sf-space-1/2` (`gap-1/2`) |
| Gruppenüberschrift und erstem Feld | `--sf-space-1` |
| zwei Gruppen oder der letzten Gruppe und den Schaltflächen | `--sf-space-3` (`gap-3`) |
| Karten für einzelne Abschnitte | `--sf-space-3` (`gap-3`) |

Die Abstände beruhen auf Tokens und passen sich deshalb automatisch an die [Anzeigedichte](/de/guide/size-and-type/density/) an. Gruppen erhalten nur dann Überschriften, wenn das Formular mehrere Gruppen enthält. Rahmen Sie die Gruppen nicht ein. Fassen Sie zusammengehörende Auswahlfelder oder Teile einer Datums- oder Adressangabe in einem `fieldset` mit `legend` zusammen. Das Element `legend` enthält die Frage; das `fieldset` bleibt ohne Rahmen. Eine Trennlinie zwischen den Gruppen ist nur zusammen mit einer Gruppenüberschrift vorgesehen, und nur in einem seitlichen Bedienfeld, einem Dialog oder einer einzelnen Karte.

:::example {id="guide/colour/forms/do-groups" label="Beispiel zur Gruppierung von Feldern"}
:::

## Zeilen und Feldbreiten

In dieselbe Zeile gehören nur Teile einer gemeinsamen Antwort, etwa Vor- und Nachname, Ort und Postleitzahl oder Beginn und Ende eines Zeitraums. Die Feldbreite richtet sich nach der erwarteten Eingabe. Für Postleitzahl und Code genügt ein kurzes Feld (`w-e6`, 8 rem), für Telefonnummer und Datum eignet sich ein mittleres Feld (`w-f6`, 16 rem). Name, E-Mail-Adresse und Anschrift füllen die Spalte aus. Die Formularspalte ist höchstens 40 rem breit (`max-w-h0`). Legen Sie die Feldbreite am umgebenden Element fest, etwa mit `<div class="w-e6"><sf-input …></sf-input></div>`. Platzieren Sie die Beschriftung über dem Feld. So folgen die Augen einer Linie, auch auf dem Smartphone.

:::example {id="guide/colour/forms/widths" label="Zeilen und Feldbreiten"}
:::

:::example {id="guide/colour/forms/do-widths" label="Beispiel zur Anordnung in Zeilen"}
:::

Auf dem Smartphone erscheint das Formular einspaltig. Felder stehen untereinander, ihre Beschriftungen bleiben darüber. Karten behalten ihre Innenabstände, und die Schaltflächen stehen am Ende des Formulars.

## Formular überprüfen

- **Platzierung.** Setzen Sie das Formular direkt auf die Seite, in die Karte eines Abschnitts oder in ein seitliches Bedienfeld. Das Formular braucht keinen eigenen Hintergrund. Auf grauen Flächen gehört es in eine Karte. [Platzierung des Formulars](#platzierung-des-formulars)
- **Feldvariante.** Verwenden Sie Felder mit Rahmen. Eine Füllung eignet sich für Such- und Filterfelder über einer Tabelle. [Die passende Feldvariante wählen](#die-passende-feldvariante-wählen)
- **Abstände.** Verwenden Sie `gap-1` zwischen den Feldern und `gap-3` zwischen Gruppen sowie vor den Schaltflächen. [Abstände und Gruppen](#abstände-und-gruppen)
- **Gruppen.** Überschriften sind sinnvoll, sobald das Formular mehrere Gruppen enthält. Lassen Sie die Gruppen ohne Rahmen. Fassen Sie die Antwortoptionen einer Frage in einem rahmenlosen `fieldset` zusammen. [Abstände und Gruppen](#abstände-und-gruppen)
- **Breite.** Passen Sie jedes Feld an die erwartete Eingabe an. Die Spalte ist höchstens 40 rem breit. Nur Teile einer gemeinsamen Antwort stehen nebeneinander. [Zeilen und Feldbreiten](#zeilen-und-feldbreiten)
- **Smartphone.** Eine Spalte, Beschriftungen über den Feldern und Schaltflächen am Ende. [Zeilen und Feldbreiten](#zeilen-und-feldbreiten)

## Siehe auch

- [Einstellungsformular](/de/recipes/edit/settings-form/) – Beispiel für eine Einstellungsseite
- [Hintergründe](/de/guide/colour/surfaces/) – Flächen für Formulare
- [Textfelder](/de/smart/forms/inputs/) – Übersicht der Feldvarianten
- [Karte](/de/components/content/card/)
