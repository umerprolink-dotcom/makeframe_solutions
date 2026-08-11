import React, { useLayoutEffect, useRef } from "react";
import { HiArrowRight, HiOutlinePlay } from "react-icons/hi";
import { LogoMark } from "./Logo";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import "./Hero.css";

const STAT_CARDS = [
  { label: "Projects Delivered", value: "120+", pos: "card-top" },
  { label: "Client Satisfaction", value: "98%", pos: "card-right" },
  { label: "Avg. Turnaround", value: "4 wks", pos: "card-bottom" },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const blobARef = useRef(null);
  const blobBRef = useRef(null);
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, y: 20, duration: 0.7 })
        .from(".hero-line", { opacity: 0, y: 60, duration: 0.9, stagger: 0.12 }, "-=0.4")
        .from(".hero-copy", { opacity: 0, y: 24, duration: 0.7 }, "-=0.5")
        .from(".hero-ctas > *", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, "-=0.45")
        .from(".hero-visual", { opacity: 0, scale: 0.85, duration: 1 }, "-=0.9")
        .from(".hero-stat-card", { opacity: 0, y: 30, stagger: 0.12, duration: 0.6 }, "-=0.5")
        .from(".hero-scroll-cue", { opacity: 0, duration: 0.6 }, "-=0.2");

      if (!prefersReducedMotion) {
        gsap.to(".hero-stat-card", {
          y: "-=10",
          duration: 2.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          stagger: { each: 0.4, from: "random" },
        });

        gsap.to(blobARef.current, {
          yPercent: 30,
          xPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to(blobBRef.current, {
          yPercent: -20,
          xPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to(gridRef.current, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to(".hero-visual-inner", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
        });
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
          <span className="eyebrow hero-eyebrow">Digital Design & Development Agency</span>
          <h1 className="hero-heading">
            <span className="hero-line">We Make</span>
            <span className="hero-line gradient-text">The Frame</span>
            <span className="hero-line">For Your Brand</span>
          </h1>
          <p className="hero-copy">
            MakeFrame Solutions designs and builds websites, brands, and digital products
            that turn ambitious ideas into measurable growth — precise, fast, and built to last.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">
              Start a Project <HiArrowRight />
            </a>
            <a href="#work" className="btn btn-outline">
              <HiOutlinePlay /> See Our Work
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-inner">
            <div className="hero-mark-glow">
              <LogoMark size={180} glow />
            </div>
            {STAT_CARDS.map((card) => (
              <div key={card.label} className={`hero-stat-card ${card.pos}`}>
                <span className="hero-stat-value">{card.value}</span>
                <span className="hero-stat-label">{card.label}</span>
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
