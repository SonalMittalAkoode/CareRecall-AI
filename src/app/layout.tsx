import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CareRecall AI",
  description: "Frontend-only static prototype for clinic management workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
