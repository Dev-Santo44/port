import Navbar from "@/components/Navbar"; 
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

// Person JSON-LD — links your GitHub/LinkedIn so Google knows they belong to you
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shantanu Dhane",
  url: "https://port-iota-steel-61.vercel.app",
  jobTitle: "Full Stack Developer",
  description:
    "Custom Project & MVP Developer specializing in building end-to-end software projects for IT and CS students.",
  sameAs: [
    "https://github.com/Dev-Santo44",
    "https://linkedin.com/in/shantanu-dhane44",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "TensorFlow",
    "Machine Learning",
    "Artificial Intelligence",
    "Web Development",
    "App Development",
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <Hero />
      <Process />
      <Skills />
      <Connect />
      <Footer />
    </main>
  );
}
