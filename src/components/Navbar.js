import React, { useEffect, useLayoutEffect, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa6";
import Logo from "./Logo";
import { gsap } from "../utils/gsapSetup";
import { hero } from "../data/content";
import "./Navbar.css";

const LINKS = [
  { href: "#proof", label: "Proof" },
  { href: "#build", label: "What I Build" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".navbar", { y: -30, opacity: 0, duration: 0.8, delay: 0.15, ease: "power3.out" });
    });
    return () => ctx.revert();
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="navbar-inner">
        <a href="#top" className="navbar-logo" onClick={handleNavClick}>
          <Logo size={38} />
        </a>

        <nav className="navbar-links" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={hero.ctaSecondary.href}
          className="btn btn-primary navbar-cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp /> WhatsApp
        </a>

        <button
          className="navbar-burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <HiOutlineX size={26} /> : <HiOutlineMenu size={26} />}
        </button>
      </div>

      <div className={`navbar-mobile${menuOpen ? " navbar-mobile--open" : ""}`}>
        <nav aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleNavClick}>
              {link.label}
            </a>
          ))}
          <a
            href={hero.ctaSecondary.href}
            className="btn btn-primary"
            onClick={handleNavClick}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp /> WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
