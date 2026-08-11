import React, { useLayoutEffect, useRef } from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import works from "../data/works";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import "./Works.css";

export default function Works() {
  const sectionRef = useRef(null);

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

      gsap.from(".work-card", {
        opacity: 0,
        y: 60,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".works-grid", start: "top 82%" },
      });

      if (!prefersReducedMotion) {
        gsap.utils.toArray(".work-thumb").forEach((thumb) => {
          gsap.to(thumb, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: {
              trigger: thumb.closest(".work-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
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
            <article key={work.title} className="work-card">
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
