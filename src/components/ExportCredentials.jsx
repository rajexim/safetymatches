import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, FileText, Eye } from 'lucide-react';
import SmartImage from './SmartImage';

const MARKS = [
  {
    id: 'one-star',
    src: '/assets/images/certificates/one-star-export-house-logo.jpg',
    iconWidth: 200,
    iconHeight: 194,
    alt: 'Government recognised One Star Export House',
    label: 'One Star Export House',
    certificate: {
      title: 'One Star Export House Certificate',
      issuer: 'Directorate General of Foreign Trade, Ministry of Commerce and Industry, Government of India',
      detail: 'Valid 28 March 2026 to 28 March 2031',
      image: '/assets/images/certificates/one-star-export-house-certificate.webp',
      width: 1800,
      height: 1273,
      pdf: '/assets/certificates/glovel-matches-one-star-export-house-certificate.pdf'
    }
  },
  {
    id: 'aeo',
    src: '/assets/images/certificates/aeo.jpg',
    iconWidth: 220,
    iconHeight: 107,
    alt: 'Authorised Economic Operator (AEO)',
    label: 'Authorised Economic Operator',
    certificate: {
      title: 'Authorised Economic Operator (AEO) Certificate',
      issuer: 'Central Board of Indirect Taxes and Customs, Ministry of Finance, Government of India',
      detail: 'AEO T1 (Exporter), Certificate No. IN AAVFG2005L1F237, issued 17 October 2023',
      image: '/assets/images/certificates/aeo-certificate.webp',
      width: 1273,
      height: 1800,
      pdf: '/assets/certificates/glovel-matches-aeo-certificate.pdf'
    }
  }
];

// Portalled to <body>: the side rail uses a CSS transform, which would otherwise
// become the containing block for this fixed overlay.
function CertificateModal({ mark, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const cert = mark.certificate;
  const portrait = cert.height > cert.width;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full ${portrait ? 'max-w-2xl' : 'max-w-5xl'} max-h-full flex flex-col rounded-2xl bg-white shadow-2xl overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-200">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{cert.title}</h3>
            <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{cert.issuer}</p>
            <p className="text-[11px] sm:text-xs font-semibold text-amber-700 mt-0.5">{cert.detail}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={cert.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <FileText className="w-3.5 h-3.5" />
              PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="overflow-auto bg-slate-100 p-2 sm:p-4">
          <img
            src={cert.image}
            alt={cert.title}
            width={cert.width}
            height={cert.height}
            decoding="async"
            className="mx-auto w-auto h-auto max-w-full max-h-[75vh] rounded-lg bg-white shadow"
          />
        </div>
        <a
          href={cert.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:hidden flex items-center justify-center gap-1.5 border-t border-slate-200 py-2.5 text-xs font-bold text-slate-700"
        >
          <FileText className="w-3.5 h-3.5" />
          Open PDF certificate
        </a>
      </div>
    </div>,
    document.body
  );
}

export default function ExportCredentials({ variant = 'card' }) {
  const [openId, setOpenId] = useState(null);
  const openMark = MARKS.find((m) => m.id === openId);
  const modal = openMark ? <CertificateModal mark={openMark} onClose={() => setOpenId(null)} /> : null;

  const markButton = (mark, className, imgClassName) => (
    <button
      key={mark.id}
      type="button"
      onClick={() => setOpenId(mark.id)}
      title={`${mark.label}: view certificate`}
      aria-label={`View ${mark.certificate.title}`}
      className={`cursor-pointer transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${className}`}
    >
      <img
        src={mark.src}
        alt={mark.alt}
        width={mark.iconWidth}
        height={mark.iconHeight}
        loading="lazy"
        decoding="async"
        className={imgClassName}
      />
    </button>
  );

  if (variant === 'side') {
    return (
      <>
        <aside
          aria-label="Export credentials"
          className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-1.5 sm:gap-2 rounded-r-xl border border-l-0 border-slate-200 bg-white/95 p-1 sm:p-1.5 shadow-lg shadow-slate-900/15 backdrop-blur"
        >
          {MARKS.map((mark) =>
            markButton(
              mark,
              'rounded',
              mark.id === 'one-star'
                ? 'w-9 sm:w-12 lg:w-14 h-auto rounded-full object-contain'
                : 'w-11 sm:w-16 lg:w-20 h-auto rounded object-contain'
            )
          )}
        </aside>
        {modal}
      </>
    );
  }

  if (variant === 'header') {
    return (
      <span className="inline-flex items-center gap-1.5 shrink-0">
        {MARKS.map((mark) => markButton(mark, 'rounded', 'h-7 w-auto rounded bg-white p-0.5 object-contain'))}
        {modal}
      </span>
    );
  }

  if (variant === 'documents') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {MARKS.map((mark) => {
          const cert = mark.certificate;
          return (
            <button
              key={mark.id}
              type="button"
              onClick={() => setOpenId(mark.id)}
              className="group text-left rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-xs hover:shadow-lg hover:border-amber-300 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <div className="aspect-[4/3] rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center p-2">
                <SmartImage
                  src={cert.image}
                  alt={cert.title}
                  width={cert.width}
                  height={cert.height}
                  sizes="(max-width: 640px) 92vw, 560px"
                  className="max-h-full w-auto object-contain rounded shadow-sm group-hover:scale-[1.02] transition-transform"
                />
              </div>
              <div className="mt-3 flex items-start gap-3">
                <img
                  src={mark.src}
                  alt=""
                  width={mark.iconWidth}
                  height={mark.iconHeight}
                  loading="lazy"
                  className="h-10 w-auto object-contain shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{cert.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{cert.detail}</p>
                  <span className="inline-flex items-center gap-1 mt-1.5 text-xs font-bold text-amber-700 group-hover:text-amber-900">
                    <Eye className="w-3.5 h-3.5" />
                    View certificate
                  </span>
                </div>
              </div>
            </button>
          );
        })}
        {modal}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {MARKS.map((mark) =>
        markButton(
          mark,
          'rounded-xl',
          'h-16 sm:h-20 w-auto max-w-[200px] sm:max-w-[240px] rounded-xl border border-slate-200 bg-white object-contain p-1.5 shadow-xs'
        )
      )}
      {modal}
    </div>
  );
}
