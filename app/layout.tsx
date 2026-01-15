import type { Metadata } from "next";
import { Geist, Geist_Mono, Cookie } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cookie = Cookie({
  subsets: ['latin'],
  variable: '--font-cookie',
  weight: '400', // Cookie only has one weight
})

export const metadata: Metadata = {
  title: "James Found His Daisy",
  description: "James & Daisy Wedding App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col`}
      >
        <div className="w-full h-20 bg-purple-300">
          <p className={`text-white ${cookie.variable} italic font-semibold`}>James & Daisy</p>
        </div>
        {children}
      </body>
    </html>
  );
}
