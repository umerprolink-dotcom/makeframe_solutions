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
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-eyebrow", { opacity: 0, x: -40, duration: 0.7 })
        .from(".hero-line-1", { opacity: 0, x: -110, duration: 1 }, "-=0.35")
        .from(".hero-line-2", { opacity: 0, scale: 0.7, duration: 0.9, ease: "back.out(1.6)" }, "-=0.65")
        .from(".hero-line-3", { opacity: 0, x: 110, duration: 1 }, "-=0.7")
        .from(".hero-copy", { opacity: 0, y: 24, duration: 0.7 }, "-=0.45")
        .from(".hero-ctas > *", { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 }, "-=0.4")
        .from(".hero-visual", { opacity: 0, x: 140, rotate: 8, scale: 0.85, duration: 1.1 }, "-=1.1")
        .from(
          ".hero-stat-card",
          { opacity: 0, x: 60, y: -20, duration: 0.7, stagger: { each: 0.15, from: "random" } },
          "-=0.6"
        )
        .from(".hero-scroll-cue", { opacity: 0, duration: 0.6 }, "-=0.2");

      if (!prefersReducedMotion) {
        gsap.to(".hero-stat-card", {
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
          .to(".hero-visual", { yPercent: 18, x: 60, scale: 0.8, opacity: 0.15, ease: "none" }, 0)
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
          <span className="eyebrow hero-eyebrow">Digital Design & Development Agency</span>
          <h1 className="hero-heading">
            <span className="hero-line hero-line-1">We Make</span>
            <span className="hero-line hero-line-2 gradient-text">The Frame</span>
            <span className="hero-line hero-line-3">For Your Brand</span>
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
