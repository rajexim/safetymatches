import React from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { Droplets, CheckCircle2 } from 'lucide-react';
import ProductContainerCalculator from '../components/ProductContainerCalculator';
import ProductFaq from '../components/ProductFaq';
import SmartImage from '../components/SmartImage';
import PageTitleBox from '../components/PageTitleBox';
import { useProductContent } from '../content/ContentContext';

const WAX_MODELS = [
  {
    name: 'Wax Matches (WM)',
    boxSize: '40 X 33 X 12 MM',
    splintSize: '32 mm Paraffin Kraft Paper',
    sticks: '40 Sticks',
    headColors: 'Black / Red',
    packing: '10 Matchboxes in Paper Pack x 10 Polybags = 1000 Boxes / Carton',
    boxesPerCarton: 1000,
    load20ft: 1500,
    load40ft: 3650
  },
  {
    name: 'Wax Matches (WSM)',
    boxSize: '43 X 30 X 10 MM',
    splintSize: '30 mm Paraffin Kraft Paper',
    sticks: '40 Sticks',
    headColors: 'Black / Red',
    packing: '10 Matchboxes in Printed Pack x 10 Polybags = 1000 Boxes / Carton',
    boxesPerCarton: 1000,
    load20ft: 1800,
    load40ft: 4350
  },
  {
    name: 'Wax Matches (5H)',
    boxSize: '53 X 37 X 11 MM',
    splintSize: '35 mm Paraffin Kraft Paper',
    sticks: '40 Sticks',
    headColors: 'Black / Pink',
    packing: '10 Matchboxes in Paper Pack x 6 Polybags = 600 Boxes / Carton',
    boxesPerCarton: 600,
    load20ft: 1850,
    load40ft: 4400
  },
  {
    name: 'Wax Kitchen Matches',
    boxSize: '70 X 48 X 22 MM',
    splintSize: '30/32 mm Paraffin Kraft Paper',
    sticks: '200 Match Sticks (Avg)',
    headColors: 'Black',
    packing: '2 Matchboxes in Paper Pack x 10 Polybags x 4 = 80 Boxes / Carton',
    boxesPerCarton: 80,
    load20ft: 4000,
    load40ft: 10000
  }
];

export default function WaxMatchesPage({ onOpenRfq }) {
  const { t } = useLocale();
  const { product } = useProductContent('wax');
  const heroImage = product?.heroImage || product?.showcaseImage || '/assets/images/products/wax/wax-match-04.png';
  const gallery = product?.gallery?.length
    ? product.gallery
    : [{ src: heroImage, alt: 'Wax Match Product' }];

  return (
    <div className="py-12 lg:py-20 bg-slate-50">

      {/* Centered Page Title Box */}
      <PageTitleBox
        badgeIcon={Droplets}
        badgeText="100% Damp Proof Moisture Resistant"
        title={t('product.waxTitle')}
        subtitle={t('product.waxLead')}
      />

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Paraffin Impregnated Kraft Paper Sticks
              </h2>
              <p className="text-slate-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-6">
                Our wax matches feature paraffin impregnated paper sticks designed to ignite smoothly in humid, tropical, coastal, or rainy climates with prolonged flame burn. The #1 selling match type across Africa, Latin America, and island nations.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>42mm & 45mm Wax Stick Options</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Polywrap Outer Shrink Wrapping to Prevent Ocean Humidity Damage</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Custom Label Artwork for San Jorge & Private Brands</span>
                </div>
              </div>

              <button
                onClick={() => onOpenRfq('Wax Matches Export Inquiry')}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-extrabold px-8 py-4 rounded-xl shadow-md text-sm sm:text-base cursor-pointer transition-all hover:scale-[1.02]"
              >
                Request Wax Match FCL Quote
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image exactly opposite to Heading */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] aspect-square rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white p-4 sm:p-6 flex items-center justify-center">
              <SmartImage
                src={heroImage}
                alt="Glovel Matches LLP moisture-proof wax safety matchbox with paraffin-impregnated kraft paper splints for humid climates"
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
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5">Wax Safety Matches Technical Specifications Table</h3>
          <table className="w-full text-left text-sm sm:text-base border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-bold">
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Specification</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Wax Matches (WM)</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Wax Matches (WSM)</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Wax Matches (5H)</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Wax Kitchen Matches</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 text-xs sm:text-sm">
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Cardboard Box Size</td>
                <td className="p-3.5 sm:p-4 font-mono">40 X 33 X 12 MM</td>
                <td className="p-3.5 sm:p-4 font-mono">43 X 30 X 10 MM</td>
                <td className="p-3.5 sm:p-4 font-mono">53 X 37 X 11 MM</td>
                <td className="p-3.5 sm:p-4 font-mono">70 X 48 X 22 MM</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Color of Head</td>
                <td className="p-3.5 sm:p-4">Black</td>
                <td className="p-3.5 sm:p-4">Black</td>
                <td className="p-3.5 sm:p-4">Black / Pink</td>
                <td className="p-3.5 sm:p-4">Black</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">No. of Sticks</td>
                <td className="p-3.5 sm:p-4">40 sticks</td>
                <td className="p-3.5 sm:p-4">40 sticks</td>
                <td className="p-3.5 sm:p-4">40 sticks</td>
                <td className="p-3.5 sm:p-4">200 sticks (Avg)</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Size of Splints</td>
                <td className="p-3.5 sm:p-4">32 mm Splints</td>
                <td className="p-3.5 sm:p-4">30 mm Splints</td>
                <td className="p-3.5 sm:p-4">35 mm Splints</td>
                <td className="p-3.5 sm:p-4">30/32 mm Splints</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">Packing Details</td>
                <td className="p-3.5 sm:p-4">1000 boxes / carton</td>
                <td className="p-3.5 sm:p-4">1000 boxes / carton</td>
                <td className="p-3.5 sm:p-4">600 boxes / carton</td>
                <td className="p-3.5 sm:p-4">80 boxes / carton</td>
              </tr>
              <tr className="bg-emerald-50/60 font-bold text-emerald-900">
                <td className="p-3.5 sm:p-4 font-bold font-sans text-sm sm:text-base">Loadability - 20FT HC</td>
                <td className="p-3.5 sm:p-4">1500 cartons</td>
                <td className="p-3.5 sm:p-4">1800 cartons</td>
                <td className="p-3.5 sm:p-4">1850 cartons</td>
                <td className="p-3.5 sm:p-4">4000 cartons</td>
              </tr>
              <tr className="bg-emerald-100/60 font-bold text-emerald-950">
                <td className="p-3.5 sm:p-4 font-bold font-sans text-sm sm:text-base">Loadability - 40FT HC</td>
                <td className="p-3.5 sm:p-4">3650 cartons</td>
                <td className="p-3.5 sm:p-4">4350 cartons</td>
                <td className="p-3.5 sm:p-4">4400 cartons</td>
                <td className="p-3.5 sm:p-4">10000 cartons</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Scraped Product Images Gallery Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">Wax Safety Matches Product Gallery</h3>
          <p className="text-sm sm:text-base text-slate-600 mb-6">Real images of our premium moisture-proof wax matches, caddy wrapping, and print graphics.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {gallery.map((img, i) => (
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
        <ProductFaq path="/wax-matches" title="Wax Safety Matches — Buyer Questions" />

        <ProductContainerCalculator
          title="Wax Safety Matches Load Estimator"
          models={WAX_MODELS}
          onOpenRfq={onOpenRfq}
        />

      </div>
    </div>
  );
}
