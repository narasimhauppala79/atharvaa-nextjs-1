"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Handles smooth scrolling for in-page hash links (#solutions) and
 * cross-page links (/contact#contact), with sticky-header offset.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.includes("#")) return;

      const [pathPart, hash] = href.split("#");
      // Only intercept same-page anchors
      const targetPath = pathPart === "" ? pathname : pathPart;
      if (targetPath !== pathname || !hash) return;

      const el = document.getElementById(hash);
      if (!el) return;
      e.preventDefault();

      const header = document.querySelector(".header") as HTMLElement | null;
      const offset = header?.offsetHeight ?? 72;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [pathname]);

  return null;
}
