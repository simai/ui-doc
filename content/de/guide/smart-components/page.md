---
title: "Verwendung auf der Seite"
description: "Smart-Komponenten im HTML und in JavaScript verwenden, Verfügbarkeit abwarten, Ereignisse behandeln und die Geometrie messen."
---

# Verwendung auf der Seite

Eine Seite kann eine Komponente direkt im HTML oder über JavaScript verwenden. Einstellungen werden als Attribute oder Eigenschaften gesetzt. Werte lassen sich am Element ablesen. Ereignisse sind gewöhnliche DOM-Ereignisse. Aktionen lösen Sie über Methoden des Elements oder über eine Schaltfläche mit `data-sf-action` aus.

## Einbindung in die Seite

Intelligente Komponenten sind im Lieferumfang `ui`, im `distr/smart/` enthalten. Der Loader findet sie über `window.sfPath`, wobei der Projektvorlage ein einziges Mal vor der Verbindung `core.js` eindeutig definiert wird – siehe [Anschlussverfahren](/de/guide/connection/project-setup/#reihenfolge-der-einbindung) und [Globaler Einstellungen](/de/guide/connection/project-setup/#globale-einstellungen). In der Seitenleiste befinden sich drei Zeilen:

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Danach ist auf der Seite genügend Tag:

:::internal_preview {size="tall" title="Funktionsbeispiel"}
[Demonstration öffnen](/de/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.de.html" lang="html" title="index.html"}
:::

Sobald `<sf-button>` gesehen wird, verbindet der Loader die Smart-Button und alles, was davon abhängt. Es ist nicht notwendig, die Dateien jeder Komponente manuell zu laden; auch Elemente, die später erscheinen, z. B. nach der Antwort des Servers, werden vom Loader ebenfalls erfasst.

- Die allgemeine Umgebung der Smart-Elemente erscheint eine pro Seite, zusammen mit dem ersten Komponenten – siehe [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/).
- Kern- und Smart-Komponenteen des Projekts werden in einem Ausgabe- und nicht in mehreren Ausgaben vermischt – siehe [Ausgabe und Ausgabedokument](/de/guide/connection/delivery/#release-und-release-eintrag).
- Der Komponenten-Teil des Pakets wird ebenfalls über einen Tag geladen, jedoch nur auf der Seite, die das Paket mit `SF_BOOT_CONFIG.packages` deklariert hat, bevor Core geladen wird. Falls das Paket nicht deklariert wurde, lädt der Komponentenloader es nicht und schreibt in der Konsole den entsprechenden Tag und den Grund dafür. Komponenten des Pakets werden so geladen: `pro`: `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>` und andere – siehe [Vorabversion des Pakets `pro`](/de/guide/introduction/structure/#vorgefertigter-release-des-pakets-pro) und [Partner- und Projektpakete](/de/guide/smart-components/packages/).

## Betriebsbereitschaft abwarten

Der Code, der sofort nach dem Erscheinen des Elements auf der Seite benötigt wird, wartet auf die Bestimmung des Tags:

```js
await SF.whenDefined('button'); // das gleiche, wie customElements.whenDefined('sf-button')
const button = document.querySelector('sf-button');
```

- Warten muss man auch dann, wenn der Skript der Komponente bereits geladen ist: der Tag wird definiert, sobald die umfassende Umgebung der Smart-Elemente eingetroffen ist.
- Die Einstellungen und Werte des Elements sind sofort nach der Festlegung des Tags korrekt.
- `SF.whenDefined()` lädt nichts: Für einen Tag, der auf der Seite nicht vorhanden ist, wird das Promise nicht erfüllt. Ein neuer Element wird über `await SF.createAsync('button')` erstellt – siehe [Loader-Events](/de/guide/connection/loader/#ereignisse-des-loaders).
- Bei jeder Darstellung eines Elements sendet es das Basisereignis `sf-after-render` – siehe [Basisinterface](/de/guide/smart-components/model/#basisschnittstelle).

## Beispiel

```html
<sf-switch id="notify" label="Benachrichtigungen" name="notify"></sf-switch>

<sf-modal id="confirm" heading="Eintrag löschen?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">Löschen</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| Was | Wo auf der Seite |
| :--- | :--- |
| Konfiguration | Attribut des Tags (`label`, `size`); Listen und Objekte – Eigenschaft (`element.items = [...]`) |
| Wert | Eigenschaft des Elements zum Lesen: `element.checked`, `element.selected` |
| Ereignis | `addEventListener` auf dem Element |
| Aktion | Methode `element.open()` oder Taste `data-sf-action="<id>.<Aktion>"` |

## Ereignisnamen

Die Namen und Inhalte der Ereignisse werden aus dem allgemeinen Wörterbuch entnommen – siehe [Namens- und allgemeine Wörter](/de/guide/smart-components/names/). Der Manifest deklariert das Ereignis im **Partizip** (`close`, `saved`, `change`), während das DOM-Name das Konstrukt ausgibt:

| Art | Vorlage | Beispiel |
| :--- | :--- | :--- |
| Anfrage | `<Tag>-<Verb>` | `sf-view-properties-close` |
| Der erfüllte Tatsache | `<Tag>-<Verb>ed` | `sf-view-properties-saved` |
| Ereignis gemeinsamer Eigenschaft | `sf-<Kante>-<Verb>` von `tag` in `detail` | `sf-field-reset` |
| Ein normales Browser-Ereignis | sein eigenes Name bei `"carries": "native"` | `change`, `input` |
| Ereignis eines Komponenten aus dem Partnerpaket | `<Tag>-<Verb>` mit Paketvorlage | `acme-map-pick` |

Die Bauprinzipien erkennen das Ereignis als `<Rolle>.<Verb>`. Der Typnamen `sf-…` in der Liste `events` des Manifests – Fehler: er wird ausgegeben, nicht geschrieben. Der Akt der Komponente ist mit `"own-verb": true` markiert, und sein Wort für Menschen liegt in der Datei mit Wörtern unter `events.<Name>.label`.

- `detail` — ist immer ein Objekt: `select {ids}`, `delete {ids, revisions}`.
- `detail` enthält keine Elemente der Seite – nur Codes und Daten.
- Doppelstriche und Suffix `-intent` in den Namen sind nicht vorhanden. Ereignisse mit Doppelstrich (`sf-accordion:toggle`, `sf-menu:navigate`, `sf-field:reset`, `sf-code-input:complete` und andere) werden auf die Vorlage-Template umgeleitet und behalten den alten Namen als Pseudonym mit Datum.
- Ein Aktion – ein Ereignis, und es wird vom Komponenten gesendet, der die Aktion gehört. Die Assembly versendet das Ereignis seiner Teil nicht als eigenes: Schritt `emit` erzeugt ein neues Ereignis für sich selbst.

## Das Ereignis `change`

`change` gibt an, dass **ein Mensch etwas getan hat**: er hat den Wert geändert oder eine Taste gedrückt, die eine Aktion startete, beispielsweise einen Reset.

- Ein von außen festgelegtes Wert – durch eine Einstellung, eine Aktion, eine Formzurücksetzung – wird nicht wieder zurückgemeldet. Ebenso verhalten sich normale HTML-Felder.
- Soll eine Regel der Komposition auch auf diese Änderung reagieren, abonniert sie `data.<Schlüssel>` für den Schlüssel, an den der Wert gebunden ist.
- Bei dem Formfeld `input` und `change` können normale Browserereignisse (`"carries": "native"`) auftreten. Sie müssen bis zum Host-Element gelangen, und der Listener liest den Wert vom Host-Element, nicht vom `event.target`.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // Lesen vom Host: innerhalb event.target könnte ein interner Zustand sein input.
  console.log(quantity.value);
});
```

## Ablehnbare Anfragen

Das Ereignis, das der Komponente vor der Aktion **vorher** gesendet und eine Entscheidung erwartet, wird `"cancelable": true` deklariert.

| Wer leitet ab? | Wie |
| :--- | :--- |
| Seite | `event.preventDefault()` |
| Baustein-Regelung | Schritt `refuse` — siehe [Regeln](/de/guide/smart-components/rules/) |

Nach dem Abbruch antwortet der Komponenten-Aktion `refused`. So ist das Zurücksetzen des Feldes auf den ererbten Wert und das Schließen des Fensters konzipiert.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // Das Fenster bleibt geöffnet.
  }
});
```

## Die Schaltfläche `data-sf-action`

Der Attribut `data-sf-action="<id Elementes>.<Aktion>"` auf der Startseite führt diese Aktion aus, ohne einen eigenen Code. Das Attribut wird aus der Liste `actions` der Komponente generiert.

```html
<sf-drawer id="filters" label="Filter">…</sf-drawer>
<button type="button" data-sf-action="filters.open">Filter</button>
<button type="button" data-sf-action="orders.refresh">Liste aktualisieren</button>
```

Dieser Attribut ist die einzige Art, wie normales Slot-Inhalt die Komposition darauf hinweist, dass etwas vorliegt: siehe [Slots](/de/guide/smart-components/slots/).

## Eine Komponente messen

Viele Smart-Komponenten haben die selbst den Wert von null Pixel: Sie werden als `display: contents` ausgelegt, und die Größen liegen beim Element innerhalb. Deshalb beträgt die Breite des `offsetHeight`-`<sf-button>`-Elements `0`, obwohl die Schaltfläche sichtbar und funktional ist. Automatisierte Tests und KI-Tools sollten solch ein Element nicht als unsichtbar betrachten: Messen Sie stattdessen sein Inhalt, beispielsweise `element.querySelector('button')`, oder den ersten Kindelement.

Der von dem Tag definierte Stil erreicht den HTML-Code. Erbt werden die Eigenschaften Farbe, Schriftart (außer der Größe), Ausrichtung und Textumbruch, `direction` – und alle benutzerdefinierten Eigenschaften `--sf-…` des Tags werden direkt neben `display: contents` platziert, weshalb die Markierung jeder Komponente diese erbt: sowohl der Attribut `style` des Tags, als auch `element.style.color` und `element.style.setProperty('--sf-…', …)`. Die Schriftgröße im Tag bleibt nicht erhalten: ein relativer Wert würde zweimal berechnet werden.

## Was der Seite verborgen bleibt

- Lesemethoden: Alles, was man lesen muss – der Wert.
- Anfragen an die Innenseiten der Komposition: Die Seite zeigt nur Ereignisse der eigenen Assembly, nicht der Teile der Komposition.
- Klassen zum Zustand, die der Skript hinzugefügt hat: Zustand sichtbar in der Markierung – siehe [Markierung und Vorlagen](/de/guide/smart-components/markup/).

## Siehe auch

- [Komponentenmodell](/de/guide/smart-components/model/) — vier Teile der Schnittstelle.
- [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/) – Load-Reihenfolge.
- [Fenster und Panels](/de/guide/smart-components/layers/) – Gründe für das Schließen und das Ereignis `<Tag>-close`.
- [Namen und allgemeine Wörter](/de/guide/smart-components/names/) – Verben und ihr Inhalt.
