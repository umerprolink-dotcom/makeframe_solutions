import React, { useLayoutEffect, useRef } from "react";
import { HiOutlineMail, HiArrowRight, HiOutlineCalendar } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa6";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import { contact, contactSection } from "../data/content";
import "./Contact.css";

export default function Contact() {
  const sectionRef = useRef(null);
  const blobRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(
        ".contact-eyebrow, .contact-heading, .contact-copy, .contact-cta, .contact-links",
        {
          opacity: 0,
          y: 44,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      if (!prefersReducedMotion) {
        gsap.to(blobRef.current, {
          yPercent: -45,
          xPercent: -18,
          rotate: 30,
          scale: 1.15,
          ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="contact-blob" ref={blobRef} />

      <div className="contact-inner">
        <span className="eyebrow contact-eyebrow">{contactSection.eyebrow}</span>
        <h2 className="contact-heading">{contactSection.heading}</h2>
        <p className="contact-copy">{contactSection.copy}</p>

        <a
          href={contactSection.ctaPrimary.href}
          className="btn btn-primary contact-cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp /> {contactSection.ctaPrimary.label} <HiArrowRight />
        </a>

        <div className="contact-links">
          <a href={contact.emailHref} className="contact-link">
            <HiOutlineMail size={18} />
            {contact.email}
          </a>
          {contact.calendlyUrl && (
            <a
              href={contact.calendlyUrl}
              className="contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <HiOutlineCalendar size={18} />
              Book a call
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
