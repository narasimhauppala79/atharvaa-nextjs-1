"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const NAV_ITEMS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Solutions", href: "/#solutions", sectionId: "solutions" },
  { label: "AI & Innovation", href: "/#ai", sectionId: "ai" },
  { label: "Talent", href: "/#talent", sectionId: "talent" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/#industries", sectionId: "industries" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Sticky header shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section highlighting (home page only)
  useEffect(() => {
    if (!isHome) return;
    const sectionIds = NAV_ITEMS.filter((i) => i.sectionId).map((i) => i.sectionId!);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  // Close menu on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (menuOpen && !headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.href === "/products") return pathname === "/products";
    return isHome && activeSection === item.sectionId;
  };

  return (
    <header ref={headerRef} className={`header${scrolled ? " nav--scrolled" : ""}`}>
      <Link href="/#home" className="header__logo">
        <Image src="/images/logo.png" alt="Atharvaa Solutions logo" width={40} height={40} priority />
        Atharvaa Solutions
      </Link>
      <nav aria-label="Main navigation">
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav__list${menuOpen ? " nav__list--open" : ""}`} id="nav-menu">
          {NAV_ITEMS.map((item) => (
            <li className="nav__item" key={item.label}>
              <Link
                href={item.href}
                className={`nav__link${isActive(item) ? " active" : ""}`}
                aria-current={isActive(item) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="nav__item nav__item--cta">
            <Link href="/#contact" className="btn btn--primary" onClick={() => setMenuOpen(false)}>
              Start a Conversation
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
