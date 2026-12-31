import React, { useEffect, useRef, useState } from "react";
import { playgroundLink } from "./links";
import styles from "./styles.module.css";

type Action = "Copy" | "Share";

export default function ClipboardActions({ code, share }: { code: string; share: boolean }) {
  const [copied, setCopied] = useState<Action>();
  const [manual, setManual] = useState<{ label: string; text: string }>();
  const attempt = useRef(0);
  const timer = useRef<number>(undefined);

  useEffect(
    () => () => {
      attempt.current++;
      window.clearTimeout(timer.current);
    },
    [],
  );

  async function copy(action: Action) {
    const id = ++attempt.current;
    const text =
      action === "Copy" ? code : new URL(playgroundLink(code), location.origin).href;
    window.clearTimeout(timer.current);
    setCopied(undefined);
    setManual(undefined);
    try {
      await navigator.clipboard.writeText(text);
      if (id !== attempt.current) return;
      setCopied(action);
      timer.current = window.setTimeout(() => setCopied(undefined), 2000);
    } catch {
      if (id !== attempt.current) return;
      setManual({
        label: action === "Copy" ? "Copy this code" : "Copy this playground link",
        text,
      });
    }
  }

  return (
    <>
      <button
        type="button"
        className={styles.action}
        title="Copy the current code"
        onClick={() => copy("Copy")}
        aria-live="polite"
      >
        {copied === "Copy" ? "Copied" : "Copy"}
      </button>
      {share && (
        <button
          type="button"
          className={styles.action}
          title="Copy a playground link with the current code"
          onClick={() => copy("Share")}
          aria-live="polite"
        >
          {copied === "Share" ? "Link copied" : "Share"}
        </button>
      )}
      {manual && (
        <label className={styles.manual}>
          {manual.label}
          <textarea
            readOnly
            rows={2}
            value={manual.text}
            onFocus={(event) => event.target.select()}
          />
        </label>
      )}
    </>
  );
}
