import type { Metadata } from "next";
import localFont from "next/font/local";
import "@phosphor-icons/web/bold";
import "@phosphor-icons/web/fill";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const inter = localFont({
  src: [
    { path: "./fonts/inter-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atharvaa-vercel-deploy.vercel.app"),
  title: {
    default: "Atharvaa Solutions | Consulting, AI, Talent & Technology Innovation",
    template: "%s | Atharvaa Solutions",
  },
  description:
    "Atharvaa Solutions is a Virginia technology company focused on consulting, AI solutions, specialized technology talent, automation and innovative software products including Cost Intelligence for restaurants.",
  icons: {
    icon: [{ url: "/images/logo-64.png", sizes: "64x64", type: "image/png" }],
    apple: "/images/logo-256.png",
  },
  openGraph: {
    type: "website",
    title: "Atharvaa Solutions | Consulting, AI, Talent & Technology Innovation",
    description:
      "Virginia technology company focused on consulting, AI solutions, technology talent and innovative software products including Cost Intelligence for restaurants.",
    images: ["/images/logo-256.png"],
  },
  twitter: { card: "summary" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <SmoothScroll />
      </body>
    </html>
  );
}
