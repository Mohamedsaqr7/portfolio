import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/space-grotesk/latin-400.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/orbitron/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohamed Saqr, Flutter developer",
  description: "Flutter developer in Mansoura, Egypt. Fleet tracking, offline point of sale, ride-hailing and pharmacy apps.",
};

export const viewport: Viewport = { themeColor: "#070b18" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.theme='dark'" }} />
      </head>
      <body>
        <noscript>
          <style>{"[data-intro]{display:none}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
