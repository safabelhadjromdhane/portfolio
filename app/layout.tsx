import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Safa Belhadj Romdhane | Portfolio",
  description: "Full Stack Developer & Data Analyst",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-gradient-pink-purple dark:bg-gradient-pink-purple-dark min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
