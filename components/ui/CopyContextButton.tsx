"use client";

import { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { ui } from "@/lib/portfolio-data";

interface CopyContextButtonProps {
  text: string;
  className?: string;
}

export default function CopyContextButton({ text, className }: CopyContextButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const { lang } = useLanguage();
  const t = ui[lang];

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const Icon = { idle: Copy, copied: Check, failed: X }[status];
  const label = { idle: t.copyContext, copied: t.contextCopied, failed: t.copyFailed }[status];

  return (
    <button type="button" onClick={copy} title={t.copyContextHint} className={className}>
      <Icon size={14} aria-hidden="true" />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
