import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "./home.module.css";

export default function NotFound() {
  return (
    <main className={styles.missing}>
      <SiteHeader />
      <div className={styles.opening}>
        <h1>This page is sold out.</h1>
        <p>
          There&apos;s nothing at this address. <Link href="/">Go to the home page</Link>
        </p>
      </div>
    </main>
  );
}
