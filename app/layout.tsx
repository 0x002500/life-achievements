import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const unifont = localFont({
  src: "../public/unifont-17.otf",
  variable: "--font-unifont",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Life Achievements",
  description: "Light up your life like achievements in games",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={unifont.className}>
        {children}
      </body>
    </html>
  );
}
