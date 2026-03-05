import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "THE ELIXIRS LAW FIRM | Elite Legal Representation in Rawalpindi",
  description: "Premium law firm in Bahria Town, Rawalpindi. Expert corporate, civil, property, and family law services. 5.0★ rating. Call +92 312 4604786",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "THE ELIXIRS LAW FIRM",
  "image": "",
  "@id": "",
  "url": "https://elixirslaw.com",
  "telephone": "+923124604786",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Civic Center, Bahria Town",
    "addressLocality": "Rawalpindi",
    "postalCode": "46220",
    "addressCountry": "PK"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "67"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-background text-gray-300 antialiased`}>
        {children}
      </body>
    </html>
  );
}