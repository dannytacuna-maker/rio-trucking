import Image from "next/image";
import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import styles from "../brand.module.css";

export const metadata: Metadata = {
  title: "Rio Truck",
  description:
    "American OTR trucking for standard freight and special-permit loads. Dry van, flatbed, containers, power only. US DOT #3814343 · MC #1377788.",
};

const equipment = [
  {
    title: "Dry vans",
    copy: "General dry freight, from retail to industrial, with reliable delivery windows.",
  },
  {
    title: "Flatbeds",
    copy: "Open-deck, oversized, and hard-to-secure loads — properly rigged and secured.",
  },
  {
    title: "Containers / drayage",
    copy: "Intermodal container moves connecting port, rail, and final destination.",
  },
  {
    title: "Power only",
    copy: "You provide the trailer. We provide the tractor and driver — pulling capacity on demand.",
  },
  {
    title: "Special-permit loads",
    copy: "Oversized and overweight freight with permits, escorts, routing, and compliance handled.",
  },
];

const reasons = [
  {
    title: "One carrier, many freight types",
    copy: "Fewer vendors. More predictability across everyday and complex moves.",
  },
  {
    title: "Company fleet + owner-operators",
    copy: "Flexible capacity that scales with demand without compromising reliability.",
  },
  {
    title: "Special-freight expertise",
    copy: "Permits, route restrictions, and compliance handled with method.",
  },
  {
    title: "Safety & FMCSA/DOT compliance",
    copy: "Preventive maintenance, qualified drivers, and in-cab telemetry.",
  },
];

export default function TruckPage() {
  return (
    <main className={`${styles.page} ${styles.truck}`}>
      <SiteNav />
      <section className={styles.hero}>
        <div className={styles.heroMedia} aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=80"
            alt=""
            fill
            priority
            className={styles.heroPhoto}
            sizes="100vw"
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroInner}>
          <Image
            src="/logos/rio-truck.png"
            alt="Rio Truck Logistics Solutions"
            width={420}
            height={280}
            className={`${styles.logo} ${styles.logoTruck}`}
            priority
          />
          <p className={styles.eyebrow}>Rio Truck</p>
          <h1 className={styles.headline}>From standard freight to permit-only loads.</h1>
          <p className={styles.support}>
            American OTR capacity across major U.S. routes — dry van, flatbed,
            containers, power only, and special-permit operations.
          </p>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href="mailto:contact@riotl.com">
              Contact Rio Truck
            </a>
            <a className={styles.ctaGhost} href="tel:+15615991394">
              (561) 599-1394
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeadline}>Capacity that scales with demand</h2>
        <p className={styles.sectionCopy}>
          Rio Truck combines a company-owned fleet with owner-operators
          (leased-on trucks). That mix gives shippers flexible capacity across
          freight types — without compromising quality or reliability.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeadline}>What we haul</h2>
        <p className={styles.sectionCopy}>
          Equipment versatility is the core strength. In a single carrier,
          shippers get the modes their freight actually needs.
        </p>
        <ol className={styles.list}>
          {equipment.map((item, index) => (
            <li key={item.title} className={styles.listItem}>
              <span className={styles.listIndex}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeadline}>Why Rio Truck</h2>
        <div className={styles.whyGrid}>
          {reasons.map((item) => (
            <div key={item.title} className={styles.whyItem}>
              <strong>{item.title}</strong>
              {item.copy}
            </div>
          ))}
        </div>
        <div className={styles.credentials}>
          <span>US DOT # 3814343</span>
          <span>MC # 1377788</span>
          <span>Based in Florida</span>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className={styles.finalInner}>
          <h2>Request capacity</h2>
          <p>Contact Rio Truck for standard freight or special-permit moves.</p>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href="mailto:contact@riotl.com">
              contact@riotl.com
            </a>
            <a className={styles.ctaGhost} href="tel:+15615991394">
              (561) 599-1394
            </a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Rio Truck · Logistics Solutions</span>
        <span>US DOT # 3814343 · MC # 1377788</span>
      </footer>
    </main>
  );
}
