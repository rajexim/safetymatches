import React from 'react';
import HeroSection from '../components/HeroSection';
import HomeVideosSection from '../components/HomeVideosSection';
import CertificatesSection from '../components/CertificatesSection';
import ProductCatalog from '../components/ProductCatalog';
import HouseholdGlassSlider from '../components/HouseholdGlassSlider';
import ExportFootprint from '../components/ExportFootprint';
import AeoFaqSection from '../components/AeoFaqSection';

export default function HomePage({ onOpenRfq }) {
  return (
    <div className="space-y-0">
      <HeroSection onOpenRfq={onOpenRfq} />
      <HomeVideosSection onOpenRfq={onOpenRfq} />
      <CertificatesSection />
      <ProductCatalog onOpenRfq={onOpenRfq} />
      <HouseholdGlassSlider />
      <ExportFootprint />
      <AeoFaqSection onOpenRfq={onOpenRfq} />
    </div>
  );
}
