/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language } from './data/brandContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { CoreAnatomySection } from './components/CoreAnatomySection';
import { ProductCollectionSection } from './components/ProductCollectionSection';
import { RoomVisualizer } from './components/RoomVisualizer';
import { ComparisonMatrixSection } from './components/ComparisonMatrixSection';
import { SgsVerificationSection } from './components/SgsVerificationSection';
import { AudiencePortalSection } from './components/AudiencePortalSection';
import { Footer } from './components/Footer';
import { SampleRequestModal } from './components/SampleRequestModal';

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const [modalInitialInterest, setModalInitialInterest] = useState<string>('');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  const handleOpenSampleModal = (interest?: string) => {
    setModalInitialInterest(interest || '');
    setIsSampleModalOpen(true);
  };

  const handleCloseSampleModal = () => {
    setIsSampleModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-400 selection:text-stone-950">
      {/* Fixed/Sticky Top Navigation (3-Zone Top Bar Contract) */}
      <Navbar
        lang={lang}
        onToggleLang={toggleLanguage}
        onRequestSample={() => handleOpenSampleModal('Hộp Mẫu Tổng Hợp NOOMIG')}
      />

      <main className="flex-grow">
        {/* Hero Section with 3 Story Banners and 4-Item Proof KPI Strip */}
        <HeroSection
          lang={lang}
          onRequestSample={() => handleOpenSampleModal('Hộp Mẫu Tổng Hợp NOOMIG')}
        />

        {/* Our Story & Live Your Ideas Brand Manifesto */}
        <StorySection lang={lang} />

        {/* 5-Layer MgO Board & Core Mineral Engineering Anatomy */}
        <CoreAnatomySection lang={lang} />

        {/* Product Collection: Moven 10mm, Megallan 12mm & Architectural Wall Panels */}
        <ProductCollectionSection
          lang={lang}
          onRequestSample={handleOpenSampleModal}
        />

        {/* Interactive Tactile Studio Visualizer & Project Quantity Estimator */}
        <RoomVisualizer
          lang={lang}
          onRequestSample={handleOpenSampleModal}
        />

        {/* Scientific Comparison Matrix: MgO vs HDF vs SPC vs Solid Hardwood */}
        <ComparisonMatrixSection lang={lang} />

        {/* 11 Independent SGS Test Reports & Technical Data Sheet (TDS) */}
        <SgsVerificationSection lang={lang} />

        {/* Tailored Portals: Homeowners, Architects, Dealers, Contractors */}
        <AudiencePortalSection
          lang={lang}
          onSelectAudienceAction={(title) => handleOpenSampleModal(`Kênh: ${title}`)}
        />
      </main>

      {/* Quiet Architectural Footer */}
      <Footer lang={lang} />

      {/* Physical Sample Box Request & Direct Consultation Modal */}
      <SampleRequestModal
        isOpen={isSampleModalOpen}
        onClose={handleCloseSampleModal}
        lang={lang}
        initialInterest={modalInitialInterest}
      />
    </div>
  );
}
