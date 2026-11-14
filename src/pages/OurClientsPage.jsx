import React, { useState, useEffect, useCallback } from 'react';
import { Globe, ShieldCheck, CheckCircle2, MapPin, Building, Star, ArrowRight, Quote, HeartHandshake, Award, X, ChevronLeft, ChevronRight } from 'lucide-react';
import CLIENTS_DATA from '../config/clients.json';
import SmartImage from '../components/SmartImage';
import PageTitleBox from '../components/PageTitleBox';

const REAL_TESTIMONIALS = CLIENTS_DATA.testimonials;
const BUYER_PHOTO_GALLERY = CLIENTS_DATA.buyers;

export default function OurClientsPage({ onOpenRfq }) {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const handleOpen = (index) => {
    setActiveImageIndex(index);
    setIsClosing(false);
  };

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setActiveImageIndex(null);
      setIsClosing(false);
    }, 200);
  }, []);

  const handlePrev = useCallback((e) => {
    e?.stopPropagation?.();
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : BUYER_PHOTO_GALLERY.length - 1));
  }, []);

  const handleNext = useCallback((e) => {
    e?.stopPropagation?.();
    setActiveImageIndex((prev) => (prev < BUYER_PHOTO_GALLERY.length - 1 ? prev + 1 : 0));
  }, []);

  useEffect(() => {
    if (activeImageIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImageIndex, handleClose, handlePrev, handleNext]);
  return (
    <div className="py-12 lg:py-20 bg-slate-50">
      
      {/* Centered Page Title Box */}
      <PageTitleBox
        badgeIcon={Globe}
        badgeText="Trusted Worldwide • Glovel Matches LLP"
        title={
          <>
            Our Global <span className="flame-gradient-text">Clients & Verified Reviews</span>
          </>
        }
        subtitle="Supplying direct factory safety matches to major importers, supermarket chains, and distributors across Africa, Europe, Middle East, and the Americas."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">

        {/* 1. Corporate Philosophy • Client Satisfaction Overview Card */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              <HeartHandshake className="w-4 h-4 text-amber-600" />
              <span>Corporate Philosophy • Client Satisfaction</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900">
              Superseding Client Expectations in Every Container Dispatch
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Client satisfaction is the key to any organization's success. We believe in meeting the expectations of our clients as well as superseding them. Quality materials and innovative box designs by our experienced team meet exact buyer specifications.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              We ensure every requirement is completely met: conducting technical meetings, providing physical pre-shipment samples for approval, and executing timely container stuffing at Tuticorin VOC Port.
            </p>
          </div>

          <div className="lg:col-span-4 bg-slate-900 text-white p-5 sm:p-6 rounded-xl border border-slate-800 space-y-2.5 shadow-xl">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm">
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Trust & Commitment</span>
            </div>
            <div className="text-xl sm:text-2xl font-extrabold font-heading text-white">100% Satisfaction Rate</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              We value the trust our customers show in us and commit to meeting every single quality and shipping requirement.
            </p>
          </div>
        </div>

        {/* 2. International Buyer Network Gallery (Positioned Right Below Corporate Philosophy) */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-300 mb-2">
              <Globe className="w-3.5 h-3.5 text-amber-600" />
              <span>International Buyer Photo Gallery</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Glovel Matches LLP Global Importers Photo Gallery
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Photographs of international clients and trade partners who source safety matches from our Sivakasi plant.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {BUYER_PHOTO_GALLERY.map((buyer, idx) => (
              <div
                key={buyer.name + buyer.location}
                onClick={() => handleOpen(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpen(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View photo of ${buyer.name} in large preview`}
                className="group rounded-xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-lg hover:border-amber-400 transition-all flex flex-col justify-between cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-amber-500"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100 border-b border-slate-200">
                  <SmartImage
                    src={buyer.image}
                    alt={`${buyer.name}, a Glovel Matches LLP safety match importer in ${buyer.location}`}
                    sizes="(max-width: 640px) 92vw, (max-width: 768px) 46vw, (max-width: 1024px) 31vw, 290px"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      // Point at a generated variant: the source .jpg is
                      // archived out of public/ by `npm run images -- --prune`.
                      e.target.srcset = '';
                      e.target.src = '/assets/images/products/matches-1-300.webp';
                    }}
                  />
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-mono backdrop-blur-md">
                    {buyer.location}
                  </div>
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/15 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-1 rounded-full bg-slate-900/85 text-white text-[11px] font-bold shadow-md backdrop-blur-xs flex items-center gap-1.5">
                      <span>Click to preview</span>
                    </span>
                  </div>
                </div>
                
                <div className="p-3 sm:p-3.5 bg-slate-50/80">
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{buyer.name}</h4>
                  <div className="text-[10px] text-slate-500 font-medium mt-0.5">Verified Global Export Client</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox / Image Preview Modal */}
        {activeImageIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Client photo preview"
            onClick={handleClose}
            className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-slate-950/85 backdrop-blur-md transition-opacity duration-200 cursor-zoom-out ${
              isClosing ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {/* Close (X) button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              aria-label="Close preview"
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-60 p-2 sm:p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700/60 shadow-lg hover:scale-105 transition-all cursor-pointer"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Previous navigation arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-60 p-2 sm:p-3 rounded-full bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700/60 shadow-xl transition-all cursor-pointer hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" />
            </button>

            {/* Next navigation arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-60 p-2 sm:p-3 rounded-full bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700/60 shadow-xl transition-all cursor-pointer hover:scale-110"
            >
              <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" />
            </button>

            {/* Center Modal Image Container */}
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-4xl max-h-[85vh] w-auto h-auto flex flex-col items-center justify-center cursor-default transition-all duration-200 transform ${
                isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
              }`}
            >
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl flex items-center justify-center max-h-[75vh]">
                <SmartImage
                  src={BUYER_PHOTO_GALLERY[activeImageIndex].image}
                  alt={BUYER_PHOTO_GALLERY[activeImageIndex].name}
                  sizes="(max-width: 1024px) 90vw, 900px"
                  loading="eager"
                  decoding="sync"
                  className="max-h-[75vh] max-w-[88vw] sm:max-w-[80vw] w-auto h-auto object-contain select-none"
                  onError={(e) => {
                    e.target.srcset = '';
                    e.target.src = '/assets/images/products/matches-1-300.webp';
                  }}
                />
              </div>

              {/* Caption and index indicator */}
              <div className="mt-3 sm:mt-4 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-center shadow-lg backdrop-blur-sm max-w-xl">
                <div className="text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2">
                  <span>{BUYER_PHOTO_GALLERY[activeImageIndex].name}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-amber-400 font-medium">{BUYER_PHOTO_GALLERY[activeImageIndex].location}</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {activeImageIndex + 1} of {BUYER_PHOTO_GALLERY.length}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Verified Buyer Testimonials (Positioned Right Below the Images Gallery) */}
        <div>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Verified Buyer Testimonials from Across the Globe
            </h2>
            <p className="text-xs text-slate-500 mt-1">Direct feedback from international safety match importers and distributors.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {REAL_TESTIMONIALS.map((client, idx) => (
              <div key={idx} className="glass-card rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:border-amber-400 transition-all">
                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="text-[11px] sm:text-xs font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-amber-100 text-amber-800 border border-amber-300">
                      {client.region}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-0.5 sm:mb-1">{client.country}</h3>
                  <div className="text-xs text-slate-500 font-medium mb-3 sm:mb-4">{client.product}</div>

                  <blockquote className="text-slate-600 text-xs italic leading-relaxed bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-200">
                    "{client.quote}"
                  </blockquote>
                </div>

                <div className="pt-3.5 mt-4 sm:pt-4 sm:mt-5 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Verified Ocean Freight Buyer Contract</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Regional Agency CTA */}
        <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-[11px] sm:text-xs font-bold text-amber-400 uppercase tracking-wider">Become a Regional Importer</span>
            <h2 className="text-xl sm:text-2xl font-extrabold mt-1 mb-2">Exclusive Territory Supply Contracts</h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              We partner with established distributors across Africa, Europe, Middle East, and the Americas to offer exclusive regional supply contracts, container freight support, and custom OEM brand protection.
            </p>
          </div>

          <button
            onClick={() => onOpenRfq('Distributor Partnership Inquiry')}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg text-xs sm:text-sm shrink-0 cursor-pointer"
          >
            <span>Apply for Regional Agency</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
