import React, { useLayoutEffect, useRef } from "react";
import { LogoMark } from "./Logo";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import { about } from "../data/content";
import "./About.css";

export default function About() {
  const sectionRef = useRef(null);
  const motifRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-eyebrow, .about-heading, .about-bio p", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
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
        <span className="eyebrow about-eyebrow">{about.eyebrow}</span>
        <h2 className="about-heading">{about.heading}</h2>
        <div className="about-bio">
          {about.bio.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
