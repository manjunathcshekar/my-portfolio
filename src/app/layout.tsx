import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manjunath C Shekar — Software Engineer Portfolio",
  description: "Premium portfolio for a software engineer with AI/ML, networking, embedded systems, and VLSI expertise.",
  icons: { icon: "/favicon.ico" },
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Manjunath C Shekar — Software Engineer Portfolio",
    description: "Premium portfolio for a software engineer with AI/ML, networking, embedded systems, and VLSI expertise.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
