"use client";
import { useEffect } from "react";

// Scrolls the window to the vertical center of the document once per session
export default function ScrollToCenter() {
  useEffect(() => {
    try {
      // Only run once per session to avoid jarring repeated scrolls
      if (sessionStorage.getItem("scrolledToCenter")) return;

      const doc = document.documentElement;
      const body = document.body;
      const height = Math.max(
        body.scrollHeight,
        body.offsetHeight,
        doc.clientHeight,
        doc.scrollHeight,
        doc.offsetHeight
      );

      const viewport = window.innerHeight || doc.clientHeight;
      const centerY = Math.max(0, Math.floor((height - viewport) / 2));

      window.scrollTo({ top: centerY, behavior: "smooth" });
      sessionStorage.setItem("scrolledToCenter", "1");
    } catch {
      // ignore (sessionStorage might be blocked in some contexts)
    }
  }, []);

  return null;
}
