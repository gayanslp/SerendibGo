import AccessibilitySpotlightSection from '../components/landing/AccessibilitySpotlightSection';
import AIPlannerPromoSection from '../components/landing/AIPlannerPromoSection';
import HeroSection from '../components/landing/HeroSection';
import PopularDestinationsSection from '../components/landing/PopularDestinationsSection';
import WhyChooseSection from '../components/landing/WhyChooseSection';

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <PopularDestinationsSection />
      <WhyChooseSection />
      <AccessibilitySpotlightSection />
      <AIPlannerPromoSection />
    </>
  );
}
