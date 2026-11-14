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

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Compact Size, Tamper-Proof Polywrap & Moisture Resistant
              </h2>
              <p className="text-slate-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-6">
                Our wooden matches light in one stroke and are moisture-proof. The sticks are made from the best quality wood with carbonized splint treatment for maximum safety.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Compact Box Packaging & Outer Gross Shipping Bundles</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Moisture-Proof Side Striker Friction Coating</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Custom OEM Label Printing for Importers</span>
                </div>
              </div>

              <button
                onClick={() => onOpenRfq('Household Wooden Matches Order')}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-extrabold px-8 py-4 rounded-xl shadow-md text-sm sm:text-base cursor-pointer transition-all hover:scale-[1.02]"
              >
                Inquire Wholesale Household Match Quote
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image exactly opposite to Heading */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] aspect-square rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white p-4 sm:p-6 flex items-center justify-center">
              <SmartImage
                src={heroImage}
                alt="Glovel Matches LLP household safety matchbox opened to show 40mm poplar wood splints, manufactured in Sivakasi, India"
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 600px"
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-contain rounded-2xl"
              />
            </div>
          </div>

        </div>
      </div>

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 space-y-12">

        {/* Official Specifications Table */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs overflow-x-auto">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5">Household Safety Matches Technical Specifications Table</h3>
          <table className="w-full text-left text-sm sm:text-base border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-bold">
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Specification</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Model 5S</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Model 5E</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Model 5H</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 text-xs sm:text-sm">
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Cardboard Box Size</td>
                <td className="p-3.5 sm:p-4 font-mono">49 X 35 X 12 MM</td>
                <td className="p-3.5 sm:p-4 font-mono">51 X 35 X 14 MM</td>
                <td className="p-3.5 sm:p-4 font-mono">52 X 35 X 12 MM</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Board Quality</td>
                <td className="p-3.5 sm:p-4">White Duplex Board</td>
                <td className="p-3.5 sm:p-4">White Duplex Board</td>
                <td className="p-3.5 sm:p-4">White Duplex Board</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Color of Head</td>
                <td className="p-3.5 sm:p-4">Black / Brown / Red / Green</td>
                <td className="p-3.5 sm:p-4">Black / Brown / Red / Green</td>
                <td className="p-3.5 sm:p-4">Black / Brown / Red / Green</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">No. of Sticks</td>
                <td className="p-3.5 sm:p-4">40 sticks (Average)</td>
                <td className="p-3.5 sm:p-4">40 sticks (Average)</td>
                <td className="p-3.5 sm:p-4">45 sticks (Average)</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Size of Splints</td>
                <td className="p-3.5 sm:p-4">40 x 2 x 2 mm</td>
                <td className="p-3.5 sm:p-4">42 x 2 x 2 mm</td>
                <td className="p-3.5 sm:p-4">42 x 2 x 2 mm</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Side Friction</td>
                <td className="p-3.5 sm:p-4">Dotted / Plain</td>
                <td className="p-3.5 sm:p-4">Dotted / Plain</td>
                <td className="p-3.5 sm:p-4">Dotted / Plain</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Packing Details</td>
                <td className="p-3.5 sm:p-4">1000 matchboxes per carton</td>
                <td className="p-3.5 sm:p-4">1000 matchboxes per carton</td>
                <td className="p-3.5 sm:p-4">1000 matchboxes per carton</td>
              </tr>
              <tr className="bg-amber-50/50 font-bold text-amber-900">
                <td className="p-3.5 sm:p-4 font-bold font-sans text-sm sm:text-base">Loadability (20FT / 40FT HC)</td>
                <td className="p-3.5 sm:p-4">1200 / 2850 Cartons</td>
                <td className="p-3.5 sm:p-4">1000 / 2375 Cartons</td>
                <td className="p-3.5 sm:p-4">1100 / 2600 Cartons</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Scraped Product Images Gallery Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">Household Safety Matches Product Gallery</h3>
          <p className="text-sm sm:text-base text-slate-600 mb-6">Real images of our printed boxes, branding labels, and matchbox outer packaging.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {galleryItems.map((img, i) => (
              <div key={i} className="group rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-yellow-400 transition-all shadow-xs hover:shadow-md">
                <div className="relative aspect-square overflow-hidden bg-white p-3 sm:p-4 flex items-center justify-center">
                  <SmartImage
                    src={img.src}
                    alt={img.alt}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 400px"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <div className="p-3.5 sm:p-4 border-t border-slate-100 bg-white/90 text-center">
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 text-center line-clamp-2 min-h-[2.75rem] flex items-center justify-center leading-snug px-1" title={img.label || img.alt}>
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
