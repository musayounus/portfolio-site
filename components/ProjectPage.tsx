import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { projects, type ProjectSlug } from "@/lib/content";
import { Contact } from "./Contact";
import { Shots } from "./Shots";
import { SiteHeader } from "./SiteHeader";
import styles from "./ProjectPage.module.css";

const slugs = Object.keys(projects) as ProjectSlug[];

export function projectMetadata(slug: ProjectSlug) {
  const { name, title, summary } = projects[slug];
  return { title: `${name}: ${title}`, description: summary };
}

export function ProjectPage({
  slug,
  source,
  children,
}: {
  slug: ProjectSlug;
  source: ReactNode;
  children: ReactNode;
}) {
  const { name, title, summary, stack, status, world } = projects[slug];
  const next = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
  return (
    <>
      <main style={{ "--accent": world } as CSSProperties}>
        <div className={styles.hero}>
          <div className={styles.header}>
            <SiteHeader />
          </div>
          <div className={styles.intro}>
            <p className={styles.name}>{name}</p>
            <h1>{title}</h1>
            <p className={styles.summary}>{summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Built with</dt>
                <dd>{stack}</dd>
              </div>
              <div>
                <dt>Code</dt>
                <dd>{source}</dd>
              </div>
              {status && (
                <div>
                  <dt>Status</dt>
                  <dd>{status}</dd>
                </div>
              )}
            </dl>
          </div>
          <Shots slug={slug} eager />
        </div>
        <div className={styles.story}>{children}</div>
        <Link
          className={styles.next}
          href={`/work/${next}`}
          style={{ background: projects[next].world }}
        >
          <span>Next project: {projects[next].name}</span>
          <strong>{projects[next].title}</strong>
        </Link>
      </main>
      <Contact />
    </>
  );
}

type Row = { who?: string; steps: string[]; waiting?: number };

export function Flow({ caption, rows }: { caption: string; rows: Row[] }) {
  return (
    <figure className={styles.flow}>
      {rows.map(({ who, steps, waiting = 0 }) => (
        <div key={steps.join()} className={styles.row}>
          {who && <p>{who}</p>}
          <ol>
            {steps.map((step, i) => (
              <li key={i} className={i < waiting ? styles.waiting : undefined}>
                {step}
              </li>
            ))}
          </ol>
        </div>
      ))}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
