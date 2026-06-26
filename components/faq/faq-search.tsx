"use client";

import type { FormEvent } from "react";
import { SearchIcon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FaqSearchProps = {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: (value: string) => void;
  onClear: () => void;
};

export function FaqSearch({
  value,
  onValueChange,
  onSubmit,
  onClear,
}: FaqSearchProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(value);
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full" role="search">
      <label htmlFor="faq-search" className="sr-only">
        Cari FAQ
      </label>
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id="faq-search"
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder="Cari pertanyaan, layanan, atau kendala..."
        className="h-10 pr-10 pl-9"
        aria-label="Cari pertanyaan FAQ"
      />
      {value ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onClear}
          className="absolute right-1.5 top-1/2 -translate-y-1/2"
          aria-label="Hapus pencarian"
        >
          <XIcon aria-hidden="true" className="size-4" />
        </Button>
      ) : null}
    </form>
  );
}
