"use client";

import { useState } from "react";
import Image from "next/image";
import { getWhatsAppUrl } from "../lib/site";

export default function SiteHeader({ isHome = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionHref = (section) =>
    isHome ? `#${section}` : `/#${section}`;
  const whatsappUrl = getWhatsAppUrl();

  const links = [
    ["Services", sectionHref("services")],
    ["Problems", sectionHref("issues")],
    ["Areas", sectionHref("service-areas")],
    ["Contact", sectionHref("contact")],
    ["Blog", "/blog/"],
  ];

  return (
    <header className="site-header" id={isHome ? "top" : undefined}>
      <div className="container header-inner">
        <a
          className="brand"
          href={isHome ? "#top" : "/#top"}
          aria-label="Wash Fix Service Chennai Home"
        >
          <Image
            src="/images/WashFixLogoLatest.jpeg"
            alt="Wash Fix Service Chennai logo"
            className="brand-logo"
            width={148}
            height={44}
            priority
          />
          <span className="brand-name">Wash Fix Service Chennai</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-primary"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book on WhatsApp
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <nav
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {links.map(([label, href]) => (
          <a href={href} key={label} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="btn btn-primary"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book on WhatsApp
        </a>
      </nav>
    </header>
  );
}
