import type {Metadata} from 'next';
import { Anybody, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const anybody = Anybody({ subsets: ['latin'], variable: '--font-anybody' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const metadata: Metadata = {
  title: '303 LIFESTYLE - Champions League Final Screening',
  description: 'Champions League Final Screening at 303 LIFESTYLE. Buy 3 Get 1 Free. Good food, drinks & loud cheers.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${anybody.variable} ${hanken.variable} ${jetbrains.variable}`}>
      <body className="bg-background text-on-background font-body-md min-h-screen flex flex-col relative overflow-x-hidden selection:bg-primary selection:text-on-primary antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
