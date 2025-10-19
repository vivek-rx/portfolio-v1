import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Databuddy } from '@databuddy/sdk';
import ScrollToCenter from '@/components/scrollToCenter';

const diaType = localFont({
  src: [
    {
      path: "../../public/fonts/ABCDiatype-Light-Trial.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/ABCDiatype-Regular-Trial.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/ABCDiatype-Medium-Trial.woff",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-diatype",
});

const ppModwest = localFont({
  src: [
    {
      path: "../../public/fonts/PPMondwest-Regular.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-ppModwest",
});

export const metadata: Metadata = {
  title: "Vivek Randad",
  openGraph: {
    title: "Vivek Randad | Profile",
    description: "",
    url: "https://vivekrandad.co.in",
    siteName: "Vivek Randad's Portfolio",
    images: [
      {
        url: "",
        width: 1200,
        height: 630,
        alt: "Vivek Randad Profile Preview",
      },
    ],
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivek Randad | Profile",
    description: "Explore Vivek Randad's profile - projects.",
    images: ["https://vivekrandad.co.in/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${diaType.variable} ${ppModwest.variable}`}>
      <body
        className={`antialiased min-h-screen`}
        cz-shortcut-listen={"true"}
      >
        <ScrollToCenter />
        {children}
        <Databuddy
        clientId="kg1et24h2u5lO07vGiwMh"
        trackBounceRate={true}
        enableBatching={true}
      />
      </body>
    </html>
  );
}