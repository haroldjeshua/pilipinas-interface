"use client";

import { useEffect, useId, useMemo, useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useIcons } from "@/lib/icon-context";
import { cn } from "@/lib/utils";

type FileState = "uploading" | "done" | "error";

interface FileUploadProps {
  /** Label for the native file input and the dropzone heading. */
  label: string;
  /** One line on what to upload and what happens next. */
  description?: string;
  /** Native accept list, e.g. ".pdf,image/*". Rules apply only when supplied. */
  accept?: string;
  multiple?: boolean;
  /** Maximum bytes per file. No limit when omitted. */
  maxSize?: number;
  /** Maximum number of files. No limit when omitted. */
  maxFiles?: number;
  value?: File[];
  defaultValue?: File[];
  onChange?: (files: File[]) => void;
  /** Determinate progress by file name, or one value for every file. */
  progress?: Record<string, number> | number;
  /** Consumer-owned status by file name. Nothing is inferred. */
  status?: Record<string, FileState>;
  statusMessage?: Record<string, string>;
  onRetry?: (file: File) => void;
  /** Consumer-owned failure message for the whole field. */
  error?: string;
  disabled?: boolean;
  /** Native field or a dashed drop area over the same input. */
  variant?: "field" | "dropzone";
  id?: string;
  className?: string;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(",").some((rule) => {
    const value = rule.trim().toLowerCase();
    if (!value) return false;
    if (value.startsWith(".")) return file.name.toLowerCase().endsWith(value);
    if (value.endsWith("/*")) return file.type.startsWith(value.slice(0, -1));
    return file.type === value;
  });
}

