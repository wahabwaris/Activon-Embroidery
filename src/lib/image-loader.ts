"use client";

const PHOTOS = "/media/photos/";

/**
 * Serves ready-made picture sizes instead of converting on demand, so pictures appear at once.
 * Every file in /media/photos/ has copies in w640/ and w1080/ (made by scripts/make-image-sizes.py).
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith(PHOTOS) || width > 1080) return src;
  return `${PHOTOS}w${width <= 640 ? 640 : 1080}/${src.slice(PHOTOS.length)}`;
}
