---
title: "Fenster und Bedienfelder"
description: "Gemeinsamer Ebenenstapel für Fenster und Bedienfelder. Er verwaltet Fokus, Auslöser und Schließgründe."
---

# Fenster und Bedienfelder

Dialoge, seitliche Bedienfelder, Pop-ups, Menüs, Auswahllisten und Benachrichtigungen erscheinen als Ebenen über der Seite. Der Framework-Kern verwaltet sie in einem gemeinsamen Stapel. Dieses Kapitel beschreibt Fokusführung, Schließgründe und Bestätigungsdialoge, die eine Regel der Komposition auslöst.

## Gemeinsamer Ebenenstapel

Jeder Komponente, die über die Seite gezeichnet wird, wird in **einem Stapel von Schichten des Dokuments** registriert und gibt an:

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| Feld | Was bedeutet das? |
| :--- | :--- |
| `kind` | `modal` — Fenster, `panel` — Leiste, `surface` — Popup-Oberfläche, `toast` — Benachrichtigung |
| `locks-page` | blockiert die Seitenscrollung |
| `traps-focus` | hält den Fokus innerhalb |

- Der Stack weist jedem Schicht z-index einen Token aus einer Skala zu, in der Reihenfolge der Öffnung; der letzte geöffnete wird oben angeordnet.
- Escape, Taste außen und Tab behandeln nur die obere Schicht. Die untere Schicht reagiert auf diese Tastenkombinationen nicht.

## Auslöser einer Ebene

Die Schicht, die außerhalb ihres Hosts gezeichnet wird (durch einen Portal am Ende `body`), trägt folgende Eigenschaften mit:

- berechnete `lang` und `dir` des Hosts;
- das Thema des nächsten Vorfahren mit dem Thema;
- Berechnete Werte von CSS-Variablen, die vom Host deklariert wurden.

Er sieht und spricht so, als ob er an der Stelle des Hosts stände, und blockiert weiterhin die Seite, wenn er `locks-page` deklariert.

## Fokus

Schicht `traps-focus`:

- Beim Öffnen verschiebt sich der Fokus hinein;
- Solange er oben ist, hält er Tab und Shift+Tab innerhalb;
- Beim Schließen wird der Fokus dem Element zugewiesen, das beim Öffnen aktiv war. Falls dieses Element nicht mehr existiert, wird der Fokus dem neuen oberen Schicht zugewiesen; sonst dem nächsten Seitenmarkierer (landmark); sonst `body`.

Die Schicht, die im Stapel tief liegt, wird nicht durch den Fokus verschoben.

## Schließgrund

Bevor der Schicht geschlossen wird, sendet sie einen **abgelehnten Antrag** `<Tag>-close {reason, unsaved}` und danach den Fakt `<Tag>-closed {reason}`.

| `reason` | Was hat geschlossen? |
| :--- | :--- |
| `close` | eigene Schaltfläche zum Schließen der Schicht |
| `escape` | Taste Escape |
| `outside` | Drücken auf die Unterlage oder außerhalb der Schicht |
| `cancelled` | offenes Aktionstrennen |
| `api` | Aktion aus einer Regel oder Skript |

- `unsaved` — Einstellung des Schichts `unsaved`: Sie wird von der Seite festgelegt oder mit dem Schlüssel „Form geändert“ verknüpft.
- `dismissible: false` entfernt `escape` und `outside`, aber zeigt niemals ein explizites Handeln.
- Die Verben `cancel` in der Leiste wird in `close {reason: cancelled}`.

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('Schließen? Das eingegebene wird nicht gespeichert..')) {
    event.preventDefault();
  }
});
```

## Bestätigung einholen

Schritt der Regel `ask` öffnet einen Schicht und wartet, bis diese geschlossen ist. Antwort — `{accepted, reason, value}`.

- `accepted` ist wahr nur für die Aktion des Schichtbestätigungsprozesses: für die Rollen `confirm` in ihrem Untergang oder die Schaltfläche `data-sf-action="<id>.confirm"`.
- Die Antwort wird im Schritt-Schlüssel geschrieben und behält die Kette von Ursachen. Danach überprüft die Regel sie beispielsweise `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`.

```html
<sf-modal id="ask-delete" heading="Eintrag löschen?">
  <p slot="content">Die Eintrag wird gelöscht und kann nicht mehr wiederhergestellt werden..</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">Löschen</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">Abbrechen</span>
    </button>
  </div>
</sf-modal>
```

## Siehe auch

- [Regeln](/de/guide/smart-components/rules/) — ausführliches Beispiel mit `ask`.
- [Seite](/de/guide/smart-components/page/) – abgelehnte Anträge und `data-sf-action`.
- [Zugänglichkeit](/de/guide/smart-components/accessibility/) – Tasten und ihre Funktionen.
