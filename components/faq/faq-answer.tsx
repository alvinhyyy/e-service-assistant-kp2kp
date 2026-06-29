import type { ReactNode } from "react";

type FaqAnswerProps = {
  answer: string;
};

function isSectionHeading(line: string): boolean {
  return line.endsWith(":") && !line.startsWith("* ");
}

function isQuote(line: string): boolean {
  return line.startsWith('"') && line.endsWith('"');
}

export function FaqAnswer({ answer }: FaqAnswerProps) {
  const lines = answer.split("\n");
  const elements: ReactNode[] = [];
  let bulletItems: string[] = [];

  function flushBullets() {
    if (bulletItems.length === 0) {
      return;
    }

    elements.push(
      <ul
        key={`list-${elements.length}`}
        className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed"
      >
        {bulletItems.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>,
    );
    bulletItems = [];
  }

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (!line) {
      flushBullets();
      return;
    }

    if (line.startsWith("* ")) {
      bulletItems.push(line.slice(2));
      return;
    }

    flushBullets();

    if (isSectionHeading(line)) {
      elements.push(
        <p
          key={`heading-${elements.length}`}
          className="pt-1 text-sm font-semibold text-foreground"
        >
          {line}
        </p>,
      );
      return;
    }

    if (isQuote(line)) {
      elements.push(
        <blockquote
          key={`quote-${elements.length}`}
          className="rounded-lg border-l-4 border-primary/50 bg-accent/50 px-4 py-3 text-sm font-medium leading-relaxed text-foreground"
        >
          {line}
        </blockquote>,
      );
      return;
    }

    elements.push(
      <p key={`paragraph-${elements.length}`} className="text-sm leading-relaxed">
        {line}
      </p>,
    );
  });

  flushBullets();

  return <div className="space-y-3">{elements}</div>;
}
