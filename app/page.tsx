import Link from "next/link";
import { Contact } from "@/components/Contact";
import { Race } from "@/components/Race";
import { Shots } from "@/components/Shots";
import { SiteHeader } from "@/components/SiteHeader";
import {
  education,
  experience,
  moreProjects,
  projects,
  type ProjectSlug,
} from "@/lib/content";
import styles from "./home.module.css";

function History({ items }: { items: typeof experience | typeof education }) {
  return (
    <ul className={styles.history}>
      {items.map(({ role, company, dates, text }) => (
        <li key={role + company}>
          <p className={styles.dates}>{dates}</p>
          <div>
            <h3>{role}</h3>
            <p>{company}</p>
            {text && <p className={styles.detail}>{text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <main>
        <div className={styles.opening}>
          <SiteHeader />
          <div className={styles.pitch}>
            <h1>I build products that hold up when everyone clicks at once.</h1>
            <p>Full-stack engineer in Jeddah. Web, mobile and the cloud they run on.</p>
          </div>
          <Race />
        </div>

        <section className={styles.work} id="work" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
          {(Object.keys(projects) as ProjectSlug[]).map((slug) => {
            const { name, title, summary, stack, status } = projects[slug];
            return (
              <article key={slug} className={styles.project}>
                <div className={styles.words}>
                  <h3>{name}</h3>
                  <p className={styles.title}>{title}</p>
                  <p>{summary}</p>
                  <p className={styles.stack}>{stack}</p>
                  {status && <p className={styles.status}>{status}</p>}
                  <Link href={`/work/${slug}`}>How I built {name}</Link>
                </div>
                <Shots slug={slug} />
              </article>
            );
          })}
        </section>

        <section className={styles.split} aria-labelledby="more-title">
          <h2 id="more-title">Smaller projects</h2>
          <ul className={styles.more}>
            {moreProjects.map(({ name, text, stack, href }) => (
              <li key={name}>
                <h3>{href ? <a href={href}>{name}</a> : name}</h3>
                <p>{text}</p>
                <p className={styles.stack}>{stack}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.split} aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <History items={experience} />
        </section>

        <section className={styles.split} aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <History items={education} />
        </section>

        <section className={styles.split} id="about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div className={styles.about}>
            <p>
              I&apos;m Musaa, a software engineer in Jeddah. I studied in Istanbul and spent my
              last two years there in cloud, QA and development teams while finishing my degree.
            </p>
            <p>
              I like taking a product all the way, from the first screen to the server it runs on.
              The part I enjoy most is what happens when things go wrong: two people wanting the
              same item, a phone losing signal halfway through a job, a date that rolls over in one
              time zone before another.
            </p>
            <p>I speak English and Arabic, and some Turkish.</p>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
