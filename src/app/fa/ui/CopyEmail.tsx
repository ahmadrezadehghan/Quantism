"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function CopyEmail({ address }: { address: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(address);
      setMessage("کپی شد");
    } catch {
      const node = document.getElementById("email-address");
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setMessage("نشانی را انتخاب و کپی کنید");
    }
    timer.current = setTimeout(() => setMessage(""), 2300);
  }
  return (
    <button data-cursor-label="ببینید" onClick={copy} className="copy-button" title="کپی ایمیل" aria-label="کپی نشانی ایمیل">
      {message === "کپی شد" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span role="status" className={message ? "copy-status" : "sr-only"}>{message}</span>
    </button>
  );
}
