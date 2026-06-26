export function extractTemplatePlaceholders(content: string): string[] {
  const matches = content.matchAll(/\[([^\[\]]+)\]/g);
  const placeholders = Array.from(matches, (match) => match[1].trim()).filter(
    Boolean,
  );

  return Array.from(new Set(placeholders));
}
