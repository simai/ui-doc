---
title: "Auswahl mit Karten"
description: "Eine oder mehrere Optionen mit Preis, Lieferzeit oder Beschreibung auswählen, etwa Versandarten, Zahlungsarten, Tarife, Module und Vorlagen."
---

# Auswahl mit Karten

Karten eignen sich für Optionen mit Preis, Lieferzeit oder Beschreibung, etwa für Versand und Zahlung im Shop, Tarife, Website-Vorlagen und Module bei der Installation. Preis und Lieferzeit stehen beim Namen. Die gesamte Karte lässt sich auswählen.

## Beispiel

Dieses Beispiel zeigt den Checkout eines Shops für Pumpen. Wählen Sie eine Versandart, um die Gesamtsumme neu zu berechnen. Klicken Sie ohne Zahlungsart auf „Bestellung aufgeben“. Die Zahlungsgruppe zeigt die Fehlermeldung und erhält den Fokus.

:::example {id="recipes/choice-cards/overview" label="Versand und Zahlung" preview=sandbox log="change" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Layout |
|:---|:---|
| Zwei bis sechs Optionen mit Beschreibung, Preis oder Lieferzeit | Zeilen mit `layout="list"` in einem gemeinsamen Rahmen mit Trennlinien und Auswahlkreis am Zeilenanfang, etwa für Versand und Zahlung |
| Zwei bis vier Angebote vergleichen | Kacheln mit `layout="tile"`. Der Auswahlkreis steht rechts oben, der Preis unten unter einer Trennlinie. Geeignet für Tarife und Module |
| Nach Aussehen auswählen | Karten mit `layout="picture"`. Das Bild reicht bis zum Kartenrand und der Name steht darunter, etwa bei Vorlagen |
| Mehrfachauswahl möglich | Mit `multiple` erscheinen Kontrollkästchen in den Karten |
| Mehr als sechs Optionen | Die ersten sechs Optionen und darunter „Alle N anzeigen“ anbieten |
| Kurze Optionen ohne Beschreibung | [Optionsfelder](/de/smart/forms/radio/), [segmentierte Auswahl](/de/smart/actions/segmented/) oder [Auswahlliste](/de/smart/navigation/dropdown/) |

## Varianten

### Kacheln und Bilder

Tarife stehen in Kacheln mit dem Preis unter der Trennlinie. Website-Vorlagen lassen sich anhand ihrer Vorschaubilder auswählen.

:::example {id="recipes/choice-cards/variants" label="Tarif und Vorlage" preview=sandbox log="change" log_console=true log_open=false}
:::

### Viele Optionen

Bei der Larena-Installation stehen neun Module zur Wahl. Die ersten sechs und die Schaltfläche „Alle 9 anzeigen“ sind von Anfang an sichtbar. Ausgewählte Module bleiben auch außerhalb der ersten sechs sichtbar.

:::example {id="recipes/choice-cards/variants-2" label="Module" preview=sandbox log="change" log_console=true log_open=false}
:::

## Zustände

:::example {id="recipes/choice-cards/states" label="Auswahlzustände" preview=sandbox}
:::

## Auf dem Smartphone

Öffnen Sie die Beispiele in Smartphone-Breite. Die Zeilendarstellung bleibt erhalten, Kacheln stehen untereinander und Bildkarten zeigen das Bild links neben der Beschriftung.

## Dichte

Der Onlineshop nutzt die Standarddichte. Bei der Larena-Installation und im Adminbereich sind Kartenabstände und Schrift jeweils eine Stufe kleiner.

:::example {id="recipes/choice-cards/density" label="Standard und kompakte Dichte" preview=sandbox}
:::

## Texte

- Die Gruppe nach dem Zweck benennen, etwa „Versand“, „Zahlung“ oder „Tarif“.
- Optionen kurz benennen und Unterschiede erläutern, etwa „Über 2.000 Abholstationen, Aufbewahrung für 7 Tage“.
- Preis und Lieferzeit getrennt am Rand anzeigen, etwa „1,50 €“ und „1–2 Tage“. Bei kostenfreien Optionen „Kostenlos“ schreiben.
- Den Grund für eine nicht verfügbare Option direkt angeben, etwa „Vorübergehend für Pumpen über 20 kg nicht verfügbar“.
- In der Fehlermeldung den nächsten Schritt nennen, etwa „Wählen Sie eine Zahlungsart“.
- Die Anzahl in die Schaltfläche aufnehmen, etwa „Alle 9 anzeigen“.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Gruppe | [Auswahl mit Karten](/de/smart/forms/input-choice/) | `label` über den Karten, `layout` mit `list`, `tile` oder `picture`, `multiple` für Mehrfachauswahl |
| Karte | [Auswahl mit Karten](/de/smart/forms/input-choice/) | Eintrag in `items` mit `value`, `label`, `caption`, `price`, `term`, `badge`, `icon`, `image` und `disabled` |
| Hinweis und Fehler | [Auswahl mit Karten](/de/smart/forms/input-choice/) | `hint`, `required`, `invalid` und `error-message` |
| Alle anzeigen | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="ghost"` und `scheme="on-surface"` unter den Karten. Die Seite zeigt die ersten sechs und bereits ausgewählte Optionen |
| Keine Optionen | [Hinweis](/de/smart/feedback/alert/) | `status="warning"` mit Grund und nächstem Schritt |
| Lädt | [Skeleton](/de/smart/feedback/skeleton/) | Platzhalter mit der Höhe der Zeilen |

## Barrierefreiheit

Bedienung per Tastatur:

1. Tab setzt den Fokus auf die ausgewählte Karte. Ohne Auswahl erhält die erste Karte den Fokus. Pfeiltasten wechseln und wählen Karten. Nicht verfügbare Karten werden übersprungen.
2. Bei `multiple` erreicht Tab jede Karte einzeln. Die Leertaste wählt sie aus oder ab.
3. Nach „Alle 9 anzeigen“ wechselt der Fokus zur ersten neu eingeblendeten Karte.
4. Nach „Bestellung aufgeben“ ohne Zahlungsart erhält die Zahlungsgruppe den Fokus. Der Screenreader liest die Fehlermeldung als Gruppenbeschreibung.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Gruppe | „Versand, Gruppe, die Lieferzeit beginnt mit dem Zahlungseingang“ | `label`, `hint` |
| Karte | „Abholstation, günstig, 1,50 €, 1–2 Tage, ausgewählt“ | `label`, `badge`, `price`, `term` |
| Nicht verfügbare Option | „Postversand, nicht verfügbar, vorübergehend …“ | `disabled`, `caption` |

## Umsetzung

:::example {id="recipes/choice-cards/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Die gesamte Karte als Trefferfläche verwenden.** Auf kleinen Bildschirmen reicht ein Antippen an beliebiger Stelle.
- **Die ausgewählte Karte durch Rahmen, dezente Füllung und Auswahlmarkierung kennzeichnen.** Die Markierung macht den Zustand auch ohne Farbe erkennbar.
- **Lange Auswahllisten kürzen.** Die ersten sechs Karten und „Alle N anzeigen“ halten das Formular übersichtlich.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Auswahl mit Karten“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Für Optionen mit Beschreibung, Preis oder Lieferzeit sf-input-choice mit label verwenden. Zeilen (Versand und Zahlung) nutzen layout="list", Kacheln (Tarife und Module) layout="tile", Bildkarten (Vorlagen) layout="picture". Für Mehrfachauswahl multiple setzen.
2. Jede Karte ist ein Eintrag in items mit value, label, caption, price, term, badge, icon, image und disabled. Bei nicht verfügbaren Optionen den Grund in caption angeben.
3. Pflichtgruppe mit required kennzeichnen. Bei einem Fehler invalid und error-message setzen und den Fokus in die Gruppe setzen.
4. Bei mehr als sechs Optionen die ersten sechs und die ausgewählten zeigen. Unter den Karten sf-button appearance="ghost" scheme="on-surface" mit „Alle N anzeigen“ einsetzen. Danach den Fokus auf die erste eingeblendete Karte setzen.
5. Fehlen Optionen, zeigt sf-alert status="warning" den Grund und den nächsten Schritt. Beim Laden sf-skeleton in Zeilenhöhe anzeigen.
6. Kurze Optionen ohne Beschreibung mit sf-radio, sf-segmented oder sf-dropdown darstellen. -->
<sf-input-choice name="delivery" label="Versand" layout="list" value="pickup" hint="Die Lieferzeit beginnt mit dem Zahlungseingang." items='[
  {"value":"courier","label":"Per Kurier","caption":"Lieferung im gewählten Zeitfenster. Wir rufen eine Stunde vorher an","price":"3,50 €","term":"2–3 Tage"},
  {"value":"pickup","label":"Abholstation","caption":"Über 2.000 Abholstationen, Aufbewahrung für 7 Tage","price":"1,50 €","term":"1–2 Tage","badge":"Günstig"},
  {"value":"post","label":"Postversand","caption":"Vorübergehend für Pumpen über 20 kg nicht verfügbar","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="Zahlung" layout="list" required error-message="Wählen Sie eine Zahlungsart." items='[
  {"value":"card","label":"Online mit Karte","caption":"Visa und Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"QR-Zahlung","caption":"QR-Code mit der Banking-App scannen","icon":"qr_code_2"}]'></sf-input-choice>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Onlineshops mit Larena oder Bitrix | Versand und Zahlung im Checkout |
| Larena-Installationsassistent | Website-Vorlagen und Module |
| Portal simai.io | Tarifwahl |

## Hinweise

Die Seite rendert die Ladeplatzhalter, entscheidet über die zuerst sichtbaren Karten und implementiert „Alle N anzeigen“.

## Siehe auch

- [Auswahl mit Karten](/de/smart/forms/input-choice/) zu den Komponentenoptionen
- [Optionsfelder](/de/smart/forms/radio/) für kurze Optionen ohne Beschreibung
- [Einstellungsformular](/de/recipes/edit/settings-form/) zur Auswahl in einem größeren Formular
