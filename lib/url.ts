export function getFirstSearchParamValue(
  value: string | string[] | undefined,
): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}

export function createQueryHref(pathname: string, query: string): string {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return pathname;
  }

  const params = new URLSearchParams();
  params.set("q", trimmedQuery);

  return `${pathname}?${params.toString()}`;
}
