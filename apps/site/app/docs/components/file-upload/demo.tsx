"use client";

import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";

const sampleFiles = () =>
  typeof window === "undefined"
    ? []
    : [
        new File(["brand"], "brand-guidelines.pdf", { type: "application/pdf" }),
        new File(["video"], "launch-video.mov", { type: "video/quicktime" }),
      ];

export function FileUploadDemo() {
  const [documents, setDocuments] = useState<File[]>([]);
  const [samples, setSamples] = useState<File[]>(sampleFiles);

  return (
    <div className="not-typeset flex w-full flex-col gap-6">
      <FileUpload
        label="Supporting document"
        description="PDF or image, up to 5 MB. Pick one file."
        accept=".pdf,image/*"
        maxSize={5 * 1024 * 1024}
        multiple={false}
        value={documents}
        onChange={setDocuments}
      />
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
          Dropzone · consumer-owned status
        </p>
        <FileUpload
          variant="dropzone"
          label="Add launch assets"
          description="PDF, images, or video up to 10 MB."
          accept=".pdf,image/*,video/*"
          maxSize={10 * 1024 * 1024}
          value={samples}
          onChange={setSamples}
          status={{
            "brand-guidelines.pdf": "done",
            "launch-video.mov": "error",
          }}
          statusMessage={{ "launch-video.mov": "Connection lost" }}
        />
      </div>
    </div>
  );
}
