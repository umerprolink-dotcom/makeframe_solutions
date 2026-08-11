import React, { useLayoutEffect, useRef } from "react";
import services from "../data/services";
import { gsap } from "../utils/gsapSetup";
import useTilt from "../utils/useTilt";
import "./Services.css";

export default function Services() {
  const sectionRef = useRef(null);
  const tilt = useTilt(8);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-eyebrow, .services-heading, .services-copy", {
        opacity: 0,
        y: 36,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.utils.toArray(".service-card").forEach((card, i) => {
        const col = i % 3;
        const fromVars =
          col === 0
            ? { x: -100, opacity: 0 }
            : col === 2
            ? { x: 100, opacity: 0 }
            : { y: 80, opacity: 0, scale: 0.9 };

        gsap.from(card, {
          ...fromVars,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="services-inner">
        <div className="services-header">
          <span className="eyebrow services-eyebrow">What We Do</span>
          <h2 className="services-heading">
            Services built to take your brand from idea to <span className="gradient-text">impact</span>.
          </h2>
          <p className="services-copy">
            Every engagement is scoped around outcomes — not deliverables for their own sake.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="service-card"
                onMouseMove={tilt.onMouseMove}
                onMouseLeave={tilt.onMouseLeave}
              >
                <div className="service-icon">
                  <Icon size={26} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
