import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanjora | Admin Studio",
  description: "Sanjora store administration dashboard",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
