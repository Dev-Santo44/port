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

export const metadata = {
  title: "Shantanu Dhane | Full Stack Developer",
  description: "Portfolio of Shantanu Dhane - Full Stack Developer & AI/ML enthusiast specializing in building projects for IT and CS students.",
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
