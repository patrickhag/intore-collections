import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "INTORE — Wear Your Culture",
  description: "Rwandan roots. Unbound expression.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
