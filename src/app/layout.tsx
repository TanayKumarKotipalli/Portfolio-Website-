import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanay Kumar | Product Builder",
  description:
    "Portfolio of Tanay Kumar, a Computer Science student building practical software and AI-assisted products for real-world problems.",
  keywords: [
    "Tanay Kumar",
    "Kotipalli Lakshmi Tanay Tridhamn Kumar",
    "Product Builder",
    "Software Developer",
    "AI Products",
    "Equa",
    "SPMS",
  ],
  authors: [{ name: "Tanay Kumar" }],
  creator: "Tanay Kumar",
  openGraph: {
    title: "Tanay Kumar | Product Builder",
    description:
      "A premium portfolio for a product-oriented software builder focused on practical software and AI-assisted tools.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
