---
title: "Bestellabschluss"
description: "Warenkorb, Versand, Zahlung und Bestätigung in vier Schritten. Versandoptionen nennen Preis und Lieferdauer. Auf dem Smartphone steht die Gesamtsumme in der Hauptschaltfläche."
---

# Bestellabschluss

Im Shop prüfen Kunden den Warenkorb, wählen Versandart und Lieferdatum, geben Telefonnummer und Adresse ein, wählen die Zahlungsart und bestätigen die Bestellung. Die Oberfläche zeigt die verbleibenden Schritte. Bereits besuchte Schritte lassen sich öffnen, ohne Eingaben zu verlieren. Preis und Lieferdauer stehen direkt bei der Versandart. Der Kalender bietet nur Tage an, an denen eine Lieferung möglich ist. Die Gesamtsumme bleibt sichtbar, am Desktop in der rechten Spalte und auf dem Smartphone in der Hauptschaltfläche.

## Beispiel

Gehen Sie mit „Weiter“ zum nächsten Schritt oder wählen Sie einen bereits besuchten Schritt in der Schrittanzeige. Wenn Sie eine andere Versandart wählen, berechnet das Beispiel die Summe neu. Wechseln Sie zur Smartphone-Breite. Die Summenspalte verschwindet und „Weiter“ zeigt zusätzlich den Betrag an.

