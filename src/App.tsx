import { useState } from 'react';
import { FaqAccordion } from './components/FaqAccordion';
import { FeatureHighlights } from './components/FeatureHighlights';
import { Footer } from './components/Footer';
import { HeroPreview } from './components/HeroPreview';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { Testimonials } from './components/Testimonials';
import { TrialModal } from './components/TrialModal';
import { BillingCycle, PRICING_TIERS, PricingTier } from './utils/pricing';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<PricingTier>(PRICING_TIERS[1]);

  const handleOpenDefaultTrial = () => {
    setSelectedTier(PRICING_TIERS[1]);
    setTrialModalOpen(true);
  };

  const handleSelectTier = (tier: PricingTier) => {
    setSelectedTier(tier);
    setTrialModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onOpenTrial={handleOpenDefaultTrial} />
      <main>
        <HeroPreview onOpenTrial={handleOpenDefaultTrial} />
        <FeatureHighlights />
        <Testimonials />
        <PricingSection
          billingCycle={billingCycle}
          onChangeBillingCycle={setBillingCycle}
          onSelectTier={handleSelectTier}
        />
        <FaqAccordion />
      </main>
      <Footer onOpenTrial={handleOpenDefaultTrial} />
      <TrialModal
        isOpen={trialModalOpen}
        selectedTier={selectedTier}
        billingCycle={billingCycle}
        onClose={() => setTrialModalOpen(false)}
      />
    </div>
  );
}
