import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://plant4future.social"),
  title: "Plant4future.social — Lahore Urban Reforestation & Tree Sponsorship",
  description:
    "Grassroots tree-planting initiative in Lahore, Pakistan. Follow our pilot sites and sponsor native shade trees with 24-month care and GPS proof.",
  openGraph: {
    title: "Plant4future.social — Cooling Lahore, One Honest Tree at a Time",
    description:
      "Sponsor native shade trees in Lahore (PKR 1,500/tree) with 24-month care, protective guards, and GPS-verified planting proof.",
    siteName: "Plant4future.social",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Plant4future.social — Lahore Urban Reforestation",
    description:
      "Sponsor native shade trees in Lahore (PKR 1,500/tree) with 24-month care and GPS-verified planting proof.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-[#0F172A] font-sans selection:bg-[#ECFDF5] selection:text-[#15803D]">
        {children}
      </body>
    </html>
  );
}
