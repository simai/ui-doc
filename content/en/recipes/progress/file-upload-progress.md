---
title: "File uploads with progress"
description: "Add files, track each upload, retry failures, and move large batches into a corner panel so users can keep working."
---

# File uploads with progress

Users attach documents and photos to a news item, a Files section, a chat message, or an email. Show each file’s progress, explain immediately when a file is rejected, and let users retry a failed upload. For more than ten files or an estimated upload time over 30 seconds, collapse the rows into a single corner panel so the user can keep working.

## Example

Choose a scenario or add your own files to simulate an upload. Batches with more than ten files or an estimated duration over 30 seconds move into a corner panel.

:::example {id="recipes/file-upload-progress/overview" label="Documents for a news item" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## When to use it

| Scenario | Use |
|:---|:---|
| Attach files to a record, email, or message | This recipe |
| Up to ten files and an upload time under 30 seconds | Rows in the field, each with its own progress |
| More than ten files or an upload time over 30 seconds | Collapse the rows into a single corner panel |
| One image for a record | Single-image field |
| Import with server-side processing, such as a spreadsheet or site archive | [Long-running operation](/en/recipes/progress/long-job/) |
| Unattended upload, such as synchronization | Status bar or notification center |

## States

:::example {id="recipes/file-upload-progress/states" label="States" preview=sandbox}
:::

## On phones

On phones, keep Choose files available without drag and drop. The corner panel becomes a nearly full-width panel at the bottom. Open the example full screen and select a phone viewport.

:::example {id="recipes/file-upload-progress/phone" label="Phone" preview=sandbox}
:::

## Density

In an admin interface, use `data-sf-density="compact"` on the screen root to reduce the upload zone, rows, and progress bars by one size step.

:::example {id="recipes/file-upload-progress/density" label="Density" preview=sandbox}
:::

## Messages

| Situation | Use | Avoid |
|:---|:---|:---|
| Unsupported type | “estimate.zip: This file type is not supported. Choose PDF, DOCX, XLSX, JPG, or PNG.” | “Invalid file type” |
| File too large | “video.mov: 340 MB exceeds the 20 MB limit.” | “File too large” |
| Interrupted upload | “Connection lost at 62%” · Retry | “Upload error (ERR_NETWORK)” |
| Batch outcome | “46 of 48 files uploaded. Two files failed to upload.” · Retry | “Completed with errors” |

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Dashed drop zone and accepted formats | [File upload](/en/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| File row with type icon, name, size, and progress | [File upload](/en/smart/forms/file-upload/) | `items[]`: `state: 'process'`, `progress` |
| Show a rejection below the field. For a failed upload, show the reason and Retry in its row. | [File upload](/en/smart/forms/file-upload/) | `sf-file-upload-rejected` event, `state: 'error'`, `errorMessage`, `retryText` |
| Corner panel with “N of M,” remaining time, Cancel, and Minimize | [Operation progress](/en/smart/feedback/progress-run/) | `look="notice"`, `total`, `value`, `remaining`, `cancelable`, `minimizable`. The page chooses the corner placement. |
| When to move to the corner | Page | More than 10 files or an estimate over 30 seconds |
| Attachment in a message with a progress ring beside its name | [Progress ring](/en/smart/feedback/progress-ring/) | `size="1/3"`, `value`, `label` |
| Short “Files uploaded” message after the batch completes | [`SF.notify`](/en/guide/functions/actions/notify/) | `status: 'success'`. If some uploads fail, keep the result in the panel until dismissed. |

## Accessibility

- The drop zone is a file selection button labeled with the accepted formats. Enter and Space open the file picker.
- Announce each file’s name, size, and progress together. Expose progress as a progress bar with a value.
- Give each failed row its own error message. Include the filename in the Retry button’s accessible name.
- Keep focus in place when the corner panel appears. Announce completion, for example “48 files uploaded.”
- Keyboard order: drop zone → file rows (Remove, Retry) → corner panel (Minimize, Cancel).

## Guidelines

- **Explain failures in the file row.** Show “banner.jpg: Connection lost at 62%” with Retry beside it.
- **Keep large batches out of the way.** For more than ten files or more than 30 seconds, use a single corner panel instead of leaving dozens of rows in the form.
- **Dismiss success automatically.** A brief “Files uploaded” message can disappear. Keep a result with errors visible until dismissed.

## Copy for AI

```html
<!-- SIMAI Framework recipe: File uploads with progress, release ui-1ed6b6c9a040.
Rules:
1. Set sf-file-upload multiple with formats, accept, and max-size. Use items[] rows with {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: 'Retry'}.
2. The page’s uploader or the server handles the upload. Describe the cause in a failed row, such as “Connection lost at 62%.” Retry on sf-file-upload-retry.
3. For more than 10 files or an estimate longer than 30 seconds, hide the file rows and show the batch in a corner panel with sf-progress-run look="notice" and total, value, remaining, cancelable, and minimizable. For partial failure, use run-state="partial", result-text, errors, and retryable.
4. On success, call SF.notify({status: 'success', title: 'Files uploaded'}).
5. For a message attachment, use sf-progress-ring size="1/3" beside the filename. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="Choose files" text="or drag them here"
  formats="PDF, DOCX, XLSX, JPG, or PNG, up to 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="Photo upload" unit="files" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: 'Files uploaded'}));
</script>
```

## Where it is used

- Larena records and the Files section.
- SIMAI Pro chat messages, with a progress ring beside the attachment.
- Email attachments.

## Implementation notes

The page decides when to collapse file rows into a corner panel, as shown in the example. The file field itself does not manage that transition.

## See also

- [File upload](/en/smart/forms/file-upload/) for the component.
- [Long-running operation](/en/recipes/progress/long-job/) for imports and other server-side work.
- [First paint](/en/recipes/progress/first-paint/)