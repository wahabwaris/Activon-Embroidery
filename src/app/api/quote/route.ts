import { NextResponse } from "next/server";
import { deliverInquiry, readArtwork } from "@/lib/inquiry";
import { backingOptions, productOptions, shapeOptions, validateQuote, type QuoteInput } from "@/lib/quote-schema";
import { clientIp, looksLikeBot, rateLimited } from "@/lib/spam";

export const runtime = "nodejs";

const keys: (keyof QuoteInput)[] = ["fullName", "company", "email", "phone", "country", "product", "quantity", "width", "height", "unit", "shape", "backing", "border", "colours", "message"];

export async function POST(req: Request) {
  const ip = clientIp(req);
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ message: "Invalid submission." }, { status: 400 });
  }

  // Silently accept bot submissions without storing them.
  if (looksLikeBot(form)) return NextResponse.json({ ok: true, reference: "AE-RECEIVED" });
  if (rateLimited(ip)) return NextResponse.json({ message: "Too many requests. Please try again in a few minutes." }, { status: 429 });

  const data = Object.fromEntries(keys.map((k) => [k, String(form.get(k) || "").trim().slice(0, k === "message" ? 4000 : 300)])) as QuoteInput;
  const errors = validateQuote(data);
  if (Object.keys(errors).length) return NextResponse.json({ message: "Please check the highlighted fields.", errors }, { status: 422 });

  const { artwork, error } = await readArtwork(form);
  if (error) return NextResponse.json({ message: error, errors: { file: error } }, { status: 422 });

  const label = (opts: { value: string; label: string }[], v: string) => opts.find((o) => o.value === v)?.label || v;
  const readable: Record<string, string> = {
    "Full Name": data.fullName,
    "Company / Brand": data.company,
    Email: data.email,
    "WhatsApp / Phone": data.phone,
    Country: data.country,
    "Patch Type": label(productOptions, data.product),
    Quantity: data.quantity,
    Size: `${data.width} × ${data.height} ${data.unit}`,
    Shape: label(shapeOptions, data.shape),
    Backing: label(backingOptions, data.backing),
    "Border / Edge": data.border,
    Colours: data.colours,
    "Additional Requirements": data.message,
    "Design File": artwork?.originalName || "",
  };

  return deliverInquiry({ kind: "quote", name: data.fullName, email: data.email, fields: readable, artwork, ip });
}
