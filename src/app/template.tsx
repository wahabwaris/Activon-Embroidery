import type { ReactNode } from "react";
import PageCurtain from "@/components/anim/PageCurtain";
import PageMotion from "@/components/anim/PageMotion";

/** Re-mounts on every navigation, so each page gets its own transition and scroll animations. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <PageCurtain />
      <PageMotion>{children}</PageMotion>
    </>
  );
}
