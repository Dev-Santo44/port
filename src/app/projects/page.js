import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Projects | Shantanu Dhane",
  description: "Explore the major projects built by Shantanu Dhane - from B2B platforms to AI-driven systems and IoT applications.",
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
