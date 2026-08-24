import React, { useLayoutEffect, useRef } from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { proof } from "../data/content";
import { gsap } from "../utils/gsapSetup";
import "./Proof.css";

export default function Proof() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".proof-eyebrow, .proof-heading, .proof-copy", {
        opacity: 0,
        y: 52,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.utils.toArray(".proof-card").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 48,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%" },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="proof" className="proof" ref={sectionRef}>
      <div className="proof-inner">
        <div className="proof-header">
          <span className="eyebrow proof-eyebrow">Proof</span>
          <h2 className="proof-heading">
            What I've <span className="gradient-text">built</span>
          </h2>
          <p className="proof-copy">
            A look at the tools already in traders' hands — plus a couple of slots reserved for
            what's coming next.
          </p>
        </div>

        <div className="proof-grid">
          {proof.map((item) => (
            <article
              key={item.id}
              className={`proof-card${item.placeholder ? " proof-card--placeholder" : ""}`}
            >
              <span className="proof-tag">{item.tag}</span>
              <h3 className="proof-title">{item.title}</h3>
              <span className="proof-subtitle">{item.subtitle}</span>
              <p className="proof-description">{item.description}</p>
              <div className="proof-result">
                <HiOutlineArrowUpRight />
                <span>{item.result}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
