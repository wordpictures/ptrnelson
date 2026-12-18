import { Link } from "react-router";
import { ArrowCircleLeftIcon } from "./icons";
import styles from "./BackLink.module.css";

export function BackLink({ to }: { to: string }) {
  return (
    <Link to={to} className={styles.back}>
      <ArrowCircleLeftIcon />
      Back
    </Link>
  );
}
