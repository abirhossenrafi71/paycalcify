
import AboutSection from "@/components/AboutSection";
import AdsterraBanner300x250 from "@/components/AdsterraBanner300x250";
import CalculatorCatalog from "@/components/CalculatorCatalog";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HomeFaqSection from "@/components/HomeFaqSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import Navbar from "@/components/Navbar";
import JsonLd from "@/components/JsonLd";
import WhyChooseSection from "@/components/WhyChooseSection";
import { buildHomeJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "PayCalcify — Free U.S. Hourly, Salary, Overtime & Work Hours Calculators",
  description:
    "Free, reliable U.S. work hours and pay calculators for hourly workers, salaried employees, freelancers, and job seekers. Convert wages, check overtime, and plan weekly or biweekly gross paychecks.",
  path: "/",
  keywords: [
    "oklahoma vs wisconsin",
    "arsenal vs ipswich town",
    "gracie abrams",
    "PayCalcify",
    "hourly to salary calculator",
    "salary to hourly calculator",
    "overtime pay calculator",
    "work hours calculator",
    "time card calculator",
    "weekly pay calculator",
    "biweekly pay calculator",
    
  ],
});

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <JsonLd data={buildHomeJsonLd()} />
      <Navbar />

      <main className="flex-1">
        <HeroSection />

        <CalculatorCatalog />

        <HowItWorksSection />

        {/* Adsterra 300x250 Banner */}
        {/* <AdsterraBanner300x250 /> */}

        <WhyChooseSection />

        <HomeFaqSection />

        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}
