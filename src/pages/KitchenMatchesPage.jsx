import React from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { Flame, CheckCircle2 } from 'lucide-react';
import ProductContainerCalculator from '../components/ProductContainerCalculator';
import ProductFaq from '../components/ProductFaq';
import SmartImage from '../components/SmartImage';
import PageTitleBox from '../components/PageTitleBox';
import { useProductContent } from '../content/ContentContext';

const KITCHEN_MODELS = [
  {
    name: 'KB 100 FILL',
    boxSize: '71 X 53 X 25 MM',
    splintSize: '53 mm Splints',
    sticks: '100 Match Sticks (Avg)',
    headColors: 'Black / Red / Blue / Brown / Green',
    packing: '4 boxes poly pack x 8 shrink wrap = 512 Boxes / Carton',
    boxesPerCarton: 512,
    load20ft: 500,
    load40ft: 1300
  },
  {
    name: 'KB 200 FILL (Small Box)',
    boxSize: '84 X 50 X 28 MM',
    splintSize: '47 mm Splints',
    sticks: '200 Match Sticks (Avg)',
    headColors: 'Black / Red / Blue / Brown / Green',
    packing: '2 boxes paper pack x 10 polybags x 4 = 80 Boxes / Carton',
    boxesPerCarton: 80,
    load20ft: 500,
    load40ft: 1800
  },
  {
    name: 'KB 200 FILL (Big Box)',
    boxSize: '118 X 65 X 25 MM',
    splintSize: '47/53 mm Splints',
    sticks: '200 Match Sticks (Avg)',
    headColors: 'Black / Red / Blue / Brown / Green',
    packing: '5 boxes poly pack x 50 wrapped = 250 Boxes / Carton',
    boxesPerCarton: 250,
    load20ft: 500,
    load40ft: 1300
  },
  {
    name: 'KB 240 / KB 250 FILL',
    boxSize: '118 X 65 X 25 MM',
    splintSize: '47/53 mm Splints',
    sticks: '240 - 250 Match Sticks',
    headColors: 'Black / Red / Blue / Brown / Green',
    packing: '5 boxes poly pack x 50 wrapped = 250 Boxes / Carton',
    boxesPerCarton: 250,
    load20ft: 500,
    load40ft: 1300
  }
];

export default function KitchenMatchesPage({ onOpenRfq }) {
  const { t } = useLocale();
  const { product } = useProductContent('kitchen');
  const heroImage = product?.heroImage || product?.showcaseImage || '/assets/images/products/kitchen/kitchen-match-01.png';
  const gallery = product?.gallery?.length
    ? product.gallery
    : [{ src: heroImage, alt: 'Kitchen Match Product' }];

  return (
    <div className="py-12 lg:py-20 bg-slate-50">
      
      {/* Centered Page Title Box */}
      <PageTitleBox
        badgeIcon={Flame}
        badgeText="Glovel Matches LLP Long Stick Line"
        title={t('product.kitchenTitle')}
        subtitle={t('product.kitchenLead')}
      />

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Long Sturdy Sticks for Safe Culinary Lighting
              </h2>
              <p className="text-slate-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-6">
                Our kitchen safety matches are damp-proof, ensuring reliability even in humid kitchen conditions. Available in various packaging options, they are perfect for everyday cooking, deep oven burners, candles, and professional culinary use.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>110mm & 280mm Extra Long Wooden Splints</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Damp-Proof Chemical Head & High Heat Sustained Flame</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 shrink-0" />
                  <span>Bulk Box Capacity: 60, 100, or 200 Sticks per Box</span>
                </div>
              </div>

              <button
                onClick={() => onOpenRfq('Kitchen Matches Inquiry')}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-extrabold px-8 py-4 rounded-xl shadow-md text-sm sm:text-base cursor-pointer transition-all hover:scale-[1.02]"
              >
                Inquire Kitchen Matches Bulk Pricing
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image exactly opposite to Heading */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] aspect-square rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white p-4 sm:p-6 flex items-center justify-center">
              <SmartImage
                src={heroImage}
                alt="Glovel Matches LLP extra long kitchen safety matchbox with 47mm to 53mm wooden splints for gas stoves and candles"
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
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-5">Kitchen Safety Matches Technical Specifications Table</h3>
          <table className="w-full text-left text-sm sm:text-base border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-800 font-bold">
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Model</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Match Box Size</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">No. of Sticks</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Splint Size</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Boxes / Carton</th>
                <th className="p-3.5 sm:p-4 text-xs sm:text-sm font-black uppercase tracking-wider">Loadability (20FT / 40FT HC)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 font-mono text-xs sm:text-sm">
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">KB 100 FILL</td>
                <td className="p-3.5 sm:p-4">71 X 53 X 25 MM</td>
                <td className="p-3.5 sm:p-4">100 Sticks</td>
                <td className="p-3.5 sm:p-4">53 mm</td>
                <td className="p-3.5 sm:p-4 font-bold text-amber-700">512 Boxes</td>
                <td className="p-3.5 sm:p-4 font-bold">500 / 1300 Cartons</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">KB 200 FILL (Small)</td>
                <td className="p-3.5 sm:p-4">84 X 50 X 28 MM</td>
                <td className="p-3.5 sm:p-4">200 Sticks</td>
                <td className="p-3.5 sm:p-4">47 mm</td>
                <td className="p-3.5 sm:p-4 font-bold text-amber-700">80 Boxes</td>
                <td className="p-3.5 sm:p-4 font-bold">500 / 1800 Cartons</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">KB 200 FILL (Big)</td>
                <td className="p-3.5 sm:p-4">118 X 65 X 25 MM</td>
                <td className="p-3.5 sm:p-4">200 Sticks</td>
                <td className="p-3.5 sm:p-4">47/53 mm</td>
                <td className="p-3.5 sm:p-4 font-bold text-amber-700">250 Boxes</td>
                <td className="p-3.5 sm:p-4 font-bold">500 / 1300 Cartons</td>
              </tr>
              <tr>
                <td className="p-3.5 sm:p-4 font-bold text-slate-900 font-sans text-sm sm:text-base">KB 220 / KB 240 / KB 250</td>
                <td className="p-3.5 sm:p-4">118 X 65 X 25 MM</td>
                <td className="p-3.5 sm:p-4">220 - 250 Sticks</td>
                <td className="p-3.5 sm:p-4">47/53 mm</td>
                <td className="p-3.5 sm:p-4 font-bold text-amber-700">250 Boxes</td>
                <td className="p-3.5 sm:p-4 font-bold">500 / 1300 Cartons</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Scraped Product Images Gallery Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">Kitchen Safety Matches Product Gallery</h3>
          <p className="text-sm sm:text-base text-slate-600 mb-6">Real images of our heavy-duty kitchen matches, caddy packaging, and master carton boxes.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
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
        <ProductFaq path="/kitchen-matches" title="Kitchen Safety Matches — Buyer Questions" />

        <ProductContainerCalculator
          title="Kitchen Safety Matches Load Estimator"
          models={KITCHEN_MODELS}
          onOpenRfq={onOpenRfq}
        />

      </div>
    </div>
  );
}
