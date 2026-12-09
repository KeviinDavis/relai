"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import Dashboard from "@/components/Dashboard";
import BoardScaler from "@/components/BoardHero/BoardScaler";
import styles from "./Hero.module.css";

gsap.registerPlugin(useGSAP);

// `board` swaps the media slot's image/video for the live ops board
// (content/dashboard.js), fit-to-width in the same gutter frame — the hero's
// typography, structure, and entrance reveal are untouched.
export default function Hero({ content = {}, board }) {
  const {
    eyebrow,
    title,
    text,
    actions = [],
    media,
    // Optional dark-hero anatomy — all opt-in.
    meta = [],                 // small label lines under the title
    tag,                       // code tag, e.g. "[ MISSION ]"
    scrollIndicator = false,   // down-arrow scroll cue, aligned to the tag row
    scrollTo = "#content",     // anchor the arrow jumps to
    mediaAspect,               // desktop media ratio override (e.g. "56.25%")
    tone = "light",            // "light" | "dark"
    animate = true,            // play the on-load entrance timeline
  } = content;
  const isDark = tone === "dark";
  // Board mode pulls the CTAs out of the aside onto the title's row, keeping
  // the header short so the board sits closer to the fold.
  const inlineCtas = Boolean(board && actions.length);
  const hasAside = Boolean(text || (!inlineCtas && actions.length));
  const hasMeta = Boolean(meta.length || scrollIndicator);
  const figureStyle = mediaAspect ? { "--hero-media-pb-lg": mediaAspect } : undefined;

  const scope = useRef(null);

  useGSAP(
    () => {
      if (!animate) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const root = scope.current;
      const eyebrowEl = root.querySelector("." + styles.eyebrow);
      const tagEl = root.querySelector("[data-hero-tag]");
      const titleEl = root.querySelector("[data-hero-title]");
      const asideEl = root.querySelector("[data-hero-aside]");
      const ctasEl = root.querySelector("[data-hero-ctas]");
      const metaItems = [...root.querySelectorAll("[data-hero-meta] > *")];
      const mediaEl = root.querySelector("[data-hero-media]");
      const supporting = [...metaItems, asideEl, ctasEl].filter(Boolean);

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      if (eyebrowEl) tl.from(eyebrowEl, { y: 16, opacity: 0, duration: 0.6 }, 0);
      if (tagEl) tl.from(tagEl, { y: 16, opacity: 0, duration: 0.6 }, 0);
      if (titleEl)
        // Slide the title up from behind .titleMask (overflow:hidden). The line
        // rises out of a clean bottom edge — glyphs stay whole and descenders
        // are never sliced. 120% clears the mask bleed at every title size.
        tl.fromTo(
          titleEl,
          { yPercent: 120 },
          { yPercent: 0, duration: 1.1 },
          0.1
        );
      if (supporting.length)
        tl.from(supporting, { y: 20, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.55);
      if (mediaEl)
        tl.fromTo(
          mediaEl,
          { clipPath: "inset(0 0 100% 0)", scale: 1.06 },
          { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.2 },
          0.35
        );
    },
    { scope, dependencies: [animate] }
  );

  return (
    <section ref={scope} className={`${styles.hero} ${isDark ? styles.dark : ""}`}>
      <div
        className={`${styles.header} ${hasAside ? styles.split : ""} ${
          inlineCtas ? styles.inlineCtas : ""
        }`}
      >
        <div className={styles.headingCol}>
          {eyebrow && (
            <Eyebrow className={styles.eyebrow} variant={isDark ? "dark" : "default"}>
              {eyebrow}
            </Eyebrow>
          )}
          {tag && (
            <span className={styles.tag} data-hero-tag>
              {tag}
            </span>
          )}
          <div className={styles.titleMask}>
            <h1 className={styles.title} data-hero-title>{title}</h1>
          </div>

          {hasMeta && (
            <div className={styles.meta} data-hero-meta>
              {meta.length > 0 && (
                <p className={styles.metaLines}>
                  {meta.map((line) => (
                    <span key={line} className={styles.metaLine}>
                      {line}
                    </span>
                  ))}
                </p>
              )}

              {/* Scroll-cue arrow temporarily disabled.
              {scrollIndicator && (
                <div className={styles.metaRow}>
                  <a
                    href={scrollTo}
                    className={styles.scroll}
                    aria-label="Scroll to content"
                  >
                    <svg
                      className={styles.scrollIcon}
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 4v16M5 13l7 7 7-7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </a>
                </div>
              )}
              */}
            </div>
          )}
        </div>

        {hasAside && (
          <div className={styles.aside} data-hero-aside>
            {text && <p className={styles.excerpt}>{text}</p>}
            {!inlineCtas && actions.length > 0 && (
              <div className={styles.ctas}>
                {actions.map((a) => (
                  <Button key={a.label} href={a.href} variant={a.variant || "primary"}>
                    {a.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        )}

        {inlineCtas && (
          <div className={styles.ctasInline} data-hero-ctas>
            {actions.map((a) => (
              <Button key={a.label} href={a.href} variant={a.variant || "primary"}>
                {a.label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {board && (
        <figure className={`${styles.mediaContainer} ${styles.boardMedia}`}>
          <div data-hero-media>
            <BoardScaler className={styles.boardRow} stageClassName={styles.boardStage}>
              <Dashboard content={board} idBase="hero-board" />
            </BoardScaler>
          </div>
        </figure>
      )}

      {!board && media && (
        <figure className={styles.mediaContainer} style={figureStyle}>
          <div className={styles.media} data-hero-media>
            {media.type === "video" ? (
              <video
                className={styles.video}
                src={media.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
            ) : (
              <Image
                src={media.src}
                alt={media.alt || ""}
                fill
                priority
                sizes="100vw"
              />
            )}
          </div>
        </figure>
      )}
    </section>
  );
}
