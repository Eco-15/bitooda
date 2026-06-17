import type { Metadata } from "next";
import { Fraunces, Inter, Geist_Mono, Fragment_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { HideOnDesk } from "@/components/HideOnDesk";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BitOoda — Building the Market Infrastructure for the Intelligence Economy",
  description:
    "BitOoda is an AI-native, agency-first brokerage and market infrastructure platform connecting compute, power, infrastructure, and capital into standardized, financeable, and liquid markets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${geistMono.variable} ${fragmentMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
        <HideOnDesk>
          <Loader />
        </HideOnDesk>
        <HideOnDesk>
          <Nav />
        </HideOnDesk>
        <main className="flex-1">{children}</main>
        <HideOnDesk>
          <Footer />
        </HideOnDesk>
      </body>
    </html>
  );
}
