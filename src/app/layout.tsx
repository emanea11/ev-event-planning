import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EV Event Planning | Elegantna organizacija događaja",
    template: "%s | EV Event Planning",
  },
  description:
    "EV Event Planning — organizacija rođendana, venčanja, korporativnih događaja i privatnih proslava. Elegantno, profesionalno, po meri klijenta.",
  keywords: [
    "event planning",
    "organizacija događaja",
    "venčanja",
    "rođendani",
    "korporativni događaji",
    "Beograd",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
