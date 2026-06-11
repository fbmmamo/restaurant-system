import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FoodHub | Modern Restaurant",
  description: "Order food online with our restaurant service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <CartProvider>
            <div className="site-header">
              <div className="container header-inner">
                <Link href="/" className="site-logo">
                  FoodHub
                </Link>
                <nav className="site-nav">
                  <Link href="/menu">Menu</Link>
                  <Link href="/orders">Orders</Link>
                  <Link href="/reservations">Reservations</Link>
                  <Link href="/admin">Admin</Link>
                </nav>
              </div>
            </div>
            <main className="app-content">
              <div className="container">{children}</div>
            </main>
            <footer className="site-footer">
              <div className="container">© 2026 FoodHub. All rights reserved.</div>
            </footer>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
