import Link from "next/link";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import styles from "./H10-FinalCTA.module.css";

export function H10FinalCTA() {
  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="closing-heading"
    >
      <div className={styles.frame}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span>READY WHEN YOU ARE</span>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <h2 id="closing-heading" className={styles.headline}>
            <span>Let&apos;s turn</span>
            <span>what&apos;s next</span>
            <span>into something</span>
            <span className={styles.accent}>real.</span>
          </h2>

          <p className={styles.description}>
            Have a project, partnership, or idea worth exploring?{" "}
            <br />
            Let&apos;s start the conversation.
          </p>

          <Link
            className={styles.cta}
            href="/contact"
            aria-label="Start a project with AFAQO"
          >
            <span>START A PROJECT</span>
            <span aria-hidden="true" className={styles.ctaArrow}>
              ↗
            </span>
          </Link>
        </div>

        <div className={styles.exhibitArea}>
          <div className={styles.exhibit}>
            <ResponsiveImage
              src="/images/projects/taf35-robot/taf35-view-01.webp"
              alt="TAF35 robot model from the interactive training simulation"
              fill
              sizes="(max-width: 767px) 120vw, 1040px"
              className={styles.exhibitImage}
            />

            <div className={styles.exhibitLabel}>
              INTERACTIVE 3D / TAF35 TRAINING SIMULATION
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
