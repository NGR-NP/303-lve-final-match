import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import IMGS from "@/data/img";

const anybody = Anybody({ subsets: ["latin"], variable: "--font-anybody" });
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://303lve.localsearch.world"),
  title: "303 LIFESTYLE - Champions League Final Screening",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  description:
    "Champions League Final Screening at 303 LIFESTYLE. Buy 3 Get 1 Free. Good food, drinks & loud cheers.",
  openGraph: {
    title: "303 LIFESTYLE - Champions League Final Screening",
    description:
      "Champions League Final Screening at 303 LIFESTYLE. Buy 3 Get 1 Free. Good food, drinks & loud cheers.",
    images: IMGS.banner,
    type: "website",
    locale: "en_US",
    url: "https://303lve.localsearch.world",
  },
  twitter: {
    card: "summary_large_image",
    title: "303 LIFESTYLE - Champions League Final Screening",
    description:
      "Champions League Final Screening at 303 LIFESTYLE. Buy 3 Get 1 Free. Good food, drinks & loud cheers.",
    images: IMGS.banner,
  },
  icons: {
    icon: IMGS.logo,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#db0007" },
    { media: "(prefers-color-scheme: dark)", color: "#db0007" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anybody.variable} ${hanken.variable} ${jetbrains.variable}`}
    >
      <body
        className="bg-background text-on-background font-body-md min-h-screen flex flex-col relative overflow-x-hidden selection:bg-primary selection:text-on-primary antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
