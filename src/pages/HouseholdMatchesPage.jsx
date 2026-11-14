import React from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { Box, CheckCircle2 } from 'lucide-react';
import ProductContainerCalculator from '../components/ProductContainerCalculator';
import ProductFaq from '../components/ProductFaq';
import SmartImage from '../components/SmartImage';
import PageTitleBox from '../components/PageTitleBox';
import { useProductContent } from '../content/ContentContext';

const HOUSEHOLD_MODELS = [
  {
    name: 'Household 5S',
    boxSize: '49 X 35 X 12 MM',
    splintSize: '40 x 2 x 2 mm Poplar Wood',
    sticks: '40 Sticks (Avg)',
    headColors: 'Black / Brown / Red / Green',
    packing: '10 Poly packs x 10 Shrink wraps = 1000 Boxes / Carton',
    boxesPerCarton: 1000,
    load20ft: 1200,
    load40ft: 2850
  },
  {
    name: 'Household 5E',
    boxSize: '51 X 35 X 14 MM',
    splintSize: '42 x 2 x 2 mm Poplar Wood',
    sticks: '40 Sticks (Avg)',
    headColors: 'Black / Brown / Red / Green',
    packing: '10 Poly packs x 10 Shrink wraps = 1000 Boxes / Carton',
    boxesPerCarton: 1000,
    load20ft: 1000,
    load40ft: 2375
  },
  {
    name: 'Household 5H',
    boxSize: '52 X 35 X 12 MM',
    splintSize: '42 x 2 x 2 mm Poplar Wood',
    sticks: '40 Sticks (Avg)',
    headColors: 'Black / Brown / Red / Green',
    packing: '10 Poly packs x 10 Shrink wraps = 1000 Boxes / Carton',
    boxesPerCarton: 1000,
    load20ft: 1100,
    load40ft: 2600
  }
];

export default function HouseholdMatchesPage({ onOpenRfq }) {
  const { t } = useLocale();
  const { product } = useProductContent('household');
  const heroImage = product?.heroImage || product?.showcaseImage || '/assets/images/products/household/household-match-01.png';
  const gallery = (product?.gallery || []).filter((img) => img?.src);
  const galleryItems = gallery.length
    ? gallery
    : [{ src: heroImage, alt: 'Household Match Product' }];

  return (
    <div className="py-12 lg:py-20 bg-slate-50">
      
      {/* Centered Page Title Box */}
      <PageTitleBox
        badgeIcon={Box}
        badgeText="Glovel Matches LLP Household Line"
        title={t('product.householdTitle')}
        subtitle={t('product.householdLead')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 mb-3 leading-tight">
                Compact Size, Tamper-Proof Polywrap & Moisture Resistant
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed mb-6">
                Our wooden matches light in one stroke and are moisture-proof. The sticks are made from the best quality wood with carbonized splint treatment for maximum safety.
              </p>
              
              <div className="space-y-2.5 mb-6">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-yellow-600 shrink-0" />
                  <span>Compact Box Packaging & Outer Gross Shipping Bundles</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-yellow-600 shrink-0" />
                  <span>Moisture-Proof Side Striker Friction Coating</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-yellow-600 shrink-0" />
                  <span>Custom OEM Label Printing for Importers</span>
                </div>
              </div>

              <button
                onClick={() => onOpenRfq('Household Wooden Matches Order')}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-bold px-6 py-3 rounded-xl shadow-xs text-xs sm:text-sm cursor-pointer transition-all hover:scale-[1.02]"
              >
                Inquire Wholesale Household Match Quote
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image exactly opposite to Heading */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px] aspect-square rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white p-4 flex items-center justify-center">
              <SmartImage
                src={heroImage}
                alt="Glovel Matches LLP household safety matchbox opened to show 40mm poplar wood splints, manufactured in Sivakasi, India"
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 440px"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">

        {/* Official Specifications Table */}
        <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-xs overflow-x-auto">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">Household Safety Matches Technical Specifications Table</h3>
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-bold">
                <th className="p-3 text-xs font-bold uppercase tracking-wider">Specification</th>
                <th className="p-3 text-xs font-bold uppercase tracking-wider">Model 5S</th>
                <th className="p-3 text-xs font-bold uppercase tracking-wider">Model 5E</th>
                <th className="p-3 text-xs font-bold uppercase tracking-wider">Model 5H</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 text-xs sm:text-sm">
              <tr>
                <td className="p-3 font-bold text-slate-900 font-sans">Cardboard Box Size</td>
                <td className="p-3 font-mono">49 X 35 X 12 MM</td>
                <td className="p-3 font-mono">51 X 35 X 14 MM</td>
                <td className="p-3 font-mono">52 X 35 X 12 MM</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 font-sans">Board Quality</td>
                <td className="p-3">White Duplex Board</td>
                <td className="p-3">White Duplex Board</td>
                <td className="p-3">White Duplex Board</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 font-sans">Color of Head</td>
                <td className="p-3">Black / Brown / Red / Green</td>
                <td className="p-3">Black / Brown / Red / Green</td>
                <td className="p-3">Black / Brown / Red / Green</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 font-sans">No. of Sticks</td>
                <td className="p-3">40 sticks (Average)</td>
                <td className="p-3">40 sticks (Average)</td>
                <td className="p-3">45 sticks (Average)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 font-sans">Size of Splints</td>
                <td className="p-3">40 x 2 x 2 mm</td>
                <td className="p-3">42 x 2 x 2 mm</td>
                <td className="p-3">42 x 2 x 2 mm</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 font-sans">Side Friction</td>
                <td className="p-3">Dotted / Plain</td>
                <td className="p-3">Dotted / Plain</td>
                <td className="p-3">Dotted / Plain</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900 font-sans">Packing Details</td>
                <td className="p-3">1000 matchboxes per carton</td>
                <td className="p-3">1000 matchboxes per carton</td>
                <td className="p-3">1000 matchboxes per carton</td>
              </tr>
              <tr className="bg-amber-50/50 font-bold text-amber-900">
                <td className="p-3 font-bold font-sans">Loadability (20FT / 40FT HC)</td>
                <td className="p-3">1200 / 2850 Cartons</td>
                <td className="p-3">1000 / 2375 Cartons</td>
                <td className="p-3">1100 / 2600 Cartons</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Scraped Product Images Gallery Section */}
        <div className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-200 shadow-xs">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Household Safety Matches Product Gallery</h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-5">Real images of our printed boxes, branding labels, and matchbox outer packaging.</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {galleryItems.map((img, i) => (
              <div key={i} className="group rounded-xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-yellow-400 transition-all shadow-2xs hover:shadow-xs">
                <div className="relative aspect-square overflow-hidden bg-white p-3 flex items-center justify-center">
                  <SmartImage
                    src={img.src}
                    alt={img.alt}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 300px"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <div className="p-3 border-t border-slate-100 bg-white/90 text-center">
                  <div className="text-xs sm:text-sm font-bold text-slate-800 text-center line-clamp-2 min-h-[2.5rem] flex items-center justify-center leading-snug px-1" title={img.label || img.alt}>
                    {img.label || img.alt}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Product Container Load Calculator */}
        <ProductFaq path="/household-matches" title="Household Safety Matches — Buyer Questions" />

        <ProductContainerCalculator
          title="Household Safety Matches Load Estimator"
          models={HOUSEHOLD_MODELS}
          onOpenRfq={onOpenRfq}
        />

      </div>
    </div>
  );
}
