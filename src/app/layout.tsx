import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

// next/font self-hosts the fonts at build time: no request to Google at runtime and no layout shift.
const poppins = Poppins({
  variable: "--font-family-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-family-inter",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://investoxpert.com"),
  title: {
    default: "InvestoXpert | India's #1 Real Estate Partner",
    template: "%s | InvestoXpert",
  },
  description:
    "Trusted by 10,000+ property buyers. Discover verified projects from Grade A developers, market insights and end-to-end investment advisory across India.",
  openGraph: {
    title: "InvestoXpert | India's #1 Real Estate Partner",
    description: "Find, evaluate and invest in high-potential real estate across India with expert guidance.",
    images: ["/images/hero/hero-bg.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e51a4b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${poppins.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
