import Link from "next/link";
import ShapeIcon from "@/components/ShapeIcon";

export default function NotFound() {
  return (
    <section className="container grid min-h-[80vh] place-items-center pt-28 text-center">
      <div>
        <ShapeIcon shape="custom" className="mx-auto w-40" />
        <h1 className="h-display mt-8 text-5xl text-white">Page not found</h1>
        <p className="mt-4 text-silver-300">This page has come unstitched. Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/products/" className="btn-ghost">View Products</Link>
        </div>
      </div>
    </section>
  );
}
