---
title: "Редактор содержимого"
description: "sf-editor-content из пакета pro заменён единым редактором блоков sf-editor набора editor; эта страница — короткая заметка о прежнем компоненте."
---

# Редактор содержимого

`<sf-editor-content>` — прежний редактор страниц SIMAI одним потоком текста из
пакета `pro`. Его заменяет [Редактор страниц](/ru/sets/editor/editor/)
`<sf-editor>` набора [`editor`](/ru/sets/editor/) (решение 2026-11-03): единый
редактор блоков правит и раскладку, и текст. Документ прежнего редактора
(Composition Document с профилем `structured-content`) `<sf-editor>`
открывает как есть, поэтому для перехода достаточно сменить тег:

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // тот же structured-content Document
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

Как и прежде, элемент ничего не хранит: после каждого изменения он отправляет
`change` с новым документом, а сохраняет приложение.

`<sf-editor-content>` остаётся только в пакете `pro` для проектов, которые
закрепили его выпуск, до 2027-03-01 (см. [Pro](/ru/pro/)). Этот сайт пакет
`pro` не подключает, поэтому живого примера здесь нет.

## См. также

- [Редактор страниц](/ru/sets/editor/editor/) — `<sf-editor>`, пример и справочник.
- [Свои блоки](/ru/sets/editor/blocks/) — блоки хоста в каталоге редактора.
