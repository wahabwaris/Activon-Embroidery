"use client";

import { FileUp, Loader2, X } from "lucide-react";
import { useRef, useState } from "react";
import { ALLOWED_EXT, MAX_FILE_MB } from "@/lib/quote-schema";

const MAX_BYTES = MAX_FILE_MB * 1024 * 1024;

/** Phone photos are often larger than the upload limit: shrink them in the browser. */
async function shrinkImage(file: File): Promise<File> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 3000 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // transparent PNGs
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.88));
  return blob ? new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file;
}

export default function ArtworkUpload({
  id,
  file,
  onFile,
  onError,
}: {
  id: string;
  file: File | null;
  onFile: (f: File | null) => void;
  onError: (message: string | undefined) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function pick(f: File | null) {
    if (input.current) input.current.value = "";
    if (!f) return;
    const ext = f.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_EXT.includes(ext)) return onError(`Allowed formats: ${ALLOWED_EXT.join(", ").toUpperCase()}`);
    let ready = f;
    if (f.size > MAX_BYTES && ["jpg", "jpeg", "png"].includes(ext)) {
      setBusy(true);
      ready = await shrinkImage(f).catch(() => f);
      setBusy(false);
    }
    if (ready.size > MAX_BYTES) return onError(`This file is over ${MAX_FILE_MB} MB. Please send it by email or WhatsApp after submitting the form.`);
    onError(undefined);
    onFile(ready);
  }

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        pick(e.dataTransfer.files?.[0] || null);
      }}
      className="relative flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-white/15 bg-ink-900 px-6 py-8 text-center transition focus-within:border-brand hover:border-brand/60"
    >
      {busy ? <Loader2 className="h-8 w-8 animate-spin text-brand-400" /> : <FileUp className="h-8 w-8 text-brand-400" />}
      {file ? (
        <div className="flex max-w-full items-center gap-3 text-sm text-white">
          <span className="min-w-0 truncate">{file.name}</span>
          <span className="shrink-0 text-silver-500">({(file.size / 1024 / 1024).toFixed(1)} MB)</span>
          <button type="button" onClick={() => onFile(null)} aria-label="Remove file" className="relative z-10 shrink-0 rounded-full p-1 hover:bg-white/10">
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <p className="text-sm text-silver-300">
          <span className="font-semibold text-white">Click to upload</span> or drag &amp; drop
        </p>
      )}
      <p className="text-xs text-silver-500">JPG, JPEG, PNG, PDF, AI, EPS, SVG · max {MAX_FILE_MB} MB (larger photos are resized)</p>
      <input
        ref={input}
        id={id}
        type="file"
        accept=".jpg,.jpeg,.png,.pdf,.ai,.eps,.svg"
        className={`absolute inset-0 cursor-pointer opacity-0 ${file ? "pointer-events-none" : ""}`}
        onChange={(e) => pick(e.target.files?.[0] || null)}
      />
    </div>
  );
}
