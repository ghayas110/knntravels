import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shaheenholidays.com"),
  title: {
    default: "Shaheen Holidays | Umrah, Tours and Visas from Karachi",
    template: "%s | Shaheen Holidays",
  },
  description:
    "Licensed travel agency in Karachi since 2002. Umrah packages, international holidays, air tickets and visa processing for 195 countries.",
  icons: { icon: "/logo.jpg" },
  openGraph: {
    title: "Shaheen Holidays | Travel & Tours",
    description: "Umrah packages, holidays and visa processing for 195 countries.",
    images: ["/logo.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1027" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
