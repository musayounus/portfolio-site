import { CV, EMAIL, GITHUB, LINKEDIN } from "@/lib/content";
import styles from "./Contact.module.css";

/** `crowd` leaves the background open so the home page's dots show through. */
export function Contact({ crowd = false }: { crowd?: boolean }) {
  return (
    <footer
      className={crowd ? `${styles.contact} ${styles.crowd}` : styles.contact}
      id="contact"
      data-scene={crowd ? "contact" : undefined}
      data-crowd={crowd || undefined}
    >
      <h2>Have a role in mind? Write to me.</h2>
      <a className={styles.email} href={`mailto:${EMAIL}`} data-rush-link>
        {EMAIL}
      </a>
      <ul className={styles.links} data-clear>
        <li>
          <a href={CV}>CV (PDF)</a>
        </li>
        <li>
          <a href={LINKEDIN}>LinkedIn</a>
        </li>
        <li>
          <a href={GITHUB}>GitHub</a>
        </li>
      </ul>
      {crowd && <div className={styles.dots} data-art />}
    </footer>
  );
}
