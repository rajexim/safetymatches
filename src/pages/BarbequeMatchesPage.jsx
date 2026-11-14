import React from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { Flame, CheckCircle2 } from 'lucide-react';
import ProductContainerCalculator from '../components/ProductContainerCalculator';
import ProductFaq from '../components/ProductFaq';
import SmartImage from '../components/SmartImage';
import PageTitleBox from '../components/PageTitleBox';
import { useProductContent } from '../content/ContentContext';

const BBQ_MODELS = [
  {
    name: 'BBQ 96 Matchbox',
    boxSize: '110 X 65 X 20 MM',
    splintSize: '96 X 3 X 3 MM',
    sticks: '50 Sticks',
    headColors: 'As per Buyer Request',
    packing: '10 matchboxes shrink pack x 30 = 300 Boxes / Carton',
    boxesPerCarton: 300,
    load20ft: 550,
    load40ft: 1450
  },
  {
    name: 'BBQ 170 Matchbox',
    boxSize: '182 X 63.5 X 18 MM',
    splintSize: '170 X 3 X 3 MM',
    sticks: '50 Sticks',
    headColors: 'As per Buyer Request',
    packing: '10 matchboxes shrink pack x 20 = 200 Boxes / Carton',
    boxesPerCarton: 200,
    load20ft: 500,
    load40ft: 1500
  },
  {
    name: 'BBQ 280 Matchbox',
    boxSize: '290 X 60 X 29 MM',
    splintSize: '280 X 3 X 3 MM',
    sticks: '40 Sticks',
    headColors: 'As per Buyer Request',
    packing: '1 matchbox shrink pack x 50 = 50 Boxes / Carton',
    boxesPerCarton: 50,
    load20ft: 700,
    load40ft: 2300
  }
];

export default function BarbequeMatchesPage({ onOpenRfq }) {
  const { t } = useLocale();
  const { product } = useProductContent('barbeque');
  const heroImage = product?.heroImage || product?.showcaseImage || '/assets/images/products/barbeque/barbeque-match-06.png';
  const gallery = product?.gallery?.length
    ? product.gallery
    : [{ src: heroImage, alt: 'Barbeque Match Product' }];

  return (
    <div className="py-12 lg:py-20 bg-slate-50">

      {/* Centered Page Title Box */}
      <PageTitleBox
        badgeIcon={Flame}
        badgeText="Glovel Matches LLP Outdoor & Fireplace Line"
        title={t('product.barbequeTitle')}
        subtitle={t('product.barbequeLead')}
      />

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
                Extra Thick Splints & Wind Resistant Heat
              </h2>
              <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-6">
                Our BBQ safety matches feature extra-thick wooden splints that prevent snapping when lighting log fires or charcoal briquettes under windy outdoor conditions.
              </p>

              <div className="space-y-3.5 mb-8">
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Extended Burn Heat Output for Charcoal Lighting</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Damp-Proof Striker Panels for Rainy Camping Trips</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Custom Retail Counter Display Boxes Available</span>
                </div>
              </div>

              <button
                onClick={() => onOpenRfq('Barbeque Matches Export Inquiry')}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-extrabold px-8 py-4 rounded-xl shadow-md text-sm sm:text-base cursor-pointer transition-all hover:shadow-lg"
              >
                Request BBQ Match Bulk Quote
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image exactly opposite to Heading */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] aspect-square rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white p-4 sm:p-6 flex items-center justify-center">
              <SmartImage
                src={heroImage}
                alt="Glovel Matches LLP barbeque and fireplace matchbox with extra thick 3 x 3 mm softwood splints for grills and log fires"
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
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">Barbeque Safety Matches Technical Specifications Table</h3>
          <table className="w-full text-left text-sm sm:text-base border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-900 font-extrabold">
                <th className="p-3.5 sm:p-4">Specification</th>
                <th className="p-3.5 sm:p-4">BBQ 96</th>
                <th className="p-3.5 sm:p-4">BBQ 170</th>
                <th className="p-3.5 sm:p-4">BBQ 280</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-950">Box Size</td>
                <td className="p-3.5 sm:p-4 font-mono font-medium">110 X 65 X 20 MM</td>
                <td className="p-3.5 sm:p-4 font-mono font-medium">182 X 63.5 X 18 MM</td>
                <td className="p-3.5 sm:p-4 font-mono font-medium">290 X 60 X 29 MM</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-950">Splints Size</td>
                <td className="p-3.5 sm:p-4 font-mono font-medium">96 X 3 X 3 MM</td>
                <td className="p-3.5 sm:p-4 font-mono font-medium">170 X 3 X 3 MM</td>
                <td className="p-3.5 sm:p-4 font-mono font-medium">280 X 3 X 3 MM</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-950">Content / Sticks</td>
                <td className="p-3.5 sm:p-4">50 sticks</td>
                <td className="p-3.5 sm:p-4">50 sticks</td>
                <td className="p-3.5 sm:p-4">40 sticks</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-950">Cover Board</td>
                <td className="p-3.5 sm:p-4">White Duplex Board</td>
                <td className="p-3.5 sm:p-4">White Duplex Board</td>
                <td className="p-3.5 sm:p-4">White Duplex Board</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-950">Packing Details</td>
                <td className="p-3.5 sm:p-4">300 matchboxes / carton</td>
                <td className="p-3.5 sm:p-4">200 matchboxes / carton</td>
                <td className="p-3.5 sm:p-4">50 matchboxes / carton</td>
              </tr>
              <tr className="bg-yellow-50/60 font-extrabold text-yellow-950">
                <td className="p-3.5 sm:p-4">20FT Container Loadability</td>
                <td className="p-3.5 sm:p-4">550 Cartons</td>
                <td className="p-3.5 sm:p-4">500 Cartons</td>
                <td className="p-3.5 sm:p-4">700 Cartons</td>
              </tr>
              <tr className="bg-yellow-100/60 font-extrabold text-yellow-950">
                <td className="p-3.5 sm:p-4">40FT Container Loadability</td>
                <td className="p-3.5 sm:p-4">1450 Cartons</td>
                <td className="p-3.5 sm:p-4">1500 Cartons</td>
                <td className="p-3.5 sm:p-4">2300 Cartons</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Scraped Product Images Gallery Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">Barbeque Safety Matches Product Gallery</h3>
          <p className="text-sm sm:text-base text-slate-600 mb-8">Real images of our extra-long barbeque & fireplace matches, cardboard slide trays, and wood splints.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {gallery.map((img, i) => (
              <div key={i} className="group rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:border-yellow-400 transition-all shadow-xs hover:shadow-md">
                <div className="relative aspect-square overflow-hidden bg-white p-3 sm:p-5 flex items-center justify-center">
                  <SmartImage
                    src={img.src}
                    alt={img.alt}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 50vw, 450px"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <div className="p-3.5 sm:p-4 border-t border-slate-100 bg-white/70 text-center">
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 text-center line-clamp-2 min-h-[2.75rem] flex items-center justify-center leading-snug" title={img.label || img.alt}>{img.label || img.alt}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Product Container Load Calculator */}
        <ProductFaq path="/barbeque-matches" title="Barbeque & Fireplace Matches — Buyer Questions" />

        <ProductContainerCalculator
          title="Barbeque Safety Matches Load Estimator"
          models={BBQ_MODELS}
          onOpenRfq={onOpenRfq}
        />

      </div>
    </div>
  );
}
