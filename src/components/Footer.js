import React, { useLayoutEffect, useRef } from "react";
import { HiOutlineArrowUp } from "react-icons/hi";
import { FaLinkedinIn, FaInstagram, FaDribbble, FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo";
import { gsap } from "../utils/gsapSetup";
import "./Footer.css";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

const SOCIALS = [
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaDribbble, label: "Dribbble", href: "#" },
  { icon: FaXTwitter, label: "X / Twitter", href: "#" },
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
      gsap.from(".footer-socials", {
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
              Premium digital experiences crafted with clarity, motion, and modern typography.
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
            <div className="footer-socials">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a key={social.label} href={social.href} aria-label={social.label}>
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-cta">
          <p>
            Ready to turn your next idea into a powerful brand experience? Let’s build a memorable digital product together.
          </p>
          <a className="footer-cta-btn" href="#contact">
            Start a project
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {year} MakeFrame Solutions. All rights reserved.</span>
          <a href="#top" className="footer-top-btn" aria-label="Back to top">
            <HiOutlineArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
