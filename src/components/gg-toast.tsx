"use client";

import { useEffect, useState } from "react";

// A small gaming nod: typing "gg" anywhere outside a text field shows a toast.
export function GgToast() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let last = "";
    let hide: ReturnType<typeof setTimeout> | undefined;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey) return;
      const key = e.key.toLowerCase();
      if (key === "g" && last === "g") {
        setShown(true);
        clearTimeout(hide);
        hide = setTimeout(() => setShown(false), 3200);
        last = "";
        return;
      }
      last = key;
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div className="toast" data-shown={shown ? "" : undefined} role="status" aria-live="polite">
      {shown && "gg. Thanks for playing this far."}
    </div>
  );
}
