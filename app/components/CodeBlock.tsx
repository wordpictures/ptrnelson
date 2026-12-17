import type { ReactNode } from "react";
import styles from "./CodeBlock.module.css";

// A tiny highlighter for the JS-object snippets on the UFIL case study,
// using the same token colors as the source's code component.
const TOKEN =
  /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|(\b(?:true|false|null)\b)|([A-Za-z_$][\w$]*)|([{}()[\],.;:])/g;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [text, comment, str, num, literal, ident] = m;
    let cls = styles.punct;
    if (comment) cls = styles.comment;
    else if (str) cls = styles.string;
    else if (num || literal) cls = styles.number;
    else if (ident) {
      const prev = code.slice(0, m.index).trimEnd().slice(-1);
      const next = code.slice(m.index + text.length).trimStart()[0];
      cls = prev === "." || next === ":" ? styles.property : styles.plain;
    }
    out.push(
      <span key={k++} className={cls}>
        {text}
      </span>,
    );
    last = m.index + text.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <div className={styles.block}>
      <pre tabIndex={0}>
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}
