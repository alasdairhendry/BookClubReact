import type { Metadata } from "next";
import Navbar from "ui/navbar";
import Footer from "ui/footer";
import { Alumni_Sans, Geist, Geist_Mono } from "next/font/google";
import { Button, createTheme, ThemeProvider } from "flowbite-react";
import "./globals.css";
import FlowbiteTheme from "../../public/flowbiteTheme";

const alumniSans = Alumni_Sans({
  variable: "--font-alumni-brand",
  weight: "200",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BookBuds",
  description: "Your next book is waiting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider theme={FlowbiteTheme()}>
      <html lang="en">
        <body className={`min-h-screen ${alumniSans.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}>
          <div className="font-sans flex flex-col h-screen font-sans">

            {/* Header */}
            <div>
              <Navbar />
            </div>

            {/* Page */}
            <div className="grow">
              {children}
            </div>

            {/* Footer */}
            <div >
              <Footer />
            </div>

          </div>
          {/* <Navbar />
        <div className="flex-grow">
          <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center p-8 pb-20 gap-16 sm:p-20">
            {children}
          </div>
        </div>
        <Footer /> */}
        </body>
      </html>
    </ThemeProvider>
  );
}
