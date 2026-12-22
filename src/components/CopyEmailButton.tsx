"use client";

import { useEffect, useRef, useState } from "react";

type CopyStatus = "idle" | "copied" | "error";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function scheduleReset() {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setStatus("idle");
      timeoutRef.current = null;
    }, 2000);
  }

  async function copyEmail() {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(field);
    }

    setStatus(copied ? "copied" : "error");
    scheduleReset();
  }

  const label = status === "copied" ? "Copied" : "Copy email";

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex min-h-11 min-w-[6rem] items-center text-left text-nav text-text-muted transition-colors duration-300 hover:text-text lg:min-h-0"
      >
        {label}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? "Email copied"
          : status === "error"
            ? "Unable to copy email"
            : ""}
      </span>
    </>
  );
}
