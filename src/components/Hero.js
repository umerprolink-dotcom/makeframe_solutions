import React, { useLayoutEffect, useRef } from "react";
import { HiArrowRight } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa6";
import { LogoMark } from "./Logo";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import { hero } from "../data/content";
import "./Hero.css";

export default function Hero() {
  const sectionRef = useRef(null);
  const blobARef = useRef(null);
  const blobBRef = useRef(null);
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, x: -40, duration: 0.7 })
        .from(".hero-heading", { opacity: 0, y: 30, duration: 0.9 }, "-=0.35")
        .from(".hero-copy", { opacity: 0, y: 24, duration: 0.7 }, "-=0.5")
        .from(".hero-ctas > *", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, "-=0.4")
        .from(".hero-visual", { opacity: 0, x: 140, rotate: 8, scale: 0.85, duration: 1.1 }, "-=1.1")
        .from(
          ".hero-badge",
          { opacity: 0, x: 60, y: -20, duration: 0.7, stagger: { each: 0.15, from: "random" } },
          "-=0.6"
        )
        .from(".hero-scroll-cue", { opacity: 0, duration: 0.6 }, "-=0.2");

      if (!prefersReducedMotion) {
        gsap.to(".hero-badge", {
          y: "-=12",
          duration: 2.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          stagger: { each: 0.4, from: "random" },
        });

        const exitTl = gsap.timeline({
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        exitTl
          .to(".hero-content", { yPercent: -35, x: -60, opacity: 0.15, ease: "none" }, 0)
          .to(".hero-visual", { yPercent: 18, x: 60, scale: 0.8, ease: "none" }, 0)
          .to(blobARef.current, { yPercent: 55, xPercent: 20, rotate: 35, ease: "none" }, 0)
          .to(blobBRef.current, { yPercent: -35, xPercent: -22, rotate: -25, ease: "none" }, 0)
          .to(gridRef.current, { yPercent: 22, ease: "none" }, 0)
          .to(".hero-visual-inner", { yPercent: -16, ease: "none" }, 0)
          .to(".hero-scroll-cue", { opacity: 0, ease: "none" }, 0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="hero" ref={sectionRef}>
      <div className="hero-bg">
        <div className="hero-grid" ref={gridRef} />
        <div className="hero-blob hero-blob-a" ref={blobARef} />
        <div className="hero-blob hero-blob-b" ref={blobBRef} />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">{hero.eyebrow}</span>
          <h1 className="hero-heading">
            AI-built <span className="gradient-text">trading tools</span> for traders who don't
            have time to build them
          </h1>
          <p className="hero-copy">{hero.subhead}</p>
          <div className="hero-ctas">
            <a href={hero.ctaPrimary.href} className="btn btn-primary">
              {hero.ctaPrimary.label} <HiArrowRight />
            </a>
            <a
              href={hero.ctaSecondary.href}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> {hero.ctaSecondary.label}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-inner">
            <div className="hero-mark-glow">
              <LogoMark size={180} glow />
            </div>
            {hero.badges.map((badge, i) => (
              <div key={badge} className={`hero-badge hero-badge-${i}`}>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-scroll-cue">
        <span />
        <p>Scroll</p>
      </div>
    </section>
  );
}
