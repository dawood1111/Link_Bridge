import Header from "../Component/LandingPage/Header";
import HeroSection from "../Component/LandingPage/HeroSection";
import CompareSection from "../Component/LandingPage/CompareSection";
import WorkSection from "../Component/LandingPage/WorkSection";
import HowItsWorkSection from "../Component/LandingPage/HowItsWorkSection";
import StartSection from "../Component/LandingPage/StartSection";
import Footer from "../Component/LandingPage/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <CompareSection />
        <WorkSection />
        <HowItsWorkSection />
        <StartSection />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
