import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Atharvaa Solutions LLC website.",
};

export default function TermsPage() {
  return (
    <section className="section">
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1>Terms of Use</h1>
        <p><em>Last updated: August 2026</em></p>

        <p>By accessing this website, you agree to these terms. If you do not agree, please do not use the site.</p>

        <h2>Use of Content</h2>
        <p>
          The content, design, graphics and branding on this site are the property of Atharvaa
          Solutions LLC and may not be copied or reused without permission, except for personal,
          non-commercial reference.
        </p>

        <h2>Informational Purpose</h2>
        <p>
          Content on this website describes services and products under development, including
          Cost Intelligence, and is provided for general information. It does not constitute a
          professional, financial or contractual commitment. Descriptions of capabilities
          represent intended direction and may evolve.
        </p>

        <h2>No Warranties</h2>
        <p>This website is provided &quot;as is&quot; without warranties of any kind, express or implied.</p>

        <h2>Limitation of Liability</h2>
        <p>Atharvaa Solutions LLC shall not be liable for any damages arising from the use of, or inability to use, this website.</p>

        <h2>Third-Party Links</h2>
        <p>Any third-party links are provided for convenience only; we are not responsible for their content.</p>

        <h2>Contact</h2>
        <p>Questions about these terms can be raised through our <Link href="/contact">contact form</Link>.</p>

        <p><Link href="/">&larr; Back to Home</Link></p>
      </div>
    </section>
  );
}