function FileUpload({
  label,
  description,
  accept,
  multiple = true,
  maxSize,
  maxFiles,
  value,
  defaultValue = [],
  onChange,
  progress,
  status,
  statusMessage,
  onRetry,
  error,
  disabled = false,
  variant = "field",
  id,
  className,
}: FileUploadProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const icons = useIcons();
  const FileIcon = icons.file;
  const XIcon = icons.x;
  const CheckIcon = icons.check;
  const AlertIcon = icons["circle-alert"];
  const RetryIcon = icons["rotate-ccw"];
  const UploadIcon = icons["arrow-up"];

  const [internal, setInternal] = useState<File[]>(defaultValue);
  const [rejected, setRejected] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const files = value ?? internal;
  const previews = useMemo(() => {
    const urls: Record<string, string> = {};
    if (typeof window === "undefined") return urls;
    for (const file of files) {
      if (file.type.startsWith("image/")) urls[file.name] = URL.createObjectURL(file);
    }
    return urls;
  }, [files]);

  useEffect(() => () => Object.values(previews).forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const update = (next: File[]) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const addFiles = (incoming: File[]) => {
    const problems: string[] = [];
    const accepted = incoming.filter((file) => {
      if (!matchesAccept(file, accept)) {
        problems.push(`${file.name} is not an accepted file type.`);
        return false;
      }
      if (maxSize !== undefined && file.size > maxSize) {
        problems.push(`${file.name} is larger than ${formatSize(maxSize)}.`);
        return false;
      }
      return true;
    });
    const combined = multiple ? [...files, ...accepted] : accepted.slice(0, 1);
    if (maxFiles !== undefined && combined.length > maxFiles) {
      problems.push(`Only ${maxFiles} ${maxFiles === 1 ? "file" : "files"} can be added.`);
      setRejected(problems);
      return;
    }
    setRejected(problems);
    update(combined);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    addFiles(Array.from(event.dataTransfer.files ?? []));
  };

  const remove = (file: File) => update(files.filter((item) => item !== file));

  const nativeInput = (
    <Input
      ref={inputRef}
      id={inputId}
      type="file"
      accept={accept}
      multiple={multiple}
      disabled={disabled}
      onChange={handleChange}
      className={variant === "dropzone" ? "sr-only" : undefined}
      // The dropzone's sr-only input would otherwise be an invisible tab
      // stop. Browse is the keyboard path; the input still opens from the
      // label and from Browse clicks.
      tabIndex={variant === "dropzone" ? -1 : undefined}
    />
  );

  return (
    <div className={cn("not-typeset flex flex-col gap-3", className)}>
      {variant === "dropzone" ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "flex flex-col items-center gap-3 rounded-xl border border-dashed px-5 py-7 text-center transition-[background-color,border-color] duration-150",
            dragging
              ? "border-[var(--fluid-accent)] bg-[var(--fluid-accent)]/5"
              : "border-neutral-300 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900/30",
            disabled && "opacity-50"
          )}
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-[var(--selected)] text-neutral-600 dark:text-neutral-300">
            <UploadIcon size={18} strokeWidth={2} aria-hidden />
          </span>
          <div>
            <FieldLabel htmlFor={inputId} className="cursor-pointer text-[13px]">
              {label}
            </FieldLabel>
            {description ? (
              <FieldDescription className="mt-1">{description}</FieldDescription>
            ) : null}
            <p className="mt-1 font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
              Drop files here, or use Browse.
            </p>
          </div>
          <Button
            type="button"
            size="compact"
            variant="tertiary"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            Browse
          </Button>
          {nativeInput}
        </div>
      ) : (
        <Field data-invalid={!!(error || rejected.length > 0) || undefined}>
          <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
          {nativeInput}
          {description ? <FieldDescription>{description}</FieldDescription> : null}
        </Field>
      )}

      {error ? <p className="text-[12px] text-destructive">{error}</p> : null}
      {rejected.map((message) => (
        <p key={message} className="text-[12px] text-destructive">{message}</p>
      ))}

      {files.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {files.map((file) => {
            const amount = typeof progress === "number" ? progress : progress?.[file.name];
            const state = status?.[file.name];
            const message = statusMessage?.[file.name];
            return (
              <li
                key={`${file.name}-${file.size}`}
                className={cn(
                  "flex flex-col gap-2 rounded-xl border px-3 py-2.5",
                  state === "error"
                    ? "border-[color:var(--destructive)]"
                    : "border-neutral-200 dark:border-neutral-800"
                )}
              >
                <div className="flex items-center gap-2.5">
                  {previews[file.name] ? (
                    <Image
                      src={previews[file.name]}
                      alt=""
                      width={36}
                      height={36}
                      unoptimized
                      className="size-9 shrink-0 rounded-md object-cover"
                    />
                  ) : (
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[var(--selected)] text-neutral-600 dark:text-neutral-300">
                      <FileIcon size={16} strokeWidth={2} aria-hidden />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold text-foreground">
                      {file.name}
                    </span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
                      {formatSize(file.size)}
                      {state === "done" ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                          <CheckIcon size={12} strokeWidth={2} aria-hidden />
                          Uploaded
                        </span>
                      ) : null}
                      {state === "error" ? (
                        <span className="inline-flex items-center gap-1 text-destructive">
                          <AlertIcon size={12} strokeWidth={2} aria-hidden />
                          {message ?? "Upload failed"}
                        </span>
                      ) : null}
                      {state === "uploading" ? <span>Uploading…</span> : null}
                    </span>
                  </span>
                  {state === "error" && onRetry ? (
                    <Button
                      type="button"
                      size="compact"
                      variant="tertiary"
                      onClick={() => onRetry(file)}
                      leadingIcon={RetryIcon}
                    >
                      Retry
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${file.name}`}
                    disabled={disabled}
                    onClick={() => remove(file)}
                  >
                    <XIcon size={16} strokeWidth={2} aria-hidden />
                  </Button>
                </div>
                {amount !== undefined ? (
                  <Progress label={`${file.name} upload`} value={amount} max={100} showValue={false} />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

FileUpload.displayName = "FileUpload";

export { FileUpload };
export type { FileUploadProps };
