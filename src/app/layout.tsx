import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { siteConfig } from "@/content/site";
import "@/styles/globals.css";

const ndot55 = localFont({
  src: "../assets/fonts/Ndot55-Regular.otf",
  variable: "--font-ndot55",
  display: "swap",
});

const ndot57 = localFont({
  src: "../assets/fonts/Ndot57-Regular.otf",
  variable: "--font-ndot57",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  adjustFontFallback: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: true,
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} · ${siteConfig.institution}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} · ${siteConfig.institution}`,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.institution}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} ${ndot55.variable} ${ndot57.variable}`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased selection:bg-accent-primary selection:text-accent-on-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
