import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Venkat Kollu — AI Engineer & Full-stack Builder",
  description: "Portfolio of Venkat Kollu: applied AI, RAG systems, PEFT research, and reliable full-stack software.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
