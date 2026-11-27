import type { Metadata } from "next";
import {Geist, Geist_Mono} from "next/font/google";
import { Inter } from "next/font/google";
import { Noto_Serif } from 'next/font/google'
import { Fraunces } from 'next/font/google';
import "./globals.css";

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic']
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const noto = Noto_Serif({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic']
})


export const metadata: Metadata = {
  title: "mihir m.",
  description: "Personal portfolio",
  icons: {
    icon: 'src/app/favicon.ico',
  },
};

// export const viewport = { themeColor: "#F5F5F5" };

export const viewport = {
  viewportFit: "cover",
  themeColor: "#F5F5F5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter} h-full antialiased`}
    >


      <body className="min-h-full flex flex-col ">{children}</body>
    </html>
  );
}

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });