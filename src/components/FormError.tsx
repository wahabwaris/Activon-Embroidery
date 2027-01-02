import { WhatsAppIcon } from "./SocialIcons";
import { whatsappLink } from "@/lib/site";

/** Error under a form, with the customer's details ready to send on WhatsApp so an inquiry is never lost. */
export default function FormError({ message, details }: { message: string; details: [string, string][] }) {
  const text = ["Hello Activon Embroidery! This inquiry comes from your website form.", ...details.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`)].join("\n");
  return (
    <div className="rounded-xl border border-brand/40 bg-brand/10 px-4 py-4 text-sm text-white" role="alert">
      <p>{message}</p>
      <a href={whatsappLink(text.slice(0, 1800))} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-semibold text-brand-400 underline underline-offset-4">
        <WhatsAppIcon className="h-4 w-4" /> Send these details on WhatsApp
      </a>
    </div>
  );
}
