import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Atharvaa Solutions about technology consulting, AI, talent solutions or Cost Intelligence.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const params = await searchParams;

  return (
    <section id="contact" className="section section--alt">
      <div className="grid-2" style={{ maxWidth: "1000px", margin: "0 auto", alignItems: "center" }}>
        <div>
          <h1>Let&apos;s Build Something Valuable.</h1>
          <p style={{ fontSize: "clamp(1rem, 1.2vw, 1.125rem)" }}>
            Whether you&apos;re modernizing technology, exploring AI, looking for specialized
            talent or interested in Cost Intelligence, start the conversation here.
          </p>
        </div>
        <Suspense fallback={<div className="contact-form"><p>Loading form...</p></div>}>
          <ContactForm key={params.subject ?? ""} subject={params.subject} />
        </Suspense>
      </div>
    </section>
  );
}
