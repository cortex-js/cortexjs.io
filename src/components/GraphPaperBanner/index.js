import { useEffect, useRef } from "react";
import { useLocation } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import poster from "./media/sunflower.webp";
import film from "./media/sunflower.mp4";
import styles from "./styles.module.css";

// The opening four seconds of Graph Paper’s landscape launch film, cropped to
// the sunflower and its changing seed angle, with the audio track removed.
function SunflowerFilm() {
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
      } else if (visible && !document.hidden && !video.ended) {
        if (!video.hasAttribute("src")) video.src = film;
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
  }, []);

  return (
    <video ref={videoRef} className={styles.film} poster={poster}
      width="400" height="400" preload="none" muted playsInline
      aria-hidden="true" />
  );
}

export default function GraphPaperBanner({ className }) {
  const { siteConfig } = useDocusaurusContext();
  const { pathname } = useLocation();
  const campaign = new URLSearchParams({
    utm_source: new URL(siteConfig.url).hostname,
    utm_medium: "referral",
    utm_campaign: "sunflower",
    utm_content: pathname.replace(/^\/|\/$/g, "") || "home",
  });

  return (
    <a
      className={className ? `${styles.banner} ${className}` : styles.banner}
      href={`https://graph-paper.io/showcase/en/sunflower?${campaign}`}
    >
      <span className={styles.panel}>
        <span className={styles.brand}>
          <img src="/img/logo.svg" alt="" width="26" height="26" />
          Graph Paper
        </span>
        <strong className={styles.title}>Why do sunflowers spiral?</strong>
        <span className={styles.detail}>
          Change the angle between seeds and watch the pattern shift.
        </span>
        <span className={styles.action}>
          Explore the graph <span aria-hidden="true">→</span>
        </span>
        <SunflowerFilm />
      </span>
    </a>
  );
}
