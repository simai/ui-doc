---
title: "Löschen"
description: "Die passende Rückfrage beim Löschen hängt davon ab, wen die Aktion betrifft und ob sich der Eintrag wiederherstellen lässt. Zur Wahl stehen direktes Löschen mit Rückgängig-Funktion, eine Rückfrage in der Zeile oder ein Dialog zur Namensbestätigung."
---

# Löschen

Welche Rückfrage nötig ist, hängt von zwei Fragen ab. Wer ist vom Löschen betroffen, und lässt es sich rückgängig machen? Löschen Sie eigene, wiederherstellbare Einträge direkt und bieten Sie „Rückgängig“ an. Bei gemeinsamen Daten fragen Sie in der betroffenen Zeile nach. Wenn der Vorgang nicht umkehrbar ist und viele Personen betrifft, verwenden Sie einen Dialog mit den konkreten Folgen, einem klaren Warnsatz und einem Feld für den Namen des Eintrags.

## Beispiel

### Eigene Einträge direkt löschen

Löschen Sie den Filter über „⋯“. Er verschwindet sofort und die Benachrichtigung in der Ecke bietet „Rückgängig“ an.

:::example {id="recipes/delete/own" label="Eigener Filter" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### Gemeinsame Einträge in der Zeile bestätigen

Klicken Sie auf den Papierkorb. Die Zeile zeigt die Rückfrage. „Abbrechen“ stellt die Zeile wieder her und setzt den Fokus zurück auf die Papierkorb-Schaltfläche.

:::example {id="recipes/delete/shared" label="Projektdatei" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### Endgültiges Löschen im Dialog bestätigen

Klicken Sie auf „Website löschen“ und anschließend auf die rote Schaltfläche, ohne den Namen einzutragen. Der Fokus springt in das Feld und darunter erscheint ein Hinweis.

:::example {id="recipes/delete/final" label="Website löschen" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## Wann einsetzen?

| Was wird gelöscht? | Welche Rückfrage passt? |
|:---|:---|
| Eigene, wiederherstellbare Einträge wie Filter, Entwürfe oder persönliche Tabellenansichten | Direkt löschen. Die Benachrichtigung bietet „Rückgängig“ an. |
| Gemeinsame Einträge wie Projektdateien, Kommentare oder Mitglieder | In der Zeile nachfragen, in der „Löschen“ gewählt wurde. |
| Nicht wiederherstellbare Einträge oder Aktionen mit weitreichenden Folgen, etwa das Löschen einer Website, Datenbank oder aller Daten | Dialog mit Folgen, dem Hinweis „Eine Wiederherstellung ist nicht möglich“ und einem Feld für den Namen öffnen. |

Die gleichen beiden Fragen gelten für andere kritische Aktionen, etwa eine Website anzuhalten oder Einstellungen zurückzusetzen.

## Zustände

Eigene, wiederherstellbare Einträge verschwinden sofort. Der Toast bietet „Rückgängig“ an. Während der Verarbeitung zeigt die Schaltfläche den laufenden Vorgang. Wenn das Löschen fehlschlägt, nennt die Meldung den Grund und bietet eine Wiederholung an. Der leere Zustand erklärt, wo sich der gelöschte Eintrag finden lässt.

:::example {id="recipes/delete/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Der Bestätigungsdialog nutzt den gesamten Bildschirm. Die Schaltflächen stehen untereinander und füllen die Breite. Die kritische Aktion steht zuerst. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/delete/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verwenden Bestätigungen die kompakte Dichte. `data-sf-density="compact"` verkleinert Text, Feld und Schaltflächen um eine Stufe.

:::example {id="recipes/delete/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| „Löschen“ im Zeilenmenü | [Liste](/de/smart/content/list/) | Aktion `{id: 'delete', destructive: true}` in `actions` |
| „Rückgängig“ | [Benachrichtigung](/de/smart/feedback/toast/) | `title` nennt den gelöschten Eintrag, `action-text="Rückgängig"`, `duration="8000"` |
| Papierkorb in der Zeile | [Symbolschaltfläche](/de/smart/actions/icon-buttons/) | `icon="delete"`, `appearance="ghost"`, `scheme="on-surface-variant"`. `aria-label` nennt den Eintrag. |
| Rückfrage in der Zeile | [Bestätigung](/de/smart/actions/confirm/) | `question` nennt den Eintrag und die betroffenen Personen. `status="danger"`, `accept-text="Löschen"`. |
| Schaltfläche zum Öffnen des Dialogs | [Schaltfläche](/de/smart/actions/buttons/) | `status="danger"`, `appearance="outline"`, `data-sf-modal-open` |
| Dialog | [Dialog](/de/smart/overlays/modal/) | `heading` stellt die Frage und nennt den Eintrag, das Formular liegt in `slot="content"`, `show-footer="false"`. |
| Folgen | Hinweisfläche | `bg-surface-container radius-surface p-1`. Der Warnsatz steht in einer eigenen Zeile mit `weight-5`. |
| Namenseingabe | [Textfeld](/de/smart/forms/inputs/) | Beschriftung „Geben Sie zur Bestätigung … ein“. `error-message` erklärt, warum die Eingabe erforderlich ist. |
| Dialogaktionen | [Schaltfläche](/de/smart/actions/buttons/) | Zuerst die gefüllte rote Aktion mit `status="danger"`, dann „Abbrechen“ mit `appearance="ghost"` und `scheme="on-surface"`. |

## Barrierefreiheit

- Der Bestätigungsdialog hat `role="alertdialog"` und die Frage als Überschrift. Beim Öffnen liegt der Fokus auf „Abbrechen“.
- `Escape` schließt den Dialog und setzt den Fokus zurück auf die Schaltfläche, die ihn geöffnet hat.
- Das Eingabefeld für den Namen ist mit der Anweisung verknüpft.
- „Rückgängig“ in der Benachrichtigung ist eine Schaltfläche mit eindeutigem Namen. Die Meldung bleibt sichtbar, solange sie den Fokus enthält.

## Umsetzung

:::example {id="recipes/delete/do-dont" label="Lösung und häufiger Fehler"}
:::

- **Die Frage nennt den Eintrag.** „‚Kostenschätzung Dezember.xlsx‘ löschen?“ zeigt klar, worauf sich die Rückfrage bezieht. Allgemeine Rückfragen wie „Sind Sie sicher?“ werden leicht reflexhaft bestätigt.
- **Kritische Aktionen und Fehlermeldungen können beide rot sein.** Schaltflächen und Menüpunkte verwenden `status="danger"`, Felder, Meldungen und Benachrichtigungen verwenden `error`.
- **Eigene, wiederherstellbare Einträge direkt löschen.** Überflüssige Rückfragen führen dazu, dass Nutzer auch wichtige Warnungen übergehen.
- **Die rote Schaltfläche im Dialog ist gefüllt und bleibt aktiv.** Wenn der Nutzer sie zu früh drückt, springt der Fokus in das Namensfeld und ein Hinweis erklärt die fehlende Eingabe.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Löschen“, Release ui-1ed6b6c9a040.
Regeln:
1. Die Bestätigung nach zwei Kriterien wählen: Sind andere Personen betroffen? Lässt sich die Aktion rückgängig machen?
2. Eigene, wiederherstellbare Einträge direkt löschen. sf-toast mit title „… gelöscht“, action-text="Rückgängig" und duration="8000" anzeigen. sf-toast-action stellt den Eintrag wieder her.
3. Gemeinsame Daten: sf-confirm anstelle der Zeile. question nennt Eintrag und Folgen für andere Personen, status="danger", accept-text="Löschen". „Abbrechen“ stellt die Zeile wieder her und setzt den Fokus auf den Papierkorb.
4. Endgültig löschen: sf-modal mit einer konkreten Frage inklusive Namen in heading. Formular in slot="content", show-footer="false". Folgen auf bg-surface-container radius-surface p-1 anzeigen. Den Warnsatz „Eine Wiederherstellung ist nicht möglich“ separat mit weight-5 setzen. Feld „Geben Sie zur Bestätigung <Name> ein“.
5. Zuerst die gefüllte rote sf-button mit native-type="submit" status="danger", dann „Abbrechen“ mit appearance="ghost" scheme="on-surface" data-sf-modal-close. Bei fehlender Bestätigung invalid setzen und das Feld fokussieren.
6. Der Dialog zeigt eine Kopie seines Formulars. Listener für submit und input deshalb auf document registrieren.
7. Schaltflächen und Menüpunkte: status="danger". Felder und Meldungen: error. Die Rückfrage nennt den betroffenen Eintrag. -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="Website löschen" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="Website shop-example löschen?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">Die Website, 3 Datenbanken, 1,2 GB Dateien und 14 Sicherungen werden gelöscht.</p>
        <p class="m-0 weight-medium">Eine Wiederherstellung ist nicht möglich.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="Geben Sie zur Bestätigung shop-example ein" autocomplete="off" error-message="Geben Sie shop-example ein, um das Löschen zu bestätigen"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="Website löschen"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="Abbrechen" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

`width` legt die Dialogbreite fest. Die Seite erstellt die Hinweisfläche mit den Folgen.

## Siehe auch

- [Datensatzliste](/de/recipes/find/resource-list/)
- [Datensatzkarte](/de/recipes/edit/record-card/) mit „Löschen“ im Menü „⋯“
