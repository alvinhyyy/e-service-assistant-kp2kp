"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { SearchIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SearchBarProps = {
  className?: string;
  defaultValue?: string;
  value?: string;
  id?: string;
  placeholder?: string;
  compact?: boolean;
  action?: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (query: string) => void;
};

export function SearchBar({
  className,
  defaultValue = "",
  value,
  id,
  placeholder = "Cari panduan, layanan, atau kendala...",
  compact = false,
  action = "/search",
  onValueChange,
  onSubmit,
}: SearchBarProps) {
  const router = useRouter();
  const [uncontrolledQuery, setUncontrolledQuery] = useState(defaultValue);
  const inputId = id ?? "search-query";
  const query = value ?? uncontrolledQuery;

  function handleQueryChange(nextQuery: string) {
    onValueChange?.(nextQuery);

    if (value === undefined) {
      setUncontrolledQuery(nextQuery);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const keyword = query.trim();

    if (onSubmit) {
      onSubmit(keyword);
      return;
    }

    const params = new URLSearchParams();

    if (keyword) {
      params.set("q", keyword);
    }

    const searchPath = params.toString() ? `${action}?${params.toString()}` : action;

    router.push(searchPath);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex w-full flex-col gap-3 sm:flex-row", className)}
      role="search"
    >
      <label htmlFor={inputId} className="sr-only">
        Cari panduan, layanan, atau kendala
      </label>

      <div className="relative flex-1">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          id={inputId}
          type="search"
          name="q"
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          placeholder={placeholder}
          className={cn(compact ? "h-9" : "h-10", "pl-9")}
          autoComplete="off"
        />
      </div>

      <Button
        type="submit"
        className={cn(compact ? "h-9" : "h-10", "shrink-0 sm:px-6")}
      >
        Cari
      </Button>
    </form>
  );
}
