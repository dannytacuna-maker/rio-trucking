"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  brandPortfolios,
  type BrandId,
  type PortfolioBlock,
} from "@/data/brands";
import {
  CursorBlock,
  PhotoPop,
  ScrollRevealImage,
} from "@/components/portfolio/CursorBlock";
import styles from "./HomeExperience.module.css";

type HoverSide = BrandId | null;

function PortfolioBlocks({
  blocks,
  brand,
}: {
  blocks: PortfolioBlock[];
  brand: BrandId;
}) {
  return (
    <div className={styles.blocks}>
      {blocks.map((block) => {
        if (block.type === "about") {
          return (
            <section key={block.title} className={styles.block}>
              <CursorBlock className={styles.aboutCursor}>
                <div className={styles.aboutLayout}>
                  <div className={styles.aboutCopy}>
                    <p className={styles.blockEyebrow}>Overview</p>
                    <h3 className={styles.blockTitle}>{block.title}</h3>
                    {block.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 40)}
                        className={styles.blockCopy}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {block.image ? (
                    <figure className={styles.aboutMedia}>
                      <Image
                        src={block.image.src}
                        alt={block.image.alt}
                        width={1200}
                        height={1500}
                        quality={90}
                        className={styles.portfolioPhoto}
                        sizes="(max-width: 860px) 100vw, 42vw"
                      />
                    </figure>
                  ) : null}
                </div>
              </CursorBlock>
            </section>
          );
        }

        if (block.type === "list") {
          return (
            <section key={block.title} className={styles.block}>
              <p className={styles.blockEyebrow}>
                {brand === "logistics" && block.title.startsWith("Available")
                  ? "Live now"
                  : "Capabilities"}
              </p>
              <h3 className={styles.blockTitle}>{block.title}</h3>
              {block.intro ? (
                <p className={styles.blockCopy}>{block.intro}</p>
              ) : null}
              {block.image ? (
                <ScrollRevealImage mode="stage">
                  <Image
                    src={block.image.src}
                    alt={block.image.alt}
                    width={2000}
                    height={1200}
                    quality={92}
                    className={styles.portfolioPhoto}
                    sizes="100vw"
                    priority={false}
                  />
                </ScrollRevealImage>
              ) : null}
              {block.items.length > 0 ? (
                <ul className={styles.capabilityList}>
                  {block.items.map((item, index) => (
                    <li key={item.label}>
                      <CursorBlock tone="padded" className={styles.capabilityCursor}>
                        <div className={styles.capabilityItem}>
                          {item.image ? (
                            <figure className={styles.capabilityMedia}>
                              <Image
                                src={item.image.src}
                                alt={item.image.alt}
                                width={900}
                                height={700}
                                quality={90}
                                className={styles.portfolioPhoto}
                                sizes="(max-width: 600px) 100vw, (max-width: 860px) 50vw, 33vw"
                              />
                            </figure>
                          ) : (
                            <span className={styles.capabilityIndex}>
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          )}
                          <div className={styles.capabilityCopy}>
                            <span className={styles.capabilityIndexInline}>
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <h4>{item.label}</h4>
                            <p>{item.copy}</p>
                          </div>
                        </div>
                      </CursorBlock>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        }

        if (block.type === "pillars") {
          return (
            <section key={block.title} className={styles.block}>
              <p className={styles.blockEyebrow}>Roadmap</p>
              <h3 className={styles.blockTitle}>{block.title}</h3>
              {block.intro ? (
                <p className={styles.blockCopy}>{block.intro}</p>
              ) : null}
              <div className={styles.pillarGrid}>
                {block.pillars.map((pillar, index) => (
                  <PhotoPop key={pillar.title} delayMs={index * 90}>
                    <article className={styles.pillarCard}>
                      {pillar.image ? (
                        <figure className={styles.pillarMedia}>
                          <Image
                            src={pillar.image.src}
                            alt={pillar.image.alt}
                            width={1000}
                            height={700}
                            quality={90}
                            className={styles.portfolioPhoto}
                            sizes="(max-width: 860px) 100vw, 33vw"
                          />
                        </figure>
                      ) : null}
                      {pillar.status ? (
                        <span className={styles.badgeSoon}>{pillar.status}</span>
                      ) : null}
                      <h4>{pillar.title}</h4>
                      <ul>
                        {pillar.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>
                  </PhotoPop>
                ))}
              </div>
            </section>
          );
        }

        if (block.type === "why") {
          return (
            <section key={block.title} className={styles.block}>
              <p className={styles.blockEyebrow}>Differentiators</p>
              <h3 className={styles.blockTitle}>{block.title}</h3>
              {block.image ? (
                <ScrollRevealImage mode="stage">
                  <Image
                    src={block.image.src}
                    alt={block.image.alt}
                    width={2000}
                    height={1200}
                    quality={92}
                    className={styles.portfolioPhoto}
                    sizes="100vw"
                  />
                </ScrollRevealImage>
              ) : null}
              <div className={styles.whyGrid}>
                {block.items.map((item) => (
                  <article key={item.title} className={styles.whyCard}>
                    <h4>{item.title}</h4>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        }

        return (
          <section key={block.title} className={styles.block}>
            <CursorBlock tone="cta" className={styles.ctaCursor}>
              <h3 className={styles.ctaTitle}>{block.title}</h3>
              <p className={styles.ctaCopy}>{block.copy}</p>
              <div className={styles.portfolioContact}>
                <a href="mailto:contact@riotl.com">contact@riotl.com</a>
                <a href="tel:+15615991394">(561) 599-1394</a>
              </div>
            </CursorBlock>
          </section>
        );
      })}
    </div>
  );
}

export function HomeExperience() {
  const [hover, setHover] = useState<HoverSide>(null);
  const [open, setOpen] = useState<BrandId | null>(null);
  const truckVideoRef = useRef<HTMLVideoElement>(null);
  const logisticsVideoRef = useRef<HTMLVideoElement>(null);
  const portfolioRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const node = portfolioRef.current;
    if (!node) return;
    node.scrollTop = 0;
  }, [open]);

  useEffect(() => {
    const videos = [truckVideoRef.current, logisticsVideoRef.current];
    for (const video of videos) {
      if (!video) continue;
      if (open) {
        video.pause();
        continue;
      }
      const play = video.play();
      if (play) play.catch(() => undefined);
    }
  }, [open]);

  const portfolio = open ? brandPortfolios[open] : null;

  return (
    <div className={`${styles.page} ${open ? styles.isOpen : ""}`}>
      <div className={styles.stage}>
        <section
          className={`${styles.dual} ${hover === "truck" ? styles.truckActive : ""} ${hover === "logistics" ? styles.logisticsActive : ""}`}
          aria-label="Rio brands"
          aria-hidden={Boolean(open)}
        >
          <button
            type="button"
            className={`${styles.panel} ${styles.truck}`}
            onMouseEnter={() => setHover("truck")}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover("truck")}
            onBlur={() => setHover(null)}
            onClick={() => setOpen("truck")}
          >
            <span className={styles.srOnly}>Open Rio Truck services</span>
            <div className={styles.media} aria-hidden="true">
              <video
                ref={truckVideoRef}
                className={styles.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src="/media/rio-truck-hero.mp4" type="video/mp4" />
              </video>
              <div className={styles.truckOverlay} />
            </div>
            <div className={styles.panelLink}>
              <div className={styles.heroStack}>
                <div className={`${styles.logoStage} ${styles.logoStageTruck}`}>
                  <Image
                    src="/logos/rio-truck.png"
                    alt="Rio Truck Logistics Solutions"
                    width={640}
                    height={480}
                    className={styles.logoTruck}
                    priority
                  />
                </div>
                <h2 className={styles.panelTitle}>
                  From standard freight to permit-only loads.
                  <span className={styles.panelTitleAccent}>
                    {" "}
                    We move it. On time. Every time.
                  </span>
                </h2>
              </div>
              <span className={`${styles.cta} ${styles.ctaTruck}`}>
                View services <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>

          <div className={styles.divider} aria-hidden="true" />

          <button
            type="button"
            className={`${styles.panel} ${styles.logistics}`}
            onMouseEnter={() => setHover("logistics")}
            onMouseLeave={() => setHover(null)}
            onFocus={() => setHover("logistics")}
            onBlur={() => setHover(null)}
            onClick={() => setOpen("logistics")}
          >
            <span className={styles.srOnly}>
              Open Rio Transportation & Logistics services
            </span>
            <div className={styles.media} aria-hidden="true">
              <video
                ref={logisticsVideoRef}
                className={styles.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src="/media/rio-logistics-hero.mp4" type="video/mp4" />
              </video>
              <div className={styles.logisticsOverlay} />
            </div>
            <div className={styles.panelLink}>
              <div className={styles.heroStack}>
                <div className={`${styles.logoStage} ${styles.logoStageTl}`}>
                  <Image
                    src="/logos/rio-tl.png"
                    alt="Rio Transportation & Logistics"
                    width={286}
                    height={142}
                    className={styles.logoTl}
                    priority
                  />
                </div>
                <h2 className={styles.panelTitle}>
                  The entire trucking ecosystem, in one place.
                </h2>
              </div>
              <span className={`${styles.cta} ${styles.ctaGold}`}>
                View services <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>

          <a
            href="#contact"
            className={styles.scrollCue}
            aria-label="Scroll to contact"
            onClick={(event) => event.stopPropagation()}
          >
            <span className={styles.scrollCueLabel}>Contact</span>
            <span className={styles.scrollCueIcon} aria-hidden="true">
              ↓
            </span>
          </a>
        </section>

        <section
          id="portfolio"
          ref={portfolioRef}
          data-portfolio-scroll
          className={`${styles.portfolio} ${open === "truck" ? styles.portfolioTruck : ""} ${open === "logistics" ? styles.portfolioLogistics : ""}`}
          aria-hidden={!open}
          aria-label={portfolio ? `${portfolio.name} services` : "Services"}
        >
          {portfolio && (
            <>
              <header className={styles.portfolioTop}>
                <div className={styles.portfolioTopInner}>
                  <button
                    type="button"
                    className={styles.backBtn}
                    onClick={() => setOpen(null)}
                  >
                    ← Brands
                  </button>
                  <div className={styles.switcher}>
                    <button
                      type="button"
                      className={open === "truck" ? styles.switchActive : ""}
                      onClick={() => setOpen("truck")}
                    >
                      Rio Truck
                    </button>
                    <button
                      type="button"
                      className={
                        open === "logistics" ? styles.switchActive : ""
                      }
                      onClick={() => setOpen("logistics")}
                    >
                      Transportation & Logistics
                    </button>
                  </div>
                  <div className={styles.portfolioTopContact}>
                    <a href="mailto:contact@riotl.com">contact@riotl.com</a>
                    <a href="tel:+15615991394">(561) 599-1394</a>
                  </div>
                </div>
              </header>

              <div className={styles.portfolioInner}>
                <div className={styles.portfolioHero}>
                  <div
                    className={`${styles.portfolioLogo} ${open === "truck" ? styles.portfolioLogoTruck : styles.portfolioLogoTl}`}
                  >
                    <Image
                      src={portfolio.logo}
                      alt={portfolio.logoAlt}
                      width={420}
                      height={280}
                      className={styles.portfolioLogoImg}
                    />
                  </div>
                  <div className={styles.portfolioIntro}>
                    <p className={styles.portfolioEyebrow}>Services portfolio</p>
                    <h2 className={styles.portfolioTitle}>{portfolio.name}</h2>
                    <p className={styles.portfolioSummary}>
                      {portfolio.heroTitle}
                    </p>
                    <div className={styles.portfolioMeta}>
                      {portfolio.meta.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <PortfolioBlocks blocks={portfolio.blocks} brand={open!} />
              </div>
            </>
          )}
        </section>
      </div>

      <section
        id="contact"
        className={styles.contact}
        aria-label="Contact"
        aria-hidden={Boolean(open)}
      >
        <div className={styles.contactInner}>
          <div className={styles.contactIntro}>
            <p className={styles.contactLabel}>Contact</p>
            <div className={styles.contactLinks}>
              <a href="mailto:contact@riotl.com">contact@riotl.com</a>
              <a href="tel:+15615991394">(561) 599-1394</a>
            </div>
          </div>

          <div className={styles.brandRow}>
            <button
              type="button"
              className={styles.brandCell}
              onClick={() => setOpen("truck")}
            >
              <div className={styles.cellLogoTruck}>
                <Image
                  src="/logos/rio-truck.png"
                  alt=""
                  width={220}
                  height={160}
                  className={styles.contactLogoTruck}
                />
              </div>
              <div className={styles.cellBody}>
                <h2>Rio Truck</h2>
                <p>US DOT # 3814343 · MC # 1377788</p>
              </div>
            </button>

            <button
              type="button"
              className={styles.brandCell}
              onClick={() => setOpen("logistics")}
            >
              <div className={styles.cellLogoTl}>
                <Image
                  src="/logos/rio-tl.png"
                  alt=""
                  width={220}
                  height={100}
                  className={styles.contactLogoTl}
                />
              </div>
              <div className={styles.cellBody}>
                <h2>Rio Transportation & Logistics</h2>
                <p>Dispatching · Florida</p>
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
