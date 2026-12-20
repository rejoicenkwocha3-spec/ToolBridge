"use client";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

export function CopyButton({ text, label, className = "" }: { text: string; label: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => { try { await navigator.clipboard.writeText(text); } catch { /* ignore */ } setDone(true); setTimeout(() => setDone(false), 1800); }}
    >
      <span>{done ? "Copied" : label}</span>
      {done ? <Check size={16} /> : <Copy size={16} className="text-muted" />}
    </button>
  );
}
