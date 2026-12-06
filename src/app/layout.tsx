import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { themeInitScript } from "@/lib/theme";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "KNN Travels | Journeys That Become Part of Your Story",
    template: "%s | KNN Travels",
  },
  description:
    "Founded by journalist Khudai Noor Nasar, KNN Travels goes beyond the tourist trail to hidden places, ancient history, local cultures, food and extraordinary human stories. Plus Umrah, holidays and visas for 195 countries.",
  keywords: [
    "KNN Travels",
    "Khudai Noor Nasar",
    "beyond the tourist trail",
    "hidden places",
    "cultural tours",
    "ancient history tours",
    "food travel",
    "life journey",
    "Umrah packages",
    "family holidays",
    "honeymoon packages",
    "visa services",
    "travel agency Pakistan",
    "spiritual journey",
  ],
  openGraph: {
    title: "KNN Travels | Every journey, a story",
    description: "Beyond the tourist trail: hidden places, ancient history, local cultures, food and human stories.",
    siteName: "KNN Travels",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f7fb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
