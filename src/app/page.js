import HeroSection from '../components/HeroSection/HeroSection';
import SignatureBanner from '../components/SignatureBanner';
import Stats from '../components/Stats/Stats';
import FranchiseCTA from '../components/FranchiseCTA/FranchiseCTA';
import WhyChooseUs from '../components/WhyChooseUs';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <SignatureBanner />
      <Stats />
      <FranchiseCTA />
      <WhyChooseUs />
    </main>
  );
}
