import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>
            <Image src="/images/logo.png" alt="" width={36} height={36} />
            ATHARVAA SOLUTIONS
          </h3>
          <p>Consulting | AI | Innovation</p>
        </div>
        <div className="footer-links">
          <nav className="footer-col" aria-label="Footer services">
            <Link href="/#solutions">Solutions</Link>
            <Link href="/#ai">AI &amp; Innovation</Link>
            <Link href="/#talent">Talent</Link>
          </nav>
          <nav className="footer-col" aria-label="Footer company">
            <Link href="/products">Products</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <nav className="footer-col" aria-label="Footer legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; 2026 Atharvaa Solutions LLC. All rights reserved.
      </div>
    </footer>
  );
}
