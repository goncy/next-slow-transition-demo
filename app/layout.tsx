import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Test ISR 16",
  description: "Test ISR 16",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
