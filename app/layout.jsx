import { EB_Garamond, Caveat } from "next/font/google";
import "./globals.css";

// Fonts are downloaded at build time and served from this site (no Google Fonts request at runtime).
const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});
const caveat = Caveat({ subsets: ["latin"], weight: ["500"], variable: "--font-caveat", display: "swap" });

const title = "Centre for Climate Change and Sustainability (3CS) | Ashoka University";
const description =
  "3CS at Ashoka University brings scientists, humanists and social scientists together to research, communicate and act on climate change, through six interdisciplinary research verticals.";

export const metadata = {
  title,
  description,
  openGraph: {
    title: "Centre for Climate Change and Sustainability (3CS), Ashoka University",
    description:
      "Six research verticals for a changing climate: food systems and health, biodiversity, antimicrobial resistance, AI and MRV, environmental humanities, and climate policy.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#E8E4D1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${garamond.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
