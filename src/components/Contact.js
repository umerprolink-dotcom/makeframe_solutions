import React, { useLayoutEffect, useRef, useState } from "react";
import { HiOutlineMail, HiArrowRight } from "react-icons/hi";
import { FaLinkedinIn, FaInstagram, FaDribbble, FaXTwitter } from "react-icons/fa6";
import { gsap, prefersReducedMotion } from "../utils/gsapSetup";
import "./Contact.css";

const AGENCY_EMAIL = "Makeframe@gmail.com";

const SOCIALS = [
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaDribbble, label: "Dribbble", href: "#" },
  { icon: FaXTwitter, label: "X / Twitter", href: "#" },
];

const PROJECT_TYPES = ["Website Design", "Web Development", "Branding", "Full Product", "Other"];

export default function Contact() {
  const sectionRef = useRef(null);
  const blobRef = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", type: PROJECT_TYPES[0], message: "" });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-info", {
        opacity: 0,
        x: -110,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(".contact-eyebrow, .contact-heading, .contact-copy, .contact-info-item, .contact-socials", {
        opacity: 0,
        y: 44,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from(".contact-form", {
        opacity: 0,
        y: -46,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `New project inquiry — ${form.type}`;
    const body =
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Project type: ${form.type}\n\n` +
      `${form.message}`;
    window.location.href = `mailto:${AGENCY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="contact-blob" ref={blobRef} />

      <div className="contact-inner">
        <div className="contact-info">
          <span className="eyebrow contact-eyebrow">Let's Talk</span>
          <h2 className="contact-heading">
            Have a project in mind? <span className="gradient-text">Let's build it.</span>
          </h2>
          <p className="contact-copy">
            Tell us about your brand, product, or idea — we'll get back to you within one business
            day with next steps.
          </p>

          <a href={`mailto:${AGENCY_EMAIL}`} className="contact-info-item contact-email">
            <HiOutlineMail size={20} />
            {AGENCY_EMAIL}
          </a>

          <div className="contact-socials">
            {SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a key={social.label} href={social.href} aria-label={social.label} className="contact-social-link">
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <label>
              Name
              <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Jane Doe" />
            </label>
            <label>
              Email
              <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="jane@company.com" />
            </label>
          </div>

          <label>
            Project Type
            <select name="type" value={form.type} onChange={handleChange}>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label>
            Message
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us a bit about your project and timeline..."
            />
          </label>

          <button type="submit" className="btn btn-primary contact-submit">
            Send Message <HiArrowRight />
          </button>
        </form>
      </div>
    </section>
  );
}
