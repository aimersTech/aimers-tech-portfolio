import type { Metadata } from "next";
import { DM_Sans, Roboto_Serif } from "next/font/google";
import "./globals.css";
import MainWrapper from "@/components/layout/MainWrapper";
import ScrollToTop from "@/components/atoms/ScrollToTop";

import { Toaster } from 'react-hot-toast';

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dmSans",
  display: "swap",
});
const roboto = Roboto_Serif({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-roboto",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://www.aimersglobal.co"),
  title: {
    default: "Aimers Tech",
    template: "%s | Aimers Tech",
  },
  description: "We build and back exceptional service businesses.",
  openGraph: {
    title: "aimers global",
    description: "We build and back exceptional service businesses.",
    url: "https://www.aimersglobal.co",
    siteName: "aimers global",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${dmSans.variable} font-dmsans bg-white text-slate-900 antialiased`}>
        <MainWrapper>
          {children}
        </MainWrapper>
        <ScrollToTop />
        <Toaster
          position="bottom-right"
          toastOptions={{
            className: "!bg-white !text-slate-900 !border !border-slate-200 !shadow-lg !rounded-xl",
          }}
        />
      </body>
    </html>
  );
}
