import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: "Maharaja Collection - Premium Indian Ethnic Wear & Accessories",
  description: "Discover premium quality ethnic wear, bridal collections, traditional jewelry, and authentic Indian fashion. Free shipping across India. COD available.",
  keywords: "Indian ethnic wear, sarees, lehenga, kurta, traditional jewelry, bridal wear, Indian fashion, online shopping India",
  authors: [{ name: "Maharaja Collection" }],
  openGraph: {
    title: "Maharaja Collection - Premium Indian Ethnic Wear",
    description: "Shop authentic Indian ethnic wear and accessories with free shipping across India",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
