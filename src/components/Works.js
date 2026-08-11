import React, { useLayoutEffect, useRef } from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import works from "../data/works";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import useTilt from "../utils/useTilt";
import "./Works.css";

const COLUMN_DRIFT = [22, -30, 16];

export default function Works() {
  const sectionRef = useRef(null);
  const tilt = useTilt(6);

  const handleCardEnter = (e) => {
    const thumb = e.currentTarget.querySelector(".work-thumb");
    gsap.to(thumb, { scale: 1.08, duration: 0.6, ease: "power3.out", overwrite: "auto" });
  };

  const handleCardLeave = (e) => {
    const thumb = e.currentTarget.querySelector(".work-thumb");
    gsap.to(thumb, { scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
    tilt.onMouseLeave(e);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".works-eyebrow, .works-heading, .works-copy", {
        opacity: 0,
        y: 36,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.utils.toArray(".work-card").forEach((card, i) => {
        const col = i % 3;
        const fromVars =
          col === 0
            ? { x: -90, opacity: 0 }
            : col === 2
            ? { x: 90, opacity: 0 }
            : { y: 70, opacity: 0, scale: 0.92 };

        gsap.from(card, {
          ...fromVars,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
        });

        const wrap = card.querySelector(".work-thumb-wrap");
        gsap.fromTo(
          wrap,
          { clipPath: col === 2 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0 0 0)",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          }
        );
      });

      if (!prefersReducedMotion) {
        gsap.utils.toArray(".work-thumb").forEach((thumb) => {
          gsap.to(thumb, {
            yPercent: -14,
            ease: "none",
            scrollTrigger: {
              trigger: thumb.closest(".work-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });

        gsap.utils.toArray(".work-card").forEach((card, i) => {
          gsap.to(card, {
            y: COLUMN_DRIFT[i % 3],
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.7 },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className="works" ref={sectionRef}>
      <div className="works-inner">
        <div className="works-header">
          <span className="eyebrow works-eyebrow">Our Best Works</span>
          <h2 className="works-heading">
            Selected <span className="gradient-text">projects</span> we're proud of.
          </h2>
          <p className="works-copy">A snapshot of recent work across web, brand, and product design.</p>
        </div>

        <div className="works-grid">
          {works.map((work) => (
            <article
              key={work.title}
              className="work-card"
              onMouseEnter={handleCardEnter}
              onMouseMove={tilt.onMouseMove}
              onMouseLeave={handleCardLeave}
            >
              <div className="work-thumb-wrap">
                <div className="work-thumb" style={{ background: work.gradient }} />
                <div className="work-overlay">
                  <span>
                    View Project <HiOutlineArrowUpRight />
                  </span>
                </div>
              </div>
              <div className="work-meta">
                <div className="work-meta-top">
                  <h3 className="work-title">{work.title}</h3>
                  <HiOutlineArrowUpRight className="work-arrow" />
                </div>
                <span className="work-category">{work.category}</span>
                <p className="work-description">{work.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
