import Image from "next/image";
import { projects, type ProjectSlug } from "@/lib/content";
import styles from "./Shots.module.css";

export function Shots({ slug, eager = false }: { slug: ProjectSlug; eager?: boolean }) {
  const { images, phones } = projects[slug];
  return (
    <div className={phones ? styles.phones : styles.screen}>
      {images.map(({ src, alt }) => (
        <Image
          key={alt}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          sizes={phones ? "(max-width: 60rem) 30vw, 24rem" : "(max-width: 60rem) 92vw, 80rem"}
        />
      ))}
    </div>
  );
}
