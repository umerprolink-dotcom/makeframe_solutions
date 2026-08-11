import React, { useLayoutEffect, useRef } from "react";
import { LogoMark } from "./Logo";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import "./About.css";

const STATS = [
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 65, suffix: "+", label: "Happy Clients" },
  { value: 6, suffix: "+", label: "Years in Business" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export default function About() {
  const sectionRef = useRef(null);
  const motifRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-text", {
        opacity: 0,
        x: -100,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(".about-eyebrow, .about-heading, .about-copy, .about-note", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(".about-stats", {
        opacity: 0,
        x: 100,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-stats", start: "top 85%" },
      });

      gsap.from(".about-stat", {
        opacity: 0,
        y: 30,
        scale: 0.85,
        duration: 0.7,
        stagger: 0.12,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: ".about-stats", start: "top 82%" },
      });

      document.querySelectorAll(".about-stat-value").forEach((el) => {
        const target = Number(el.dataset.value);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: ".about-stats", start: "top 82%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(counter.val);
          },
        });
      });

      if (!prefersReducedMotion) {
        gsap.to(motifRef.current, {
          yPercent: -30,
          xPercent: -8,
          rotate: 45,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="about-motif" ref={motifRef}>
        <LogoMark size={340} />
      </div>

      <div className="about-inner">
        <div className="about-text">
          <span className="eyebrow about-eyebrow">Who We Are</span>
          <h2 className="about-heading">
            We build the <span className="gradient-text">frame</span> your brand grows into.
          </h2>
          <p className="about-copy">
            MakeFrame Solutions is a small, senior team of designers, engineers, and strategists.
            We partner with founders and marketing teams to design and ship websites, brand
            systems, and digital products — the kind that feel effortless to use and are built to
            perform, not just look good in a pitch deck.
          </p>
          <p className="about-note">
            No bloated process, no hand-offs to junior teams. You work directly with the people
            building your product, from first sketch to launch day.
          </p>
        </div>

        <div className="about-stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="about-stat">
              <span className="about-stat-number">
                <span className="about-stat-value" data-value={stat.value}>
                  0
                </span>
                {stat.suffix}
              </span>
              <span className="about-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
