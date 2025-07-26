import HeroSection from '../components/HeroSection/HeroSection';
import SignatureBanner from '../components/SignatureBanner';
import Stats from '../components/Stats/Stats';
import FranchiseCTA from '../components/FranchiseCTA/FranchiseCTA';
import RequiredToStart from '@/components/RequiredToStart';
// import AboutPreview from '../components/AboutPreview/AboutPreview';
// import MenuPreview from '../components/MenuPreview/MenuPreview';
// import GalleryPreview from '../components/GalleryPreview/GalleryPreview';
// import Testimonials from '../components/Testimonials/Testimonials';
// import FranchiseCTA from '../components/FranchiseCTA/FranchiseCTA';
// import ContactShortForm from '../components/ContactShortForm/ContactShortForm';

export default function Home() {
  return (
    <>
      <HeroSection />
      <SignatureBanner />
      <Stats />
      <RequiredToStart/>
      <FranchiseCTA />
      {/* <AboutPreview />
      <Stats />
      <MenuPreview />
      <GalleryPreview />
      <Testimonials />
      <FranchiseCTA />
      <ContactShortForm /> */}
    </>
  );
}
