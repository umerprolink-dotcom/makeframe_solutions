import React, { useLayoutEffect, useRef } from "react";
import { HiOutlineArrowUp, HiOutlineMail } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa6";
import Logo from "./Logo";
import { gsap } from "../utils/gsapSetup";
import { contact, hero } from "../data/content";
import "./Footer.css";

const LINKS = [
  { href: "#proof", label: "Proof" },
  { href: "#build", label: "What I Build" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-brand", {
        opacity: 0,
        x: -60,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 90%" },
      });
      gsap.from(".footer-links a", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 90%" },
      });
      gsap.from(".footer-connect", {
        opacity: 0,
        x: 60,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 90%" },
      });
      gsap.from(".footer-bottom", {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 85%" },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo size={38} withTagline />
            <p className="footer-tagline">
              AI-built trading tools for traders — from a former FX trading mentor.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <nav aria-label="Footer Navigation">
              {LINKS.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-connect">
            <h4>Connect</h4>
            <a
              href={hero.ctaSecondary.href}
              className="footer-contact-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp size={16} /> WhatsApp
            </a>
            <a href={contact.emailHref} className="footer-contact-link">
              <HiOutlineMail size={16} /> {contact.email}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Makeframe Solutions. All rights reserved.</span>
          <a href="#top" className="footer-top-btn" aria-label="Back to top">
            <HiOutlineArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
