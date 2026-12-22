"use client";

import { useEffect, useRef } from "react";

/** A closed-by-default demo that opens itself when a deep link (/#voice, /#chatbot) points at it. */
export default function DemoDrawer({ ids, label, children }: { ids: string[]; label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const key = ids.join(" ");

  useEffect(() => {
    const openIfLinked = () => {
      if (ref.current && key.split(" ").includes(window.location.hash.slice(1))) ref.current.open = true;
    };
    openIfLinked();
    window.addEventListener("hashchange", openIfLinked);
    return () => window.removeEventListener("hashchange", openIfLinked);
  }, [key]);

  return (
    <details ref={ref} className="drawer">
      <summary>{label}</summary>
      {children}
    </details>
  );
}
