import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TerraCraft Landscaping | Professional Landscape Services",
  description:
    "Premium landscaping, hardscaping, and grounds maintenance for residential and commercial properties.",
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