:::example {id="recipes/checkout/overview" label="Teeladen" preview=sandbox log="sf-steps-change change" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Kunden schließen die Bestellung selbst im Online-Shop ab. | Dieses Rezept verwenden. |
| Zwei bis sechs Versand- oder Zahlungsarten unterscheiden sich im Preis oder in der Dauer. | Eine gemeinsame Liste verwenden und Preis und Dauer jeweils in derselben Zeile anzeigen. |
| An manchen Tagen ist keine Lieferung möglich. | Einen Kalender mit begrenztem Datumsbereich verwenden. |
| Ein Klick wiederholt eine frühere Bestellung. | Eine Schaltfläche und eine Bestätigung genügen. |
| Ein Mitarbeiter bearbeitet die Bestellung im Adminbereich. | [Speichern und Fehler im Formular](/de/recipes/edit/save-and-errors/) |
| Die Schritte zeigen den Verlauf nach der Bezahlung. | [Status einer Bestellung oder Anfrage](/de/recipes/progress/order-status/) |

## Warenkorb

Jeder Artikel hat links ein Kontrollkästchen. Oberhalb der Artikel eines Herstellers steht das Kontrollkästchen für den Hersteller. „Alle auswählen“ steht über der gesamten Liste. „Ausgewählte entfernen“ entfernt die markierten Artikel gemeinsam. Einen einzelnen Artikel können Sie außerdem über das Mengenfeld entfernen. Bei Menge eins ersetzt ein Papierkorb das Minus. Der Warenkorb gehört dem Kunden und das Entfernen ist umkehrbar. Die Artikel verschwinden sofort und eine Meldung bietet „Rückgängig“ an.

Wählen Sie einen Hersteller aus. Seine Artikel werden markiert. Heben Sie die Auswahl eines Artikels auf. Das Kontrollkästchen des Herstellers und „Alle auswählen“ zeigen nun eine Teilauswahl. Klicken Sie auf „Ausgewählte entfernen“ und danach in der Meldung auf „Rückgängig“.

:::example {id="recipes/checkout/cart" label="Warenkorb" preview=sandbox log="change sf-input-quantity-remove" log_console=true log_open=false}
:::

## Zustände

:::example {id="recipes/checkout/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Die Schrittanzeige zeigt „Schritt 2 von 4“, die Felder stehen in einer Spalte. Die Summenspalte entfällt. Der Betrag erscheint in der Hauptschaltfläche, etwa „Weiter · 50,70 €“. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/checkout/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Der Bestellabschluss auf der Website verwendet die normale Dichte. Wenn ein Mitarbeiter dieselbe Auswahl im Adminbereich trifft, kann die kompakte Dichte zum Einsatz kommen.

:::example {id="recipes/checkout/density" label="Dichte" preview=sandbox}
:::

## Texte

- **Warenkorb**: „Alle auswählen“ und „Ausgewählte entfernen“. Die Meldung nennt, was entfernt wurde, etwa „2 Artikel aus dem Warenkorb entfernt“ oder „Teeschale, 80 ml, aus dem Warenkorb entfernt“. Dazu kommt „Rückgängig“.
- **Versandart**: Das Label sagt, was Kunden bekommen, etwa „Kurier“, „Abholstation“ oder „Postversand“. Die Beschreibung erläutert Details, etwa „Wir liefern in Ihrem gewünschten Zeitfenster“.
- **Lieferdauer**: „2–3 Tage“ oder „morgen“. **Preis**: „3,50 €“ oder „kostenlos“.
- **Fehler** nennen die nächste Aktion, etwa „Wählen Sie eine Zahlungsart“ oder „Geben Sie die vollständige Telefonnummer ein“.
- **Hauptschaltfläche**: Im letzten Schritt „Bestellung aufgeben“. Auf dem Smartphone steht vorher auch der Betrag in der Schaltfläche, etwa „Weiter · 50,70 €“.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Auswahl je Artikel, je Hersteller und für alle Artikel | [Kontrollkästchen](/de/smart/forms/checkbox/) | `checked`, bei Teilauswahl `indeterminate` |
| Markierte Artikel gemeinsam entfernen | [Schaltfläche](/de/smart/actions/buttons/) | „Ausgewählte entfernen“ mit `appearance="ghost"`, `scheme="on-surface"`, `icon-start="delete"`. Ohne Auswahl `disabled`. |
| Menge ändern und einzelnen Artikel entfernen | [Menge](/de/smart/forms/quantity/) | `min="1"`, `removable`, `remove-label="Aus dem Warenkorb entfernen"`. Bei `sf-input-quantity-remove` entfernt die Seite die Zeile. |
| Entfernten Artikel wiederherstellen | [Benachrichtigung](/de/smart/feedback/toast/) | `SF.notify({action: {label: 'Rückgängig', onSelect}})` |
| Schritte anzeigen und zu besuchten Schritten zurückkehren | [Schrittanzeige](/de/smart/navigation/steps/) | `navigation="visited"`, `current`. Auf dem Smartphone `layout="count"`. |
| Versand und Zahlung in einer Liste, Preis und Dauer am Zeilenende | [Auswahl mit Karten](/de/smart/forms/input-choice/) | `layout="list"`, `items[].price`, `term`, `caption`, `badge` |
| Nur verfügbare Tage anzeigen | [Datum](/de/smart/forms/datepicker/) | `min-date`, `max-date` |
| Feiertag oder lagerfreier Tag im Kalender | [Datum](/de/smart/forms/datepicker/) | `holidays` – `{date, kind, name?}`: Der Tag wird mit einem Punkt markiert, sein Name steht als Zeile unter dem Raster |
| Telefonnummer mit Flagge und Landesvorwahl | [Telefon](/de/smart/forms/country-code/) | `iso2="de"`, `preferred` |
| Felder in einer Spalte | Seitenraster | `max-w-g8` |
| „Zurück“ am Anfang, „Weiter“ am Ende | [Schaltfläche](/de/smart/actions/buttons/) | „Zurück“ verwendet `appearance="ghost"` und `scheme="on-surface"`. „Weiter“ ist die Hauptaktion. |
| Gesamtsumme rechts, auf dem Smartphone in der Hauptschaltfläche | Karte auf der Seite | Spalte mit `bg-surface-card`, Schaltflächentext „Weiter · Betrag“ |
| Zusammenfassung vor dem Absenden | [Beschreibungsliste](/de/smart/content/list-description/) | `items[].label`, `value` |

## Barrierefreiheit

- Das Kontrollkästchen eines Artikels oder Herstellers trägt dessen Namen. Bei einer Teilauswahl meldet der Screenreader „Teilweise ausgewählt“.
- Der Papierkorb im Mengenfeld ist ein eigener Tab-Stopp mit dem Namen „Aus dem Warenkorb entfernen“. Eine Null mit anschließender Eingabetaste entfernt den Artikel ebenfalls.
- Nach dem Entfernen wandert der Fokus zu „Alle auswählen“. Der Screenreader meldet die Nachricht mit der Rückgängig-Aktion, ohne andere Ansagen zu unterbrechen.

- Die Optionen bilden eine benannte Gruppe von Optionsfeldern. Die Pfeiltasten ↑ und ↓ ändern die Auswahl. Tab führt zum nächsten Feld.
- Die Schrittanzeige ist eine nummerierte Liste. Der aktuelle Schritt ist markiert. Besucht gewesene Schritte sind als Schaltflächen erreichbar.
- Der Kalender ist per Tastatur bedienbar. Nicht verfügbare Tage werden entsprechend angesagt und lassen sich nicht auswählen.
- Der Summenbereich heißt „Ihre Bestellung“. Die Summe wird erst bei der Bestätigung angekündigt. Auf dem Smartphone gehört sie zum Namen der Schaltfläche, etwa „Weiter, 50,70 €“.

## Umsetzung

- **Preis und Lieferdauer stehen direkt in der Zeile.** So lassen sich Versandarten vergleichen, ohne ihre Details zu öffnen.
- **Nicht verfügbare Optionen bleiben erkennbar.** Wenn eine Versandart für die Adresse ausscheidet, bleibt ihr Eintrag deaktiviert und nennt den Grund.
- **Die Summe bleibt sichtbar.** Auf schmalen Bildschirmen steht sie in der Hauptschaltfläche.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Bestellabschluss“, Release ui-1ed6b6c9a040.
Regeln:
1. sf-steps navigation="visited" mit den Schritten Warenkorb, Versand, Zahlung und Bestätigung. Auf schmalen Bildschirmen layout="count".
2. Versand- und Zahlungsarten als sf-input-choice layout="list": label, caption, price, term, badge. Nicht verfügbare Optionen mit disabled markieren und den Grund in caption angeben.
3. Lieferdatum über sf-input-date mit min-date und max-date auswählen. Für Telefon sf-input-country iso2="de" verwenden.
4. Felder in einer Spalte bis max-w-g8. „Zurück“ als ghost on-surface am Anfang, Hauptschaltfläche am Ende. Im letzten Schritt „Bestellung aufgeben“.
5. Die Summe steht rechts. Unter 44rem entfällt die Spalte und die Hauptschaltfläche zeigt „Weiter · 50,70 €“.
6. Ein sf-checkbox je Artikel und Hersteller, dazu „Alle auswählen“. Teilauswahl als indeterminate. „Ausgewählte entfernen“ als sf-button ghost on-surface icon-start="delete" ohne Auswahl auf disabled setzen.
7. Menge: sf-input-quantity min="1" removable remove-label="Aus dem Warenkorb entfernen". Bei sf-input-quantity-remove entfernt die Seite die Zeile.
8. Warenkorbartikel direkt entfernen und mit SF.notify „Rückgängig“ anbieten. Die Aktion stellt die Artikel an ihren Positionen wieder her. -->
<sf-steps aria-label="Bestellabschluss" navigation="visited" current="1"
  items='[{"label":"Warenkorb"},{"label":"Versand"},{"label":"Zahlung"},{"label":"Bestätigung"}]'></sf-steps>
<sf-input-choice layout="list" label="Versandart" name="delivery" required items='[
  {"value":"courier","label":"Kurier","caption":"Wir liefern in Ihrem gewünschten Zeitfenster","price":"3,50 €","term":"2–3 Tage"},
  {"value":"pickup","label":"Abholstation","caption":"Mehr als 2.000 Abholstationen","price":"1,50 €","term":"1–2 Tage","badge":"Günstig"}]'></sf-input-choice>
<sf-input-date label="Lieferdatum" min-date="2026-11-16" max-date="2026-11-30" required></sf-input-date>
<sf-input-country label="Telefon" iso2="de" required></sf-input-country>
<sf-button id="next" text="Weiter"></sf-button>
<script type="module">
  const narrow = matchMedia('(width < 44rem)');
  const next = document.querySelector('#next');
  const label = () => next.setAttribute('text', narrow.matches ? 'Weiter · 50,70 €' : 'Weiter');
  narrow.addEventListener('change', label);
  label();
</script>
```

## Einsatzorte

Larena-Shops und Kunden-Websites mit Warenkorb.

## Hinweise

Begrenzen Sie den Datumsbereich mit `min-date` und `max-date`. Legen Sie die Wochenendtage mit `weekend` fest.

## Siehe auch

- [Status einer Bestellung oder Anfrage](/de/recipes/progress/order-status/)
- [Auswahl mit Karten](/de/smart/forms/input-choice/), [Datum](/de/smart/forms/datepicker/), [Telefon](/de/smart/forms/country-code/)
- [Schrittanzeige](/de/smart/navigation/steps/)
