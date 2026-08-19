import Image from "next/image";
import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import styles from "../brand.module.css";

export const metadata: Metadata = {
  title: "Rio Transportation & Logistics",
  description:
    "An integrated services ecosystem for owner-operators and small mid-size carriers. Dispatching available now. Yards, factoring, fuel, and smart tech coming soon.",
};

const reasons = [
  {
    title: "An ecosystem, not a single service",
    copy: "Dispatching today; yards, maintenance, capital, technology, and training on the way.",
  },
  {
    title: "Built for small and mid-size carriers",
    copy: "The backbone of the industry the market tends to overlook.",
  },
  {
    title: "Enterprise scale for those without it",
    copy: "Big-carrier negotiating power and infrastructure, made accessible to the owner-operator.",
  },
  {
    title: "Integrated by design",
    copy: "Each new pillar reinforces the others — better cost and predictability.",
  },
];

export default function LogisticsPage() {
  return (
    <main className={`${styles.page} ${styles.logistics}`}>
      <SiteNav />
      <section className={styles.hero}>
        <div className={styles.heroMedia} aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=80"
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
            src="/logos/rio-tl.jpeg"
            alt="Rio Transportation & Logistics"
            width={420}
            height={180}
            className={`${styles.logo} ${styles.logoTl}`}
            priority
          />
          <p className={styles.eyebrow}>Rio Transportation & Logistics</p>
          <h1 className={styles.headline}>Carrier infrastructure and dispatch support.</h1>
          <p className={styles.support}>
            Services for owner-operators and small to mid-size carriers —
            dispatching available now, with additional capabilities launching soon.
          </p>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href="mailto:contact@riotl.com">
              Contact dispatch
            </a>
            <a className={styles.ctaGhost} href="tel:+15615991394">
              (561) 599-1394
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeadline}>Built for the carriers the market overlooks</h2>
        <p className={styles.sectionCopy}>
          The U.S. trucking market runs on thousands of owner-operators and micro,
          small, and mid-size carriers — yet almost all support infrastructure is
          built for the big players. Rio Transportation & Logistics closes that
          gap with an integrated services ecosystem.
        </p>
      </section>

      <section className={styles.section}>
        <p className={styles.liveBadge}>Available now</p>
        <h2 className={styles.sectionHeadline}>Dispatching</h2>
        <p className={styles.sectionCopy}>
          Rio takes on what eats up a driver’s time: sourcing and negotiating
          loads with brokers, managing paperwork, routing, and end-to-end
          operational support. The owner-operator focuses on driving and earning
          — Rio handles the rest.
        </p>
        <div className={styles.ctaRow}>
          <a className={styles.cta} href="mailto:contact@riotl.com">
            Talk to dispatch
          </a>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.soonBadge}>Coming soon — the full ecosystem</p>
        <h2 className={styles.sectionHeadline}>Three pillars in development</h2>
        <p className={styles.sectionCopy}>
          Dispatching is the start. All services below are in development and
          launching soon.
        </p>
        <div className={styles.pillars}>
          <div className={styles.pillar}>
            <span className={styles.pillarLabel}>Operational</span>
            <h3>Yards, repair, cargo</h3>
            <ul>
              <li>Truck and trailer yards with maintenance and wash centers</li>
              <li>Mobile repair for emergency roadside service</li>
              <li>Warehousing, transloading, and cargo handling</li>
              <li>Import/export with customs and freight-forwarder services</li>
              <li>Commercial-vehicle driving schools</li>
            </ul>
          </div>
          <div className={styles.pillar}>
            <span className={styles.pillarLabel}>Financial</span>
            <h3>Capital that keeps wheels turning</h3>
            <ul>
              <li>Factoring — receivables advances for drivers and small carriers</li>
              <li>Fuel cards with expense control and loyalty benefits</li>
            </ul>
          </div>
          <div className={styles.pillar}>
            <span className={styles.pillarLabel}>Technology</span>
            <h3>Smart services</h3>
            <ul>
              <li>AI-powered load brokerage</li>
              <li>TMS with route optimization and ops management</li>
              <li>Smart dashcams with behavioral analysis and telemetry</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeadline}>Why Rio Transportation & Logistics</h2>
        <div className={styles.whyGrid}>
          {reasons.map((item) => (
            <div key={item.title} className={styles.whyItem}>
              <strong>{item.title}</strong>
              {item.copy}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className={styles.finalInner}>
          <h2>Request dispatch support</h2>
          <p>Contact Rio Transportation & Logistics to get started.</p>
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
        <span>Rio Transportation & Logistics</span>
        <span>Based in Florida</span>
      </footer>
    </main>
  );
}
