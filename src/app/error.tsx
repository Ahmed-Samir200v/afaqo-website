"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./error.module.css";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.page}>
      <Header />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <div className={`page-container ${styles.content}`}>
          <span className={`type-metadata ${styles.eyebrow}`}>PAGE ERROR</span>
          <h1 className="type-heading-1">Something interrupted this page.</h1>
          <p className={`type-body-lg ${styles.body}`}>
            Try loading it again. If the problem continues, email us at{" "}
            <a href="mailto:info@afaqo.tech" className={styles.link}>info@afaqo.tech</a>.
          </p>
          <div className={styles.actions}>
            <button type="button" onClick={() => retry()} className={styles.primary}>Try Again</button>
            <Link href="/" className={styles.secondary}>Return Home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
