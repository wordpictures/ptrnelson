import type { ComponentPropsWithoutRef, ElementType } from "react";
import styles from "./Container.module.css";

type Props<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/** Centered 1120px content column with fluid side padding. */
export function Container<T extends ElementType = "div">({ as, className, ...rest }: Props<T>) {
  const Tag = as ?? "div";
  return <Tag className={[styles.container, className].filter(Boolean).join(" ")} {...rest} />;
}
