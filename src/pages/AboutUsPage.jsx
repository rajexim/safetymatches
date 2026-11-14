import React from 'react';
import { Factory } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import PageTitleBox from '../components/PageTitleBox';
import GlobalExportMarkets from '../components/GlobalExportMarkets';

export default function AboutUsPage({ onOpenRfq }) {
  return (
    <div className="py-12 lg:py-20 bg-slate-50">
      
      {/* Centered Page Title Box */}
      <PageTitleBox
        badgeIcon={Factory}
        badgeText="Glovel Matches LLP History & Credentials"
        title={
          <>
            About <span className="flame-gradient-text">Glovel Matches LLP</span>
          </>
        }
        subtitle="Glovel Matches LLP is a premier safety match manufacturer and exporter operating out of Sivakasi, Tamil Nadu—the match manufacturing capital of India. Supplying high quality wooden, wax, BBQ, and promotional matches to buyers across 52+ nations."
      />

      {/* Main Content Grid */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 space-y-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
              One-Stop Destination for International Safety Match Importers
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              Backed by our vast industry experience, Glovel Matches LLP is engaged in supplying and exporting a huge array of wax matches and safety matches. These products include <strong className="text-slate-900">pocket safety matches</strong>, <strong className="text-slate-900">kitchen safety matches</strong>, <strong className="text-slate-900">barbeque matches</strong>, <strong className="text-slate-900">wax matches</strong>, <strong className="text-slate-900">box matches</strong>, <strong className="text-slate-900">cigar matches</strong>, and <strong className="text-slate-900">book matches</strong>.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm">
              Our products are known for their high quality, reliability, and durability—capable of lighting immediately at a single stroke. We offer these products in tamper-proof and compact packing solutions for secure storage and ocean transport. Thus, our safety match products enjoy a trusted reputation across international markets.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm">
              Glovel Matches LLP is part of the <strong className="text-slate-900">Glovel Group of Companies</strong>, which also manufactures and exports incense sticks and incense cones from the same Tamil Nadu facilities. This site covers our safety matches catalogue in full; visit{' '}
              <a href="https://www.glovel.in" target="_blank" rel="noopener noreferrer" className="text-amber-700 underline hover:text-amber-800">
                glovel.in
              </a>{' '}
              for our incense product range.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 font-heading">52+</div>
                <div className="text-xs text-slate-500 font-medium mt-1">Export Nations</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 font-heading">1.2B+</div>
                <div className="text-xs text-slate-500 font-medium mt-1">Annual Match Output</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-heading">ISO</div>
                <div className="text-xs text-slate-500 font-medium mt-1">9001:2015 Certified</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white p-3 sm:p-4">
              <SmartImage
                src="/assets/images/products/About-images.png"
                alt="ISO 9001:2015 and CAPEXIL Registration Certificates of Glovel Matches LLP"
                sizes="(max-width: 1024px) 92vw, 550px"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Global Export Presence - Premium Interactive World Map & Regional Markets */}
        <GlobalExportMarkets onOpenRfq={onOpenRfq} />

        {/* Bottom Call to Action */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Glovel Matches LLP Direct Factory Desk</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 mb-2">Looking for a Reliable Match Exporter in India?</h2>
            <p className="text-slate-300 text-sm max-w-xl">
              Connect directly with our export managers for customized container packaging, private brand artwork design, and ocean freight rates.
            </p>
          </div>
          <button
            onClick={() => onOpenRfq('About Us Direct Inquiry')}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg transition-all text-sm shrink-0 cursor-pointer"
          >
            Request Export Quotation
          </button>
        </div>

      </div>
    </div>
  );
}
