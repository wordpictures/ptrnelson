import type { ReactNode } from "react";
import { SmartLink } from "./RichText";
import styles from "./PillButton.module.css";

export function PillButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className={styles.pill}>
      {children}
    </SmartLink>
  );
}
