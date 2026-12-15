# File Upload: research and decision

Status: **decided, implemented.**

## Question

How do we add a file input flow without inventing upload behavior or adding a dependency?

## Findings

- Fluid Functionalism has no file upload or dropzone component. Its Input supports `type="file"` with a file icon and muted unselected text, which is enough for a native, accessible control.
- shadcn's Attachment component displays an already-selected file with media, metadata and upload state. It is not a picker and does not own selection or validation.
- `Progress` already covers determinate progress and reduced motion. `Alert` and `FieldError` already cover feedback. `Button` and the icon slot map cover removal. Nothing here needs a new package.
- Native file inputs carry keyboard behavior, OS file dialogs and labels. A custom dropzone would need its own focus model and would still open a native dialog.

## Decision

Build `FileUpload` as a composition of `Field`, native file `Input`, `Button`, `Progress` and the icon slot map. The picker stays native; drag and drop is deferred. Validation rules only apply when the consumer supplies `accept`, `maxSize` or `maxFiles`, so the component never invents a requirement. Progress is shown only when the consumer supplies it; no simulated progress.

## Scope boundaries

- No fake upload or network call. The component reports selected files and lets the consumer own transport.
- No drag and drop in the first slice.
- No image preview or thumbnail cropping.
- Errors state a reason in words, not only color.
- A blocked or failed upload is a message with a retry path, not an empty file list.
