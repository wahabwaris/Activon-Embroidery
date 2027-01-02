import { NextResponse } from "next/server";
import { deliverInquiry, readArtwork } from "@/lib/inquiry";
import { backingOptions, productOptions } from "@/lib/quote-schema";
import { clientIp, looksLikeBot, rateLimited } from "@/lib/spam";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = clientIp(req);
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ message: "Invalid submission." }, { status: 400 });
  if (looksLikeBot(form)) return NextResponse.json({ ok: true });
  if (rateLimited(ip)) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });

  const get = (k: string, max = 300) => String(form.get(k) || "").trim().slice(0, max);
  const label = (opts: { value: string; label: string }[], v: string) => opts.find((o) => o.value === v)?.label || "";
  const name = get("name");
  const email = get("email");
  const message = get("message", 4000);
  const quantity = get("quantity", 20);
  const width = get("width", 20);
  const height = get("height", 20);
  const unit = ["in", "cm", "mm"].includes(get("unit")) ? get("unit") : "in";

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a valid email.";
  if (message.length < 5) errors.message = "Please write a short message.";
  if (quantity && !(Number(quantity) > 0)) errors.quantity = "Enter a valid quantity.";
  if (width && !(Number(width) > 0)) errors.width = "Enter a valid width.";
  if (height && !(Number(height) > 0)) errors.height = "Enter a valid height.";
  if (Object.keys(errors).length) return NextResponse.json({ message: "Please check the highlighted fields.", errors }, { status: 422 });

  const { artwork, error } = await readArtwork(form);
  if (error) return NextResponse.json({ message: error, errors: { file: error } }, { status: 422 });

  return deliverInquiry({
    kind: "contact",
    name,
    email,
    ip,
    artwork,
    fields: {
      Name: name,
      Email: email,
      "WhatsApp / Phone": get("phone"),
      Subject: get("subject"),
      "Patch Type": label(productOptions, get("product")),
      Quantity: quantity,
      Size: width || height ? `${width || "?"} × ${height || "?"} ${unit}` : "",
      Backing: label(backingOptions, get("backing")),
      Message: message,
      "Design File": artwork?.originalName || "",
    },
  });
}
