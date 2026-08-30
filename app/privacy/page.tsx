import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Atharvaa Solutions LLC.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1>Privacy Policy</h1>
        <p><em>Last updated: August 2026</em></p>

        <p>
          Atharvaa Solutions LLC (&quot;Atharvaa Solutions,&quot; &quot;we,&quot; &quot;us&quot;)
          respects your privacy. This policy explains what information we collect through this
          website and how we use it.
        </p>

        <h2>Information We Collect</h2>
        <p>
          When you submit our contact form, we collect the information you provide: your name,
          business email, company, area of interest and message. We use this information solely to
          respond to your inquiry.
        </p>

        <h2>How We Use Information</h2>
        <ul>
          <li>To respond to questions and requests you submit through the website.</li>
          <li>To discuss potential consulting, talent, product or partnership engagements.</li>
          <li>We do not sell, rent or share your personal information with third parties for marketing purposes.</li>
        </ul>

        <h2>Contact Form Processing</h2>
        <p>
          Contact form submissions are processed through Google Forms and may be stored in Google
          Workspace. Google processes this information as a service provider so that we can receive
          and respond to your inquiry.
        </p>

        <h2>Cookies &amp; Analytics</h2>
        <p>This website does not use tracking cookies or third-party analytics at this time.</p>

        <h2>Data Retention</h2>
        <p>We retain inquiry-related information only as long as needed to address your request and for reasonable business record-keeping.</p>

        <h2>Your Choices</h2>
        <p>You may request that we update or delete the information you have provided by contacting us.</p>

        <h2>Contact</h2>
        <p>Questions about this policy can be raised through our <Link href="/contact">contact form</Link>.</p>

        <p><Link href="/">&larr; Back to Home</Link></p>
      </div>
    </section>
  );
}
