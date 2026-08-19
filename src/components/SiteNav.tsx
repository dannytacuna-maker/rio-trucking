import Link from "next/link";
import styles from "./SiteNav.module.css";

type Props = {
  variant?: "split" | "solid";
};

export function SiteNav({ variant = "solid" }: Props) {
  return (
    <header className={`${styles.nav} ${styles[variant]}`}>
      <Link href="/" className={styles.brand} aria-label="Rio home">
        RIO
      </Link>
      <nav className={styles.links} aria-label="Primary">
        <Link href="/truck">Rio Truck</Link>
        <Link href="/logistics">Transportation & Logistics</Link>
        <a href="tel:+15615991394" className={styles.phone}>
          (561) 599-1394
        </a>
      </nav>
    </header>
  );
}
