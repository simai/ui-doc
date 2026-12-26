---
title: "Author checklist"
description: "Check headings, labels, language, color, forms, keyboard navigation, and layout at high zoom before release."
---

# Author checklist

SIMAI Framework handles the components. Use this checklist to review the choices made by the site author. Test finished pages with real content.

## Structure and text

- Give the page one `h1` and nest the remaining headings without skipping levels.
- Set `lang` on `<html>` and on passages written in a different language.
- Provide a `<main>` region so Core can add the “Skip to content” link.
- Write link text that describes the destination. Avoid vague labels such as “here” or “read more.”
- Give every icon-only button an `aria-label`.

## Images and media

- Give informative images `alt` text that conveys their meaning. Use an empty `alt=""` for decorative images.
- Provide captions for video and transcripts for audio.
- If something moves automatically for longer than five seconds, provide a Pause button.

## Color

- In both themes, check that custom text colors have at least 4.5:1 contrast. Large text and control boundaries need at least 3:1.
- Make information understandable without color. Label statuses and describe errors in text.

## Forms

- Give every field a visible label in addition to any placeholder.
- Place errors next to the relevant field and explain what went wrong and how to fix it.
- Identify required fields with more than a colored asterisk.

## Zoom and narrow screens

- At 200% text size and a width of 320 px, the page should fit without horizontal scrolling.
- Make columns **wrap** when zoomed. A fixed-width sidebar can squeeze neighboring text down to one letter per line without producing a horizontal scrollbar, so check the text itself.
- With wide spacing enabled, check that text neither clips nor overlaps. Test line height at 1.5 times the font size, paragraph spacing at 2 times, letter spacing at 0.12 times, and word spacing at 0.16 times.

## Keyboard

- Make every pointer action available by keyboard. The Tab order should follow the reading order.
- Keep focus visible, including when it approaches a sticky header.
- When a dialog closes, return focus to the control that opened it.

## Testing

- Complete the main tasks using only the keyboard.
- Listen to the page with a screen reader such as VoiceOver or NVDA.
- Open [Display settings](/en/guide/accessibility/display-settings/), select 200% text, yellow on black, and wide spacing, then test the pages again.
