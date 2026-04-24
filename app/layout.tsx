import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ramdintluanga — Software Engineer",
  description:
    "Portfolio and CV of Ramdintluanga, a Software Engineer building clean, user-friendly web experiences.",
  metadataBase: new URL("https://ladinda.io"),
  openGraph: {
    title: "Ramdintluanga — Software Engineer",
    description:
      "Portfolio and CV of Ramdintluanga, a Software Engineer building clean, user-friendly web experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
