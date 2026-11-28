import type { CSSProperties } from "react";

import type { LegalPageContent } from "@/content/legal";

import styles from "./legal-page.module.css";

/** A view-timeline name per section, for the contents' current-section mark. */
const timeline = (id: string) => `--legal-${id}`;

/**
 * The legal pages' layout B (picked by Nithish, 26 November 2026; shared by
 * Privacy and Terms, so a CSS module used by these two pages only).
 *
 * Head (eyebrow, H1, lead, last updated); "The short version" on a `surface`
 * panel, if the page has one; then from 860px a 5fr / 7fr split: the section
 * list held still on the left (sticky under the navigation), the sections on
 * the right, each with a hairline above, text max 62ch. Phones: a folded "On
 * this page" list (native `details`) above the sections.
 *
 * Motion (scroll-driven, inside `prefers-reduced-motion: no-preference`):
 * each section's hairline draws and its heading settles (AM2 / AC family);
 * the contents mark the section being read (`ink`, a 2px `accent` rule),
 * with CSS view timelines and no script (The Ascent's phone bar method).
 * Still version: everything in place, no current-section mark.
 *
 * Server component, no client script.
 */
export function LegalPage({ content }: { content: LegalPageContent }) {
  const { sections } = content;
  const links = sections.map((section) => (
    <li key={section.id}>
      <a href={`#${section.id}`}>{section.title}</a>
    </li>
  ));

  return (
    <main id="main" className={styles.page}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>Legal</p>
        <h1 className={styles.title}>{content.h1}</h1>
        <p className={styles.lead}>{content.lead}</p>
        <p className={styles.updated}>
          Last updated: <time dateTime={content.updated.iso}>{content.updated.text}</time>
        </p>
      </header>

      <div className={styles.body}>
        {content.summary ? (
          <section className={styles.summary} aria-labelledby="short-version">
            <h2 id="short-version" className={styles.summaryTitle}>
              {content.summary.title}
            </h2>
            <ul className={styles.summaryList}>
              {content.summary.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <div
          className={styles.split}
          style={{ timelineScope: sections.map((s) => timeline(s.id)).join(", ") } as CSSProperties}
        >
          <nav className={styles.contents} aria-labelledby="contents-title">
            <p id="contents-title" className={styles.contentsTitle}>
              On this page
            </p>
            <ol className={styles.contentsList}>
              {sections.map((section, i) => {
                const next = sections[i + 1];
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={styles.contentsLink}
                      data-last={next ? undefined : ""}
                      style={
                        {
                          "--on": timeline(section.id),
                          "--off": next ? timeline(next.id) : "none",
                        } as CSSProperties
                      }
                    >
                      {section.title}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className={styles.text}>
            <details className={styles.fold}>
              <summary className={styles.foldSummary}>On this page</summary>
              <nav aria-label="On this page">
                <ol className={styles.foldList}>{links}</ol>
              </nav>
            </details>

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={styles.section}
                aria-labelledby={`${section.id}-title`}
                style={{ viewTimelineName: timeline(section.id) } as CSSProperties}
              >
                <h2 id={`${section.id}-title`} className={styles.sectionTitle}>
                  {section.title}
                </h2>
                <div className={styles.prose}>{section.body}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
