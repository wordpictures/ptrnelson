import { Fragment, type ReactNode } from "react";
import { Link } from "react-router";
import type { RichText as RichTextValue } from "~/content/types";

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)|\n/g;

/** Renders `**bold**`, `[label](href)` and newlines from content strings. */
export function RichText({ text, linkClassName }: { text: RichTextValue; linkClassName?: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={i}>{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<SmartLink key={i} href={m[3]} className={linkClassName}>{m[2]}</SmartLink>);
    else out.push(<br key={i} />);
    last = m.index + m[0].length;
    i++;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}

/** Internal paths use client-side navigation; everything else opens in a new tab. */
export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
