import Image from "next/image";
import { projects, type ProjectSlug } from "@/lib/content";
import styles from "./Shots.module.css";

export function Shots({ slug, eager = false }: { slug: ProjectSlug; eager?: boolean }) {
  const { images, panel, phones } = projects[slug];
  return (
    <div className={phones ? styles.phones : styles.panel} style={{ background: panel }}>
      {images.map(({ src, alt }) => (
        <Image
          key={alt}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          sizes={phones ? "(max-width: 60rem) 28vw, 18rem" : "(max-width: 60rem) 90vw, 60rem"}
        />
      ))}
    </div>
  );
}
