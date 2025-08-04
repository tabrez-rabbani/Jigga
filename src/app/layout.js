import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display, Inter } from 'next/font/google';
import "./globals.css";
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: "Jigga Dabeli & Pizza Cafe | Franchise Opportunities",
  description: "Authentic Dabeli & Pizza with a desi twist. Franchise opportunities available across India with low investment and high returns.",
  keywords: ["Jigga Cafe", "Dabeli", "Pizza", "Franchise", "Food Franchise", "India"],
  openGraph: {
    title: "Jigga Dabeli & Pizza Cafe",
    description: "Authentic Dabeli & Pizza with a desi twist",
    url: "/",
    siteName: "Jigga Dabeli & Pizza Cafe",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${inter.variable} antialiased font-sans`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
