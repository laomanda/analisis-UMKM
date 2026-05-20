import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { PageShell } from '../components/layout/PageShell';
import { HeroSection } from '../features/landing/components/HeroSection';
import { ProblemSection } from '../features/landing/components/ProblemSection';
import { HowItWorksSection } from '../features/landing/components/HowItWorksSection';
import { FeaturePreviewSection } from '../features/landing/components/FeaturePreviewSection';
import { SampleResultSection } from '../features/landing/components/SampleResultSection';
import { FinalCtaSection } from '../features/landing/components/FinalCtaSection';

export default function LandingPage() {
  return (
    <PageShell withGradient>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <FeaturePreviewSection />
        <SampleResultSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </PageShell>
  );
}
