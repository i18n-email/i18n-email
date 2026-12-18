import { ArrowUpRight, Github, Globe, PenLine } from "lucide-react";
import styles from "@/styles/author.module.css";

export function Author() {
  return (
    <section className={styles.author} aria-labelledby="author-name">
      <img
        className={styles.portrait}
        src="/dan.png"
        width="512"
        height="512"
        loading="lazy"
        alt="Dan Zabrotski"
      />
      <div>
        <p className={styles.eyebrow}>
          <PenLine size={15} />
          About the author
        </p>
        <h2 id="author-name">Dan Zabrotski</h2>
        <p className={styles.bio}>
          Dan created and maintains i18n-email. He also founded Speekl, a
          language learning platform that connects students with tutors and uses
          AI to assess their starting level.
        </p>
        <ul className={styles.links}>
          <li>
            <a href="https://danzabrotski.com">
              <Globe size={16} />
              Website
              <ArrowUpRight size={13} />
            </a>
          </li>
          <li>
            <a href="https://github.com/danzabrotski">
              <Github size={16} />
              GitHub
              <ArrowUpRight size={13} />
            </a>
          </li>
          <li>
            <a href="https://x.com/dantechceo">
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M2 2h4l10 14h-4ZM2 16l6-7m2-2 6-6" />
              </svg>
              X<ArrowUpRight size={13} />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
