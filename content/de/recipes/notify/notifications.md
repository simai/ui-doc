---
title: "Benachrichtigungsliste"
description: "Benachrichtigungen über die Glocke in der Kopfzeile öffnen. Die Liste ist nach Tagen gruppiert und zeigt ungelesene Einträge, einen Filter und „Alle als gelesen markieren“."
---

# Benachrichtigungsliste

Neue Bestellungen, Bewertungen oder fehlgeschlagene Sicherungen entstehen, während der Nutzer etwas anderes tut. Die Glocke in der Kopfzeile zeigt die Anzahl ungelesener Einträge und öffnet eine nach Tagen gruppierte Liste. Ungelesene Einträge tragen „Neu“. Beim Öffnen gilt der Eintrag als gelesen. „Alle als gelesen markieren“ übernimmt das für die gesamte Liste.

## Beispiel

Öffnen Sie einen Eintrag. „Neu“ verschwindet und die Zahl an der Glocke sinkt. „Ungelesen“ filtert die Liste. Ein Klick außerhalb des Panels schließt es. Über die Glocke lässt es sich erneut öffnen.

:::example {id="recipes/notifications/overview" label="Benachrichtigungen" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## Wann einsetzen?

- Ereignisse treten unabhängig davon ein, ob Nutzer gerade auf der Seite sind. Sie müssen später davon erfahren können.
- Die Meldungen sollen auch nach ihrem Eintreffen lesbar bleiben.

Das Ergebnis einer eigenen Aktion, etwa „Gespeichert“ oder „Gelöscht“, gehört in die [Benachrichtigung](/de/smart/feedback/toast/) in der Ecke. Probleme, die jemand beheben muss, stehen in [„Handlungsbedarf“](/de/recipes/notify/dashboard/) auf der Übersichtsseite.

## Zustände

Ohne Benachrichtigungen erklärt der leere Zustand, welche Meldungen hier erscheinen. Sind alle gelesen, bringt eine Schaltfläche alle Einträge zurück. Die Glocke trägt die Zahl der ungelesenen Einträge. Beim Laden reservieren Platzhalter den Raum für die Zeilen.

:::example {id="recipes/notifications/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone öffnen sich die Benachrichtigungen in einem bildschirmfüllenden Seitenpanel. Der Filter „Alle / Ungelesen“ nutzt die volle Breite. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/notifications/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verwenden Benachrichtigungen kompakte Dichte. `data-sf-density="compact"` verkleinert Zeilen, Filter und Schaltflächen um eine Stufe.

:::example {id="recipes/notifications/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Glocke | [Symbolschaltfläche](/de/smart/actions/icon-buttons/) | `icon="notifications"`, `appearance="ghost"` und `scheme="on-surface"`. `badge-count` enthält die Anzahl, `badge-label` beschreibt sie in Worten. |
| Seitenpanel | [Popover](/de/smart/overlays/popover/) | Die Glocke steht in `slot="trigger"`, das Panel in `slot="content"`. Dazu `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"` und `placement="bottom-end"`. Die Glocke steht am Ende der Zeile, damit das Popover vom Rand aus in den Bildschirm passt. Es verschiebt sich nicht automatisch. |
| Panel-Kopf | Überschrift mit `h2` und [Schaltfläche](/de/smart/actions/buttons/) | „Alle als gelesen markieren“ mit `appearance="ghost"`, `scheme="on-surface"` und `size="1/2"`. Deaktiviert, wenn alles gelesen ist. |
| Filter | [Segmentierte Auswahl](/de/smart/actions/segmented/) | `size="1/2"` und `full-width`. „Ungelesen“ erhält `count`. |
| Zeilen | [Liste](/de/smart/content/list/) | `group-by="day"` und `size="1/2"`. `text` benennt das Ereignis, `supporting` erklärt den Bezug und `date` gibt das Datum an. Ungelesene Einträge erhalten `badge: {text: 'Neu', tone: 'info'}`. |
| Scrollbereich | Container | Bei `max-h-g4 overflow-auto` bleibt der Panel-Kopf stehen und die Zeilen scrollen. |

## Barrierefreiheit

- Die Glocke heißt „Benachrichtigungen“ und meldet die Zahl, etwa „3 ungelesen“.
- Das Panel ist ein Dialog mit Überschrift. `Escape` schließt es und setzt den Fokus auf die Glocke zurück.
- Der Screenreader erkennt neue Einträge am Label „Neu“. Der Punkt ist ein zusätzliches visuelles Signal.
- Jede Zeile ist ein Tab-Stopp mit `Tab`. `Enter` öffnet das zugehörige Ereignis.

## Umsetzung

:::example {id="recipes/notifications/do-dont" label="Umsetzung"}
:::

- **Nur Ungelesenes zählen.** Eine Zahl wie „128“ für alle Meldungen verliert ihren Wert als Signal. Wenn alle Einträge gelesen sind, sinkt die Zahl auf null.
- **Das Ereignis benennen.** Die Überschrift lautet etwa „Neue Bestellung 1042“. In der zweiten Zeile steht der Bezug. Allgemeine Titel wie „Systemmeldung“ verraten nicht, worum es geht.
- **Neue Einträge mit „Neu“ markieren.** Die Kennzeichnung bleibt in Schwarz-Weiß sichtbar und wird vorgelesen.
- **Ereignisse in der Liste behalten.** Ein Toast verschwindet automatisch, die Einträge der Liste bleiben zum Nachlesen verfügbar.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Benachrichtigungsliste“, Release ui-1ed6b6c9a040.
Regeln:
1. Glocke — sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="Benachrichtigungen"; badge-count — Anzahl ungelesener Einträge, badge-label — dieselbe Anzahl in Worten; 0 — fehlt das Abzeichen.
2. Seitenpanel — sf-popover label="Benachrichtigungen" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))": Glocke in slot="trigger", Panel in slot="content". Die Glocke steht als letzter Eintrag am Zeilenende. Dort passt das Popover auf schmale Bildschirme, da es sich nicht automatisch verschiebt..
3. Panel-Kopf: h2 class="flex-1 m-0 text-1 weight-medium" und sf-button appearance="ghost" scheme="on-surface" size="1/2" „Alle als gelesen markieren“ (disabled, wenn keine ungelesenen Einträge vorhanden sind). Darunter sf-segmented size="1/2" full-width „Alle / Ungelesen“ mit count.
4. Zeilen — sf-list group-by="day" size="1/2" in einem Container max-h-g4 overflow-auto: text — Ereignis, supporting — Bezug, date — ISO; für ungelesene Einträge — badge {text: 'Neu', tone: 'info'}.
5. sf-list-open: Ereignis öffnen, als gelesen markieren und Anzahl neu berechnen badge-count und count.
6. Das Ergebnis einer eigenen Aktion — sf-toast, erscheint außerhalb der Benachrichtigungsliste. -->
<sf-popover label="Benachrichtigungen" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 ungelesen" aria-label="Benachrichtigungen"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">Benachrichtigungen</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Alle als gelesen markieren"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="Benachrichtigungen filtern" value="all" items='[{"value":"all","label":"Alle"},{"value":"unread","label":"Ungelesen","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="Benachrichtigungen" group-by="day" size="1/2" empty-text="Keine ungelesenen Benachrichtigungen"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: 'Neue Bestellung 1042', supporting: 'Anna Belowa · 34,90 €', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: 'Neu', tone: 'info'}},
    {id: 'n2', text: 'Bestellung 1039 bezahlt', supporting: 'Oleg Safin · 67,50 €', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## Siehe auch

- [Übersicht mit Kacheln](/de/recipes/notify/dashboard/) für Probleme, die jemand beheben muss
- [Löschen](/de/recipes/remove/delete/) für Benachrichtigungen mit „Rückgängig“
