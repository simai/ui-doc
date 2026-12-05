---
title: "Chat composer"
description: "Compose a question and attach files. Enter sends the message. A character counter and file chips show limits, upload progress, and errors."
---

# Chat composer

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

The chat composer lets users ask a question and attach files. The input grows to eight lines. Enter sends the message and Shift+Enter inserts a line break. The composer validates files and reports the selection. The application uploads them and decides which files to accept. Use this component to assemble a custom chat. The chat window already includes it.

**Part of the `chat` set.** [SIMAI Chat](/en/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). The example and reference use the set release loaded by this site. The badge shows the component version in that release. See [Chat](/en/sets/chat/#set-release) for all component versions.

## Example

:::example {id="smart-components/chat-composer/overview" label="Empty composer with attachments"}
:::

## Markup

Use the element with its limits: `maxlength`, `attachments`, `accept`, `max-files`, and `max-bytes`. The host supplies text and file chips through properties.

- `placeholder` is the placeholder shown when the field is empty. `maxlength` is the character limit.
- `attachments` enables attachments, `accept` lists comma-separated extensions, and `max-files` and `max-bytes` limit the number and size of files.
- `value` holds the field text. The attribute sets the initial value. The property reads it or updates it as if the user had typed.
- `files` holds file chips: `[{id, localId, name, bytes, progress, error}]`. During upload `progress` ranges from 0 to 1. `error` gives the server’s rejection reason.

## Variants

### Files

Add files with the button, by dragging, or by pasting. The composer checks extensions against `accept`, sizes against `max-bytes`, and the count against `max-files`, accounting for files already added. It lists rejections below the field and includes accepted files in `attach`. Each chip shows the file name, size, upload progress, a second line for any server error, and a Remove file button.

:::example {id="smart-components/chat-composer/files" label="Ready, uploading, and rejected files"}
:::

## States

### Waiting for a reply

While waiting for a reply, `busy` turns Send into Stop waiting. Pressing Enter with text in the field does not send it. A hint below the field explains why. Stop waiting returns focus to the field.

:::example {id="smart-components/chat-composer/busy" label="Reply in progress"}
:::

### Input disabled

`disabled` disables input, for example while awaiting consent. Send is also inactive when the field is empty, while an attachment is uploading, or when text exceeds `maxlength`.

:::example {id="smart-components/chat-composer/disabled" label="Disabled composer"}
:::

## Usage

### Setup

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### Send and clear

The composer delegates uploads to the host. Once it accepts the message, the host calls `clear()` to clear the composer. The `setFiles(files)` action has the same effect as assigning `files`.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: 'Contract.pdf', bytes: 48213}];
```

In the example, the host simulates sending a message after a short delay, displays it above the field, and calls `clear()`. It also simulates uploading attachments and returns them as chips.

:::example {id="smart-components/chat-composer/send" label="Send and clear" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### Character count

After the text exceeds 80% of `maxlength`, a character count appears below the field. Above the limit, the border and counter turn red and sending is disabled.

### Appearance

Public variables: `--sf-chat-composer-background-color`, `--sf-chat-composer-border-color`, `--sf-chat-composer-hint-color`, and `--sf-chat-composer-height`. File chips use classes from the `sf-chat-attachment…` family.

## Accessibility

- The root is `form`. The field is named “Message” and the character count describes it. A live region announces threshold crossings instead of every keystroke.
- File validation errors and server errors in chips use `role="alert"`. The hint below the field is a polite live region.
- The field container draws a focus ring for keyboard users only. On touchscreens the buttons are 44 px and the Enter hint is hidden.
- Pressing Enter during IME composition does not send the message.

## API reference

This reference comes from the `chat` package’s component manifest in release `chat-1b76c55e12c8`, built against Framework release `ui-22467e65a6a9`. It updates with each release. To correct a description, edit the manifest.

Each attribute has a corresponding camelCase property on the element, for example `search-placeholder` becomes `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-composer>` |
| Purpose | A field for composing questions and adding attachments. Enter sends and Shift+Enter inserts a line break. IME composition continues uninterrupted. While awaiting a reply, the send button becomes Stop waiting. The composer reports files to the application, which uploads them and returns their chips via `files`. |
| Contract | `smart.chat-composer`, version `1.3.1` |
| Distribution | `chat` package (`SF_BOOT_CONFIG.packages.chat`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |

### Attributes

- `template` — `string`. Default: `default`. Values: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `placeholder` — `string`. Leave empty to use the default placeholder, “Ask a question.”
- `maxlength` — `integer`. Default: `4000`. Minimum: 1. `bootstrap.limits.message_chars`.
- `max-files` — `integer`. Default: `5`. Minimum: 1.
- `max-bytes` — `integer`. Default: `0`. Minimum: 0. Zero disables the size check.
- `accept` — `string`. Empty by default. Comma-separated extensions, for example `.pdf,.docx`.
- `attachments` — `boolean`. Default: `false`. Enables attachments.
- `busy` — `boolean`. Default: `false`. While awaiting a reply, Send becomes Stop waiting.
- `queue` — `boolean`. Default: `false`. Allows sending a text-only message during a reply. The application queues it until the reply ends. Messages with attachments still wait.
- `disabled` — `boolean`. Default: `false`. Disables input, for example while awaiting consent.
- `no-stop` — `boolean`. Default: `false`. Hides the stop button during processing when the application provides one elsewhere.
- `value` — `string`. Empty by default. Draft text. Setting the property works like typing and grows the field to fit. The attribute sets the initial text, and the property reads the field.
- `files` — `array` of `object`. Default: `[]`. Chips in the application’s representation. Supply them via the property, the `set-files` action, or a JSON island.

### Methods

- `setFiles(args: object)` — Returns `object`. Sets the chips like assigning `files` (action `set-files`).
- `clear()` — Returns `object`. Clears the field and warning (action `clear`).
- `focus(options?: object)` — Returns `null`. Moves focus to the field. The base element forwards focus to it.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-chat-composer-submit` — `detail`: `{ text: string, attachmentIds: array }`. Send request with trimmed text and IDs of ready files. During a reply, only queued text-only messages can be sent. Canceling the event preserves the notification.
- `sf-chat-composer-stop` — No payload. The user selected Stop waiting.
- `sf-chat-composer-attach` — `detail`: `{ files: array, rejected: array }`. Files submitted using the button, drag and drop, or paste. Each file rejected by type, size, or count includes a reason.
- `sf-chat-composer-detach` — `detail`: `{ id: any, name?: string }`. The user selected Remove file on a chip.
- `sf-chat-composer-retry` — `detail`: `{ id: any, name?: string }`. The user selected Retry on a failed chip. The host uploads the file again (`id` uses the chip’s `id`, falling back to its `localId`).

### Accessibility

- Role: form (`form`).
- Accessible name: supplied internally.
- Keys: `Enter`, `Shift+Enter`, `Tab`.
- Focus: The field has a name and is described by the character count, visible after 80% of the limit. A polite status line announces threshold crossings. A rejected file triggers a role=alert notification. Enter while awaiting a reply explains why nothing was sent or, if queuing is enabled, that the message will follow the reply. Stop waiting returns focus to the field.

### Minimal markup

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## See also

- [Chat message](/en/sets/chat/chat-message/) — A single feed message.
- [Chat window](/en/sets/chat/chat-window/) — The complete window using a host port.
- [Feed](/en/smart/content/list-feed/) — The feed that contains the message.
