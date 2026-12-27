import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import Hero from "../../components/landing/Hero";
import ProblemSection from "../../components/landing/ProblemSection";
import Features from "../../components/landing/Features";
import HowItWorks from "../../components/landing/HowItWorks";
import Team from "../../components/landing/Team";

export default function Landing() {
  return (
    <div className="min-h-screen bg-app text-white">
      <Navbar />

      <main id="top">
        <Hero />
        {/* Marketing sections are desktop only; phones get a short home screen */}
        <div className="hidden md:block">
          <ProblemSection />
          <Features />
          <HowItWorks />
          <Team />
        </div>
      </main>

      <Footer />
    </div>
  );
}