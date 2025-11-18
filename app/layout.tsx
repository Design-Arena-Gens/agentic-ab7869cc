import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content Calendar - Tech Conference 2024",
  description: "One-week content calendar for LinkedIn and Instagram",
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
