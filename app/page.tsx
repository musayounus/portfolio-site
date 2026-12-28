import Link from "next/link";
import type { ReactNode } from "react";
import { Contact } from "@/components/Contact";
import { Checkout } from "@/components/play/Checkout";
import { Guesses } from "@/components/play/Guesses";
import { Storeroom } from "@/components/play/Storeroom";
import { Water } from "@/components/play/Water";
import { Shots } from "@/components/Shots";
import { SiteHeader } from "@/components/SiteHeader";
import { Stage } from "@/components/Stage";
import {
  CV,
  education,
  experience,
  moreProjects,
  projects,
  type ProjectSlug,
} from "@/lib/content";
import styles from "./home.module.css";

function Project({
  slug,
  scene,
  controls,
  art,
}: {
  slug: ProjectSlug;
  scene: string;
  controls?: ReactNode;
  art?: ReactNode;
}) {
  const { name, title, summary, stack, status } = projects[slug];
  return (
    <section
      className={styles.project}
      id={slug}
      data-scene={scene}
      aria-labelledby={`${slug}-title`}
    >
      <div className={styles.play}>
        <div className={styles.words}>
          <p className={styles.name}>{name}</p>
          <h2 id={`${slug}-title`}>{title}</h2>
          <p className={styles.summary} data-clear>{summary}</p>
        </div>
        <div className={styles.art} data-art={art ? undefined : true}>
          {art}
        </div>
        <div className={styles.controls}>
          {controls}
          <div className={styles.more} data-clear>
            <Link href={`/work/${slug}`}>How I built {name}</Link>
            <p>{stack}</p>
            {status && <p>{status}</p>}
          </div>
        </div>
      </div>
      {slug !== "wordle-bot" && <Shots slug={slug} />}
    </section>
  );
}

function History({ items }: { items: typeof experience | typeof education }) {
  return (
    <ul className={styles.history}>
      {items.map(({ role, company, dates, text }) => (
        <li key={role + company}>
          <p className={styles.dates}>{dates}</p>
          <div>
            <h3>{role}</h3>
            <p className={styles.company}>{company}</p>
          </div>
          <p className={styles.detail}>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <Stage>
      <div className={styles.header}>
        <SiteHeader />
      </div>
      <main>
        <section className={styles.opening} data-scene="crowd" data-crowd>
          <h1>I build products that hold up when everyone clicks at once.</h1>
          <p data-clear>Full-stack engineer in Jeddah. Web, mobile and the cloud they run on.</p>
          <div className={styles.actions}>
            <button type="button" data-rush>
              Everyone, click here
            </button>
            <Link href="/work" data-clear>
              See the work
            </Link>
            <a href={CV} data-clear>Read my CV</a>
          </div>
          <p className={styles.hint} data-clear>
            Scroll to play with each project
          </p>
          <div className={styles.crowd} data-art />
        </section>

        <div id="work">
          <Project slug="smartcart" scene="checkout" controls={<Checkout />} />
          <Project slug="drinkchime" scene="water" art={<Water />} />
          <Project slug="makhzan" scene="storeroom" controls={<Storeroom />} />
          <Project slug="wordle-bot" scene="guesses" controls={<Guesses />} />
        </div>

        <div className={styles.paper} data-scene="paper">
          <section id="smaller" aria-labelledby="more-title">
            <h2 id="more-title">Smaller projects</h2>
            <ul className={styles.small}>
              {moreProjects.map(({ name, text, stack: tools, href }) => (
                <li key={name}>
                  <h3>{href ? <a href={href}>{name}</a> : name}</h3>
                  <div>
                    <p>{text}</p>
                    <p className={styles.tools}>{tools}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="experience-title">
            <h2 id="experience-title">Experience</h2>
            <History items={experience} />
          </section>

          <section aria-labelledby="education-title">
            <h2 id="education-title">Education</h2>
            <History items={education} />
          </section>

          <section id="about" aria-labelledby="about-title">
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
        </div>
      </main>
      <Contact crowd />
    </Stage>
  );
}
