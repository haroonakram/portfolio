import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haroon Akram — Software Engineer / AI Builder",
  description:
    "Haroon Akram — London-based software engineer building scalable systems and AI-powered products. Crafting the intersection of code and intelligence.",
  keywords: [
    "Haroon Akram",
    "Software Engineer",
    "AI Engineer",
    "Full Stack Developer",
    "London Developer",
    "Next.js",
    "React",
    "AI",
    "Machine Learning",
  ],
  authors: [{ name: "Haroon Akram" }],
  openGraph: {
    title: "Haroon Akram — Software Engineer / AI Builder",
    description:
      "Building scalable systems and AI-powered products from London.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@haroonakram",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-ink text-bone grain">{children}</body>
    </html>
  );
}
