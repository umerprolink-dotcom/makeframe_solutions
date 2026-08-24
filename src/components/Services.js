import React, { useLayoutEffect, useRef } from "react";
import { services, buildSection } from "../data/content";
import { gsap } from "../utils/gsapSetup";
import "./Services.css";

export default function Services() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".services-eyebrow, .services-heading, .services-copy", {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      gsap.from(".service-item", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 88%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="build" className="services" ref={sectionRef}>
      <div className="services-inner">
        <div className="services-header">
          <span className="eyebrow services-eyebrow">{buildSection.eyebrow}</span>
          <h2 className="services-heading">{buildSection.heading}</h2>
          <p className="services-copy">{buildSection.copy}</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.title} className="service-item">
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
