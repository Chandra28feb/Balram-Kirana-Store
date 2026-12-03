import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import { STORE_INFO } from "@/data/store";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const seoTitle =
  "Balram Kirana Store | Grocery & Daily Essentials in Amdi, Ambedkar Nagar, UP";
const seoDescription =
  "Balram Kirana Store in Ghatamtar, Village & Post Amdi, District Ambedkar Nagar, Uttar Pradesh – 224139 (near Smart Kisan Nursery, Nut Basti, Govind Sahab Mandir & Dadhi Chauk). Your trusted neighbourhood grocery shop for atta, rice, dals, spices, cooking oil, dairy, fresh produce, personal care, and household essentials. Open daily 7:00 AM – 8:00 PM.";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(STORE_INFO.siteUrl),
  title: {
    default: seoTitle,
    template: "%s | Balram Kirana Store",
  },
  description: seoDescription,
  applicationName: STORE_INFO.fullName,
  category: "Grocery Store",
  keywords: [
    "Balram Kirana Store",
    "Balram Kirana Store Amdi",
    "Balram Kirana Store Ghatamtar",
    "Balram Kirana Store Ambedkar Nagar",
    "Balram General Store",
    "Balram Kirana Store Uttar Pradesh",
    "Kirana Store in Ghatamtar",
    "Kirana Store near Smart Kisan Nursury",
    "Kirana Store near Smart Kisan Nursery",
    "Kirana Store near Nut Basti",
    "Kirana Store near Govind Sahab Mandir",
    "Kirana Store near Dadhi Chauk",
    "Kirana Store Amdi",
    "Grocery Store Amdi",
    "Kirana Store Ambedkar Nagar",
    "General Store Amdi 224139",
    "Kirana Shop near Amdi",
    "Neighbourhood Grocery Shop Ambedkar Nagar",
    "Daily Essentials Amdi UP",
    "Atta Rice Dal Spices Ambedkar Nagar",
    "Fresh Fruits and Vegetables Amdi",
  ],
  authors: [{ name: STORE_INFO.fullName }],
  creator: STORE_INFO.fullName,
  publisher: STORE_INFO.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: STORE_INFO.fullName,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: "/images/hero-store.jpg",
        width: 1200,
        height: 675,
        alt: "Balram Kirana Store in Village & Post Amdi, Ambedkar Nagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/images/hero-store.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Amdi, Ambedkar Nagar, Uttar Pradesh",
    "geo.position": `${STORE_INFO.latitude};${STORE_INFO.longitude}`,
    ICBM: `${STORE_INFO.latitude}, ${STORE_INFO.longitude}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#f8f6f1] text-[#132018] font-sans selection:bg-[#0a3622] selection:text-[#e5ca7b]">
        {children}
      </body>
    </html>
  );
}
