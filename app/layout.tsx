import { MobileMenu } from "./mobile-menu";
import { BackgroundMusic } from "./music";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammed Yasir KP — MERN Stack Developer",
  description: "Full-stack web development with MongoDB, Express, React and Node.js. Explore my approach to interfaces, APIs and data modeling.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col bg-white text-[#1e1e1e] leading-[1.2]">
        <MobileMenu />
        {children}
        <BackgroundMusic />
      </body>
    </html>
  );
}
