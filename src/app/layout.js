import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Runs before first paint: applies a saved theme choice so there's no flash of
// the wrong mode. No saved choice → the CSS falls back to the OS preference.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export const viewport = {
  // Mobile browser UI bar matches the active light/dark surface.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f0d" },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ali Makers — Football & Sports Gear",
    template: "%s · Ali Makers",
  },
  description:
    "Ali Makers is your one-stop shop for all things football — high-quality, customized gear for players at all levels. Football, GK gloves, bags, socks and more. Sport & recreation, wholesale & supply, apparel & clothing.",
  applicationName: SITE_NAME,
  keywords: [
    "football",
    "goalkeeping gloves",
    "GK gloves",
    "sports uniform",
    "training equipment",
    "custom football kits",
    "Sialkot",
    "Pakistan",
    "Ali Makers",
  ],
  icons: {
    icon: "/logo.jpeg",
    shortcut: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
  // Google Search Console "HTML tag" verification. Set GOOGLE_SITE_VERIFICATION
  // in the Vercel env vars to the token Google gives you — no DNS record needed.
  // (Not a secret; it renders into public HTML by design.)
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  // Explicitly invite indexing + rich previews (incl. AI/rich results surfaces)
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Ali Makers — Football & Sports Gear",
    description:
      "Your one-stop shop for all things football — high-quality, customized gear for players at all levels.",
    images: ["/logo.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Makers — Football & Sports Gear",
    description:
      "Your one-stop shop for all things football — high-quality, customized gear for players at all levels.",
    images: ["/logo.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingWhatsApp />
        </Providers>
      </body>
    </html>
  );
}
