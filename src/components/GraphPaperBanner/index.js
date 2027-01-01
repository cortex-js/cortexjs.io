import { useEffect, useRef, useState } from "react";
import { useLocation } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { chooseVariant, variants } from "./variants";
import { InteractivePreview, plotDocument } from "./interactive";
import { graphPaperUrl } from "@site/src/shared/graphPaper.mjs";
import styles from "./styles.module.css";

function Preview({ poster, film, slug }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!window.IntersectionObserver || navigator.connection?.saveData) return;

    let visible = false;
    function updatePlayback() {
      if (!motion.matches) {
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load(); // Restore the poster if the preference changes mid-film.
        }
      } else if (
        visible && !document.hidden && !video.ended && video.currentTime < 5
      ) {
        // Longer showcase clips also stop within five seconds.
        if (!video.hasAttribute("src")) video.src = film + "#t=0,5";
        video.play().catch(() => {}); // The poster also works with autoplay disabled.
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      updatePlayback();
    }, { threshold: 0.5 });
    observer.observe(video);
    motion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      video.pause();
    };
  }, [film]);

  const square = slug === "sunflower";
  return (
    <video
      ref={videoRef}
      className={square ? styles.film : styles.landscape}
      poster={poster}
      width={square ? 400 : 600}
      height="400"
      preload="none"
      muted
      playsInline
      aria-hidden="true"
    />
  );
}

const endpoint = "https://graph-paper-api.still-meadow-cd52.workers.dev/api/showcase/banner";

function useBannerStats(id, track) {
  const banner = useRef(null);
  const sent = useRef(new Set());

  function count(event) {
    if (!track || sent.current.has(event)) return;
    sent.current.add(event);
    // A plain text POST avoids a preflight during outbound navigation.
    void fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      referrerPolicy: "origin",
      keepalive: true,
      body: JSON.stringify({ variant: id, event }),
    }).catch(() => {});
  }

  useEffect(() => {
    if (!track || !window.IntersectionObserver) return;
    let visible = false;
    function check() {
      if (visible && !document.hidden) {
        count("view");
        observer.disconnect();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      check();
    }, { threshold: 0.5 });
    observer.observe(banner.current);
    document.addEventListener("visibilitychange", check);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", check);
    };
  }, [id, track]);

  function activate() {
    count("view");
    count("click");
  }
  return {
    ref: banner,
    onInteract: () => {
      count("view");
      count("interact");
    },
    onClick: activate,
    onAuxClick: (event) => { if (event.button === 1) activate(); },
  };
}

export default function GraphPaperBanner({ className, experiment = false }) {
  const { siteConfig } = useDocusaurusContext();
  const { pathname } = useLocation();
  // Keep the server markup and first client render identical.
  const [choice, setChoice] = useState(null);
  useEffect(() => {
    if (experiment) setChoice(chooseVariant());
  }, [experiment]);
  const variant = choice?.variant ?? variants[0];
  const { ref, onInteract, ...clicks } = useBannerStats(variant.id, choice?.track);
  const [input, setInput] = useState(null);
  const { demo } = variant;
  const value = input ?? demo?.initial;
  const campaign = new URLSearchParams({
    utm_source: new URL(siteConfig.url).hostname,
    utm_medium: "referral",
    utm_campaign: experiment ? "landing-banner" : "sunflower",
    utm_content: experiment ? variant.id : pathname.replace(/^\/|\/$/g, "") || "home",
  });

  const href = demo
    ? graphPaperUrl({ ...plotDocument(demo, value), title: variant.title }, campaign)
    : `https://graph-paper.io/showcase/en/${variant.slug}?${campaign}`;
  return (
    <div
      ref={ref}
      className={className ? `${styles.banner} ${className}` : styles.banner}
    >
      <span className={styles.panel}>
        <span className={styles.brand}>
          <img src="/img/logo.svg" alt="" width="26" height="26" />
          Graph Paper
        </span>
        <strong className={styles.title}>{variant.title}</strong>
        <span className={styles.detail}>{variant.detail}</span>
        <a className={styles.action} href={href} {...clicks}
          aria-label={`${variant.title} — ${demo ? "Continue in Graph Paper" : variant.action}`}>
          {demo ? "Continue in Graph Paper" : variant.action} <span aria-hidden="true">→</span>
        </a>
        {demo ? (
          <InteractivePreview demo={demo} value={value} onChange={(next) => {
            setInput(next);
            onInteract();
          }} />
        ) : <Preview key={variant.slug} {...variant} />}
      </span>
      {experiment && (
        <nav className={styles.discover} aria-label="More from Graph Paper">
          <a href={`https://graph-paper.io/weekly/?from=${campaign.get("utm_source")}`}>Graph of the week</a>
          <a href={`https://graph-paper.io/calculators/en/?from=${campaign.get("utm_source")}`}>Graphing calculators</a>
        </nav>
      )}
    </div>
  );
}
