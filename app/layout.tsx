import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PARASYAPEEDYA — Freelancing Agency",
  description:
    "We craft digital experiences that move people. Design, development, and strategy for bold brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
