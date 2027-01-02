"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import ArtworkUpload from "./ArtworkUpload";
import FormError from "./FormError";
import { backingOptions, productOptions } from "@/lib/quote-schema";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [details, setDetails] = useState<[string, string][]>([]);
  const startedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (!String(fd.get("name")).trim()) er.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.get("email")))) er.email = "Please enter a valid email.";
    if (String(fd.get("message")).trim().length < 5) er.message = "Please write a short message.";
    for (const k of ["quantity", "width", "height"]) {
      const v = String(fd.get(k) || "");
      if (v && !(Number(v) > 0)) er[k] = `Enter a valid ${k}.`;
    }
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    const val = (k: string) => String(fd.get(k) || "");
    setDetails([
      ["Name", val("name")],
      ["Email", val("email")],
      ["Phone", val("phone")],
      ["Subject", val("subject")],
      ["Patch type", productOptions.find((p) => p.value === val("product"))?.label || ""],
      ["Quantity", val("quantity")],
      ["Size", val("width") || val("height") ? `${val("width") || "?"} × ${val("height") || "?"} ${val("unit")}` : ""],
      ["Backing", backingOptions.find((b) => b.value === val("backing"))?.label || ""],
      ["Message", val("message")],
    ]);
    if (file) fd.set("design", file);
    fd.set("elapsed", String(Date.now() - startedAt.current));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.message || "Something went wrong.");
      }
      setConfirmed(Boolean(json.confirmed));
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setMsg((err as Error).message);
    }
  }

  if (status === "done")
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand-400" />
        <h3 className="h-display mt-5 text-3xl text-white">Message sent</h3>
        <p className="mt-3 text-silver-300">Thank you! {confirmed && "We've emailed you a confirmation. "}We will reply soon.</p>
      </motion.div>
    );

  const err = (k: string) => errors[k] && <p className="mt-1.5 text-xs text-brand-400" role="alert">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="card relative grid gap-5 p-6 sm:grid-cols-2 md:p-8">
      <div className="absolute -left-[9999px]" aria-hidden>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="c-name" className="label">Name <span className="text-brand-400">*</span></label>
        <input id="c-name" name="name" className="field" autoComplete="name" />
        {err("name")}
      </div>
      <div>
        <label htmlFor="c-email" className="label">Email <span className="text-brand-400">*</span></label>
        <input id="c-email" name="email" type="email" className="field" autoComplete="email" />
        {err("email")}
      </div>
      <div>
        <label htmlFor="c-phone" className="label">WhatsApp / Phone</label>
        <input id="c-phone" name="phone" type="tel" className="field" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="c-subject" className="label">Subject</label>
        <input id="c-subject" name="subject" className="field" placeholder="Wholesale, OEM, general question…" />
      </div>

      <p className="border-t border-white/10 pt-5 font-display text-lg uppercase text-white sm:col-span-2">
        Patch requirements <span className="font-sans text-xs normal-case text-silver-500">(optional, for a faster quotation)</span>
      </p>
      <div>
        <label htmlFor="c-product" className="label">Patch Type</label>
        <select id="c-product" name="product" className="field" defaultValue="">
          <option value="">Select a patch type</option>
          {productOptions.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="c-quantity" className="label">Required Quantity (pieces)</label>
        <input id="c-quantity" name="quantity" type="number" min={1} inputMode="numeric" className="field" placeholder="e.g. 500" />
        {err("quantity")}
      </div>
      <div className="grid grid-cols-[1fr_1fr_auto] gap-3">
        <div>
          <label htmlFor="c-width" className="label">Width</label>
          <input id="c-width" name="width" type="number" min={0} step="0.1" inputMode="decimal" className="field" />
          {err("width")}
        </div>
        <div>
          <label htmlFor="c-height" className="label">Height</label>
          <input id="c-height" name="height" type="number" min={0} step="0.1" inputMode="decimal" className="field" />
          {err("height")}
        </div>
        <div>
          <label htmlFor="c-unit" className="label">Unit</label>
          <select id="c-unit" name="unit" className="field" defaultValue="in">
            <option value="in">inch</option>
            <option value="cm">cm</option>
            <option value="mm">mm</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-backing" className="label">Backing Preference</label>
        <select id="c-backing" name="backing" className="field" defaultValue="">
          <option value="">Select a backing</option>
          {backingOptions.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-file" className="label">Artwork Upload</label>
        <ArtworkUpload id="c-file" file={file} onFile={setFile} onError={(m) => setErrors((e) => ({ ...e, file: m || "" }))} />
        {err("file")}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="label">Message <span className="text-brand-400">*</span></label>
        <textarea id="c-message" name="message" rows={5} className="field resize-y" />
        {err("message")}
      </div>
      {status === "error" && <div className="sm:col-span-2"><FormError message={msg} details={details} /></div>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto disabled:opacity-60">
          {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Send Inquiry"}
        </button>
      </div>
    </form>
  );
}
