import type { Metadata, Viewport } from "next";
import { Audiowide, Exo_2 } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Providers } from "@/components/Providers";
import "./globals.css";

const audiowide = Audiowide({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-audiowide",
  display: "swap",
});

const exo = Exo_2({
  subsets: ["latin"],
  variable: "--font-exo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mannatwellness.com"),
  title: {
    default: "Mannat Wellness · Holistic healing in Ubud, Bali",
    template: "%s · Mannat Wellness",
  },
  description:
    "Yoga, meditation, sound healing, retreats and Yoga Alliance teacher training inside the 5-star Kenran Resort, Ubud, Bali.",
  openGraph: {
    type: "website",
    siteName: "Mannat Wellness",
    images: ["/images/brand/logo-full.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${audiowide.variable} ${exo.variable}`}>
      <body>
        <Providers>
          <Nav />
          <main id="main" className="pt-[var(--nav-h)]">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
