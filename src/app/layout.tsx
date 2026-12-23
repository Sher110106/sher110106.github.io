import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import copy from "@/data/site.json";
import "./globals.css";

const serif = localFont({
  src: [
    { path: "../fonts/serif.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/serif-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const sans = localFont({
  src: [{ path: "../fonts/sans.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sher110106.github.io"),
  title: copy.meta.title,
  description: copy.meta.description,
  openGraph: {
    title: copy.meta.title,
    description: copy.meta.description,
    url: "https://sher110106.github.io",
    siteName: "Sher Partap Singh",
    images: [{ url: "/portrait.png", width: 470, height: 580, alt: "Sher Partap Singh" }],
    type: "website",
  },
  twitter: { card: "summary", title: copy.meta.title, description: copy.meta.description, images: ["/portrait.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <nav className="nav" aria-label="Site">
          <Link href="/">{copy.nav.home}</Link>
          <Link href="/writing">{copy.nav.notes}</Link>
          <a href="/resume.pdf">{copy.nav.cv}</a>
        </nav>
        {children}
        <footer className="foot">{copy.footer.updated}</footer>
      </body>
    </html>
  );
}
