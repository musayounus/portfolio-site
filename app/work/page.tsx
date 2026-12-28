import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { SiteHeader } from "@/components/SiteHeader";
import { projects, type ProjectSlug } from "@/lib/content";
import { GAMES } from "@/lib/stage";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Four projects by Musaa Mohammad Younus: a grocery checkout, a water reminder, stock control for a rug shop, and a Discord league.",
};

/** The Wordle League's 990 games, one dot each, in rows by number of guesses. */
function Games() {
  return (
    <svg viewBox="0 0 752 484" preserveAspectRatio="xMinYMin" aria-hidden="true">
      {GAMES.map((games, bar) => (
        <g key={bar}>
          <text x="0" y={bar * 72 + 34} fontSize="28" fontWeight="700" fill="#fff">
            {bar === 6 ? "X" : bar + 1}
          </text>
          <path
            d={Array.from(
              { length: games },
              (_, n) => `M${50 + Math.floor(n / 5) * 10} ${bar * 72 + 5 + (n % 5) * 10}h.01`,
            ).join("")}
            stroke={bar === 6 ? "#e25c52" : "#d4d7e0"}
            strokeWidth="8.4"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

export default function Work() {
  return (
    <>
      <main>
        <div className={styles.top}>
          <SiteHeader />
          <h1>Four projects. Pick one to see how it&apos;s built.</h1>
        </div>
        <ul className={styles.grid}>
          {(Object.keys(projects) as ProjectSlug[]).map((slug) => {
            const { name, title, summary, stack, status, world, phones, images } = projects[slug];
            return (
              <li key={slug} style={{ background: world }}>
                <Link href={`/work/${slug}`} className={styles.tile}>
                  <h2>{name}</h2>
                  <p className={styles.title}>{title}</p>
                  <p className={styles.summary}>{summary}</p>
                  <p className={styles.stack}>{stack}</p>
                  {status && <p className={styles.stack}>{status}</p>}
                  {slug === "wordle-bot" ? (
                    <span className={styles.chart}>
                      <Games />
                    </span>
                  ) : (
                    <span className={phones ? styles.phones : styles.screen}>
                      {images.map(({ src }, i) => (
                        <Image
                          key={i}
                          src={src}
                          alt=""
                          loading="eager"
                          sizes={phones ? "14rem" : "(max-width: 60rem) 90vw, 45vw"}
                        />
                      ))}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <p className={styles.rest}>
          There are <Link href="/#smaller">four smaller projects</Link> on the home page too.
        </p>
      </main>
      <Contact />
    </>
  );
}
