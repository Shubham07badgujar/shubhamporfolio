"use client";

import { useEffect, useRef, useState } from "react";

const LABEL = { idle: "Copy", copied: "Copied", selected: "Selected" } as const;
const STATUS = {
  idle: "",
  copied: "Email address copied",
  selected: "Email address selected. Copy it with your keyboard or menu.",
} as const;

/** The email address as a mailto link, with a button that copies it. */
export function CopyEmail({ email }: { email: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [state, setState] = useState<keyof typeof LABEL>("idle");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let next: keyof typeof LABEL = "copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard access can be refused; select the text so it can be copied by hand.
      if (link.current) window.getSelection()?.selectAllChildren(link.current);
      next = "selected";
    }
    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <a
        ref={link}
        href={`mailto:${email}`}
        className="text-[clamp(1rem,4.6vw,3.25rem)] font-semibold leading-tight tracking-[-0.03em] text-fg decoration-accent decoration-2 underline-offset-[0.18em] hover:underline"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="inline-flex h-11 min-w-[7.25rem] items-center justify-center gap-2 rounded-full border border-line-strong px-4 text-sm text-fg transition-colors hover:border-white/30 hover:bg-white/[0.06]"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {state === "copied" ? (
            <path d="m5 12 5 5L20 7" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V6a2 2 0 0 1 2-2h8" />
            </>
          )}
        </svg>
        {LABEL[state]}
      </button>
      <span role="status" className="sr-only">
        {STATUS[state]}
      </span>
    </div>
  );
}
