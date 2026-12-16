---
title: "Kopieren"
description: "Schlüssel, Befehle, Nummern oder Links vollständig kopieren. Die Schaltfläche nennt den Inhalt und markiert den Text, falls der Browser den Zugriff auf die Zwischenablage verweigert."
---

# Kopieren

Nutzer übernehmen Schlüssel, Befehle, Bestellnummern und Links in ein anderes Programm. Die Kopierschaltfläche steht am Wert und überträgt den vollständigen Inhalt in die Zwischenablage, auch wenn die Anzeige gekürzt ist. Ihr Name nennt den Inhalt. Wenn der Browser den Zugriff verweigert, markiert die Schaltfläche den Text und erklärt die Tastenkombination.

## Beispiel

### Feld mit Schlüssel

Der Schlüssel ist länger als das Feld. Klicken Sie auf die Schaltfläche am Feldende. Der vollständige Schlüssel wird kopiert und steht zum Vergleich unter dem Feld.

:::example {id="recipes/copy/key" label="API-Schlüssel" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Codeblock

„Kopieren“ steht über dem Block und kopiert den vollständigen Code. Eingeblendete Zeilennummern gelangen nicht in die Zwischenablage.

:::example {id="recipes/copy/code" label="Befehle" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Tabellenzeile

Bestellnummer und Link haben jeweils eine Schaltfläche neben dem Wert. Beide zugänglichen Namen nennen die Bestellnummer.

:::example {id="recipes/copy/rows" label="Bestellungen" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Mehrere Schaltflächen nebeneinander

Unter dem Beispiel stehen die eindeutigen Namen, die der Screenreader vorliest.

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Vorhandene Schaltfläche mit Kopierattribut

Eine Schaltfläche in einer Aktionsleiste oder Tabellenzeile soll wie ihre Nachbarn aussehen. `data-sf-copy` mit dem Text oder `data-sf-copy-target` mit einem Element macht sie zur Kopierschaltfläche. Die Rückmeldung ist dieselbe. Eine neue Klasse ist nicht nötig.

:::example {id="smart-components/copy-button/attribute" label="Schaltflächen mit Kopierattribut" preview=sandbox log_console=true log_open=false}
:::

### Der Browser verweigert die Zwischenablage

Das kann in einem eingebetteten Frame oder aufgrund einer Website-Richtlinie passieren. Das Beispiel simuliert den Fehler. Klicken Sie auf die Schaltfläche. Der Schlüssel wird markiert und darüber erscheint der Hinweis auf die Tastenkombination.

:::example {id="recipes/copy/denied" label="Zwischenablage verweigert" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## Wann einsetzen?

| Was wird kopiert? | Empfohlene Umsetzung |
|:---|:---|
| Schlüssel, Token oder langer Bezeichner im Feld | `sf-button-copy` im Slot `end` von `sf-input readonly` als Aktion am Feldende. Die Quelle ist `value` mit dem vollständigen Schlüssel. |
| Befehl oder Codeausschnitt | Ein Codeblock mit eigener Kopfzeile zeigt „Code kopieren“ selbst. Ohne Kopfzeile (`data-chrome="none"`) verwenden Sie oberhalb des Blocks eine Schaltfläche mit `target`. |
| Nummer oder Link in einer Tabellenzeile | Kleine Schaltfläche neben dem Wert. `value` referenziert den vollständigen Wert. |
| Mehrere Werte in einer Karte | Jeder Wert erhält eine Schaltfläche mit eindeutigem Namen. |
| Aktion in einer Schaltflächenleiste oder Symbol in einer Zeile | Vorhandene Schaltfläche (`sf-button`, `sf-button-icon`, `<button>`) mit `data-sf-copy="Text"` oder `data-sf-copy-target="#id"` |
| Code im Fließtext | Direkt durch Anklicken kopieren mit [Code im Fließtext kopieren](/de/guide/functions/actions/code-copy/) |

Ein kurzer Wert im Fließtext, etwa eine Zahl, ein Name oder ein Wort, lässt sich ohne eigene Schaltfläche leicht markieren.

## Zustände

Die Kopierschaltfläche zeigt „Kopiert“ direkt am Element. Bei verweigertem Zugriff markiert sie die Quelle und zeigt die nötige Tastenkombination über der Schaltfläche, wie im Beispiel oben. Eine zusätzliche Benachrichtigung ist überflüssig. Häufig kopierte Werte gehören in ein schreibgeschütztes Feld mit der Kopieraktion am Ende.

:::example {id="recipes/copy/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone füllen die Felder die verfügbare Breite. Die Schaltfläche sitzt im Feld. Ein langer Wert wird in der Anzeige mit Auslassungspunkten gekürzt, aber vollständig kopiert. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/copy/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich wird die kompakte Dichte verwendet. `data-sf-density="compact"` verkleinert Feld und Schaltfläche um eine Stufe.

:::example {id="recipes/copy/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Schaltfläche am Wert | [Kopierschaltfläche](/de/smart/actions/copy-button/) | `target="#id"` referenziert einen Feldwert oder Elementtext. `value` enthält den Text selbst. |
| Name der Schaltfläche | [Kopierschaltfläche](/de/smart/actions/copy-button/) | `label` nennt den Inhalt, etwa „API-Schlüssel kopieren“ oder „Bestellnummer ORD-2026-0042 kopieren“. |
| Symbol | [Kopierschaltfläche](/de/smart/actions/copy-button/) | `icon="link"` für Links und `icon="key"` für Schlüssel. Standard ist `content_copy`. |
| Feld mit Schlüssel | [Textfeld](/de/smart/forms/inputs/) | `readonly` und `default-value`. Die Kopierschaltfläche in Slot `end` mit `value` erscheint am Feldende ohne Hintergrundfüllung. |
| Codeblock | [Syntaxhervorhebung](/de/components/content/highlight/) | `<pre><code data-lang="bash" data-lines>` zeigt „Code kopieren“ in seiner Kopfzeile. Bei `data-chrome="none"` kommt `sf-button-copy target` oberhalb des Blocks hinzu. |
| Tabelle | [Tabellen](/de/utilities/tables/tables-default-parameters/) | `table` mit `text-1/2`. `size="1/2"` steht in der Zelle neben dem Wert und nutzt dieselbe Größenstufe wie der Zeilentext. |
| Vorhandene Schaltfläche | [Schaltflächen](/de/smart/actions/buttons/), [Symbolschaltflächen](/de/smart/actions/icon-buttons/) | `data-sf-copy="Text"` oder `data-sf-copy-target="#id"`. Das Ergebnis wird über `sf:copy-success` und `sf:copy-error` gemeldet. |
| Hinweis bei verweigertem Zugriff | [Kopierschaltfläche](/de/smart/actions/copy-button/) | Die Schaltfläche zeigt „Markiert. Drücken Sie Strg+C“ beziehungsweise ⌘C auf dem Mac, solange die Ergebnisanzeige aktiv ist. |

## Barrierefreiheit

- Die Kopierschaltfläche nennt den Inhalt, etwa „API-Schlüssel kopieren“.
- Der Screenreader meldet „Kopiert“ oder liest bei einem Fehler den Fehlertext.
- Der Wert im schreibgeschützten Feld lässt sich wie gewohnt per Tastatur markieren und kopieren.
- Einen ausgeblendeten Schlüssel zeigt die Schaltfläche „Schlüssel anzeigen“ an.

## Umsetzung

:::example {id="recipes/copy/do-dont" label="Umsetzung"}
:::

- **Der Name nennt den Inhalt.** Drei Schaltflächen mit „Kopieren“ klingen im Screenreader gleich. In einer Tabelle gehört der Wert zum Namen, etwa „Bestellnummer ORD-2026-0042 kopieren“.
- **Den Wert vollständig kopieren.** Als Quelle dient das Feld oder der ungekürzte Text. Eine Anzeige wie „sk_test_51Hq…TqA2“ funktioniert in einem anderen System nicht.
- **Code ohne Zeilennummern kopieren.** Die eingebaute Kopierschaltfläche und eine Schaltfläche mit `target` am Codeblock kopieren nur den Text.
- **Bei verweigerter Zwischenablage eine Tastaturaktion anbieten.** Die Schaltfläche markiert den Text und zeigt über sich den nächsten Schritt. Der Screenreader kündigt denselben Hinweis an.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Kopieren“, Release ui-1ed6b6c9a040.
Regeln:
1. Kopierschaltfläche — sf-button-copy neben dem Wert. Als Quelle — target="#id" (für ein Feld oder einen Elementtext) oder value (für direkten Text) verwenden. Eine der beiden Angaben genügt..
2. Immer den vollständigen Feldwert oder Elementtext kopieren, nicht den gekürzten Anzeigetext.
3. label nennt den Inhalt, etwa „ API--Schlüssel kopieren“. In Tabellen den Wert einbeziehen, etwa „Bestellnummer ORD-2026-0042». kopieren“. Mehrere gleichnamige Kopierschaltflächen vermeiden.
4. Schlüssel im Feld: sf-input readonly mit default-value; sf-button-copy slot="end" mit value — mit demselben vollständigen Schlüssel. Die Schaltfläche erscheint ohne Hintergrundfüllung am Feldende.
5. Befehle und Code — <pre><code data-lang="…" data-lines>: bringt „Code kopieren“ in der Kopfzeile mit. Ohne Kopfzeile (data-chrome="none") — sf-button-copy target="#id am Codeblock" darüber platzieren. Zeilennummern bleiben aus der Zwischenablage.
6. In Tabellen — sf-button-copy in der Zelle neben dem Wert, auf derselben Größenstufe wie der Zeilentext: table text-1/2 → size="1/2"; icon="link" für Links. Beschriftung, Wert und Schaltfläche bleiben in einer Zeile und nutzen dieselbe Größenstufe: Text 1/2 → size="1/2", Text 1 → size="1".
7. Vorhandene Schaltflächen mit Kopierattribut: data-sf-copy="Text" oder data-sf-copy-target="#id" an <button>, sf-button oder sf-button-icon; liefern dieselbe Rückmeldung über die Ereignisse sf:copy-success {text, method} und sf:copy-error {code}.
8. Browser verweigert Zugriff (code "denied"): Die Schaltfläche markiert den Text und zeigt „Markiert. Drücken Sie Ctrl+C» (⌘C auf Mac); Keine zusätzliche Hinweismeldung daneben platzieren. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">Zugriffsschlüssel für API</h2>
    <sf-input label="API-Schlüssel" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="Kopieren API-Schlüssel"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="Webhook-Geheimnis kopieren"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="Bestellnummer kopieren ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## Siehe auch

- [Kopierschaltfläche](/de/smart/actions/copy-button/) mit sämtlichen Einstellungen der Schaltfläche
- [Text kopieren](/de/guide/functions/actions/copy-text/) für das Kopieren aus eigenem Code
- [Datensatzkarte](/de/recipes/edit/record-card/) für Pfade und Schlüssel mit Kopierschaltfläche
