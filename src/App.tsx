import { useEffect, useRef } from "react";
import ParticleBg from "./components/ParticleBg";
import VerticalMarquee from "./components/VerticalMarquee";
import HeroBadge from "./components/HeroBadge";
import HeroCtas from "./components/HeroCtas";

export default function FusionLanding() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.3;
    const play = () => {
      audio.play().catch(() => {});
      window.removeEventListener("click", play);
      window.removeEventListener("keydown", play);
    };
    window.addEventListener("click", play);
    window.addEventListener("keydown", play);
    return () => {
      window.removeEventListener("click", play);
      window.removeEventListener("keydown", play);
    };
  }, []);

  return (
    <div className="fusion-root">
      <audio ref={audioRef} src="/audio/deep-sea.m4a" loop preload="none" />
      <ParticleBg />

      {/* HERO */}
      <div className="hero-wrapper">
        <div className="hero-marquee">
          <div className="marquee-col">
            <VerticalMarquee speed={40} direction="up" seed={1} />
          </div>
          <div className="marquee-col" style={{ marginTop: -48, height: "calc(100% + 48px)" }}>
            <VerticalMarquee speed={44} direction="down" seed={2} />
          </div>
        </div>

        <div className="hero-content">
          <HeroBadge />

          <div style={{ position: "relative" }}>
            <h1>
              <span className="hero-subheading">Dive into</span>{" "}
              <span className="hero-heading">The Abyss</span>
            </h1>
          </div>

          <p className="hero-sub">
            A game of action and strategy that will take you to the depths of
            the ocean.
          </p>

          <p className="hero-tagline">
            Learn the rules in a few minutes, play for hours.
          </p>
          <HeroCtas />
        </div>
        <a
          className="fab-rulebook"
          href="/pdf/the_abyss_rulebook.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Rulebook"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </a>
        <a
          className="fab-pnp"
          href="/pdf/the_abyss_pnp.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Print &amp; Play (free)
        </a>
        <p className="site-footer">
          Made by{" "}
          <a
            href="https://impossiblelabs.xyz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Impossible Labs
          </a>
        </p>
      </div>
    </div>
  );
}
