import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Projects",
  description: "Explore the major projects built by Shantanu Dhane - from B2B platforms to AI-driven systems and IoT applications.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Shantanu Dhane",
    description:
      "Explore projects from B2B platforms to AI-driven systems and IoT applications.",
    url: "https://port-iota-steel-61.vercel.app/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Shantanu Dhane",
    description:
      "Explore projects from B2B platforms to AI-driven systems and IoT applications.",
  },
};

export default function ProjectsPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: 64 }}>
        <Projects />
      </div>
      <Footer />
    </main>
  );
}
