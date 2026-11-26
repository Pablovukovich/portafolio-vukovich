

import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { MotionProvider } from "@/components/motion-provider";
import { SectionNavigationProvider } from "@/components/section-navigation";

const fontSans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontDisplay = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const siteUrl = "https://pablovukovich-portafolio.netlify.app";
const siteDescription =
  "Portfolio de Pablo Vukovich, desarrollador Full Stack. Productos digitales con foco en el detalle y el ecosistema de aplicaciones Knews.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pablo Vukovich · Full Stack Developer",
    template: "%s · Pablo Vukovich",
  },
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Pablo Vukovich",
    title: "Pablo Vukovich · Full Stack Developer",
    description: siteDescription,
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontDisplay.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>
          <SectionNavigationProvider>
            <SiteNav />
            {children}
            <SiteFooter />
          </SectionNavigationProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
