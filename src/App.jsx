import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuDekhoCustomerPreview from './components/MenuDekhoCustomerPreview';
import LiveQrExperience from './components/LiveQrExperience';
import ThreeDishViewer from './components/ThreeDishViewer';
import PhoneAdminSimulator from './components/PhoneAdminSimulator';
import WhyRestaurantsLove from './components/WhyRestaurantsLove';
import HowItWorksSteps from './components/HowItWorksSteps';
import MultilingualSlide from './components/MultilingualSlide';
import GoingLiveSteps from './components/GoingLiveSteps';
import PricingSection from './components/PricingSection';
import ClientsMarquee from './components/ClientsMarquee';
import FaqSection from './components/FaqSection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import DemoModal from './components/Modals/DemoModal';
import ScanMenuModal from './components/Modals/ScanMenuModal';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [scanModalOpen, setScanModalOpen] = useState(false);
  const [selected3DDish, setSelected3DDish] = useState(null);

  const handleSelect3DDish = (dish) => {
    setSelected3DDish(dish);
    // Scroll smoothly to 3D section
    const el = document.getElementById('dish-3d');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-100 font-sans selection:bg-[#FF5900] selection:text-white">
      {/* Sticky Luxury Navbar */}
      <Navbar
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenScanModal={() => setScanModalOpen(true)}
      />

      <main>
        {/* Swadscan Hero with Stats */}
        <Hero
          onOpenDemo={() => setDemoModalOpen(true)}
          onOpenScanModal={() => setScanModalOpen(true)}
        />

        {/* MenuDekho Flagship Slide: "This is what your customers see" */}
        <MenuDekhoCustomerPreview
          onSelect3DDish={handleSelect3DDish}
        />

        {/* MenuDekho Flagship Slide: "Experience it Now" Live QR Scanner */}
        <LiveQrExperience
          onOpenScanModal={() => setScanModalOpen(true)}
        />

        {/* MenuDekho Flagship Slide: "See a dish in 3D" Interactive Three.js Viewer */}
        <ThreeDishViewer
          selectedDishProp={selected3DDish}
        />

        {/* Swadscan Flagship Slide: "Everything happens from your phone" Live Admin Sync */}
        <PhoneAdminSimulator />

        {/* Swadscan Numbered Reasons: "Why restaurants love Swadscan" + ROI Calculator */}
        <WhyRestaurantsLove />

        {/* MenuDekho Slide: "How a QR code menu works" */}
        <HowItWorksSteps />

        {/* MenuDekho Slide: "Support in your language" Multilingual Indian Switcher */}
        <MultilingualSlide />

        {/* Swadscan Stepper: "Your order of going live" */}
        <GoingLiveSteps
          onOpenDemo={() => setDemoModalOpen(true)}
        />

        {/* Swadscan Pricing: "Simple pricing. No surprises." */}
        <PricingSection
          onOpenDemo={() => setDemoModalOpen(true)}
        />

        {/* Trusted Indian Dining Clients */}
        <ClientsMarquee />

        {/* Swadscan Accordion: "Everything you wanted to ask" */}
        <FaqSection />

        {/* High-Impact CTA Banner */}
        <CtaBanner
          onOpenDemo={() => setDemoModalOpen(true)}
        />
      </main>

      {/* Swadscan Massive Watermark Footer */}
      <Footer
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenScanModal={() => setScanModalOpen(true)}
      />

      {/* Modals */}
      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />

      <ScanMenuModal
        isOpen={scanModalOpen}
        onClose={() => setScanModalOpen(false)}
        onSelect3D={handleSelect3DDish}
      />
    </div>
  );
}
