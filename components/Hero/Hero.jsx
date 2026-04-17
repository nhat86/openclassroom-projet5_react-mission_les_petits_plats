"use client";
import styles from "./Hero.module.css";
import Link from "next/link";

export default function Hero({ query, setQuery }) {

  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <Link href="/">
        <div className={styles.logo}>LES PETITS PLATS ®</div>
      </Link>
      <div className={styles.hero_content}>
        <h1>
          DÉCOUVREZ NOS RECETTES <br />
          DU QUOTIDIEN, SIMPLES ET DÉLICIEUSES
        </h1>
        <div className={styles.search}>
          <input
            type="text"
            placeholder="Rechercher une recette, un ingrédient..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button aria-label="Rechercher">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}