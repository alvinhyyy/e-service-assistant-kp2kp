"use client";

import { useEffect, useState } from "react";
import { AlertCircleIcon, CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CopyTemplateButtonProps = {
  content: string;
  className?: string;
};

type CopyState = "idle" | "success" | "error";

async function copyToClipboard(content: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(content);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = content;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  const didCopy = document.execCommand("copy");
  document.body.removeChild(textarea);

  if (!didCopy) {
    throw new Error("Clipboard copy failed");
  }
}

export function CopyTemplateButton({
  content,
  className,
}: CopyTemplateButtonProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    if (copyState === "idle") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCopyState("idle");
    }, 2500);

    return () => window.clearTimeout(timeoutId);
  }, [copyState]);

  const handleCopy = async () => {
    try {
      await copyToClipboard(content);
      setCopyState("success");
    } catch {
      setCopyState("error");
    }
  };

  const label =
    copyState === "success"
      ? "Tersalin"
      : copyState === "error"
        ? "Gagal menyalin"
        : "Salin Template";
  const Icon =
    copyState === "success"
      ? CheckIcon
      : copyState === "error"
        ? AlertCircleIcon
        : CopyIcon;

  return (
    <div className={cn("space-y-2", className)}>
      <Button
        type="button"
        onClick={handleCopy}
        className="w-full sm:w-auto"
        variant={copyState === "success" ? "secondary" : "default"}
      >
        <Icon aria-hidden="true" className="size-4" />
        {label}
      </Button>
      <p className="sr-only" aria-live="polite">
        {copyState === "success"
          ? "Template berhasil disalin."
          : copyState === "error"
            ? "Template gagal disalin."
            : ""}
      </p>
    </div>
  );
}
