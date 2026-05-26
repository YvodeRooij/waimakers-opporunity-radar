import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WAIMAKERS Opportunity Radar",
  description:
    "A Next.js radar for finding, classifying, and approaching AI opportunities."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
