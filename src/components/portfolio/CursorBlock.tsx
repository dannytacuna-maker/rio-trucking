"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import styles from "./portfolioFx.module.css";

type CursorBlockProps = {
  children: ReactNode;
  className?: string;
  tone?: "padded" | "compact" | "cta";
};

export function CursorBlock({
  children,
  className = "",
  tone = "padded",
}: CursorBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  const onMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (reduced.current) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--mx", x.toFixed(3));
    node.style.setProperty("--my", y.toFixed(3));
    node.style.setProperty("--px", `${((x + 0.5) * 100).toFixed(1)}%`);
    node.style.setProperty("--py", `${((y + 0.5) * 100).toFixed(1)}%`);
  }, []);

  const onLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--mx", "0");
    node.style.setProperty("--my", "0");
    node.style.setProperty("--px", "50%");
    node.style.setProperty("--py", "50%");
  }, []);

  const toneClass =
    tone === "cta"
      ? styles.cursorCta
      : tone === "compact"
        ? styles.cursorCompact
        : styles.cursorPadded;

  return (
    <div
      ref={ref}
      className={`${styles.cursorBlock} ${toneClass} ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className={styles.cursorInner}>{children}</div>
    </div>
  );
}

type ScrollRevealImageProps = {
  children: ReactNode;
  mode?: "stage" | "inline";
  className?: string;
};

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function clipForProgress(progress: number, mode: "stage" | "inline") {
  const p = easeOutCubic(Math.min(1, Math.max(0, progress)));
  if (mode === "inline") {
    const radius = 10 + p * 95;
    if (p >= 0.94) return "inset(0 round 8px)";
    return `circle(${radius}% at 50% 50%)`;
  }
  const radius = 12 + p * 105;
  if (p >= 0.94) return "inset(0 round 28px)";
  return `circle(${radius}% at 50% 50%)`;
}

export function ScrollRevealImage({
  children,
  mode = "stage",
  className = "",
}: ScrollRevealImageProps) {
  const frameRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      frame.style.clipPath = "none";
      frame.dataset.open = "true";
      return;
    }

    const scroller =
      frame.closest<HTMLElement>("[data-portfolio-scroll]") ?? null;

    const update = () => {
      const rect = frame.getBoundingClientRect();
      const viewH = scroller?.clientHeight ?? window.innerHeight;

      // Stretch the open range by 3× so full reveal lands later.
      const start = mode === "stage" ? viewH * 0.88 : viewH * 0.96;
      const end = mode === "stage" ? viewH * 0.12 : viewH * 0.48;
      const progress = (start - rect.top) / ((start - end) * 3);
      const clipped = Math.min(1, Math.max(0, progress));

      frame.style.clipPath = clipForProgress(clipped, mode);
      frame.dataset.open = clipped > 0.9 ? "true" : "false";
    };

    update();
    const target: HTMLElement | Window = scroller ?? window;
    target.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      target.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [mode]);

  const frameClass =
    mode === "inline" ? styles.revealInline : styles.revealFrame;

  return (
    <figure
      ref={frameRef as RefObject<HTMLElement>}
      className={`${frameClass} ${className}`}
      style={{ clipPath: "circle(14% at 50% 50%)" } as CSSProperties}
    >
      {children}
    </figure>
  );
}

/** Firmus servicios-card entrance: rise + scale with staggered delay. */
export function PhotoPop({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.classList.add(styles.photoPopIn);
      node.classList.remove(styles.photoPopOut);
      return;
    }

    node.style.transitionDelay = `${delayMs}ms`;
    const scroller = node.closest("[data-portfolio-scroll]");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add(styles.photoPopIn);
          node.classList.remove(styles.photoPopOut);
        } else {
          node.classList.add(styles.photoPopOut);
          node.classList.remove(styles.photoPopIn);
        }
      },
      {
        root: scroller instanceof Element ? scroller : null,
        threshold: 0.18,
        rootMargin: "0px 0px -6% 0px",
      },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delayMs]);

  return (
    <div
      ref={ref}
      className={`${styles.photoPop} ${styles.photoPopOut} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
