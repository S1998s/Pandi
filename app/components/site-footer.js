import Image from "next/image";
import Link from "next/link";

export default function SiteFooter({ isHome = false }) {
  const sectionHref = (section) =>
    isHome ? `#${section}` : `/#${section}`;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Image
            src="/images/WashFixLogoLatest.jpeg"
            alt="Wash Fix Service Chennai"
            width={148}
            height={44}
            className="footer-logo"
          />
          <strong>Wash Fix Service Chennai</strong>
          <p>Trusted doorstep washing machine repair.</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href={sectionHref("services")}>Services</a>
          <span aria-hidden="true"></span>
          <a href={sectionHref("service-areas")}>Service Areas</a>
          <span aria-hidden="true"></span>
          <Link href="/blog/">Blog</Link>
          <span aria-hidden="true"></span>
          <a href={sectionHref("contact")}>Contact</a>
        </nav>

        <p className="footer-copyright">© 2026 Wash Fix Service Chennai</p>
      </div>
    </footer>
  );
}
