import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileCallBar from "@/components/MobileCallBar";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Clinical Pathology Lab, Agra | Trusted Diagnostics Since 1985",
    template: "%s | Clinical Pathology Lab, Agra",
  },
  description:
    "Agra's heritage pathology lab with 38+ years of trusted diagnostic services. Full-spectrum testing including hematology, biochemistry, histopathology & more. 6+ centres across Agra.",
  keywords: [
    "pathology lab agra",
    "diagnostic lab agra",
    "blood test agra",
    "health checkup agra",
    "histopathology agra",
    "clinical pathology lab",
    "CPL agra",
  ],
  openGraph: {
    title: "Clinical Pathology Lab | Trusted Diagnostics Since 1985",
    description:
      "Agra's heritage pathology lab. 38+ years of accurate, affordable diagnostics.",
    type: "website",
    locale: "en_IN",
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
      className={`${raleway.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileCallBar />
      </body>
    </html>
  );
}
