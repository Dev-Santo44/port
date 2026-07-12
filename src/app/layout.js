import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
});

const BASE_URL = "https://shantanudhane.vercel.app";

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Shantanu Dhane | Final Year Project & MVP Developer for CS/IT Students",
    template: "%s | Shantanu Dhane",
  },
  description:
    "Need help with your CS/IT final year project in India? Shantanu Dhane builds custom final year projects, MVPs for student startups, and academic software with source code and documentation.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Shantanu Dhane | Final Year Project & MVP Developer for CS Students",
    description:
      "Struggling with your IT/CS final year project or building an MVP for a student startup? Get full source code, documentation, and support till submission.",
    url: BASE_URL,
    siteName: "Shantanu Dhane",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shantanu Dhane | Final Year Project & MVP Developer",
    description:
      "Struggling with your IT/CS final year project or building an MVP for a student startup? Get full source code, documentation, and support till submission.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
