import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Battle Scars of a Future General",
  description:
    "A 10-minute conversation with yourself about the moments you're quietly proud of",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
