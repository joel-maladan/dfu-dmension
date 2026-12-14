import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { CategorySection } from "@/components/CategorySection";
import { RegistrationSection } from "@/components/RegistrationSection";
import { RecapSection } from "@/components/RecapSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-canyon-obsidian text-desert-parchment">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CategorySection />
        <RegistrationSection />
        <RecapSection />
      </main>
      <Footer />
    </div>
  );
}
