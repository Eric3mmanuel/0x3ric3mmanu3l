import type { Metadata } from "next";
import { Orbitron, Nunito } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollEffects } from "@/components/scroll-effects";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "0x3ric3mmanu3l | Web3 & Blockchain Developer",
  description:
    "Portfolio of 0x3ric3mmanu3l — Web3 and blockchain developer focused on smart contracts, DeFi and full-stack decentralized applications.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "0x3ric3mmanu3l | Web3 & Blockchain Developer",
    description: "Building thoughtful, useful experiences for the decentralized web.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${orbitron.variable} ${nunito.variable}`}>
        <ThemeProvider>
          <ScrollEffects />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}