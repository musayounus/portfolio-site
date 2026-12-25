import { CV, EMAIL, GITHUB, LINKEDIN } from "@/lib/content";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <footer className={styles.contact} id="contact">
      <h2>Have a role in mind? Write to me.</h2>
      <a className={styles.email} href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <ul className={styles.links}>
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
    </footer>
  );
}
