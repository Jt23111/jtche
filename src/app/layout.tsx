import type { Metadata } from "next";
import "./globals.css";
import { AttributionProvider } from "@/context/AttributionContext";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "AUREUS PRIVÉ | The Private Intelligence Engine for Modern Traders",
  description: "Non-custodial quantitative algorithmic execution, sub-millisecond liquidity routing, and deterministic risk isolation for modern traders and sovereign portfolios.",
  keywords: ["quantitative trading", "automated trading bot", "private wealth technology", "algorithmic trading", "non-custodial trading"],
  openGraph: {
    title: "AUREUS PRIVÉ | Private Wealth Technology",
    description: "The Private Intelligence Engine for Modern Traders.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-[#050608] text-[#F4F0E8] min-h-screen">
        <AttributionProvider>
          <Suspense fallback={
            <div className="min-h-screen bg-[#050608] flex items-center justify-center text-[#C9A45C] font-mono text-xs">
              INITIALIZING PRIVÉ VAULT...
            </div>
          }>
            {children}
          </Suspense>
        </AttributionProvider>
      </body>
    </html>
  );
}
