import Image from "next/image";
import type { Photo as PhotoT } from "@/lib/media";

/** The whole picture, never cropped or stretched; spare space shows a soft blur of the same picture. */
export function WholeImage({ src, alt, sizes, priority, className = "" }: { src: string; alt: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    <>
      <Image src={src} alt="" aria-hidden fill sizes="64px" className="scale-110 object-cover opacity-60 blur-xl" />
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-contain ${className}`} />
    </>
  );
}

/** Responsive photo with a subtle hover zoom. Fills its frame, or shows whole when `photo.contain` is set. The parent controls the aspect ratio. */
export default function Photo({
  photo,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  position = "center",
  caption,
  fit = photo.contain ? "contain" : "cover",
}: {
  photo: PhotoT;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
  caption?: string;
  fit?: "contain" | "cover";
}) {
  return (
    <figure data-img={className.includes("!absolute") ? "bg" : "reveal"} className={`group relative overflow-hidden bg-ink-700 ${className}`}>
      {fit === "contain" ? (
        <WholeImage src={photo.src} alt={photo.alt} sizes={sizes} priority={priority} />
      ) : (
        <div data-img-inner className="absolute inset-0">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            style={{ objectPosition: position }}
          />
        </div>
      )}
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-5 pb-4 pt-12 text-xs font-semibold uppercase tracking-[0.18em] text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
