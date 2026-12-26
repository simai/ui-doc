---
title: "Gestaltung mit Markenfarbe und Theme"
description: "Website-Betreiber wählen Markenfarbe und Theme. Die Vorschau ändert sich sofort, die veröffentlichte Website erst nach dem Speichern."
---

# Gestaltung mit Markenfarbe und Theme

Website-Betreiber wählen eine Markenfarbe und ein Theme: hell, dunkel oder wie im System. Die Vorschau zeigt die Änderungen sofort. Bis zum Klick auf „Speichern“ sehen Besucher das bisherige Design.

## Beispiel

Öffnen Sie „Gestaltung“ im Larena-Adminbereich und wählen Sie „Logo“. Die Vorschau rechts verwendet sofort die neue Farbe und setzt dunkle Schrift auf den hellen Hintergrund. Unter den Schaltflächen erscheint der Hinweis, dass sich die Website erst nach dem Speichern ändert. Klicken Sie auf „Speichern“. Mit „Serverfehler simulieren“ können Sie sehen, wie das Formular auf einen Fehler reagiert.

:::example {id="recipes/brand-theme/overview" label="Website-Gestaltung" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Website-Betreiber wählen Markenfarbe und Theme. | Diese Vorlage kombiniert Farbfeld, Theme-Auswahl und Vorschau auf einer Seite. |
| Die Farbe soll sich direkt in der Kopfzeile ändern lassen. | Farbschaltfläche mit `variant="theme"` für die Farbauswahl ohne Beschriftung und ohne Theme-Auswahl |
| Besucher möchten Theme und Farbe für sich einstellen. | [Einstellungsmenü](/de/smart/navigation/settings/) mit „Theme“ und „Farbe“ |
| Eine Markierung oder Datenreihe braucht eine Farbe. | Ein gewöhnliches [Farbfeld](/de/smart/forms/color/)genügt. |

## Zustände

:::example {id="recipes/brand-theme/states" label="Zustände der Gestaltung" preview=sandbox}
:::

## Auf dem Smartphone

Öffnen Sie das erste Beispiel in Smartphone-Breite. Farbfeld, Theme-Auswahl und Schaltflächen stehen untereinander. Die Vorschau folgt darunter. Die Farbauswahl öffnet sich als Panel vom unteren Rand.

## Dichte

Der Larena-Adminbereich verwendet die kompakte Dichte. Die Branding-Seite eines Portals kann die normale Dichte verwenden.

:::example {id="recipes/brand-theme/density" label="Normale und kompakte Dichte" preview=sandbox}
:::

## Texte

- Die Felder heißen „Markenfarbe“ und „Website-Theme“. Die Optionen heißen „Hell“, „Dunkel“ und „Wie im System“.
- Vordefinierte Farben tragen Namen wie „SIMAI-Blau“ und „Logo“.
- Vor dem Speichern erscheint „Ungespeicherte Änderungen. Die Website zeigt weiterhin das bisherige Design.“
- Nach dem Speichern erscheint „Gestaltung gespeichert. Die Website wurde aktualisiert.“
- Bei einem Fehler bleibt klar, was Besucher sehen: „Die Website zeigt weiterhin die bisherigen Farben. Klicken Sie erneut auf ‚Speichern‘.“

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Markenfarbe | [Farbfeld](/de/smart/forms/color/) | `variant="brand"`. `swatches` liefert die Markenfarben, `target` wendet das Theme sofort auf die Vorschau an, und `clearable` stellt die SIMAI-Farbe wieder her. |
| Website-Theme | [Segmentierte Auswahl](/de/smart/actions/segmented/) | „Hell“, „Dunkel“ oder „Wie im System“. Ändert nur die Vorschau. |
| Vorschau | Seiten-Markup | Die Kopfzeile verwendet `--sf-brand` und `--sf-on-brand`. Titelbereich und Schaltflächen übernehmen die Farben des Themes. |
| Speichern | [Schaltfläche](/de/smart/actions/buttons/) | Die Hauptaktion steht zuerst. „SIMAI-Farbe wiederherstellen“ verwendet `appearance="ghost"` und `scheme="on-surface"`. Beim Speichern zeigt die Schaltfläche `loading`. |
| Hinweis und Ergebnis | Zeile mit `role="status"` | Unter den Schaltflächen |
| Fehler | [Hinweis](/de/smart/feedback/alert/) | `status="error"` |

## Barrierefreiheit

Bedienung per Tastatur:

1. Tab setzt den Fokus auf das Farbfeld. Eingabe öffnet die Auswahl. Mit den Pfeiltasten wechseln Sie zwischen den vordefinierten Farben und bestätigen mit Eingabe. Esc schließt die Auswahl und setzt den Fokus zurück.
2. Die Theme-Auswahl hat einen Tab-Stopp. Mit den Pfeiltasten wechseln Sie die Option.
3. Danach folgen „Speichern“ und „SIMAI-Farbe wiederherstellen“. Der Screenreader meldet Hinweis und Ergebnis automatisch.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Feld | „Markenfarbe, SIMAI-Blau“ | `label`, Farbname aus `swatches` |
| Thema | „Website-Theme, Wie im System, ausgewählt“ | `aria-labelledby` |
| Vorschau | „Website-Vorschau“ | `aria-label` |
| Hinweis | „Ungespeicherte Änderungen …“ | `role="status"` |

## Umsetzung

:::example {id="recipes/brand-theme/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Die Vorschau reagiert sofort, die Website erst nach dem Speichern.** Solange die Nutzer Farben ausprobieren, sehen Besucher weiterhin das bisherige Design.
- **Der Adminbereich behält seine Farben.** Das Theme gilt nur für die Vorschau. Dadurch bleiben die Bedienelemente des Adminbereichs unverändert.
- **Die Kernbibliothek bestimmt die Schriftfarbe zur Markenfarbe.** Helle Hintergründe erhalten dunkle Schrift, dunkle Hintergründe weiße Schrift.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Gestaltung mit Markenfarbe und Theme“, Release ui-1ed6b6c9a040.
Regeln:
1. Markenfarbe — sf-input-color variant="brand" mit label, swatches (benannte Markenfarben), target="#<Vorschau>" und clearable.
2. Website-Theme — sf-segmented „Hell / Dunkel / Wie im System“ beschriften; setzt die Klasse theme-dark / theme-light nur auf der Vorschau.
3. Die Vorschau reagiert sofort, die Website erst nach dem Speichern. Vorher meldet die Zeile role="status" „Ungespeicherte Änderungen. Die Website zeigt weiterhin das bisherige Design.“
4. Kopfzeile der Vorschau mit --sf-brand und --sf-on-brand; Schriftfarbe auf der Markenfarbe automatisch berechnen lassen.
5. Schaltflächen: „Speichern“ zuerst (loading während der Speicherung), „Farbe wiederherstellen “ – appearance="ghost" scheme="on-surface"; Abstand gap-1/3.
6. Fehler — sf-alert status="error": Auswahl bleibt erhalten, die öffentliche Website bleibt unverändert.
7. Adminbereich — data-sf-density="compact"; eigene Farben des Adminbereichs beibehalten. -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="Markenfarbe" name="brand" value="#0b57d0" swatches="#0b57d0|SIMAI-Blau, #e8a33d|Logo" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="Website-Theme" name="theme" value="system" items='[{"value":"light","label":"Hell"},{"value":"dark","label":"Dunkel"},{"value":"system","label":"Wie im System"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="Speichern"></sf-button>
    <sf-button text="SIMAI-Farbe wiederherstellen" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="Website-Vorschau">…</div>
</div>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Larena-Adminbereich | Website-Gestaltung |
| simai.io-Portal | Branding der Organisation |

## Siehe auch

- [Farbfeld](/de/smart/forms/color/) mit den Modi `brand` und `theme`
- [Einstellungsmenü](/de/smart/navigation/settings/) für Theme und Farbe einzelner Besucher
- [Einstellungsformular](/de/recipes/edit/settings-form/) für die übrigen Website-Einstellungen
