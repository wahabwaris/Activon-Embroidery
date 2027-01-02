import { NextResponse } from "next/server";
import { sendInquiryEmails } from "./mailer";
import { ALLOWED_EXT, MAX_FILE_MB } from "./quote-schema";
import { fallbackReference, saveInquiry, storeUpload } from "./store";

type Artwork = Awaited<ReturnType<typeof storeUpload>>;

/** Validates and stores the uploaded design. Returns an error message when it is not acceptable. */
export async function readArtwork(form: FormData): Promise<{ artwork?: Artwork; error?: string }> {
  const f = form.get("design");
  if (!(f instanceof File) || !f.size) return {};
  const ext = f.name.split(".").pop()?.toLowerCase() || "";
  if (!ALLOWED_EXT.includes(ext)) return { error: "Unsupported file type." };
  if (f.size > MAX_FILE_MB * 1024 * 1024) return { error: `File must be under ${MAX_FILE_MB} MB.` };
  try {
    return { artwork: await storeUpload(f) };
  } catch (err) {
    console.error("[inquiry] could not store upload", err);
    return { artwork: { storedName: "", originalName: f.name.slice(0, 200), size: f.size, type: f.type, buffer: Buffer.from(await f.arrayBuffer()) } };
  }
}

/**
 * Saves the inquiry and emails it to the business. Success is only reported when the
 * inquiry reached the inbox, or a dashboard on permanent storage (not Vercel's /tmp).
 */
export async function deliverInquiry(opts: {
  kind: "quote" | "contact";
  name: string;
  email: string;
  fields: Record<string, string>;
  artwork?: Artwork;
  ip: string;
}) {
  const { kind, name, email, fields, artwork, ip } = opts;
  const file = artwork?.storedName ? { storedName: artwork.storedName, originalName: artwork.originalName, size: artwork.size, type: artwork.type } : undefined;
  let saved = true;
  const { reference } = await saveInquiry({ kind, fields, ip, file }).catch((err) => {
    console.error(`[${kind}] could not save inquiry`, err);
    saved = false;
    return { reference: fallbackReference() };
  });

  const mail = await sendInquiryEmails({
    kind,
    reference,
    customerName: name,
    customerEmail: email,
    rows: Object.entries(fields),
    attachment: artwork ? { filename: artwork.originalName, content: artwork.buffer } : undefined,
  }).catch((err) => {
    console.error(`[${kind}] email failed`, err);
    return { sent: false, confirmed: false };
  });

  if (!mail.sent && (process.env.VERCEL || !saved)) {
    return NextResponse.json({ message: "We could not deliver your inquiry just now. Please send it on WhatsApp or try again shortly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, reference, confirmed: mail.confirmed });
}
