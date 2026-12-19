import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

export const viewport: Viewport = {
  themeColor: "#001632",
  width: "device-width",
  initialScale: 1,
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["600", "700"],
  display: "swap",
  preload: true,
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NyayaGuide — National Legal Awareness Platform | न्यायगाइड",
  description:
    "Indian laws explained in simple language, backed by authentic legal sources, official gazettes, and verbatim statutory citations. भारतीय कानूनों की सरल व्याख्या।",
  keywords: [
    "Indian law",
    "Motor Vehicles Act",
    "DigiLocker validity",
    "Bharatiya Nyaya Sanhita",
    "BNS",
    "Legal literacy",
    "NALSA",
    "Citizen rights",
    "भारतीय कानून",
    "न्यायगाइड",
    "मोटर वाहन अधिनियम",
  ],
  authors: [{ name: "NyayaGuide Civic Initiative" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Preconnect to Google Fonts CDN for faster DNS & TLS handshake */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Material Symbols Outlined font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
        {/* Noto Sans Devanagari for crisp Hindi typography */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-surface font-body text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
