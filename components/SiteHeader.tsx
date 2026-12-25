import Link from "next/link";
import { CV, NAME } from "@/lib/content";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.bar}>
      <Link className={styles.name} href="/">
        {NAME}
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <a href={CV}>CV</a>
      </nav>
    </header>
  );
}
