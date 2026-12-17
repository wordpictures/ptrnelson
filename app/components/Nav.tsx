import { Link, NavLink } from "react-router";
import { site } from "~/content/site";
import styles from "./Nav.module.css";

export function Nav() {
  return (
    <header className={styles.nav}>
      <Link to="/" className={styles.logo} aria-label="Peter Nelson, home">
        <span aria-hidden="true">PN</span>
      </Link>
      <nav aria-label="Primary">
        <ul role="list" className={styles.links}>
          {site.nav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end className={styles.link}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
