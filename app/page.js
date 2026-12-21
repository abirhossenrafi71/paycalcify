import AboutSection from "@/components/AboutSection";
import CalculatorCatalog from "@/components/CalculatorCatalog";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import WhyChooseSection from "@/components/WhyChooseSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CalculatorCatalog />
        <WhyChooseSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}









